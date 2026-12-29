# My Academy : dossier du projet

My Academy réunit le portfolio d'une formatrice en informatique et une plateforme de cours gratuits. Le site est bilingue (français et anglais), en thème sombre ou clair, sur ordinateur et mobile.

![Accueil](captures/accueil-sombre.jpg)

## 1. Qui fait quoi

| Rôle | Accès |
| --- | --- |
| Visiteur | Pages publiques, programme des formations, blog, contact, assistant |
| Apprenant | Tout ce qui précède, plus les leçons, les ressources, la progression et son profil |
| Administratrice | Tout, plus la gestion des contenus, des apprenants et des messages |

## 2. Fonctionnalités du site public

- **Accueil** : bannière, cinq domaines, présentation, formations mises en avant, étapes d'inscription, catégories, slogans animés, témoignages défilants, méthode en trois étapes, FAQ, derniers articles, appel à l'inscription.
- **À propos** : biographie et parcours en frise.
- **Mon profil** : compétences, réalisations, certifications avec lien de vérification, expériences.
- **Formations** : recherche sans tenir compte des accents, filtre par catégorie, nombre de résultats.
- **Fiche formation** : vidéo de présentation, description, programme par module, niveau, durée, bouton Rejoindre. Un visiteur est invité à créer un compte, puis revient à la formation.
- **Catégories** : une page pour chacun des cinq domaines.
- **Blog** : recherche, filtre par thème, articles.
- **FAQ, contact, pages légales** : le formulaire de contact comporte un piège contre les robots. Les pages légales sont des modèles à compléter.
- **Assistant** : répond à partir de la base de connaissances, de la FAQ et des formations. Sans réponse, il renvoie vers la page Contact.

![Catalogue des formations](captures/formations.jpg)

