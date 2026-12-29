import { courseImage, courseVideo } from './courseMedia.js';

export const bi = (fr, en) => ({
  fr,
  en,
});

export const seedSite = [
  {
    id: 'main',
    data: {
      brand: 'KELAFOLIO',
      wordmark: 'ACADEMY',
      hero: {
        line1: bi('Développez vos compétences.', 'Build Your Skills.'),
        line2: bi('Apprenez, pratiquez, évoluez.', 'Learn, Practice and Grow.'),
        subtitle: bi(
          'Des formations pratiques en cybersécurité, développement web, analyse de données, WordPress et Excel. Apprenez de nouvelles compétences et construisez votre avenir professionnel.',
          'Discover practical courses in Cybersecurity, Web Development, Data Analysis, WordPress and Excel. Learn new skills and build your professional future.',
        ),
        image: 'demo:hero.webp',
      },
      profile: {
        name: 'Sarah Ngoya',
        headline: bi("Professionnelle de l'informatique et formatrice", 'IT professional and instructor'),
        short: bi(
          "Je conçois et j'anime des formations pratiques au numérique. Cette plateforme réunit mon parcours, mes projets et mes cours.",
          'I design and teach practical digital courses. This platform brings together my journey, my projects and my lessons.',
        ),
        bio: bi(
          `Je m'appelle Sarah Ngoya. J'ai étudié l'informatique de gestion à la Haute École de Commerce.

J'ai ensuite suivi d'autres formations à Kadea Academy : le développement, la cybersécurité et l'IA générative appliquée à l'entreprise (Generative AI for Business).

Aujourd'hui, je partage ce que j'ai appris à travers des formations gratuites. J'enseigne par la pratique : chaque notion est expliquée avec des mots simples, montrée en vidéo, puis appliquée dans un exercice. Vous avancez à votre rythme et vous revenez sur une leçon autant de fois que nécessaire.

Mon objectif est que vous repartiez avec des compétences utiles dans vos études, votre travail ou vos propres projets.`,
          `My name is Sarah Ngoya. I studied business computing at the Haute École de Commerce.

I then completed further training at Kadea Academy: development, cybersecurity and Generative AI for Business.

Today, I share what I have learned through free courses. I teach through practice: each idea is explained in plain words, shown on video, then applied in an exercise. You learn at your own pace and return to a lesson as often as you need.

My goal is for you to leave with skills you can use in your studies, your job or your own projects.`,
        ),
        photo: 'demo:about.webp',
      },
      skills: [
        {
          group: bi('Cybersécurité', 'Cybersecurity'),
          items: 'Sécurité des comptes, Protection des données, Sécurité des applications',
        },
        {
          group: bi('Développement web Full Stack', 'Full Stack Web Development'),
          items: 'HTML, CSS, JavaScript',
        },
        {
          group: bi('Analyse de données', 'Data Analysis'),
          items: 'SQL, Python, Power BI, Visualisation',
        },
        {
          group: bi('WordPress', 'WordPress'),
          items: 'Thèmes, Extensions, Sécurité',
        },
        {
          group: bi('Microsoft Excel', 'Microsoft Excel'),
          items: 'Formules, Tableaux croisés',
        },
      ],
      experiences: [
        {
          kind: 'training',
          period: '2024 – 2026',
          title: bi('Développement web', 'Web development'),
          org: 'Kadea Academy',
          text: bi(
            'Formation au développement et à la création de sites web.',
            'Training in web development and website creation.',
          ),
        },
        {
          kind: 'teaching',
          period: '2024 – 2026',
          title: bi('Formatrice', 'Instructor'),
          org: 'Kadea Academy',
          text: bi(
            'Développement web, cybersécurité, Excel et WordPress.',
            'Web development, cybersecurity, Excel and WordPress.',
          ),
        },
        {
          kind: 'dev',
          period: '2024',
          title: bi('Développement informatique', 'Software development'),
          org: 'Kadea Academy',
          text: bi('HTML, CSS, JavaScript, React et Vue.js.', 'HTML, CSS, JavaScript, React and Vue.js.'),
        },
        {
          kind: 'education',
          period: '2017 – 2021',
          title: bi('Parcours académique', 'Academic background'),
          org: 'Haute École de Commerce',
          text: bi('Informatique de gestion.', 'Business computing.'),
        },
      ],
      certifications: [
        {
          title: bi(
            'Développement web full stack (Simplon, Bac +2)',
            'Full Stack Web Development (Simplon, Bac +2)',
          ),
          issuer: 'Kadea Academy',
          year: '2024',
          image: 'demo:certificat2.webp',
          url: '',
        },
        {
          title: bi(
            'Administration des infrastructures de sécurité (Simplon, Bac +2)',
            'Security Infrastructure Administration (Simplon, Bac +2)',
          ),
          issuer: 'Kadea Academy',
          year: '2026',
          image: 'demo:certificat1.webp',
          url: '',
        },
      ],
      projects: [
        {
          title: bi('Site web pour E-bourg', 'Website for E-bourg'),
          text: bi(
            "Création d'un site web pour l'événement E-bourg.",
            'Creation of a website for the E-bourg event.',
          ),
          tags: 'Web',
          image: 'demo:laptop.webp',
          url: '',
        },
        {
          title: bi('Analyse de données', 'Data Analysis'),
          text: bi('Analyser les données du fichier.', 'Analysing the data in a file.'),
          tags: 'Data',
          image: 'demo:terminal.webp',
          url: '',
        },
        {
          title: bi('Site web pour E-bourg', 'Website for E-bourg'),
          text: bi(
            "Création d'un site web pour l'événement E-bourg.",
            'Creation of a website for the E-bourg event.',
          ),
          tags: 'WordPress',
          image: 'demo:mobile.webp',
          url: '',
        },
      ],
      contact: {
        email: 'sarahmosky@gmail.com',
        phone: '+243 892 239 178',
        location: 'Kinshasa, République Démocratique du Congo',
      },
      socials: {
        facebook: '',
        x: '',
        // Collez ici le lien complet de chaque page, pas seulement le nom.
        whatsapp: 'https://wa.me/243892239178',
        instagram: '', // exemple : 'https://www.instagram.com/votre-compte'
        telegram: '',
        linkedin: '', // exemple : 'https://www.linkedin.com/in/votre-profil'
        youtube: '', // exemple : 'https://www.youtube.com/@votre-chaine'
      },
      certificates_enabled: false,
      legal: {
        notice: bi(
          `*Modèle à compléter et à faire relire avant la mise en ligne.*

## Éditrice du site
Sarah Ngoya, formatrice, Kinshasa, sarahmosky@gmail.com

## Hébergement
Netlify, Inc., 101 2nd Street, San Francisco, CA 94105, États-Unis

## Indépendance
Cette plateforme est un projet personnel. Kadea Academy est citée uniquement comme élément du parcours de formation et professionnel de son autrice. La plateforme n'est ni éditée, ni approuvée, ni officiellement affiliée à Kadea Academy.`,
          `*Template to complete and have reviewed before launch.*

## Publisher
Sarah Ngoya, instructor, Kinshasa, sarahmosky@gmail.com

## Hosting
Netlify, Inc., 101 2nd Street, San Francisco, CA 94105, USA

## Independence
This platform is a personal project. Kadea Academy is mentioned only as part of its author’s training and professional journey. The platform is not published, endorsed by or officially affiliated with Kadea Academy.`,
        ),
        privacy: bi(
          `*Modèle à compléter et à faire relire avant la mise en ligne.*

## Données enregistrées
- Compte : nom, prénom, adresse e-mail, photo et objectif facultatifs.
- Apprentissage : formations suivies et leçons terminées.
- Contact : les informations saisies dans le formulaire.

## Utilisation
Ces données servent à fournir l'espace d'apprentissage et à répondre aux messages. Elles ne sont ni vendues, ni utilisées à des fins publicitaires.

## Accès
Seules la personne concernée et l'administratrice peuvent consulter les données d'un compte.

## Durée de conservation
[À COMPLÉTER]

## Vos droits
Vous pouvez modifier vos informations ou supprimer votre compte depuis votre espace personnel. Contact : sarahmosky@gmail.com

## Vidéos YouTube
Les vidéos YouTube sont chargées seulement lorsque vous les lancez ou les survolez. YouTube applique alors ses propres règles.`,
          `*Template to complete and have reviewed before launch.*

## Data stored
- Account: name, email address, optional photo and goal.
- Learning: enrolled courses and completed lessons.
- Contact: the information entered in the form.

## Use
This data is used to provide the learning space and answer messages. It is not sold or used for advertising.

## Access
Only the person concerned and the administrator can view account data.

## Retention
[TO COMPLETE]

## Your rights
You can edit your information or delete your account from your personal space. Contact: sarahmosky@gmail.com

## YouTube videos
YouTube videos load only when you play or hover over them. YouTube then applies its own policies.`,
        ),
        terms: bi(
          `*Modèle à compléter et à faire relire avant la mise en ligne.*

## Accès
Les formations sont accessibles gratuitement après la création d'un compte.

## Votre compte
Vous êtes responsable de votre mot de passe et de l'exactitude de vos informations.

## Contenus
Les cours, vidéos et ressources sont réservés à votre apprentissage personnel. Toute rediffusion nécessite un accord écrit.

## Usage responsable
Les notions de cybersécurité sont enseignées dans un but défensif. Ne testez jamais un système sans l'autorisation de son propriétaire.

## Certificats
Aucun certificat n'est délivré tant que cette fonction n'est pas annoncée comme active.`,
          `*Template to complete and have reviewed before launch.*

## Access
Courses are free once you have created an account.

## Your account
You are responsible for your password and for the accuracy of your information.

## Content
Lessons, videos and resources are for your personal learning. Redistribution requires written permission.

## Responsible use
Cybersecurity topics are taught for defence. Never test a system without its owner’s permission.

## Certificates
No certificate is issued until this feature is announced as active.`,
        ),
      },
    },
  },
];

