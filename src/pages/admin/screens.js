import { emptyBi, label } from './fields';
import { CATEGORY_ICONS } from '../../components/icons';
import { BLOG_CATEGORIES } from '../../components/cards';

export const demoField = {
  key: 'is_demo',
  type: 'bool',
  label: label('Contenu de démonstration', 'Demo content'),
  hint: label(
    'Affiche l’étiquette « Démo ». Décochez pour un contenu réel.',
    'Shows the “Demo” tag. Untick for real content.',
  ),
};

export const publishedField = {
  key: 'published',
  type: 'bool',
  label: label('Publié', 'Published'),
};

export const positionField = {
  key: 'position',
  type: 'number',
  label: label('Ordre d’affichage', 'Display order'),
};

export const slugField = {
  key: 'slug',
  type: 'text',
  label: label('Adresse de la page', 'Page address'),
  hint: label('Laissez vide pour la créer à partir du titre.', 'Leave empty to create it from the title.'),
};

export const itemName = (key) => (t) => {
  const n = t[key];
  return typeof n == 'string' ? n : (n?.fr ?? '');
};

export const courseFields = (categories) => [
  {
    key: 'title',
    type: 'bi',
    label: label('Titre', 'Title'),
    required: true,
  },
  slugField,
  {
    key: 'category_id',
    type: 'select',
    label: label('Catégorie', 'Category'),
    required: true,
    options: categories.map((e) => ({
      value: e.id,
      label: e.title,
    })),
  },
  {
    key: 'summary',
    type: 'biarea',
    label: label('Courte description', 'Short description'),
    required: true,
  },
  {
    key: 'description',
    type: 'bimd',
    label: label('Description complète', 'Full description'),
  },
  {
    key: 'level',
    type: 'select',
    label: label('Niveau', 'Level'),
    options: [
      {
        value: 'beginner',
        label: label('Débutant', 'Beginner'),
      },
      {
        value: 'intermediate',
        label: label('Intermédiaire', 'Intermediate'),
      },
      {
        value: 'advanced',
        label: label('Avancé', 'Advanced'),
      },
    ],
  },
  {
    key: 'duration_min',
    type: 'number',
    label: label('Durée en minutes (facultatif)', 'Duration in minutes (optional)'),
  },
  {
    key: 'thumbnail',
    type: 'image',
    label: label('Miniature', 'Thumbnail'),
  },
  {
    key: 'trailer_url',
    type: 'video',
    label: label('Vidéo de présentation', 'Introduction video'),
  },
  {
    key: 'featured',
    type: 'bool',
    label: label('Afficher sur la page d’accueil', 'Show on the home page'),
  },
  publishedField,
  demoField,
  positionField,
];

export const blankCourse = (categoryId, position) => ({
  slug: '',
  category_id: categoryId,
  title: emptyBi(),
  summary: emptyBi(),
  description: emptyBi(),
  level: 'beginner',
  duration_min: null,
  thumbnail: '',
  trailer_url: '',
  featured: true,
  published: false,
  is_demo: false,
  position,
});

export const lessonFields = [
  {
    key: 'title',
    type: 'bi',
    label: label('Titre de la leçon', 'Lesson title'),
    required: true,
  },
  {
    key: 'video_url',
    type: 'video',
    label: label('Vidéo pédagogique', 'Teaching video'),
    hint: label(
      'Lien YouTube, ou fichier MP4 / WebM. Un fichier envoyé reste réservé aux inscrits ; une vidéo YouTube suit les réglages de YouTube.',
      'YouTube link, or MP4 / WebM file. An uploaded file stays reserved for enrolled learners; a YouTube video follows YouTube’s settings.',
    ),
  },
  {
    key: 'body',
    type: 'bimd',
    label: label('Cours et exercices', 'Lesson and exercises'),
  },
  {
    key: 'duration_min',
    type: 'number',
    label: label('Durée en minutes (facultatif)', 'Duration in minutes (optional)'),
  },
  positionField,
];

export const moduleFields = [
  {
    key: 'title',
    type: 'bi',
    label: label('Titre du module', 'Module title'),
    required: true,
  },
  positionField,
];

export const resourceFields = [
  {
    key: 'title',
    type: 'bi',
    label: label('Titre', 'Title'),
    required: true,
  },
  {
    key: 'kind',
    type: 'select',
    label: label('Type', 'Type'),
    options: ['link', 'pdf', 'xlsx', 'zip', 'code'].map((e) => ({
      value: e,
      label: label(e === 'link' ? 'Lien' : e.toUpperCase(), e === 'link' ? 'Link' : e.toUpperCase()),
    })),
  },
  {
    key: 'url',
    type: 'file',
    label: label('Lien ou fichier', 'Link or file'),
    required: true,
  },
  positionField,
];

