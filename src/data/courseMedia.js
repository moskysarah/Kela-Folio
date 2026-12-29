// Image et vidéo de chaque carte de formation.
// 1. Mettez vos fichiers dans src/assets/demo/
// 2. Écrivez ici leur nom exact, avec l'extension (.webp, .jpg, .png / .mp4, .webm)
// L'image reste affichée. La vidéo se lance quand on passe le curseur dessus.
// Pas encore de vidéo ? Laissez video: '' et l'image reste seule.

export const courseMedia = {
  // Les fondamentaux de la cybersécurité
  'c-cyber': { image: 'team.webp', video: 'cyber.mp4' },

  // Développement Web Full Stack
  'c-web': { image: 'code.webp', video: 'dev.mp4' },

  // Initiation à l'analyse de données
  'c-data': { image: 'terminal.webp', video: 'dev.mp4' },

  // Créer un site avec WordPress
  'c-wp': { image: 'laptop.webp', video: 'wordpress.mp4' },

  // Excel pratique, des bases aux tableaux croisés
  'c-excel': { image: 'mobile.webp', video: 'wordpress.mp4' },

  // Sécurité des applications web
  'c-sec': { image: 'team.webp', video: 'cyber.mp4' },
};

const link = (name) => (!name ? '' : /^https?:\/\//.test(name) ? name : `demo:${name}`);
export const courseImage = (id) => link(courseMedia[id]?.image);
export const courseVideo = (id) => link(courseMedia[id]?.video);