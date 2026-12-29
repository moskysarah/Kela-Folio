import { useEffect, useRef, useState } from 'react';
import { Play } from 'lucide-react';
import { useLang } from '../context/LangContext';
import { Media, useMediaUrl } from './ui';
import { cx, youtubeId } from '../lib/utils';

export const embedUrl = (id, params) =>
  `https://www.youtube-nocookie.com/embed/${id}?rel=0&modestbranding=1&playsinline=1&${params}`;

export function VideoPreview({ image, video, title, className }) {
  const { L } = useLang();
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(false); // l'image reste tant que la vidéo n'a pas démarré
  const ref = useRef(0);
  const url = useMediaUrl(video);
  const youtube = youtubeId(video);
  const start = () => {
    clearTimeout(ref.current);
    ref.current = window.setTimeout(() => setPlaying(true), 250);
  };
  const stop = () => {
    clearTimeout(ref.current);
    setPlaying(false);
    setVisible(false);
  };
  useEffect(() => () => clearTimeout(ref.current), []);
  const hasVideo = !!(youtube || url);
  return (
    <div
      className={cx('group/v relative overflow-hidden rounded-2xl bg-soft', className)}
      onPointerEnter={(event) => hasVideo && event.pointerType === 'mouse' && start()}
      onPointerLeave={(event) => event.pointerType === 'mouse' && stop()}
    >
      <Media
        src={image || (youtube ? `https://i.ytimg.com/vi/${youtube}/hqdefault.jpg` : '')}
        alt=""
        className="size-full object-cover transition duration-500 group-hover/v:scale-105"
      />
      {playing &&
        (youtube ? (
          <iframe
            title={title}
            tabIndex={-1}
            className="pointer-events-none absolute inset-0 size-full scale-[1.35]"
            src={embedUrl(youtube, `autoplay=1&mute=1&controls=0&loop=1&playlist=${youtube}`)}
            allow="autoplay"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ) : (
          <video
            src={url}
            autoPlay
            muted
            loop
            playsInline
            onPlaying={() => setVisible(true)}
            onError={stop}
            className={cx(
              'absolute inset-0 size-full object-cover transition-opacity duration-300',
              visible ? 'opacity-100' : 'opacity-0',
            )}
          />
        ))}
      {hasVideo && (
        <button
          type="button"
          aria-pressed={playing}
          aria-label={`${L('Aperçu vidéo', 'Video preview')} : ${title}`}
          onClick={(event) => {
            event.preventDefault();
            playing ? stop() : (clearTimeout(ref.current), setPlaying(true));
          }}
          className={cx(
            'absolute bottom-3 left-3 grid size-11 place-items-center rounded-full bg-brand/90 text-white transition',
            playing && 'opacity-0 focus-visible:opacity-100',
          )}
        >
          <Play size={17} fill="currentColor" />
        </button>
      )}
    </div>
  );
}

export function VideoPlayer({ video, image, title }) {
  const { L } = useLang();
  const [started, setStarted] = useState(false);
  const url = useMediaUrl(video);
  const youtube = youtubeId(video);
  useEffect(() => setStarted(false), [video]);
  const frame = 'relative aspect-video w-full overflow-hidden rounded-[22px] border border-line bg-black';
  return youtube && !started ? (
    <button
      type="button"
      onClick={() => setStarted(true)}
      aria-label={`${L('Lire la vidéo', 'Play video')} : ${title}`}
      className={cx(frame, 'group block')}
    >
      <Media
        src={image || `https://i.ytimg.com/vi/${youtube}/hqdefault.jpg`}
        alt=""
        className="size-full object-cover opacity-80"
      />
      <span className="grad absolute inset-0 m-auto grid size-18 place-items-center rounded-full transition group-hover:scale-110">
        <Play size={26} fill="currentColor" />
      </span>
    </button>
  ) : youtube ? (
    <div className={frame}>
      <iframe
        className="size-full"
        title={title}
        src={embedUrl(youtube, 'autoplay=1')}
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
      />
    </div>
  ) : url ? (
    <div className={frame}>
      <video
        key={url}
        src={url}
        controls
        playsInline
        preload="metadata"
        poster={undefined}
        className="size-full"
        aria-label={title}
      />
    </div>
  ) : (
    <div className={cx(frame, 'grid place-items-center p-6 text-center text-white/70')}>
      {video.startsWith('storage:')
        ? L('Chargement de la vidéo…', 'Loading video…')
        : L('La vidéo sera bientôt disponible.', 'The video will be available soon.')}
    </div>
  );
}