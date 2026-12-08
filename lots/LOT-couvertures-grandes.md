# LOT couvertures-grandes — Des captures qui occupent la carte, des iPhone plus sobres

**Branche :** `feat/descriptions-naturelles`, à `bc99382`.

## Le besoin

L'utilisateur trouve que, sur les cartes des applications, le fond prend trop de place et que les captures sont à peine lisibles (LibLeadIN en particulier). Il n'aime pas non plus le rendu des iPhone : petits, barre d'état tronquée (« 9:4 »), île trop grosse, boutons latéraux. Il veut toujours trois captures par carte, de même taille, entièrement dans la carte.

Décision du lead dev :
- la couverture ne garde qu'une ligne d'en-tête discrète ; le grand titre en serif (« Donner, cocher, partager. », etc.) est retiré, car le nom et une accroche de deux phrases sont déjà affichés sous la carte ;
- les trois captures occupent toute la surface restante ;
- en couverture, l'iPhone devient un cadre fin et sobre : bord sombre fin, coins arrondis, île centrée, sans heure, sans indicateurs, sans boutons latéraux.

## L'état actuel

- `src/components/ProductShowcase.tsx` : `ProductScreenshotCover` rend `.screenshot-cover` > `.screenshot-cover-copy` (`span.eyebrow`, `strong` = `taglineFr/En`, `small` « Captures réelles · Données de démo ») puis `.screenshot-cover-media` (trois `.cover-shot`, dans un `PhoneFrame` en mobile). Les champs `taglineFr` / `taglineEn` des produits ne servent qu'à ce `strong`.
- `src/components/LibOrgaShowcase.tsx` : `LibOrgaCover` suit le même modèle, avec en plus un `span` « Prioriser. Planifier. Avancer. » ; styles `.liborga-cover-copy…` dans `LibOrgaShowcase.css`.
- `src/components/ProductShowcase.css` : `.screenshot-cover` est une grille `42% 58%` ; `.screenshot-cover-media` a `container-type:size` ; positions en cascade calculées avec `--shot-w` (bureau) et `--phone-w` (mobile) ; règles `.phone-frame`, `.phone-screen`, `.phone-status`, `.phone-island`, `.phone-indicators` partagées avec la galerie, et surcharges `.screenshot-cover.is-mobile .cover-shot …`.
- `.product-visual` (dans `src/index.css`, à ne pas modifier) : hauteur 330 px, puis 300/260/270 px selon la largeur, `overflow:hidden`.

## Fichiers autorisés

**Modifier :**
- `src/components/ProductShowcase.tsx`
- `src/components/ProductShowcase.css`
- `src/components/LibOrgaShowcase.tsx`
- `src/components/LibOrgaShowcase.css`

Tout autre fichier : ne pas le toucher, le signaler dans le rapport.

## Spécification

### 1. En-tête de couverture (TSX)

- `ProductScreenshotCover` et `LibOrgaCover` : `.screenshot-cover-copy` ne contient plus que `span.eyebrow` (inchangé) et `small` (« Captures réelles · Données de démo » / « Real screenshots · Demo data »). Retirer le `strong` et, pour LibOrga, le `span` « Prioriser. Planifier. Avancer. ».
- Supprimer les champs `taglineFr` / `taglineEn` du type et des produits, devenus inutiles. Ne rien changer d'autre aux produits ni à la galerie.

### 2. Mise en page de la couverture (CSS)

- `.screenshot-cover` : `display:flex; flex-direction:column; padding:18px 20px;` (plus de grille).
- `.screenshot-cover-copy` : une ligne : `display:flex; flex-direction:row; justify-content:space-between; align-items:center; gap:12px; margin-bottom:14px;` ; `.eyebrow` et `small` à 8 px, `small` sans `margin-top:auto`, sur une seule ligne (`white-space:nowrap`).
- `.screenshot-cover-media` : `flex:1; min-height:0; width:100%; position:relative; container-type:size;`
- Retirer de `ProductShowcase.css` et `LibOrgaShowcase.css` les règles devenues inutiles (`.screenshot-cover-copy strong`, `.liborga-cover-copy strong`, `.liborga-cover-copy>span…`, `small{margin-top:auto…}`, et leurs variantes dans les media queries). Garder les couleurs par produit.

