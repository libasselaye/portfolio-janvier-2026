# LOT fiches-decembre — Mettre à jour six fiches, ajouter trois projets, corriger les liens morts

**Branche :** `feat/projets-decembre-2026`, créée par le lead dev depuis `main` à `59d3986`.

## Le besoin

Depuis la mi-novembre, plusieurs applications du portfolio ont beaucoup évolué (LiBrain a été réécrit, LibOrga a changé d'hébergement, OpenStudio a de nouveaux studios…) et trois nouveaux travaux doivent apparaître. Certains liens « Code source » pointent aussi vers des dépôts GitHub privés : un visiteur tombe sur une page 404.

## L'état actuel

- `src/content/fr.ts` et `src/content/en.ts` : `projects.items` contient 26 fiches (indices 0 à 25), dans le même ordre dans les deux langues. Type `Project` : `title`, `description` (paragraphes séparés par `\n\n`), `tags`, `repo`, `demo`. Un lien absent vaut `"#"`.
- Indices concernés : 0 LibOrga, 1 Libfuel, 4 LiBrain, 19 Knowledge, 20 LibTicket, 21 OpenStudio, 22 LibMedoc (Aminteu).
- `src/content/editorial.ts` : `projectOrder` (ligne 3), `projectCategory` (ligne 6), `featured` (entrée `"4"` pour LiBrain), `allProjects` (« Voir les 26 projets » ligne ~96, « View all 26 projects » ligne ~235).

## Fichiers autorisés

**Modifier :**
- `src/content/fr.ts`
- `src/content/en.ts`
- `src/content/editorial.ts`

Tout autre fichier : ne pas le toucher, le signaler dans le rapport.

## Spécification

Recopier tous les textes ci-dessous à la lettre (apostrophes typographiques `’` et guillemets `« »` compris). Sauf mention contraire, `tags`, `repo` et `demo` sont identiques en FR et en EN. Ne rien changer aux fiches non citées.

### 1. Indice 0 — LibOrga (remplacer `description`, `tags`, `repo`, `demo` ; `title` inchangé)

- FR `description` :
  - § 1 : J’ai développé LibOrga pour organiser les tâches selon leur urgence et leur importance, avec la matrice d’Eisenhower. On peut noter une tâche, la déplacer d’un quadrant à l’autre et retrouver sa journée dans une vue dédiée. Un calendrier, un minuteur de concentration et un bilan hebdomadaire complètent l’application.
  - § 2 : La saisie reconnaît une date ou une priorité dans une phrase, et la photo d’une liste papier, même manuscrite, est lue par un modèle de vision qui propose les tâches à relire. Des notifications push rappellent les créneaux du jour, les tâches à rendre et la revue du dimanche.
  - § 3 : L’application repose sur Next.js et Supabase et s’installe sur mobile comme une PWA. Je l’ai ensuite déplacée de Supabase Cloud et Vercel vers un Supabase auto-hébergé sur mon VPS, avec Docker, une copie des données que l’on peut répéter et un script qui vérifie chaque table.
- EN `description` :
  - § 1 : I built LibOrga to organise tasks by urgency and importance using the Eisenhower matrix. You can capture a task, move it between quadrants and see your day in a dedicated view. The application also includes a calendar, a focus timer and a weekly review.
  - § 2 : Task entry recognises a date or priority in a sentence, and a photo of a paper list, even a handwritten one, is read by a vision model that suggests tasks to review. Push notifications remind you of the day’s time slots, tasks due and the Sunday review.
  - § 3 : The application uses Next.js and Supabase and can be installed on mobile as a PWA. I then moved it from Supabase Cloud and Vercel to a self-hosted Supabase on my VPS, with Docker, a data copy that can be rehearsed and a script that checks every table.
- `tags` : `Next.js 16`, `React 19`, `TypeScript`, `Tailwind CSS v4`, `Supabase`, `PostgreSQL`, `RLS`, `Web Push`, `PWA`, `Docker`
- `repo` : `#` · `demo` : `https://liborga.libasse.tech`

### 2. Indice 1 — Libfuel

Seul `repo` change : `#` (le dépôt est privé).

### 3. Indice 4 — LiBrain (remplacer `title`, `description`, `tags`, `repo`, `demo`)

- FR `title` : `LiBrain — Cockpit personnel` · EN `title` : `LiBrain — Personal cockpit`
- FR `description` :
  - § 1 : LiBrain rassemble dans une seule application mes finances, la facturation de mon activité d’indépendant, mes mails, mon agenda, mes tâches LibOrga et l’état de mon serveur. L’écran « Aujourd’hui » résume les chiffres clés et ce qui reste à traiter, et un brief arrive chaque matin en notification.
  - § 2 : On peut discuter avec LiBrain : il lit ces données et cite ses sources dans chaque réponse. Les mails sont triés toutes les quinze minutes, avec un résumé et une réponse proposée, et les factures se créent en PDF puis partent en brouillon Gmail. L’IA ne produit que des propositions : rien n’est envoyé ni payé sans validation.
  - § 3 : Cette deuxième version remplace la première, construite avec des agents n8n. Elle repose sur Next.js et PostgreSQL, passe par LiteLLM pour choisir le modèle d’IA et s’installe comme une PWA sur Mac, iPad et iPhone. Un serveur MCP permet aussi d’interroger les mêmes données depuis Claude.
- EN `description` :
  - § 1 : LiBrain brings my finances, the invoicing of my freelance activity, my email, calendar, LibOrga tasks and server status together in a single application. The “Today” screen sums up the key figures and what is left to handle, and a brief arrives every morning as a notification.
  - § 2 : You can chat with LiBrain: it reads this data and cites its sources in every answer. Emails are sorted every fifteen minutes, with a summary and a suggested reply, and invoices are generated as PDFs and saved as Gmail drafts. The AI only makes suggestions: nothing is sent or paid without approval.
  - § 3 : This second version replaces the first one, which was built with n8n agents. It uses Next.js and PostgreSQL, goes through LiteLLM to choose the AI model and can be installed as a PWA on Mac, iPad and iPhone. An MCP server also lets me query the same data from Claude.
- `tags` : `Next.js 16`, `React 19`, `TypeScript`, `Tailwind CSS v4`, `PostgreSQL`, `Better Auth`, `LiteLLM`, `Google OAuth`, `Web Push`, `MCP`, `Docker`, `Traefik`
- `repo` : `#` · `demo` : `#`

Dans `editorial.ts`, entrée `featured["4"]` : `fr` devient `Piloter ses finances, ses mails et son agenda depuis un seul écran.`, `en` devient `Run finances, email and calendar from a single screen.`, `tags` devient `["Next.js", "PostgreSQL", "LiteLLM"]`. Ne pas toucher à `name` ni à `kind`.

### 4. Indice 19 — Knowledge

À la fin du § 1 (FR et EN), ajouter une phrase, séparée par une espace :
- FR : `Devoirs et ressources acceptent un fichier de l’ordinateur, un lien ou un document déjà présent dans l’application.`
- EN : `Homework and resources accept a file from the computer, a link or a document already in the application.`

### 5. Indice 20 — LibTicket

À la fin du § 1 (FR et EN), ajouter une phrase, séparée par une espace :
- FR : `Les clients invités disposent des mêmes actions que moi sur les tickets de leur projet, et l’historique garde la date et l’heure exactes de chaque changement.`
- EN : `Invited clients have the same actions as I do on their project’s tickets, and the history keeps the exact date and time of every change.`

### 6. Indice 21 — OpenStudio

La description passe à trois paragraphes : l’actuel § 1, puis le nouveau § 2 ci-dessous, puis l’actuel § 2 (inchangé).
- FR nouveau § 2 : J’y ai ensuite ajouté un studio « Shorts » qui mène une vidéo courte en six étapes, du script au montage exporté, en passant par le découpage en plans, les images clés, les vidéos, la voix et la musique. Un studio audio produit voix et musiques, un mode avatar fait parler un personnage, et des outils permettent de recadrer, prolonger ou retoucher une image ou une vidéo.
- EN nouveau § 2 : I then added a “Shorts” studio that takes a short video through six steps, from script to exported edit, via shot breakdown, keyframes, videos, voice and music. An audio studio produces voices and music, an avatar mode makes a character speak, and tools let you reframe, extend or retouch an image or a video.

### 7. Indice 22 — LibMedoc (Aminteu)

Dans le § 1 (FR et EN), ajouter une phrase après celle qui se termine par « …quand une prise est en retard. » / « …when a dose is late. » :
- FR : `Les rendez-vous et examens ont leur propre onglet, avec leurs rappels, et chacun peut laisser un mot sur une prise.`
- EN : `Appointments and medical tests have their own tab, with reminders, and anyone can leave a note on a dose.`

### 8. Trois nouvelles fiches, à la fin de `projects.items`

Les ajouter après l’indice 25, dans cet ordre (indices 26, 27, 28), à l’identique dans `fr.ts` et `en.ts`.

#### Indice 26 — Veille IA

- FR `title` : `Veille IA quotidienne avec n8n` · EN `title` : `Daily AI news digest with n8n`
- FR `description` :
  - § 1 : Chaque matin à 6 h 30, ce workflow n8n lit l’actualité de l’IA des dernières 24 heures : blogs officiels, notes de version, Reddit, chaînes YouTube et Hacker News. Il écarte les doublons et ce qui a déjà été envoyé, puis classe les sujets selon leur traction.
  - § 2 : Un modèle de langage en tire cinq idées de vidéos courtes, avec un résumé, un verdict « vrai ou hype », deux accroches et un plan de 45 à 60 secondes. Le rapport arrive vers 7 h par mail ou sur Telegram. Chaque source porte une référence que le modèle doit citer, ce qui l’empêche d’inventer un lien.
- EN `description` :
  - § 1 : Every morning at 6:30, this n8n workflow reads the last 24 hours of AI news: official blogs, release notes, Reddit, YouTube channels and Hacker News. It removes duplicates and anything already sent, then ranks topics by traction.
  - § 2 : A language model turns them into five short-video ideas, each with a summary, a “real or hype” verdict, two hooks and a 45 to 60-second outline. The report arrives around 7am by email or on Telegram. Every source carries a reference the model must cite, which stops it from inventing a link.
- `tags` : `n8n`, `Claude API`, `LiteLLM`, `RSS`, `Reddit`, `YouTube`, `Hacker News`, `Telegram`, `Gmail`
- `repo` : `#` · `demo` : `#`

#### Indice 27 — Vidéos courtes

- FR `title` : `Production de vidéos courtes avec HyperFrames` · EN `title` : `Short-form video production with HyperFrames`
- FR `description` :
  - § 1 : Pour mes vidéos sur l’IA, j’ai analysé la structure d’un format de reels qui fonctionne : accroche, rythme, inserts visuels et sous-titres. J’en ai tiré une méthode écrite : formule du reel, modèle de script, style des inserts, règles de sous-titrage et liste de contrôle avant publication.
  - § 2 : J’ai ensuite réalisé une vidéo de présentation d’environ une minute avec HyperFrames, qui transforme des pages HTML animées en vidéo. Le montage peut se poursuivre dans DaVinci Resolve, que je pilote depuis Claude grâce à un serveur MCP.
- EN `description` :
  - § 1 : For my videos about AI, I analysed the structure of a reel format that works: hook, pacing, visual inserts and captions. I turned it into a written method: the reel formula, a script template, the insert style, captioning rules and a pre-publication checklist.
  - § 2 : I then made a presentation video of about one minute with HyperFrames, which renders animated HTML pages to video. Editing can continue in DaVinci Resolve, which I drive from Claude through an MCP server.
- `tags` : `HyperFrames`, `HTML`, `DaVinci Resolve`, `MCP`, `Remotion`, `Montage vidéo`
  - EN `tags` : identiques, sauf `Montage vidéo` → `Video editing`.
- `repo` : `#` · `demo` : `#`

#### Indice 28 — Site de restaurant

- FR `title` : `Site vitrine — Restaurant à emporter` · EN `title` : `Showcase website — Takeaway restaurant`
- FR `description` :
  - § 1 : J’ai réalisé le site d’un petit restaurant de poulet rôti à emporter dans le Var. Tout le contenu, du menu aux horaires, vient d’un seul fichier de configuration : un script Node en génère les pages statiques, le plan du site, l’image de partage et les données structurées lues par Google.
  - § 2 : Le site est publié sur Netlify. J’ai aussi préparé un guide pour la fiche Google et la Search Console, et un générateur de calendrier qui propose trente jours de publications Instagram et TikTok, avec l’idée de tournage, l’accroche et la légende.
- EN `description` :
  - § 1 : I built the website of a small roast-chicken takeaway restaurant in the Var. All the content, from the menu to opening hours, comes from a single configuration file: a Node script generates the static pages, the sitemap, the sharing image and the structured data read by Google.
  - § 2 : The site is published on Netlify. I also wrote a guide for the Google Business profile and Search Console, and a calendar generator that suggests thirty days of Instagram and TikTok posts, with the filming idea, hook and caption.
- `tags` : `HTML`, `CSS`, `Node.js`, `Schema.org`, `SEO local`, `Netlify`
  - EN `tags` : identiques, sauf `SEO local` → `Local SEO`.
- `repo` : `#` · `demo` : `#`

### 9. `editorial.ts` : ordre, catégories, compteurs

- `projectOrder` devient exactement :
  `[4, 0, 21, 19, 20, 22, 1, 2, 23, 3, 26, 27, 28, 24, 25, 7, 6, 8, 9, 10, 11, 12, 5, 13, 14, 15, 16, 17, 18]`
- `projectCategory` : `product` pour `[0, 1, 5, 18, 19, 20, 22, 24, 25, 28]` ; `data` pour `[7, 13, 14, 15, 16, 17, 23]` ; `ai` sinon (donc 26 et 27 sont `ai`).
- `allProjects` : « Voir les 29 projets » et « View all 29 projects ».

## Hors périmètre

- Aucun changement dans `src/App.tsx`, les composants, les styles ou `public/`.
- Ne pas réordonner `projects.items`, ne pas reformuler les fiches non citées.
- Pas de nouvelle entrée dans `featured`.

## Critères d'acceptation

- [ ] `projects.items` compte 29 fiches dans `fr.ts` et dans `en.ts`.
- [ ] Les textes des indices 0, 4, 19, 20, 21, 22, 26, 27, 28 correspondent à la spécification, à la lettre.
- [ ] Plus aucun lien vers `github.com/libasselaye/LibOrga`, `github.com/libasselaye/Libfuel` ni `github.com/libasselaye/librain`, ni vers `72.62.186.157`.
- [ ] `projectOrder` contient les 29 indices, une fois chacun.
- [ ] Plus aucune occurrence de « 26 projets » ni de « 26 projects ».
- [ ] `npm run build` passe.

## Vérifications à lancer

- `npm run build`
- `grep -rn "72.62.186.157\|libasselaye/LibOrga\|libasselaye/Libfuel\|libasselaye/librain\|26 proj" src/` ne renvoie rien.

## Rapport attendu

~~~
## Lot fiches-decembre — Mettre à jour six fiches, ajouter trois projets, corriger les liens morts

### Fichiers créés
- chemin — une ligne : ce qu'il contient

### Fichiers modifiés
- chemin — une ligne : ce qui a changé

### Écarts à la spécification
<Tout point non suivi à la lettre, et pourquoi. « Aucun » sinon.>

### Points d'attention pour le lead dev
<Régression possible, doute, décision prise seul. « Aucun » sinon.>

### Vérifications
- <commande> : OK / ÉCHEC (+ sortie si échec)
~~~