export const seedCategories = [
  {
    id: 'cat-cyber',
    slug: 'cybersecurity',
    icon: 'shield',
    position: 1,
    title: bi('Cyber\u00adsécurité', 'Cyber\u00adsecurity'),
    description: bi(
      'Protéger ses comptes, ses données et ses applications.',
      'Protect accounts, data and applications.',
    ),
  },
  {
    id: 'cat-web',
    slug: 'web-development',
    icon: 'code',
    position: 2,
    title: bi('Développement Web', 'Web Development'),
    description: bi(
      'Créer des sites et applications web modernes.',
      'Build modern websites and web applications.',
    ),
  },
  {
    id: 'cat-excel',
    slug: 'microsoft-excel',
    icon: 'sheet',
    position: 3,
    title: bi('Microsoft Excel', 'Microsoft Excel'),
    description: bi('Calculer, organiser et présenter ses données.', 'Calculate, organise and present data.'),
  },
  {
    id: 'cat-wp',
    slug: 'wordpress',
    icon: 'layout',
    position: 4,
    title: bi('WordPress', 'WordPress'),
    description: bi(
      'Publier et gérer un site sans tout coder.',
      'Publish and manage a site without coding it all.',
    ),
  },
  {
    id: 'cat-data',
    slug: 'data-analysis',
    icon: 'chart',
    position: 5,
    title: bi('Analyse de données', 'Data Analysis'),
    description: bi('Transformer des données en décisions utiles.', 'Turn data into useful decisions.'),
  },
];