![Fiche d'une formation](captures/formation.jpg)

## 3. Compte et espace apprenant

- **Compte** : inscription, connexion, mot de passe oublié, nouveau mot de passe, déconnexion. Le mot de passe demande 8 caractères, une lettre et un chiffre à l'inscription.
- **Tableau de bord** : formation en cours, pourcentage, leçons terminées et restantes.
- **Mes formations** : en cours et terminées.
- **Leçon** : vidéo (YouTube, MP4 ou WebM), cours, ressources, sommaire, leçon précédente ou suivante, marquage « terminée ». Le site reprend à la dernière leçon ouverte.
- **Ressources** : liens et fichiers de toutes les formations suivies.
- **Certificats** : espace prévu mais désactivé. Une fois activé, il affiche les formations terminées ; aucun certificat n'est généré.
- **Mon profil** : photo (2 Mo maximum), nom, objectif, mot de passe, suppression du compte.

![Espace apprenant](captures/espace-apprenant.jpg)

![Page d'une leçon](captures/lecon.jpg)

## 4. Administration

| Écran | Actions |
| --- | --- |
| Tableau de bord | Chiffres clés, rappel des contenus encore marqués « Démo » |
| Formations | Créer, modifier, publier, supprimer ; modules, leçons, vidéos et ressources |
| Catégories | Titre, description, illustration, ordre |
| Apprenants | Recherche, formations suivies, progression |
| Messages | Lire, marquer comme traité, supprimer |
| Articles, témoignages, FAQ | Créer, modifier, supprimer ; publier ou garder en brouillon les articles et témoignages |
| Chatbot | Questions, réponses et mots-clés |
| Profil et site | Nom du site, accueil, biographie, compétences, parcours, certifications, réalisations, contact, réseaux sociaux, pages légales |

Tous les textes se saisissent en français et en anglais. Si l'anglais est vide, le français s'affiche.

![Administration](captures/administration.jpg)

![Édition d'une formation](captures/admin-formation.jpg)

## 5. Design

### Couleurs

| Usage | Sombre | Clair |
| --- | --- | --- |
| Fond | `#040404` | `#f7f5fd` |
| Carte | `#121212` | `#ffffff` |
| Bordure | `#262626` | `#ddd5f0` |
| Texte | `#ffffff` | `#160b30` |
| Texte secondaire | `#a3a3a3` | `#5a5270` |
| Accent | `#8f5cf0` | `#5b1fc4` |
| Fond doux | `#1a1a1a` | `#efeafb` |
| Halo d'en-tête | `#310d91` | `#cdbcf5` |
| Erreur | `#ff8a8a` | `#b3261e` |
| Succès | `#7fe0a8` | `#0f7a43` |

Violets de la marque : `#4d16b9`, `#6630cb` et `#320e94`. Étiquette « Démo » et étoiles : `#f3b95f`.

### Typographie

- **Titres, menus et boutons** : Syne, graisses 500 à 700.
- **Textes** : Mulish.
- **Grand titre** : 2,1 rem sur mobile, 3 rem sur tablette, 3,35 rem sur ordinateur.

### Composants

- **Boutons** : arrondis complets, 48 px de haut, dégradé de `#34118f` à `#6630cb`. Variantes contour, blanche et petite.
- **Cartes** : coins de 26 px, bordure fine, découpe dans l'angle pour le bouton ou l'icône. Sur l'accueil, la deuxième carte est mise en avant en violet.
- **Champs** : 48 px de haut, coins de 16 px.
- **Largeur** : 1 200 px maximum. Points de rupture à 640, 768, 1 024 et 1 280 px.
- **Icônes** : Lucide, trait fin.

### Animations

Apparition au défilement, icônes flottantes, anneaux qui pulsent, flèche qui se dessine, témoignages qui défilent et se mettent en pause au survol. Elles se coupent si l'appareil demande de réduire les animations.

### Accessibilité

Lien « Aller au contenu », contour visible au clavier, libellés pour lecteurs d'écran, messages annoncés, zones tactiles d'environ 40 px ou plus.

![Thème clair](captures/accueil-clair.jpg)

![Version mobile](captures/mobile.jpg)

## 6. Technique

- **Interface** : React 19, React Router, Tailwind CSS 4, Radix UI, Lucide, Vite.
- **Données** : Supabase (base, comptes, fichiers). Sans configuration, un mode démo garde tout dans le navigateur.
- **Base** : 15 tables. Contenus (`site`, `categories`, `courses`, `modules`, `lessons`, `lesson_contents`, `resources`, `faqs`, `kb`, `posts`, `testimonials`) et activité (`profiles`, `enrollments`, `progress`, `messages`).
- **Sécurité** : les droits sont contrôlés par la base. Les vidéos et cours sont lisibles par les inscrits seulement, et un apprenant ne peut pas changer son rôle.

### Adresses

| Adresse | Page |
| --- | --- |
| `/`, `/about`, `/profile`, `/contact`, `/faq` | Pages principales |
| `/courses`, `/courses/:slug`, `/categories/:slug` | Formations |
| `/blog`, `/blog/:slug` | Articles |
| `/legal/notice`, `/legal/privacy`, `/legal/terms` | Pages légales |
| `/login`, `/signup`, `/forgot-password`, `/reset-password` | Compte |
| `/dashboard/:onglet`, `/learn/:slug/:leçon` | Espace apprenant |
| `/admin/:écran/:id` | Administration |

## 7. À faire avant la mise en ligne

- [ ] Compléter les textes entre crochets : nom, biographie, parcours, certifications, réalisations.
- [ ] Remplacer les photos provisoires et vérifier les droits des nouvelles.
- [ ] Remplacer les cours, vidéos, articles et témoignages marqués « Démo ».
- [ ] Compléter les pages légales et les faire relire.
- [ ] Faire relire le code et tester la base sur un projet Supabase de préproduction.
- [ ] Configurer l'envoi des e-mails de confirmation et de réinitialisation.
- [ ] Protéger le formulaire de contact et l'inscription contre les envois massifs.
