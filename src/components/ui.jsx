import { ArrowUpRight, Image, LoaderCircle, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useEffect, useId, useRef, useState } from 'react';
import Markdown from 'react-markdown';
import { cx } from '../lib/utils';
import { useLang } from '../context/LangContext';
import { api } from '../lib/api';
import { resolveMedia } from '../lib/media';

export function Button({ to, variant = 'primary', small, arrow, busy, className, children, ...rest }) {
  const classes = cx('btn', `btn-${variant}`, small && 'btn-sm', className);
  const content = (
    <>
      {busy && <LoaderCircle size={16} className="animate-spin" />}
      {children}
      {arrow && <ArrowUpRight size={17} className="arrow" />}
    </>
  );
  return to ? (
    <Link to={to} className={classes}>
      {content}
    </Link>
  ) : (
    <button type="button" {...rest} disabled={rest.disabled || busy} className={classes}>
      {content}
    </button>
  );
}

export const Pill = ({ children }) => (
  <span className="inline-flex items-center gap-3 rounded-full border border-brand px-3 py-1 font-display text-[11px] uppercase tracking-wide text-muted">
    <i className="size-1.5 rounded-full bg-brand-light" />
    {children}
  </span>
);

export const DemoBadge = ({ className }) => {
  const { L } = useLang();
  return (
    <span
      className={cx('rounded-full bg-[#f3b95f] px-2.5 py-0.5 text-[11px] font-bold text-black', className)}
    >
      {L('Démo', 'Demo')}
    </span>
  );
};

export function Heading({ pill, a: a2, hl, b, center, as: Tag = 'h2', children }) {
  return (
    <div className={cx(center && 'text-center')}>
      {pill && <Pill>{pill}</Pill>}
      <Tag className={cx('mt-5 text-[1.75rem] sm:text-4xl lg:text-[2.6rem]', center && 'mx-auto max-w-3xl')}>
        {a2} {hl && <span className="text-accent">{hl}</span>} {b}
      </Tag>
      {children}
    </div>
  );
}

export function Media({ src, alt, className, eager }) {
  const url = useMediaUrl(src);
  const [failed, setFailed] = useState('');
  return !url || failed === url ? (
    <span
      role={alt ? 'img' : undefined}
      aria-label={alt || undefined}
      className={cx('grid place-items-center bg-soft text-muted', className)}
    >
      <Image size={26} strokeWidth={1.3} />
    </span>
  ) : (
    <img
      src={url}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      onError={() => setFailed(url)}
      className={className}
    />
  );
}

export function useMediaUrl(src) {
  const [signed, setSigned] = useState({
    src: '',
    url: '',
  });
  useEffect(() => {
    let t = true;
    src.startsWith('storage:') &&
      api
        .signedUrl(src)
        .then(
          (r) =>
            t &&
            setSigned({
              src,
              url: r,
            }),
        )
        .catch(() => {});
    return () => {
      t = false;
    };
  }, [src]);
  return src.startsWith('storage:') ? (signed.src === src ? signed.url : '') : resolveMedia(src);
}

export function Avatar({ src, name, className = 'size-10' }) {
  return src ? (
    <Media src={src} alt="" className={cx('rounded-full object-cover', className)} />
  ) : (
    <span
      aria-hidden
      className={cx(
        'grid shrink-0 place-items-center rounded-full bg-brand font-display text-sm font-semibold uppercase text-white',
        className,
      )}
    >
      {name
        .replace(/[^\p{L}\d ]/gu, '')
        .split(' ')
        .filter(Boolean)
        .slice(0, 2)
        .map((e) => e[0])
        .join('') || '·'}
    </span>
  );
}

export function Reveal({ children, className, delay = 0 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!('IntersectionObserver' in window)) {
      setVisible(true);
      return;
    }
    const e = new IntersectionObserver(
      ([t]) => {
        t.isIntersecting && (setVisible(true), e.disconnect());
      },
      {
        rootMargin: '0px 0px -60px',
      },
    );
    ref.current && e.observe(ref.current);
    return () => e.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      style={{
        transitionDelay: `${delay}ms`,
      }}
      className={cx('reveal', visible && 'in', className)}
    >
      {children}
    </div>
  );
}

export const IconCircle = ({ icon: Icon, className, size = 28 }) => (
  <span className={cx('grid shrink-0 place-items-center rounded-full bg-brand text-white', className)}>
    <Icon size={size} strokeWidth={1.4} />
  </span>
);

export const Stars = ({ n }) => (
  <span role="img" aria-label={`${n}/5`} className="flex gap-1 text-[#f3b95f]">
    {[1, 2, 3, 4, 5].map((t) => (
      <Star key={t} size={16} fill={t <= n ? 'currentColor' : 'none'} />
    ))}
  </span>
);

export const ProgressBar = ({ value, label: label2 }) => (
  <div
    role="progressbar"
    aria-label={label2}
    aria-valuenow={value}
    aria-valuemin={0}
    aria-valuemax={100}
    className="h-2 overflow-hidden rounded-full bg-soft"
  >
    <div
      className="h-full rounded-full bg-gradient-to-r from-brand to-[#8f5cf0] transition-[width] duration-700"
      style={{
        width: `${value}%`,
      }}
    />
  </div>
);

export const RichText = ({ children }) => (
  <div className={'md leading-relaxed text-muted [&_h2]:text-fg [&_strong]:text-fg'}>
    <Markdown>{children}</Markdown>
  </div>
);

export const EmptyState = ({ children, action }) => (
  <div className="card grid place-items-center gap-5 px-6 py-14 text-center text-muted">
    <p className="max-w-md">{children}</p>
    {action}
  </div>
);

export function Field({ label: label2, error, hint, className, ...rest }) {
  const id = useId();
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold">
        {label2}
      </label>
      <input
        id={id}
        {...rest}
        aria-invalid={!!error}
        aria-describedby={error || hint ? id + 'd' : undefined}
        className={cx('input', error && '!border-[var(--err)]')}
      />
      {(error || hint) && (
        <p id={id + 'd'} className={cx('mt-1.5 text-sm', error ? 'text-[var(--err)]' : 'text-muted')}>
          {error || hint}
        </p>
      )}
    </div>
  );
}
