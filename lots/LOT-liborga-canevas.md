# LOT liborga-canevas — Le canevas remplace le bilan dans les captures de LibOrga

**Branche :** `feat/liborga-canevas`, créée par le lead dev depuis `main` à `8626468`.

## Le besoin

L'utilisateur veut montrer l'écran « Canevas » de LibOrga à la place de l'écran « Bilan ». Le lead dev a déposé `public/projects/liborga/canvas.png` (bureau, 2880×1800, données fictives) et supprimera `bilan.png`.

## L'état actuel

`src/components/LibOrgaShowcase.tsx`, tableau `screens` : troisième entrée `{ file: "bilan", fr: "Le bilan", en: "Review", textFr: "…", textEn: "…" }`. La couverture (`LibOrgaCover`) et la galerie lisent ce tableau.

## Fichiers autorisés

**Modifier :**
- `src/components/LibOrgaShowcase.tsx`

Tout autre fichier : ne pas le toucher, le signaler dans le rapport.

## Spécification

Remplacer la troisième entrée de `screens` par, à la lettre :

`{ file: "canvas", fr: "Le canevas", en: "Canvas", textFr: "Toutes les tâches réparties par projet sur un grand plan de travail ; on les glisse sur la matrice pour les classer.", textEn: "Every task laid out by project on a large board; drag them onto the matrix to sort them." }`

Rien d'autre ne change.

## Critères d'acceptation

- [ ] Plus aucune référence à `bilan` dans `src/components/`.
- [ ] `public/projects/liborga/canvas.png` est référencé et existe.
- [ ] `npm run build` passe.

## Vérifications à lancer

- `npm run build`
- `grep -rn "bilan" src/components/` ne renvoie rien.

## Rapport attendu

~~~
## Lot liborga-canevas

### Fichiers modifiés
- chemin — une ligne : ce qui a changé

### Écarts à la spécification
<« Aucun » sinon.>

### Vérifications
- <commande> : OK / ÉCHEC
~~~