export const courseSpecs = [
  {
    id: 'c-cyber',
    slug: 'fondamentaux-cybersecurite',
    cat: 'cat-cyber',
    min: 180,
    level: 'beginner',
    t: ['Les fondamentaux de la cybersécurité', 'Cybersecurity Fundamentals'],
    s: [
      'Reconnaître les menaces courantes et adopter les bons réflexes.',
      'Recognise common threats and build the right habits.',
    ],
    d: [
      'Une première approche concrète de la sécurité numérique : menaces, mots de passe, sauvegardes et réaction en cas d’incident.',
      'A practical introduction to digital security: threats, passwords, backups and incident response.',
    ],
    m: [
      {
        t: ['Comprendre les menaces', 'Understanding threats'],
        l: [
          ['Panorama des risques numériques', 'Overview of digital risks'],
          ['Repérer un message d’hameçonnage', 'Spotting a phishing message'],
        ],
      },
      {
        t: ['Se protéger au quotidien', 'Everyday protection'],
        l: [
          ['Mots de passe et double authentification', 'Passwords and two-factor authentication'],
          ['Mises à jour et sauvegardes', 'Updates and backups'],
          ['Étude de cas : réagir à un incident', 'Case study: responding to an incident'],
        ],
      },
    ],
  },
  {
    id: 'c-web',
    slug: 'developpement-web-full-stack',
    cat: 'cat-web',
    min: 720,
    level: 'beginner',
    t: ['Développement Web Full Stack', 'Full Stack Web Development'],
    s: [
      'De la première page HTML à une application connectée à une base de données.',
      'From your first HTML page to an application connected to a database.',
    ],
    d: [
      'Un parcours complet et progressif : interface, logique, serveur, base de données et mise en ligne, avec un projet à chaque étape.',
      'A complete step-by-step path: interface, logic, server, database and deployment, with a project at each stage.',
    ],
    m: [
      {
        t: ['Bases du web', 'Web basics'],
        l: [
          ['Comment fonctionne le web', 'How the web works'],
          ['Structurer une page en HTML', 'Structuring a page with HTML'],
          ['Mettre en forme avec CSS', 'Styling with CSS'],
          ['Créer une page responsive', 'Building a responsive page'],
          ['Projet : ma page de présentation', 'Project: my introduction page'],
        ],
      },
      {
        t: ['JavaScript', 'JavaScript'],
        l: [
          ['Variables, fonctions et conditions', 'Variables, functions and conditions'],
          ['Manipuler la page', 'Working with the page'],
          ['Récupérer des données', 'Fetching data'],
          ['Projet : liste de tâches', 'Project: to-do list'],
        ],
      },
      {
        t: ['React', 'React'],
        l: [
          ['Composants et propriétés', 'Components and props'],
          ['État et événements', 'State and events'],
          ['Navigation entre les pages', 'Navigating between pages'],
          ['Projet : catalogue interactif', 'Project: interactive catalogue'],
        ],
      },
      {
        t: ['Serveur et base de données', 'Server and database'],
        l: [
          ['Créer une API', 'Creating an API'],
          ['Modéliser une base de données', 'Modelling a database'],
          ['Sécuriser les accès', 'Securing access'],
          ['Projet final : mise en ligne', 'Final project: going live'],
        ],
      },
    ],
  },
  {
    id: 'c-data',
    slug: 'initiation-analyse-de-donnees',
    cat: 'cat-data',
    min: 240,
    level: 'beginner',
    t: ['Initiation à l’analyse de données', 'Introduction to Data Analysis'],
    s: [
      'Nettoyer, explorer et raconter ce que disent les données.',
      'Clean, explore and explain what data says.',
    ],
    d: [
      'Apprenez à poser une bonne question, préparer un jeu de données et présenter une conclusion claire.',
      'Learn to ask a good question, prepare a dataset and present a clear conclusion.',
    ],
    m: [
      {
        t: ['Préparer les données', 'Preparing data'],
        l: [
          ['Poser la bonne question', 'Asking the right question'],
          ['Nettoyer un jeu de données', 'Cleaning a dataset'],
        ],
      },
      {
        t: ['Analyser et présenter', 'Analysing and presenting'],
        l: [
          ['Moyenne, médiane et dispersion', 'Mean, median and spread'],
          ['Choisir le bon graphique', 'Choosing the right chart'],
          ['Projet : un mini rapport', 'Project: a short report'],
        ],
      },
    ],
  },
  {
    id: 'c-wp',
    slug: 'creer-un-site-wordpress',
    cat: 'cat-wp',
    min: 200,
    level: 'beginner',
    t: ['Créer un site avec WordPress', 'Build a Website with WordPress'],
    s: [
      'Installer, personnaliser et publier un site professionnel.',
      'Install, customise and publish a professional website.',
    ],
    d: [
      'Créez un site complet, du choix du thème à la publication, avec de bonnes habitudes de maintenance.',
      'Create a complete site, from choosing a theme to publishing, with good maintenance habits.',
    ],
    m: [
      {
        t: ['Démarrer', 'Getting started'],
        l: [
          ['Découvrir l’interface', 'Exploring the interface'],
          ['Choisir un thème', 'Choosing a theme'],
        ],
      },
      {
        t: ['Construire et publier', 'Building and publishing'],
        l: [
          ['Pages, menus et articles', 'Pages, menus and posts'],
          ['Extensions essentielles', 'Essential plugins'],
          ['Projet : publier son site', 'Project: publishing your site'],
        ],
      },
    ],
  },
  {
    id: 'c-excel',
    slug: 'excel-pratique',
    cat: 'cat-excel',
    min: 150,
    level: 'beginner',
    t: ['Excel pratique, des bases aux tableaux croisés', 'Practical Excel, from Basics to Pivot Tables'],
    s: [
      'Gagner du temps avec les formules et les tableaux croisés.',
      'Save time with formulas and pivot tables.',
    ],
    d: [
      'Des exercices proches du travail réel : budgets, listes, suivis et synthèses.',
      'Exercises close to real work: budgets, lists, trackers and summaries.',
    ],
    m: [
      {
        t: ['Les bases solides', 'Solid basics'],
        l: [
          ['Cellules, formats et tableaux', 'Cells, formats and tables'],
          ['Formules et références', 'Formulas and references'],
        ],
      },
      {
        t: ['Aller plus loin', 'Going further'],
        l: [
          ['Fonctions SI et RECHERCHEX', 'IF and XLOOKUP functions'],
          ['Tableaux croisés dynamiques', 'Pivot tables'],
        ],
      },
    ],
  },
  {
    id: 'c-sec',
    slug: 'securite-des-applications-web',
    cat: 'cat-cyber',
    min: null,
    level: 'intermediate',
    t: ['Sécurité des applications web', 'Web Application Security'],
    s: [
      'Écrire un code plus sûr et corriger les erreurs fréquentes.',
      'Write safer code and fix common mistakes.',
    ],
    d: [
      'Pour les développeurs débutants qui veulent protéger les données et les comptes de leurs utilisateurs.',
      'For junior developers who want to protect their users’ data and accounts.',
    ],
    m: [
      {
        t: ['Protéger une application', 'Protecting an application'],
        l: [
          ['Valider les données reçues', 'Validating input'],
          ['Gérer les droits d’accès', 'Managing access rights'],
          ['Exercice : relire un code vulnérable', 'Exercise: reviewing vulnerable code'],
        ],
      },
    ],
  },
];

