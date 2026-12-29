export const cx = (...parts) => parts.filter(Boolean).join(' ');

export const newId = () =>
  Array.from(crypto.getRandomValues(new Uint8Array(12)), (e) => e.toString(16).padStart(2, '0')).join('');

export const normalize = (text) =>
  text
    .replace(/\u00ad/g, '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

export const slugify = (text) =>
  normalize(text)
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 80);

export const youtubeId = (url) =>
  url.match(
    /^https?:\/\/(?:www\.|m\.)?(?:youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{11})/,
  )?.[1] ?? null;

export const safeUrl = (url) =>
  typeof url === 'string' && /^(https?:\/\/|mailto:|tel:|blob:|data:image\/)/i.test(url.trim())
    ? url.trim()
    : '';

export const safeNext = (path) => (path && /^\/(?![/\\])/.test(path) ? path : null);

export const formatDuration = (minutes) =>
  minutes
    ? minutes < 60
      ? `${minutes} min`
      : `${Math.floor(minutes / 60)} h${minutes % 60 ? ' ' + String(minutes % 60).padStart(2, '0') : ''}`
    : '';

export const orderedLessons = (courseId, modules, lessons) =>
  modules.filter((t) => t.course_id === courseId).flatMap((e) => lessons.filter((t) => t.module_id === e.id));

export const courseProgress = (courseId, lessons, progress) => {
  const lessonIds = new Set(lessons.filter((t) => t.course_id === courseId).map((e) => e.id));
  return lessonIds.size
    ? Math.round((progress.filter((e) => lessonIds.has(e.lesson_id)).length / lessonIds.size) * 100)
    : 0;
};