export const SCREENS = {
  categories: {
    table: 'categories',
    title: label('Catégories', 'Categories'),
    add: label('Ajouter une catégorie', 'Add a category'),
    label: 'title',
    blank: (e) => ({
      slug: '',
      title: emptyBi(),
      description: emptyBi(),
      icon: 'book',
      position: e,
    }),
    fields: [
      {
        key: 'title',
        type: 'bi',
        label: label('Titre', 'Title'),
        required: true,
      },
      slugField,
      {
        key: 'description',
        type: 'biarea',
        label: label('Description', 'Description'),
      },
      {
        key: 'icon',
        type: 'select',
        label: label('Illustration', 'Illustration'),
        options: Object.keys(CATEGORY_ICONS).map((e) => ({
          value: e,
          label: {
            shield: label('Bouclier', 'Shield'),
            code: label('Code', 'Code'),
            sheet: label('Tableau', 'Table'),
            layout: label('Mise en page', 'Layout'),
            chart: label('Graphique', 'Chart'),
            book: label('Livre', 'Book'),
          }[e],
        })),
      },
      positionField,
    ],
  },
  posts: {
    table: 'posts',
    title: label('Articles', 'Articles'),
    add: label('Écrire un article', 'Write an article'),
    label: 'title',
    blank: () => ({
      slug: '',
      title: emptyBi(),
      excerpt: emptyBi(),
      body: emptyBi(),
      category: 'tech',
      image: '',
      published: false,
      is_demo: false,
      published_at: new Date().toISOString().slice(0, 10),
    }),
    fields: [
      {
        key: 'title',
        type: 'bi',
        label: label('Titre', 'Title'),
        required: true,
      },
      slugField,
      {
        key: 'category',
        type: 'select',
        label: label('Catégorie', 'Category'),
        options: Object.entries(BLOG_CATEGORIES).map(([e, t]) => ({
          value: e,
          label: t,
        })),
      },
      {
        key: 'published_at',
        type: 'date',
        label: label('Date', 'Date'),
        required: true,
      },
      {
        key: 'image',
        type: 'image',
        label: label('Image', 'Image'),
      },
      {
        key: 'excerpt',
        type: 'biarea',
        label: label('Courte description', 'Short description'),
        required: true,
      },
      {
        key: 'body',
        type: 'bimd',
        label: label('Article', 'Article'),
        required: true,
      },
      publishedField,
      demoField,
    ],
  },
  testimonials: {
    table: 'testimonials',
    title: label('Témoignages', 'Testimonials'),
    add: label('Ajouter un témoignage', 'Add a testimonial'),
    label: 'name',
    note: label(
      'Publiez uniquement des avis réels, avec l’accord de l’apprenant pour son nom et sa photo.',
      'Only publish real reviews, with the learner’s consent for their name and photo.',
    ),
    blank: (e) => ({
      name: '',
      course: emptyBi(),
      quote: emptyBi(),
      rating: null,
      photo: '',
      is_demo: false,
      published: false,
      position: e,
    }),
    fields: [
      {
        key: 'name',
        type: 'text',
        label: label('Nom', 'Name'),
        required: true,
      },
      {
        key: 'course',
        type: 'bi',
        label: label('Formation suivie', 'Course taken'),
        required: true,
      },
      {
        key: 'quote',
        type: 'biarea',
        label: label('Témoignage', 'Testimonial'),
        required: true,
      },
      {
        key: 'rating',
        type: 'number',
        label: label('Note sur 5 (facultatif)', 'Rating out of 5 (optional)'),
      },
      {
        key: 'photo',
        type: 'image',
        label: label('Photo', 'Photo'),
      },
      publishedField,
      demoField,
      positionField,
    ],
  },
  faq: {
    table: 'faqs',
    title: label('FAQ', 'FAQ'),
    add: label('Ajouter une question', 'Add a question'),
    label: 'question',
    blank: (e) => ({
      question: emptyBi(),
      answer: emptyBi(),
      position: e,
    }),
    fields: [
      {
        key: 'question',
        type: 'bi',
        label: label('Question', 'Question'),
        required: true,
      },
      {
        key: 'answer',
        type: 'biarea',
        label: label('Réponse', 'Answer'),
        required: true,
      },
      positionField,
    ],
  },
  chatbot: {
    table: 'kb',
    title: label('Base de connaissances du chatbot', 'Chatbot knowledge base'),
    add: label('Ajouter une réponse', 'Add an answer'),
    label: 'question',
    note: label(
      'L’assistant utilise aussi la FAQ, les catégories et les formations publiées. Ces réponses sont publiques.',
      'The assistant also uses the FAQ, categories and published courses. These answers are public.',
    ),
    blank: (e) => ({
      question: emptyBi(),
      answer: emptyBi(),
      keywords: '',
      position: e,
    }),
    fields: [
      {
        key: 'question',
        type: 'bi',
        label: label('Question', 'Question'),
        required: true,
      },
      {
        key: 'answer',
        type: 'biarea',
        label: label('Réponse', 'Answer'),
        required: true,
      },
      {
        key: 'keywords',
        type: 'text',
        label: label('Mots-clés', 'Keywords'),
        hint: label(
          'Mots que les visiteurs peuvent employer, séparés par des espaces.',
          'Words visitors may use, separated by spaces.',
        ),
      },
      positionField,
    ],
  },
};

