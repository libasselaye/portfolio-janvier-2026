# LOT telephones-espaces — Téléphones de couverture espacés et captures non rognées

**Branche :** `feat/descriptions-naturelles`, à `adbb4b9`.

## Le besoin

Sur les cartes Libfuel et LibMedoc, les trois téléphones de la couverture se touchent presque et les captures sont rognées sur les côtés (« endez-vous », « A venir » coupés). L'utilisateur veut un rendu plus sérieux : trois téléphones nettement séparés, alignés, de même taille, avec la capture entière visible dans chaque écran.

## L'état actuel

`src/components/ProductShowcase.css` (règles de couverture mobile, lignes ~19 à 35) :
- `.screenshot-cover.is-mobile{--phone-w:min(32cqw,47cqh)}`
- `.screenshot-cover.is-mobile .cover-shot{position:absolute;width:var(--phone-w);aspect-ratio:9/19;…}` : ce ratio est plus étroit que les captures (780×1430, soit environ 6/11), d'où le rognage.
- `.screenshot-cover.is-mobile .cover-shot img{flex:1;min-height:0;height:auto;object-fit:cover;object-position:top}`
- Positions `cover-shot-1..3` : `left: calc((100cqw - var(--phone-w)) * k / 2)`, `top: calc((100cqh - var(--phone-w) * 19 / 9) / 2)`, téléphone du milieu au premier plan.

## Fichiers autorisés

**Modifier :**
- `src/components/ProductShowcase.css` (uniquement les règles `.screenshot-cover.is-mobile …`)

Tout autre fichier : ne pas le toucher, le signaler dans le rapport.

## Spécification

- `--phone-w: min(28cqw, 46cqh)` (trois téléphones de 28 % laissent deux espaces d'environ 8 % de la largeur entre eux).
- `.screenshot-cover.is-mobile .cover-shot` : retirer `aspect-ratio:9/19` ; garder `position:absolute`, `width:var(--phone-w)`, le padding, le rayon, l'ombre et `box-sizing`. La hauteur du téléphone suit son contenu.
- `.screenshot-cover.is-mobile .cover-shot .phone-screen` : retirer `height:100%` et `min-height:0`.
- `.screenshot-cover.is-mobile .cover-shot img` : `display:block; width:100%; height:auto; object-fit:initial;` (plus de `flex:1` ni de rognage) : la capture entière est visible sous la barre d'état.
- Positions : téléphone *k* (k = 0, 1, 2) à `left: calc((100cqw - var(--phone-w)) * k / 2)`, tous à `top:50%; transform:translateY(-50%)` ; même `z-index` pour les trois (aucun n'en recouvre un autre).
- Les trois téléphones doivent rester entièrement dans `.screenshot-cover-media` à 1440, 1024 et 375 px de large ; si à une largeur la hauteur dépasse, réduire le second terme de `min()` jusqu'à ce que ça tienne, et le signaler.
- Rien d'autre ne change (couvertures bureau, galeries, cadre d'iPhone de la galerie).

## Critères d'acceptation

- [ ] Captures mobiles de couverture non rognées, téléphones séparés par un espace visible, même taille, alignés à la même hauteur.
- [ ] `npm run build` passe.

## Vérifications à lancer

- `npm run build`

## Rapport attendu

~~~
## Lot telephones-espaces — Téléphones espacés

### Fichiers modifiés
- chemin — une ligne : ce qui a changé

### Écarts à la spécification
<« Aucun » sinon.>

### Vérifications
- <commande> : OK / ÉCHEC
~~~