export const seedCourses = courseSpecs.map((courseSpec, index) => ({
  id: courseSpec.id,
  slug: courseSpec.slug,
  category_id: courseSpec.cat,
  title: bi(...courseSpec.t),
  summary: bi(...courseSpec.s),
  description: bi(...courseSpec.d),
  level: courseSpec.level,
  duration_min: courseSpec.min,
  thumbnail: courseImage(courseSpec.id),
  trailer_url: courseVideo(courseSpec.id),
  featured: true,
  published: true,
  is_demo: true,
  position: index + 1,
}));

export const seedModules = courseSpecs.flatMap((courseSpec) =>
  courseSpec.m.map((t, index) => ({
    id: `${courseSpec.id}-m${index + 1}`,
    course_id: courseSpec.id,
    title: bi(...t.t),
    position: index + 1,
  })),
);

export const seedLessons = courseSpecs.flatMap((courseSpec) =>
  courseSpec.m.flatMap((t, index) =>
    t.l.map((t, index2) => ({
      id: `${courseSpec.id}-m${index + 1}-l${index2 + 1}`,
      course_id: courseSpec.id,
      module_id: `${courseSpec.id}-m${index + 1}`,
      title: bi(...t),
      duration_min: null,
      position: index2 + 1,
    })),
  ),
);

