export const DEMO_ASSETS = import.meta.glob('../assets/demo/*', {
  eager: true,
  import: 'default',
});

export const safeMedia = (src) => (/^(https?:\/\/|blob:|data:(image|video)\/)/i.test(src) ? src : '');

export const resolveMedia = (src) =>
  src.startsWith('demo:')
    ? (DEMO_ASSETS[`../assets/demo/${src.slice(5)}`] ?? '')
    : src.startsWith('storage:')
      ? ''
      : safeMedia(src);
