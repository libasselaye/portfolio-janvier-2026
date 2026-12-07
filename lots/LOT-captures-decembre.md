# LOT captures-decembre — Brancher les nouvelles captures de LiBrain, LibOrga, OpenStudio et LibMedoc

**Branche :** `feat/projets-decembre-2026`, à `f795c68`.

## Le besoin

Le lead dev a déposé de nouvelles captures (données de démonstration) pour quatre applications et retiré les anciennes. Il faut que les galeries et les couvertures du portfolio utilisent ces nouveaux fichiers, avec des légendes qui correspondent à ce que montrent les écrans. LiBrain passe d'une interface sombre à une interface claire.

## L'état actuel

Images présentes dans `public/projects/` (déposées par le lead dev, ne pas les modifier) :
- `librain/` : `today.png`, `finances.png`, `invoices.png` (bureau, 2560×1600, interface claire, fond blanc, accent violet). Les anciens `overview.png`, `emails.png`, `calendar.png` n'existent plus.
- `liborga/` : `today.png`, `matrix.png`, `bilan.png` (bureau, 2880×1800). L'ancien `today-libasse.png` n'existe plus.
- `openstudio/` : `home.png`, `shorts.png`, `video.png` (bureau, 2560×1600). Les anciens `images.png`, `director.png`, `costs.png` n'existent plus.
- `aminteu/` : `today.png`, `appointments.png`, `history.png` (mobile, 780×1430). L'ancien `treatment.png` n'existe plus.

Code :
- `src/components/ProductShowcase.tsx` : objet `products`, entrées `librain` (lignes ~67-80, `tone: "dark"`, écrans `overview`/`emails`/`calendar`), `openstudio` (~115-128, écrans `images`/`director`/`costs`, couverture `["director", "images"]`) et `aminteu` (~131-145, écran `treatment`).
- `src/components/ProductShowcase.css` : couleurs par produit en bas du fichier ; `librain` a des règles sombres (`.screenshot-cover-librain`, `.screenshot-gallery-librain`).
- `src/components/LibOrgaShowcase.tsx` : tableau `screens` (le premier écran a `file: "today-libasse"`) et `LibOrgaCover`, qui référence `today-libasse.png` (ligne ~21).

## Fichiers autorisés

**Modifier :**
- `src/components/ProductShowcase.tsx`
- `src/components/ProductShowcase.css`
- `src/components/LibOrgaShowcase.tsx`

Tout autre fichier : ne pas le toucher, le signaler dans le rapport.

## Spécification

Recopier les textes à la lettre.

### 1. `librain`

- `tone: "light"` (layout reste `desktop`), `cover: ["today", "finances"]`.
- accroche FR : `Un écran pour tout piloter.` · EN : `One screen to run it all.`
- titre FR : `Les chiffres, puis les actions.` · EN : `The figures, then the actions.`
- écrans :
  1. `today` — FR `Aujourd’hui` / EN `Today` — FR : `Trésorerie, sommes à encaisser et opérations à classer, avec l’agenda et l’activité de la nuit.` — EN : `Cash, amounts to collect and transactions to sort, alongside the calendar and overnight activity.`
  2. `finances` — FR `Les finances` / EN `Finances` — FR : `Entrées, sorties et dépenses par catégorie, mois par mois, à partir des relevés importés.` — EN : `Income, spending and expenses by category, month by month, from imported statements.`
  3. `invoices` — FR `Les factures` / EN `Invoices` — FR : `Chaque mois, le temps validé, la facture et le virement sont rapprochés automatiquement.` — EN : `Each month, approved time, the invoice and the payment are matched automatically.`
- CSS : remplacer les deux règles sombres de `librain` par des couleurs claires, sur le modèle des autres produits clairs : `--product-text:#25205a`, fond de couverture et de galerie `#e6e4f7`, `--figure-bg:#d8d5f0`. Les règles par format et par ton (`is-desktop.is-light`) s'appliquent alors automatiquement : n'ajoute aucune règle de mise en page propre à `librain`.

### 2. `openstudio`

- `cover: ["home", "shorts"]`.
- accroche et titre inchangés.
- écrans :
  1. `home` — FR `L’accueil` / EN `Home` — FR : `Un lanceur rassemble les studios : image, vidéo, voix et musique, Shorts, effets caméra et storyboard.` — EN : `A launcher brings the studios together: image, video, voice and music, Shorts, camera effects and storyboard.`
  2. `shorts` — FR `Le studio Shorts` / EN `Shorts studio` — FR : `Une vidéo courte avance en six étapes, du script au montage, ici avec les images clés de chaque plan.` — EN : `A short video moves through six steps, from script to edit, shown here with each shot’s keyframes.`
  3. `video` — FR `La vidéo` / EN `Video` — FR : `Le studio vidéo crée, prolonge ou modifie un clip, et garde chaque prise dans un fil consultable.` — EN : `The video studio creates, extends or edits a clip, and keeps every take in a searchable feed.`

### 3. `aminteu`

- `cover: ["today", "appointments"]`.
- écrans, dans cet ordre :
  1. `today` — FR `La journée` / EN `Today` — FR : `Les médicaments du matin, du midi et du soir, avec l’heure et le nom de la personne qui a coché.` — EN : `Morning, midday and evening medication, with the time and the name of the person who ticked it.`
  2. `appointments` — FR `Les rendez-vous` / EN `Appointments` — FR : `Rendez-vous et examens à venir ou passés ; un rendez-vous annulé reste visible avec son motif.` — EN : `Upcoming and past appointments and tests; a cancelled appointment stays visible with its reason.`
  3. `history` — FR `Le journal` / EN `Log` — FR : `Chaque action est signée et horodatée, y compris les mots laissés sur une prise.` — EN : `Every action is signed and timestamped, including notes left on a dose.`

### 4. `LibOrgaShowcase.tsx`

- Premier écran : `file: "today"` au lieu de `today-libasse`, et sa légende devient FR `La tâche du moment, la suite de la journée et le planning heure par heure.` / EN `The task at hand, the rest of the day and an hour-by-hour plan.`
- `LibOrgaCover` : l'image avant référence `today.png`.
- Le reste du fichier est inchangé.

### 5. Contrôle des images

Chaque fichier référencé par `products` et par `LibOrgaShowcase.tsx` doit exister dans `public/projects/`.

## Hors périmètre

- Ne pas toucher aux autres produits (`libfuel`, `leadin`, `knowledge`, `libticket`), à `App.tsx`, `index.css`, aux contenus ni aux images.
- Pas de nouvelle règle de mise en page.

## Critères d'acceptation

- [ ] Plus aucune référence à `overview`, `emails`, `calendar`, `today-libasse`, `treatment`, ni à `images.png`, `director.png`, `costs.png` d'OpenStudio.
- [ ] `librain` est en `tone: "light"` et n'a plus de couleur sombre dans le CSS.
- [ ] Les 21 fichiers référencés par `products` et les 3 de LibOrga existent.
- [ ] `npm run build` passe.

## Vérifications à lancer

- `npm run build`
- Un script ou une commande qui liste chaque image référencée et vérifie qu'elle existe dans `public/projects/`.

## Rapport attendu

~~~
## Lot captures-decembre — Brancher les nouvelles captures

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