export const field = (key, fr, en, type = 'text') => ({
  key,
  type,
  label: label(fr, en),
});

export const siteFields = [
  field('brand', 'Nom de la plateforme', 'Platform name'),
  field('wordmark', 'Grand mot du pied de page', 'Large footer word'),
  {
    key: 'hero',
    type: 'group',
    label: label('Accueil', 'Home'),
    fields: [
      field('line1', 'Titre, ligne 1', 'Title, line 1', 'bi'),
      field('line2', 'Titre, ligne 2', 'Title, line 2', 'bi'),
      field('subtitle', 'Sous-titre', 'Subtitle', 'biarea'),
      {
        ...field('image', 'Photo principale', 'Main photo', 'image'),
        hint: label(
          'Idéal : portrait détouré, fond transparent (PNG ou WebP).',
          'Best: cut-out portrait with transparent background (PNG or WebP).',
        ),
      },
    ],
  },
  {
    key: 'profile',
    type: 'group',
    label: label('Mon profil', 'My profile'),
    fields: [
      field('name', 'Nom', 'Name'),
      field('headline', 'Métier', 'Headline', 'bi'),
      field('short', 'Présentation courte', 'Short introduction', 'biarea'),
      field('bio', 'Biographie', 'Biography', 'bimd'),
      field('photo', 'Portrait', 'Portrait', 'image'),
    ],
  },
  {
    key: 'skills',
    type: 'list',
    label: label('Compétences', 'Skills'),
    name: itemName('group'),
    blank: () => ({
      group: emptyBi(),
      items: '',
    }),
    fields: [
      field('group', 'Domaine', 'Field', 'bi'),
      field('items', 'Compétences, séparées par des virgules', 'Skills, separated by commas'),
    ],
  },
  {
    key: 'experiences',
    type: 'list',
    label: label('Parcours et expériences', 'Journey and experience'),
    name: itemName('title'),
    blank: () => ({
      kind: 'teaching',
      period: '',
      title: emptyBi(),
      org: '',
      text: emptyBi(),
    }),
    fields: [
      {
        ...field('kind', 'Type', 'Type', 'select'),
        options: [
          {
            value: 'training',
            label: label('Formation', 'Training'),
          },
          {
            value: 'teaching',
            label: label('Enseignement', 'Teaching'),
          },
          {
            value: 'dev',
            label: label('Développement', 'Development'),
          },
          {
            value: 'education',
            label: label('Études', 'Education'),
          },
        ],
      },
      field('title', 'Titre', 'Title', 'bi'),
      field('org', 'Organisation', 'Organisation'),
      field('period', 'Période', 'Period'),
      field('text', 'Description', 'Description', 'biarea'),
    ],
  },
  {
    key: 'certifications',
    type: 'list',
    label: label('Certifications', 'Certifications'),
    name: itemName('title'),
    blank: () => ({
      title: emptyBi(),
      issuer: '',
      year: '',
      image: '',
      url: '',
    }),
    fields: [
      field('title', 'Nom', 'Name', 'bi'),
      field('issuer', 'Organisme', 'Issuer'),
      field('year', 'Année', 'Year'),
      field('image', 'Image', 'Image', 'image'),
      field('url', 'Lien de vérification', 'Verification link'),
    ],
  },
  {
    key: 'projects',
    type: 'list',
    label: label('Réalisations', 'Projects'),
    name: itemName('title'),
    blank: () => ({
      title: emptyBi(),
      text: emptyBi(),
      tags: '',
      image: '',
      url: '',
    }),
    fields: [
      field('title', 'Titre', 'Title', 'bi'),
      field('text', 'Description', 'Description', 'biarea'),
      field('tags', 'Domaine', 'Field'),
      field('image', 'Image', 'Image', 'image'),
      field('url', 'Lien', 'Link'),
    ],
  },
  {
    key: 'contact',
    type: 'group',
    label: label('Contact public', 'Public contact'),
    fields: [
      field('email', 'E-mail', 'Email'),
      field('phone', 'Téléphone', 'Phone'),
      field('location', 'Ville, pays', 'City, country'),
    ],
  },
  {
    key: 'socials',
    type: 'group',
    label: label('Réseaux sociaux (liens complets)', 'Social media (full links)'),
    fields: ['facebook', 'x', 'whatsapp', 'telegram', 'linkedin', 'youtube'].map((e) =>
      field(e, e[0].toUpperCase() + e.slice(1), e[0].toUpperCase() + e.slice(1)),
    ),
  },
  {
    ...field('certificates_enabled', 'Activer l’espace certificats', 'Enable the certificates space', 'bool'),
    hint: label(
      'À activer seulement lorsque vous délivrez réellement des certificats.',
      'Enable only once you actually issue certificates.',
    ),
  },
  {
    key: 'legal',
    type: 'group',
    label: label('Pages légales', 'Legal pages'),
    fields: [
      field('notice', 'Mentions légales', 'Legal notice', 'bimd'),
      field('privacy', 'Confidentialité', 'Privacy', 'bimd'),
      field('terms', 'Conditions d’utilisation', 'Terms', 'bimd'),
    ],
  },
];
