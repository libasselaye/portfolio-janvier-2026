# LOT cadre-iphone — Afficher LibMedoc et Libfuel dans un cadre d'iPhone, LiBrain sur deux écrans

**Branche :** `feat/projets-decembre-2026`, à `c012294`.

## Le besoin

1. L'utilisateur veut que les applications mobiles LibMedoc (Aminteu) et Libfuel apparaissent « ouvertes sur un iPhone » : chaque capture mobile, dans la couverture de la carte comme dans la galerie de la fenêtre du projet, est présentée dans un cadre de téléphone dessiné en CSS.
2. L'écran Factures de LiBrain est retiré : la galerie de LiBrain n'a plus que deux écrans. Le lead dev a supprimé `public/projects/librain/invoices.png` et remplacera `today.png` et `finances.png` par des versions aux montants floutés (mêmes noms, même format 2560×1600).

## L'état actuel

- `src/components/ProductShowcase.tsx` : objet `products` ; les produits `libfuel` et `aminteu` ont `layout: "mobile"` (captures 780×1430, sans barre d'état). `ProductScreenshotCover` rend les captures de couverture en `<img className="cover-shot cover-shot-N">` directement dans `.screenshot-cover-media`. `ProductShowcase` rend la capture active dans `figure > a > img`. Le produit `librain` a trois écrans : `today`, `finances`, `invoices`.
- `src/components/ProductShowcase.css` : lignes 9-11 (couverture mobile : `.cover-shot` 48 % de large, 300 px de haut, bord blanc 4 px, rayon 18 px, inclinées de −5° et +5°), lignes 32 et 34 (galerie mobile : remplissage 24 px, image de 580 px de haut avec ombre), règles `@media(max-width:600px)` en fin de fichier.

## Fichiers autorisés

**Modifier :**
- `src/components/ProductShowcase.tsx`
- `src/components/ProductShowcase.css`

Tout autre fichier : ne pas le toucher, le signaler dans le rapport.

## Spécification

### 1. Composant de cadre

Dans `ProductShowcase.tsx`, ajouter un petit composant interne (non exporté) :

```tsx
function PhoneFrame({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={`phone-frame${className ? ` ${className}` : ""}`}>
    <div className="phone-screen">
      <div className="phone-status" aria-hidden="true"><span>9:41</span><i className="phone-island" /><span className="phone-indicators" /></div>
      {children}
    </div>
  </div>;
}
```

(Adapter l'import de React si nécessaire pour le type `ReactNode`.)

- Couverture : quand `item.layout === "mobile"`, chaque capture est rendue `<PhoneFrame className={`cover-shot cover-shot-${index + 1}`}><img src=… alt="" loading="lazy" /></PhoneFrame>` au lieu de l'`img` seul. Les classes `cover-shot` et `cover-shot-N` passent donc sur le cadre. En `desktop`, rien ne change.
- Galerie : quand `item.layout === "mobile"`, l'`img` dans `figure > a` est enveloppée dans `<PhoneFrame>…</PhoneFrame>`. En `desktop`, rien ne change.

### 2. Style du cadre (`ProductShowcase.css`)

Un iPhone sobre, en noir graphite, réaliste sans être une copie de photo produit :

- `.phone-frame` : `position:relative`, `background:#16171a`, `padding:7px` (proportionnel : utiliser `padding:2.2%` en couverture si plus juste), `border-radius:38px`, `box-shadow: 0 0 0 1.5px #3a3c42 inset, 0 18px 40px #00000033`. Deux petits boutons latéraux via `::before` (gauche, deux traits de volume) et `::after` (droite, bouton latéral) : `position:absolute`, `width:3px`, couleur `#2a2b30`, rayon 2 px, à l'extérieur du cadre (`left:-3px` / `right:-3px`).
- `.phone-screen` : `position:relative`, `overflow:hidden`, `border-radius:31px`, `background:#fff`, `display:flex`, `flex-direction:column`.
- `.phone-status` : bande de 26 px de haut (en galerie ; proportionnelle en couverture, par exemple 7 % de la largeur via `height` en `cqw` ou valeur fixe adaptée), fond blanc, `display:flex`, `align-items:center`, `justify-content:space-between`, `padding:0 18px`, police système, 11 px, graisse 600, couleur `#111`. Le `span` « 9:41 » à gauche ; `.phone-indicators` à droite dessine en CSS deux petites barres de réseau et une batterie (rectangle arrondi 18×9 px avec bordure 1 px et remplissage). `.phone-island` : pilule noire centrée (`position:absolute`, `left:50%`, `transform:translateX(-50%)`, `top:7px`, 30 % de la largeur de l'écran, hauteur 18 px, rayon 10 px).
- L'`img` à l'intérieur : `display:block`, `width:100%`, `height:auto`, sans bordure, sans rayon, sans ombre propre.

Couverture (`.screenshot-cover.is-mobile`) :
- Les règles `.cover-shot` mobiles actuelles (bord blanc 4 px, rayon 18 px, hauteur 300 px fixe, `object-fit`) ne s'appliquent plus au cadre ; les remplacer : `.screenshot-cover.is-mobile .cover-shot` → `width:46%`, `height:auto`, rayon et ombre du cadre. Le cadre peut dépasser en bas de la carte (la carte a `overflow:hidden`) : c'est voulu, on voit le haut du téléphone.
- Garder les positions et rotations actuelles (`cover-shot-1` à gauche −5°, `cover-shot-2` à droite +5°, plus bas), ajustées si nécessaire pour qu'aucun téléphone ne recouvre le texte de gauche à 1440, 1024 et 375 px de large.
- En couverture, réduire proportionnellement : rayon du cadre ~22 px, écran ~18 px, bande d'état ~14 px de haut avec texte 7 px, île ~12 px de haut.

Galerie (`.screenshot-gallery figure.is-mobile`) :
- Le cadre prend la place de l'image : hauteur visuelle d'environ 600 px (largeur ~300 px, l'image garde son ratio), centré dans `figure > a`. Supprimer l'ombre propre de l'`img` mobile (ligne 34) au profit de celle du cadre.
- Mobile (`max-width:600px`) : largeur du cadre `min(78vw, 300px)`.

### 3. LiBrain sur deux écrans

Dans `products.librain`, supprimer l'écran `invoices` ; `cover` reste `["today", "finances"]`. Ne rien changer d'autre à `librain`.

## Hors périmètre

- Aucun changement pour les produits `desktop`, ni pour `LibOrgaShowcase`, `App.tsx`, `index.css`, les contenus ou les images.

## Critères d'acceptation

- [ ] Sur les cartes Libfuel et LibMedoc, les deux captures apparaissent dans un cadre de téléphone (bezel noir, coins arrondis, barre d'état avec île et heure), sans recouvrir le texte de la carte.
- [ ] Dans la fenêtre de ces projets, la capture active est dans le même cadre, nette, centrée, et change bien avec les onglets.
- [ ] Les cartes et galeries des produits `desktop` sont inchangées.
- [ ] Plus aucune référence à `invoices` dans `ProductShowcase.tsx`.
- [ ] `npm run build` passe.

## Vérifications à lancer

- `npm run build`
- `grep -n "invoices" src/components/ProductShowcase.tsx` ne renvoie rien.

## Rapport attendu

~~~
## Lot cadre-iphone — Cadre d'iPhone et LiBrain sur deux écrans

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