export const seedLessonContents = seedLessons.map((seedLesson) => ({
  id: seedLesson.id,
  course_id: seedLesson.course_id,
  video_url: courseVideo(seedLesson.course_id),
  body: bi(
    `**Contenu de démonstration.** Remplacez ce texte et la vidéo depuis l'administration.

## Objectif
À la fin de cette leçon, vous saurez expliquer et appliquer : *${seedLesson.title.fr}*.

## Déroulé conseillé
1. Regarder la vidéo.
2. Reproduire la démonstration.
3. Faire l'exercice, puis marquer la leçon comme terminée.`,
    `**Demo content.** Replace this text and the video from the admin area.

## Goal
By the end of this lesson, you will be able to explain and apply: *${seedLesson.title.en}*.

## Suggested steps
1. Watch the video.
2. Reproduce the demonstration.
3. Do the exercise, then mark the lesson as complete.`,
  ),
}));

export const seedResources = [
  {
    id: 'r1',
    course_id: 'c-web',
    title: bi('MDN : documentation du web', 'MDN: web documentation'),
    kind: 'link',
    url: 'https://developer.mozilla.org/',
    position: 1,
  },
  {
    id: 'r2',
    course_id: 'c-web',
    title: bi('Documentation React', 'React documentation'),
    kind: 'link',
    url: 'https://react.dev/',
    position: 2,
  },
  {
    id: 'r3',
    course_id: 'c-sec',
    title: bi('OWASP Top 10', 'OWASP Top 10'),
    kind: 'link',
    url: 'https://owasp.org/www-project-top-ten/',
    position: 1,
  },
  {
    id: 'r4',
    course_id: 'c-wp',
    title: bi('Documentation WordPress', 'WordPress documentation'),
    kind: 'link',
    url: 'https://wordpress.org/documentation/',
    position: 1,
  },
  {
    id: 'r5',
    course_id: 'c-excel',
    title: bi('Aide Microsoft Excel', 'Microsoft Excel help'),
    kind: 'link',
    url: 'https://support.microsoft.com/excel',
    position: 1,
  },
];

