# LOT couvertures-uniformes — Trois captures de même taille par carte, LibStudio, accroches plus parlantes

**Branche :** `feat/descriptions-naturelles`, à `779fd60`.

## Le besoin

L'utilisateur veut un affichage uniforme quand on fait défiler les projets :

1. Chaque carte d'application mise en avant montre **trois** captures, **entièrement à l'intérieur** de son encart (aujourd'hui deux captures, qui sortent à droite et en bas de la carte et sont tronquées).
2. Les captures d'ordinateur ont **la même taille** sur toutes les cartes ; les captures d'iPhone ont aussi la même taille entre elles.
3. L'application OpenStudio s'appelle désormais **LibStudio** : tout texte visible doit changer.
4. Les phrases sous le nom de chaque carte sont trop courtes : il en faut deux, plus parlantes.

## L'état actuel

- `src/components/ProductShowcase.tsx` : objet `products` (sept produits). Chaque produit a `cover: readonly [string, string]` (deux captures de couverture) et `screens` (trois écrans, sauf `librain` qui n'en a que deux). `ProductScreenshotCover` rend `.screenshot-cover-copy` puis `.screenshot-cover-media` contenant les captures `.cover-shot.cover-shot-N` (en `mobile`, chaque capture est dans un `PhoneFrame`).
- `src/components/ProductShowcase.css` : la couverture est une grille `42% 58%` ; `.product-visual` (dans `src/index.css`) a une hauteur fixe (330 px, puis 300/260/270 px selon les media queries) et `overflow:hidden`. Les règles actuelles des `.cover-shot` (lignes ~7 à 34) placent les captures en partie hors du cadre (`right:-8%`, `right:-16%`, perspective, rotations, `opacity:.48` en sombre).
- `src/components/LibOrgaShowcase.tsx` + `.css` : LibOrga a sa propre couverture `LibOrgaCover` (deux images `.liborga-screen-back` / `.liborga-screen-front`, styles `.liborga-cover-screens img`) et sa propre galerie, avec trois écrans `today`, `matrix`, `bilan`.
- `src/content/editorial.ts` : `featured` (indices 0, 1, 2, 4, 19, 20, 21, 22) donne `name`, `fr`, `en` (la phrase sous le nom de la carte) et `tags`.
- `src/content/fr.ts`, `src/content/en.ts` : la fiche 21 contient « OpenStudio » dans `title` et `description`.
- Images : `public/projects/<dossier>/<écran>.png`. Bureau en 16/10 (2560×1600 ou 2880×1800), mobile en 780×1430. Le lead dev ajoute `public/projects/librain/mails.png` (bureau, 2560×1600) ; s'il n'est pas encore là quand tu travailles, écris quand même le code, il arrivera.

## Fichiers autorisés

**Modifier :**
- `src/components/ProductShowcase.tsx`
- `src/components/ProductShowcase.css`
- `src/components/LibOrgaShowcase.tsx`
- `src/components/LibOrgaShowcase.css`
- `src/content/editorial.ts` (uniquement `featured`)
- `src/content/fr.ts`, `src/content/en.ts` (uniquement la fiche d'indice 21)

Tout autre fichier : ne pas le toucher, le signaler dans le rapport.

## Spécification

### 1. Trois captures par couverture

- Supprimer le champ `cover` des produits : la couverture affiche les trois écrans de `screens`, dans leur ordre (`cover-shot-1`, `-2`, `-3`).
- `librain` : ajouter un troisième écran, après `finances` :
  `{ file: "mails", fr: "Les mails", en: "Email", textFr: "Chaque mail trié arrive avec un résumé et une réponse proposée, à valider avant l’envoi.", textEn: "Each sorted email comes with a summary and a suggested reply, to approve before sending." }`
- `LibOrgaCover` : passe au même système que les autres. Son élément racine prend les classes `product-visual screenshot-cover screenshot-cover-liborga is-desktop is-light` ; garder son texte actuel (accroche, ligne « Prioriser. Planifier. Avancer. », mention « Captures réelles ») ; la zone d'images devient `<div className="screenshot-cover-media" aria-hidden="true">` avec trois `img.cover-shot.cover-shot-N` : `today`, `matrix`, `bilan`. Importer `./ProductShowcase.css` dans `LibOrgaShowcase.tsx`. Dans `LibOrgaShowcase.css`, supprimer les règles devenues inutiles (`.liborga-cover-screens…`, `.liborga-screen-back`, `.liborga-screen-front`) et faire en sorte que la couleur de fond `#e8ece5` et la couleur de texte `#244237` de LibOrga s'appliquent (par exemple via `.screenshot-cover-liborga{--product-text:#244237;background:#e8ece5;color:var(--product-text)}`), sur le modèle des autres produits. La galerie de LibOrga ne change pas.

### 2. Disposition des captures (`ProductShowcase.css`)

Remplacer toutes les règles de position et de taille des `.cover-shot` (bureau clair, bureau sombre, mobile) par un système unique, calculé à partir de la boîte `.screenshot-cover-media`, pour que **les trois captures restent entièrement visibles dans l'encart** et aient **la même taille d'une carte à l'autre** :

- `.screenshot-cover-media` : `position:relative; height:100%; min-width:0; container-type:size;` et plus aucune `transform` (supprimer la perspective).
- **Bureau** (`.screenshot-cover.is-desktop`) — cascade en diagonale :
  - variable `--shot-w: min(74cqw, 96cqh)` (donc une hauteur de capture d'au plus 60 % de la boîte, au ratio 16/10) ;
  - chaque `.cover-shot` : `position:absolute; width:var(--shot-w); height:auto; aspect-ratio:16/10; object-fit:cover; object-position:top left; border-radius:8px; opacity:1; transform:none;` bord de 3 px `#fff` en `is-light`, `#22283d` en `is-dark` ; ombre `0 12px 26px #00000026` ;
  - positions : capture *k* (k = 0, 1, 2) à `left: calc((100cqw - var(--shot-w)) * k / 2)` et `top: calc((100cqh - var(--shot-w) / 1.6) * k / 2)` ; la capture 3 est au-dessus (`z-index` croissant).
- **Mobile** (`.screenshot-cover.is-mobile`) — trois téléphones côte à côte :
  - variable `--phone-w: min(32cqw, 47cqh)` ;
  - chaque cadre `.cover-shot` : `position:absolute; width:var(--phone-w); aspect-ratio:9/19; transform:none;` ; le `.phone-screen` occupe toute la hauteur du cadre et l'`img` remplit l'espace restant sous la barre d'état en `object-fit:cover; object-position:top` (le téléphone a ainsi exactement la même hauteur sur toutes les cartes) ;
  - positions : téléphone *k* à `left: calc((100cqw - var(--phone-w)) * k / 2)`, tous centrés verticalement (`top: calc((100cqh - var(--phone-w) * 19 / 9) / 2)`) ; le téléphone du milieu est au premier plan (`z-index` le plus haut).
  - Garder les réglages réduits actuels du cadre en couverture (rayons, barre d'état 14 px, île, indicateurs).
- Ces règles s'appliquent à toutes les largeurs : vérifier qu'aucune capture ne dépasse de `.screenshot-cover-media` à 1440, 1024 et 375 px de large, ni dans la carte (`.project-card .product-visual`) ni dans l'en-tête de la fenêtre du projet (`.editorial-modal > .product-visual`). Retirer des media queries les anciens réglages de `.cover-shot` qui contrediraient ce système.
- Couleurs par produit, galeries et cadre d'iPhone de la galerie : inchangés.

### 3. Galerie : même taille d'image

Dans la galerie (`ProductShowcase`), une capture de bureau s'affiche en `width:100%; aspect-ratio:16/10; object-fit:cover; object-position:top left`, pour que toutes les captures de bureau aient la même taille d'un projet à l'autre. Les captures mobiles gardent le cadre d'iPhone de 300 px.

### 4. LibStudio

- Dans `products.openstudio`, `name` devient `LibStudio`. La clé `openstudio` et le dossier d'images `public/projects/openstudio/` ne changent pas.
- `featured["21"].name` : `LibStudio`.
- Fiche d'indice 21, en FR et en EN : remplacer chaque « OpenStudio » par « LibStudio » dans `title` et `description`, sans rien changer d'autre.
- Après le lot, `grep -rn "OpenStudio" src/` ne doit plus rien renvoyer.

### 5. Phrases des cartes (`featured`, champs `fr` et `en`)

Recopier à la lettre :

| Indice | FR | EN |
|---|---|---|
| 0 | `Organiser ses tâches avec la matrice d’Eisenhower : urgent ou pas, important ou pas. On sait tout de suite quoi faire en premier.` | `Organise tasks with the Eisenhower matrix: urgent or not, important or not. You know straight away what to do first.` |
| 1 | `Suivre ce que l’on mange, ses calories et son poids. Un aliment s’ajoute en le cherchant, en scannant son code-barres ou en photo.` | `Track what you eat, your calories and your weight. Add a food by searching for it, scanning its barcode or taking a photo.` |
| 2 | `Trouver des prospects et leur écrire un message personnalisé. Chaque mail est relu avant de partir, et le suivi se fait sur un tableau de bord.` | `Find prospects and write each of them a personalised message. Every email is reviewed before it goes out, and follow-up happens on a dashboard.` |
| 4 | `Ses finances, ses factures, ses mails et son agenda dans une seule application. On lui pose des questions, et rien ne part sans validation.` | `Finances, invoices, email and calendar in a single app. You can ask it questions, and nothing goes out without approval.` |
| 19 | `Suivre les cours particuliers, les devoirs et les progrès de chaque élève. Les familles y trouvent aussi un professeur par matière, tarif et avis.` | `Follow private lessons, homework and each student’s progress. Families can also find a teacher by subject, price and reviews.` |
| 20 | `Suivre les demandes de ses clients sur un tableau, de « Nouveau » à « Terminé ». Le client signale un bug avec un simple lien, sans mot de passe.` | `Track client requests on a board, from “New” to “Done”. Clients report a bug through a simple link, with no password.` |
| 21 | `Mon propre Higgsfield : créer images, vidéos, voix et musiques avec les meilleurs modèles d’IA. Le prix s’affiche avant chaque génération.` | `My own Higgsfield: create images, videos, voices and music with the best AI models. The price is shown before every generation.` |
| 22 | `Suivre en famille les médicaments, l’oxygène et les rendez-vous d’un proche. Quand quelqu’un coche une prise, tout le monde le voit aussitôt.` | `Track a relative’s medication, oxygen and appointments as a family. When someone ticks a dose, everyone sees it straight away.` |

## Hors périmètre

- Ne pas toucher à `App.tsx`, `index.css`, aux autres fiches, aux images, ni à la galerie de LibOrga.
- Pas de nouvelle dépendance.

## Critères d'acceptation

- [ ] Chaque carte mise en avant (8) affiche trois captures, toutes entièrement dans l'encart, aux trois largeurs, et dans l'en-tête de la fenêtre du projet.
- [ ] Toutes les captures de bureau des couvertures ont la même largeur calculée d'une carte à l'autre ; idem pour les trois téléphones de Libfuel et de LibMedoc.
- [ ] Plus de champ `cover`, plus de perspective, de rotation ni d'opacité réduite sur les couvertures.
- [ ] `grep -rn "OpenStudio" src/` ne renvoie rien ; la carte et la fenêtre affichent « LibStudio ».
- [ ] Les phrases des huit cartes correspondent au tableau, à la lettre.
- [ ] `npm run build` passe.

## Vérifications à lancer

- `npm run build`
- `grep -rn "OpenStudio" src/`
- Un script qui vérifie que chaque fichier image référencé par `products` et `LibOrgaShowcase.tsx` existe (seul `librain/mails.png` peut manquer, à signaler).

## Rapport attendu

~~~
## Lot couvertures-uniformes — Trois captures de même taille, LibStudio, accroches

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
