# My Academy

Portfolio et académie en ligne : site public, espace apprenant et administration, en français et en anglais.
Le détail des fonctionnalités et du design est dans [docs/DOSSIER.md](docs/DOSSIER.md).

## Lancer le projet

Il faut Node.js 22 ou plus récent.

```bash
npm install
npm run dev            # développement
npm run build          # site à héberger, dans dist/
npm run build:preview  # aperçu en un seul fichier HTML, dans dist-preview/
```

Sans configuration, le site démarre en **mode démo** : les données restent dans le navigateur. La page Connexion propose deux comptes fictifs, Sarah (apprenante) et Administratrice.

## Passer en réel avec Supabase

Faites d'abord ces étapes sur un projet de préproduction.

1. Créez un projet Supabase.
2. Dans l'éditeur SQL, exécutez `supabase/schema.sql`, puis `supabase/seed.sql`.
3. Copiez `.env.example` en `.env` et renseignez l'adresse du projet et sa clé **publique**.
4. Dans les réglages d'authentification, ajoutez l'adresse du site et `/reset-password` aux redirections autorisées.
5. Inscrivez-vous sur le site, puis donnez-vous le rôle d'administratrice dans l'éditeur SQL :

```sql
update public.profiles set role = 'admin' where email = 'votre@adresse';
```

Pour régénérer `seed.sql` après une modification de `src/data/seed.js` : `npm run seed:sql`.

## Assistant IA (facultatif)

L'assistant répond par défaut sans IA, à partir de la FAQ et de la base de connaissances. Pour activer l'IA, déployez `supabase/functions/chat`, définissez le secret `ANTHROPIC_API_KEY`, puis mettez `VITE_CHAT_AI=true`. La fonction est publique et facturée à l'usage : ajoutez une limite d'appels avant de l'ouvrir.

## Organisation

| Dossier | Contenu |
| --- | --- |
| `src/pages` | Un fichier par page ; `admin/` pour l'administration |
| `src/components` | Boutons, cartes, en-tête, pied de page, sections d'accueil |
| `src/context` | Langue et thème, compte, contenus, messages |
| `src/lib` | Accès aux données (démo ou Supabase), assistant, utilitaires |
| `src/data/seed.js` | Contenus de démonstration |
| `src/index.css` | Couleurs, polices, styles et animations |
| `supabase` | Base de données, droits d'accès, fonction IA |

## Origine du code

Le code a été reconstitué à partir du fichier d'aperçu compilé. Le comportement est le même, mais les commentaires et certains noms de variables d'origine sont perdus. Le dossier `supabase` ne figurait pas dans l'aperçu : il a été écrit d'après les appels du site.