export const seedFaqs = [
  [
    ['Qu’est-ce que cette plateforme ?', 'What is this learning platform?'],
    [
      'C’est le portfolio et l’espace de formation en ligne d’une professionnelle de l’informatique. Vous y découvrez son parcours et vous y suivez ses cours.',
      'It is the portfolio and online learning space of an IT professional. You can discover her journey and take her courses here.',
    ],
  ],
  [
    ['Les formations sont-elles gratuites ?', 'Are the courses free?'],
    [
      'Oui. Toutes les formations de la plateforme sont accessibles gratuitement. Il suffit de créer un compte.',
      'Yes. Every course on the platform is free. All you need is an account.',
    ],
  ],
  [
    ['Comment m’inscrire ?', 'How can I register?'],
    [
      'Cliquez sur « S’inscrire », renseignez votre nom, votre adresse e-mail et un mot de passe, puis acceptez les conditions d’utilisation.',
      'Click “Sign Up”, enter your name, email address and a password, then accept the terms of use.',
    ],
  ],
  [
    ['Puis-je accéder aux cours à tout moment ?', 'Can I access courses at any time?'],
    [
      'Oui, une fois connecté, vous avancez à votre rythme et reprenez là où vous vous êtes arrêté.',
      'Yes. Once logged in, you learn at your own pace and pick up where you left off.',
    ],
  ],
  [
    ['Comment choisir une formation ?', 'How do I choose a course?'],
    [
      'Parcourez les cinq catégories, regardez la vidéo de présentation et consultez le programme avant de rejoindre une formation.',
      'Browse the five categories, watch the introduction video and read the syllabus before joining a course.',
    ],
  ],
  [
    ['Puis-je suivre ma progression ?', 'Can I track my learning progress?'],
    [
      'Oui. Votre espace personnel affiche votre progression par formation, par module et par leçon.',
      'Yes. Your personal space shows your progress by course, module and lesson.',
    ],
  ],
  [
    ['Faut-il déjà avoir de l’expérience ?', 'Do I need previous experience?'],
    [
      'Le niveau conseillé est indiqué sur chaque formation. Celles marquées « Débutant » ne demandent aucune expérience.',
      'The recommended level is shown on each course. Those marked “Beginner” require no experience.',
    ],
  ],
  [
    ['Comment contacter la formatrice ?', 'How can I contact the instructor?'],
    [
      'Utilisez le formulaire de la page Contact. Votre message arrive directement dans son espace d’administration.',
      'Use the form on the Contact page. Your message goes straight to her admin area.',
    ],
  ],
].map(([e, t], index) => ({
  id: `f${index + 1}`,
  question: bi(...e),
  answer: bi(...t),
  position: index + 1,
}));

export const seedKb = [
  [
    ['Quels sont les domaines enseignés ?', 'Which subjects are taught?'],
    [
      'Cinq domaines : cybersécurité, développement web, Microsoft Excel, WordPress et analyse de données.',
      'Five subjects: cybersecurity, web development, Microsoft Excel, WordPress and data analysis.',
    ],
    'domaine matière sujet enseigner formation disponible catégorie subject topic taught available course',
  ],
  [
    ['Comment créer un compte ?', 'How do I create an account?'],
    [
      'Cliquez sur « S’inscrire » en haut de la page, remplissez le formulaire et acceptez les conditions. C’est gratuit.',
      'Click “Sign Up” at the top of the page, fill in the form and accept the terms. It is free.',
    ],
    'créer compte inscription inscrire enregistrer create account register sign',
  ],
  [
    ['Comment fonctionne l’espace apprenant ?', 'How does the learner space work?'],
    [
      'Après connexion, vous retrouvez vos formations, vos vidéos, vos ressources et votre progression. Le bouton « Continuer » ouvre la prochaine leçon.',
      'After logging in, you will find your courses, videos, resources and progress. The “Continue” button opens your next lesson.',
    ],
    'espace tableau bord dashboard apprenant learner space fonctionnement',
  ],
  [
    ['Quelles compétences vais-je développer ?', 'Which skills will I develop?'],
    [
      'Des compétences pratiques : chaque parcours combine théorie, démonstrations, exercices, études de cas et projets.',
      'Practical skills: each path combines theory, demonstrations, exercises, case studies and projects.',
    ],
    'compétence apprendre méthode skill learn method',
  ],
  [
    ['Quel est le parcours de la formatrice ?', 'What is the instructor’s background?'],
    [
      'Son parcours, ses compétences et ses projets sont présentés sur les pages « À propos » et « Mon profil ». Kadea Academy fait partie de ce parcours, mais cette plateforme est indépendante.',
      'Her journey, skills and projects are on the “About Me” and “My Profile” pages. Kadea Academy is part of that journey, but this platform is independent.',
    ],
    'parcours expérience formatrice qui kadea background experience instructor who',
  ],
  [
    ['Vais-je recevoir un certificat ?', 'Will I receive a certificate?'],
    [
      'Les certificats ne sont pas encore actifs. Un espace leur est réservé dans votre tableau de bord et sera ouvert plus tard.',
      'Certificates are not active yet. A space is reserved for them in your dashboard and will open later.',
    ],
    'certificat attestation diplôme certificate diploma',
  ],
  [
    ['J’ai oublié mon mot de passe', 'I forgot my password'],
    [
      'Sur la page de connexion, cliquez sur « Mot de passe oublié ? » pour recevoir un lien de réinitialisation.',
      'On the login page, click “Forgot password?” to receive a reset link.',
    ],
    'mot passe oublié connexion password forgot login reset',
  ],
].map(([e, t, n], index) => ({
  id: `k${index + 1}`,
  question: bi(...e),
  answer: bi(...t),
  keywords: n,
  position: index + 1,
}));

