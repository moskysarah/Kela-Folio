import { ArrowUpRight, Calendar, CircleMinus, CirclePlus, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import * as Accordion from '@radix-ui/react-accordion';
import { useLang } from '../context/LangContext';
import { Button, DemoBadge, IconCircle, Media } from './ui';
import { useContent } from '../context/ContentContext';
import { cx, formatDuration } from '../lib/utils';
import { VideoPreview } from './video';
import { categoryIcon } from './icons';

export const useLevelLabel = () => {
  const { L } = useLang();
  return (t) =>
    t === 'advanced'
      ? L('Avancé', 'Advanced')
      : t === 'intermediate'
        ? L('Intermédiaire', 'Intermediate')
        : L('Débutant', 'Beginner');
};

export const BLOG_CATEGORIES = {
  cybersecurity: {
    fr: 'Cybersécurité',
    en: 'Cybersecurity',
  },
  'web-development': {
    fr: 'Développement web',
    en: 'Web development',
  },
  'data-analysis': {
    fr: 'Analyse de données',
    en: 'Data analysis',
  },
  wordpress: {
    fr: 'WordPress',
    en: 'WordPress',
  },
  excel: {
    fr: 'Excel',
    en: 'Excel',
  },
  tech: {
    fr: 'Nouvelles technologies',
    en: 'New technologies',
  },
  career: {
    fr: 'Conseils de carrière',
    en: 'Career advice',
  },
  practices: {
    fr: 'Bonnes pratiques',
    en: 'Best practices',
  },
};

export const DateTag = ({ date }) => {
  const { lang } = useLang();
  return (
    <time
      dateTime={date}
      className="inline-flex items-center gap-2 rounded-full bg-brand-deep px-3.5 py-1.5 text-xs font-semibold text-white"
    >
      <Calendar size={13} />
      {new Date(date + 'T12:00').toLocaleDateString(lang, {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      })}
    </time>
  );
};

export const ReadMore = ({ p: post }) => {
  const { L, T } = useLang();
  return (
    <Link
      to={`/blog/${post.slug}`}
      className="group inline-flex min-h-9 items-center gap-2 border-b border-fg pb-0.5 font-display font-medium hover:border-accent hover:text-accent"
    >
      {L('Lire la suite', 'Read More')}
      <span className="sr-only">
        {' : '}
        {T(post.title)}
      </span>
      <ArrowUpRight size={17} />
    </Link>
  );
};

export const PostTags = ({ p: post }) => {
  const { T } = useLang();
  return (
    <span className="absolute left-4 top-4 flex flex-wrap gap-2">
      <span className="rounded-full border border-white bg-black/45 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
        {T(BLOG_CATEGORIES[post.category]) || post.category}
      </span>
      {post.is_demo && <DemoBadge className="self-center" />}
    </span>
  );
};

export function CourseCard({ course, on }) {
  const { L, T } = useLang();
  const { categories, lessons } = useContent();
  const category = categories.find((category2) => category2.id === course.category_id);
  const lessonCount = lessons.filter((lesson) => lesson.course_id === course.id).length;
  const textColor = on ? 'text-white/85' : 'text-muted';
  return (
    <article className={cx('card relative flex h-full flex-col p-5 pb-0 sm:p-6 sm:pb-0', on && 'on')}>
      <div className="relative">
        <VideoPreview
          image={course.thumbnail}
          video={course.trailer_url}
          title={T(course.title)}
          className="aspect-[1.5]"
        />
        {course.is_demo && <DemoBadge className="absolute right-3 top-3" />}
        {!course.published && (
          <span className="absolute left-3 top-3 rounded-full bg-black/80 px-3 py-1 text-xs text-white">
            {L('Brouillon', 'Draft')}
          </span>
        )}
      </div>
      <p className={cx('mt-5 text-xs font-bold uppercase tracking-wide', textColor)}>
        {category && T(category.title)}
      </p>
      <h3 className="mt-1.5 text-xl font-medium">
        <Link to={`/courses/${course.slug}`} className="hover:underline">
          {T(course.title)}
        </Link>
      </h3>
      <p className={cx('mb-4 mt-2 text-[.92rem] leading-relaxed', textColor)}>{T(course.summary)}</p>
      <div className="mt-auto flex min-h-[66px] items-center pb-1 pr-[170px]">
        <p className={cx('text-sm', textColor)}>
          {course.duration_min ? (
            <span className="flex items-center gap-1.5 whitespace-nowrap">
              <Clock size={14} />
              {formatDuration(course.duration_min)}
            </span>
          ) : null}
          <span className="whitespace-nowrap">
            {lessonCount} {L(lessonCount > 1 ? 'leçons' : 'leçon', lessonCount > 1 ? 'lessons' : 'lesson')}
          </span>
        </p>
      </div>
      <div className="notch notch-br">
        <Button to={`/courses/${course.slug}`} variant={on ? 'white' : 'primary'} className="!min-h-[46px]">
          {L('Rejoindre', 'Join Course')}
          <span className="sr-only">
            {' : '}
            {T(course.title)}
          </span>
        </Button>
      </div>
    </article>
  );
}

export function CategoryCard({ cat, n: n2, on, to, label: label2 }) {
  const { T } = useLang();
  return (
    <article className={cx('card relative flex h-full min-h-[258px] flex-col p-6 sm:p-7', on && 'on')}>
      <div className="notch notch-tr">
        <IconCircle icon={categoryIcon(cat.icon)} className="size-[82px]" size={36} />
      </div>
      <h3 className="max-w-[calc(100%-96px)] text-2xl font-medium">{T(cat.title)}</h3>
      <p
        className={cx('mt-2 max-w-[62%] text-[.92rem] leading-relaxed', on ? 'text-white/90' : 'text-muted')}
      >
        {T(cat.description)}
      </p>
      <div className="mt-auto flex items-end justify-between pt-5">
        <Button to={to} variant={on ? 'white' : 'outline'} arrow>
          {label2}
          <span className="sr-only">
            {' : '}
            {T(cat.title)}
          </span>
        </Button>
        <span
          aria-hidden
          className={cx('font-display text-5xl font-bold', on ? 'text-white/60' : 'text-[var(--ghost)]')}
        >
          {n2}.
        </span>
      </div>
    </article>
  );
}

export function PostCardLarge({ p: post }) {
  const { T } = useLang();
  return (
    <article className="flex h-full flex-col gap-4">
      <div className="relative min-h-[240px] flex-1 overflow-hidden rounded-[26px]">
        <Media src={post.image} alt="" className="absolute inset-0 size-full object-cover" />
        <PostTags p={post} />
      </div>
      <div className="card p-6">
        <DateTag date={post.published_at} />
        <h3 className="mt-3 text-2xl font-medium">{T(post.title)}</h3>
        <p className="mb-4 mt-2 text-muted">{T(post.excerpt)}</p>
        <ReadMore p={post} />
      </div>
    </article>
  );
}

export function PostCard({ p: post }) {
  const { T } = useLang();
  return (
    <article className="grid gap-3 sm:grid-cols-[.9fr_1fr]">
      <div className="relative min-h-[190px] overflow-hidden rounded-[26px]">
        <Media src={post.image} alt="" className="absolute inset-0 size-full object-cover" />
        <PostTags p={post} />
      </div>
      <div className="card p-5">
        <DateTag date={post.published_at} />
        <h3 className="mt-3 text-[1.08rem] font-medium">{T(post.title)}</h3>
        <p className="mb-3 mt-1.5 line-clamp-2 text-sm text-muted">{T(post.excerpt)}</p>
        <ReadMore p={post} />
      </div>
    </article>
  );
}

export function FaqList({ items }) {
  const { T } = useLang();
  return (
    <Accordion.Root type="single" collapsible defaultValue={items[0]?.id} className="grid gap-4">
      {items.map((item) => (
        <Accordion.Item
          key={item.id}
          value={item.id}
          className="group card overflow-hidden !rounded-[24px] transition-colors data-[state=open]:border-transparent data-[state=open]:bg-brand-deep data-[state=open]:text-white"
        >
          <Accordion.Header>
            <Accordion.Trigger className="flex min-h-[58px] w-full items-center justify-between gap-4 px-7 py-3 text-left font-display text-[1.08rem] font-medium">
              {T(item.question)}
              <CirclePlus className="shrink-0 group-data-[state=open]:hidden" size={22} strokeWidth={1.5} />
              <CircleMinus
                className="hidden shrink-0 group-data-[state=open]:block"
                size={22}
                strokeWidth={1.5}
              />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content className="px-7 pb-6 leading-relaxed text-white/90">
            {T(item.answer)}
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}