### 3. Captures d'ordinateur

- `.screenshot-cover.is-desktop{--shot-w:min(76cqw,110cqh)}` (capture au ratio 16/10, donc au plus 69 % de la hauteur).
- Garder la cascade actuelle : capture *k* (0, 1, 2) à `left: calc((100cqw - var(--shot-w)) * k / 2)` et `top: calc((100cqh - var(--shot-w) / 1.6) * k / 2)`, `z-index` croissant, bord de 3 px (`#fff` clair, `#3a4160` sombre au lieu de `#22283d`, pour mieux détacher les captures sombres du fond), rayon 8 px, ombre `0 12px 26px #00000033`.

### 4. iPhone de couverture (uniquement sous `.screenshot-cover`, la galerie ne change pas)

- `--phone-w: min(30cqw, 50cqh)`.
- Cadre `.screenshot-cover .phone-frame` : `padding:4px; border-radius:20px; background:#111214; box-shadow:0 0 0 1px #2c2e33 inset, 0 14px 30px #0000002e;` ; `::before` et `::after` : `display:none` (pas de boutons latéraux).
- `.screenshot-cover .phone-screen` : `border-radius:16px`.
- `.screenshot-cover .phone-status` : bande blanche de 12 px (`flex:0 0 12px; height:12px; padding:0`) ; masquer l'heure et les indicateurs (`.phone-status > span{display:none}`) ; `.phone-island` centrée, `top:2px; width:30%; height:8px; border-radius:5px`.
- L'image reste entière (`width:100%; height:auto`, pas de rognage).
- Positions : téléphone *k* à `left: calc((100cqw - var(--phone-w)) * k / 2)`, `top:50%; transform:translateY(-50%)`, même `z-index`. Supprimer les anciennes surcharges `.screenshot-cover.is-mobile .cover-shot …` (padding 2.2 %, rayons 22/18 px, barre d'état 14 px, `scale(.7)`) remplacées par ce qui précède.

### 5. Contrôles

À 1440, 1024 et 375 px de large, dans chaque carte : les trois captures sont entièrement dans `.screenshot-cover-media`, l'en-tête ne chevauche pas les captures, les trois captures d'un même type ont la même taille. Si une contrainte ne tient pas à une largeur, ajuster le second terme de `min()` et le signaler.

## Hors périmètre

- `App.tsx`, `index.css`, contenus, images, galeries (y compris le cadre d'iPhone de la galerie, qui garde heure, indicateurs et boutons).

## Critères d'acceptation

- [ ] Plus de grand titre en serif dans les couvertures ; une ligne d'en-tête discrète.
- [ ] Captures d'ordinateur nettement plus grandes qu'avant (environ 295 px de large au lieu de 259 px à 1440 px), téléphones environ 127 px de large au lieu de 98 px, tous dans la carte.
- [ ] iPhone de couverture sans heure, sans indicateurs, sans boutons latéraux, île petite et centrée.
- [ ] `taglineFr` / `taglineEn` n'existent plus.
- [ ] `npm run build` passe.

## Vérifications à lancer

- `npm run build`
- `grep -rn "taglineFr\|taglineEn" src/` ne renvoie rien.

## Rapport attendu

~~~
## Lot couvertures-grandes — Captures plus grandes, iPhone sobres

### Fichiers modifiés
- chemin — une ligne : ce qui a changé

### Écarts à la spécification
<« Aucun » sinon.>

### Points d'attention pour le lead dev
<« Aucun » sinon.>

### Vérifications
- <commande> : OK / ÉCHEC
~~~