export const makePost = (id, slug, category, image, date, title, excerpt, body) => ({
  id,
  slug,
  category,
  image: `demo:${image}.webp`,
  published: true,
  is_demo: true,
  published_at: date,
  title: bi(...title),
  excerpt: bi(...excerpt),
  body: bi(...body),
});

export const seedPosts = [
  makePost(
    'p1',
    'progresser-en-programmation',
    'career',
    'blog1',
    '2026-12-15',
    ['5 habitudes simples pour progresser en programmation', '5 Simple Habits to Improve at Programming'],
    [
      'Des gestes réguliers qui font plus pour vos progrès que de longues sessions isolées.',
      'Small regular actions that help more than long, isolated sessions.',
    ],
    [
      `## 1. Pratiquer un peu, souvent
Trente minutes régulières ancrent mieux les notions qu’une longue séance par mois.

## 2. Refaire sans regarder
Après une démonstration, fermez la vidéo et recommencez de mémoire.

## 3. Lire les messages d’erreur
Ils indiquent souvent le fichier et la ligne à corriger.

## 4. Terminer de petits projets
Un petit projet fini apprend plus qu’un grand projet abandonné.

## 5. Expliquer à quelqu’un
Si vous pouvez l’expliquer simplement, vous l’avez compris.`,
      `## 1. Practise a little, often
Thirty regular minutes beat one long session a month.

## 2. Redo it without looking
After a demo, close the video and start again from memory.

## 3. Read error messages
They often point to the file and line to fix.

## 4. Finish small projects
A small finished project teaches more than a large abandoned one.

## 5. Explain it to someone
If you can explain it simply, you have understood it.`,
    ],
  ),
  makePost(
    'p2',
    'proteger-ses-comptes',
    'cybersecurity',
    'phone',
    '2026-12-10',
    ['Protéger ses comptes en quatre étapes', 'Protect Your Accounts in Four Steps'],
    ['Un plan simple à appliquer dès aujourd’hui.', 'A simple plan you can apply today.'],
    [
      `## Un mot de passe par compte
Si un site est compromis, les autres comptes restent protégés.

## Un gestionnaire de mots de passe
Il crée et retient des mots de passe longs à votre place.

## La double authentification
Commencez par votre boîte e-mail, car elle permet de réinitialiser tous les autres comptes.

## La vigilance face à l’urgence
Un message qui vous presse d’agir mérite une vérification par un autre canal.`,
      `## One password per account
If one site is breached, your other accounts stay safe.

## A password manager
It creates and remembers long passwords for you.

## Two-factor authentication
Start with your mailbox, because it can reset every other account.

## Beware of urgency
A message that rushes you deserves a check through another channel.`,
    ],
  ),
  makePost(
    'p3',
    'choisir-le-bon-graphique',
    'data-analysis',
    'terminal',
    '2026-12-05',
    ['Choisir le bon graphique pour ses données', 'Choosing the Right Chart for Your Data'],
    ['Partez de la question, pas du graphique.', 'Start with the question, not the chart.'],
    [
      `## Comparer
Le graphique en barres reste le plus lisible.

## Montrer une évolution
Utilisez une courbe lorsque l’axe horizontal représente le temps.

## Montrer une relation
Le nuage de points révèle si deux mesures varient ensemble. Il ne prouve pas que l’une cause l’autre.

## Vérifier
Montrez le graphique à quelqu’un. Si la conclusion n’est pas claire en quelques secondes, simplifiez.`,
      `## Compare
A bar chart is still the easiest to read.

## Show change
Use a line when the horizontal axis is time.

## Show a relationship
A scatter plot reveals whether two measures move together. It does not prove one causes the other.

## Check
Show the chart to someone. If the point is not clear in seconds, simplify.`,
    ],
  ),
  makePost(
    'p4',
    'concilier-travail-et-formation',
    'career',
    'blog4',
    '2026-11-28',
    ['Concilier travail et formation en ligne', 'Balancing Work and Online Learning'],
    ['Une organisation réaliste pour tenir dans la durée.', 'A realistic routine you can keep.'],
    [
      `## Fixer un créneau
Un horaire stable demande moins de volonté qu’une décision quotidienne.

## Viser une leçon
Un objectif modeste et atteint entretient la motivation.

## Prévoir l’imprévu
Gardez un créneau de rattrapage chaque semaine.

## Suivre sa progression
Voir le chemin parcouru aide à reprendre après une pause.`,
      `## Pick a time slot
A steady schedule takes less willpower than a daily decision.

## Aim for one lesson
A modest goal you reach keeps you motivated.

## Plan for the unexpected
Keep a catch-up slot each week.

## Track your progress
Seeing how far you have come helps you restart after a break.`,
    ],
  ),
];

// TÉMOIGNAGES : collez le commentaire reçu entre les deux ` `.
// Tant qu'il est vide, le témoignage ne s'affiche pas.
const avis = [
  {
    nom: 'David Iyeli',
    formation: bi('Développement Web Full Stack', 'Full Stack Web Development'),
    commentaire: `Cette formation m'a motivé de me lancer à une nouvelle carrière`,
  },
  {
    nom: 'Nestor Ngalamulume',
    formation: bi('Les fondamentaux de la cybersécurité', 'Cybersecurity Fundamentals'),
    commentaire: `Trés avantageux et j'ai travaillé d'ailleur dans des projets réels `,
  },
  {
    nom: 'Deborah Mayala',
    formation: bi('Excel pratique', 'Practical Excel'),
    commentaire: `j'avais du mal à utiliser les formules en excel mais , à cette formation j'y arrive `,
  },
  {
    nom: 'Christivie Kingamalak',
    formation: bi('Créer un site avec WordPress', 'Build a Website with WordPress'),
    commentaire: `Je peux maintenant créer un site sans coder grace au systeme simples de wordpress`,
  },
  {
    nom: 'Lewis',
    formation: bi('Développement Web Full Stack', 'Full Stack Web Development'),
    commentaire: `j'apprend du jour au jour en presentiel et en ligne`,
  },
];

export const seedTestimonials = avis.map((a, index) => ({
  id: `t${index + 1}`,
  name: a.nom,
  course: a.formation,
  rating: null,
  photo: '',
  is_demo: false,
  published: a.commentaire.trim() !== '',
  position: index + 1,
  quote: bi(a.commentaire.trim(), ''),
}));

export const publicSeed = {
  site: seedSite,
  categories: seedCategories,
  courses: seedCourses,
  modules: seedModules,
  lessons: seedLessons,
  lesson_contents: seedLessonContents,
  resources: seedResources,
  faqs: seedFaqs,
  kb: seedKb,
  posts: seedPosts,
  testimonials: seedTestimonials,
};

export const DEMO_DATE = '2026-12-01T09:00:00.000Z';

export const demoDb = {
  ...publicSeed,
  messages: [],
  profiles: [
    {
      id: 'u-admin',
      first_name: 'Sarah',
      last_name: 'Ngoya',
      email: 'sarahmosky@gmail.com',
      avatar: '',
      goal: 'Former à distance ou en présentiel des professionnels de l’informatique.',
      role: 'admin',
      created_at: DEMO_DATE,
    },
    {
      id: 'u-sarah',
      first_name: 'Apprenante',
      last_name: 'Démo',
      email: 'apprenante@demo.invalid',
      avatar: '',
      goal: 'Construire ma première application web.',
      role: 'learner',
      created_at: DEMO_DATE,
    },
  ],
  enrollments: [
    {
      id: 'e1',
      user_id: 'u-sarah',
      course_id: 'c-web',
      last_lesson_id: null,
      created_at: DEMO_DATE,
    },
  ],
  progress: seedLessons
    .filter((seedLesson) => seedLesson.course_id === 'c-web')
    .slice(0, 6)
    .map((seedLesson, index) => ({
      id: `pr${index}`,
      user_id: 'u-sarah',
      course_id: 'c-web',
      lesson_id: seedLesson.id,
      completed_at: DEMO_DATE,
    })),
};