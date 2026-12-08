# LOT iphone-tuiles — Écrans iPhone présentés en tuiles colorées, façon galerie d'apps

**Branche :** `feat/descriptions-naturelles`, à `d1ae777`.

## Le besoin

L'utilisateur veut que les captures iPhone (Libfuel et LibMedoc) soient présentées comme dans les galeries d'applications iOS de référence (type Mobbin) :

- pas de coque noire : l'écran est posé dans une **tuile aux coins très arrondis**, dont le fond est un **dégradé coloré** aux couleurs de l'application, qui forme un cadre d'environ 6 % autour de l'écran ;
- l'**écran** a de grands coins arrondis, un fond blanc, une **vraie barre d'état iOS** en haut (« 9:41 » à gauche ; réseau, Wi-Fi et batterie à droite), **sans île ni encoche**, et l'**indicateur d'accueil** (petite barre noire arrondie) en bas ;
- la capture est entière, sans rognage ;
- une ombre douce sous la tuile.

Ce rendu remplace le cadre actuel partout : dans les couvertures des cartes et dans la galerie de la fenêtre du projet.

## L'état actuel

- `src/components/ProductShowcase.tsx` : composant interne `PhoneFrame` (`div.phone-frame` > `div.phone-screen` > `div.phone-status` [`span` 9:41, `i.phone-island`, `span.phone-indicators`] puis l'image). Utilisé en couverture (`className="cover-shot cover-shot-N"`) et dans la galerie (`figure.is-mobile`).
- `src/components/ProductShowcase.css` : règles `.phone-frame`, `::before/::after` (boutons), `.phone-screen`, `.phone-status`, `.phone-island`, `.phone-indicators` (lignes ~7 à 17), surcharges de couverture `.screenshot-cover .phone-…` (lignes ~25 à 30), positions `.screenshot-cover.is-mobile …` (lignes ~31 à 36, `--phone-w:min(30cqw,50cqh)`), galerie `.screenshot-gallery figure.is-mobile .phone-frame{width:min(300px,100%)}` et `.phone-screen{border-radius:31px}` (lignes ~52-53), plus la media query mobile (`min(78vw,300px)`).
- Couleurs produit : `libfuel` texte `#4a1d08`, fond `#f6ece4` ; `aminteu` texte `#0b454b`, fond `#e3efef`.
- Captures mobiles : 780×1430, sans barre d'état ; leur barre d'onglets est en bas de l'image.

## Fichiers autorisés

**Modifier :**
- `src/components/ProductShowcase.tsx`
- `src/components/ProductShowcase.css`

Tout autre fichier : ne pas le toucher, le signaler dans le rapport.

## Spécification

### 1. Composant (`ProductShowcase.tsx`)

Remplacer `PhoneFrame` par cette structure (garder le nom du composant et sa signature `className`, `children`) :

```tsx
<div className={`phone-frame${className ? ` ${className}` : ""}`}>
  <div className="phone-tile">
    <div className="phone-screen">
      <div className="phone-status" aria-hidden="true">
        <span className="phone-time">9:41</span>
        <span className="phone-icons">{/* trois SVG inline : réseau (4 barres croissantes), Wi-Fi (3 arcs), batterie (rectangle arrondi + borne + remplissage ~80 %) */}</span>
      </div>
      {children}
      <div className="phone-home" aria-hidden="true"><i /></div>
    </div>
  </div>
</div>
```

- Les SVG sont simples, en `currentColor`, avec `viewBox` et sans taille en px (leur hauteur est réglée en CSS).
- Rien d'autre ne change dans le composant ni dans les produits.

### 2. Style (`ProductShowcase.css`)

Supprimer toutes les anciennes règles `.phone-frame…`, `.phone-island`, `.phone-indicators…` et les surcharges `.screenshot-cover .phone-…`, puis écrire :

- `.phone-frame{container-type:inline-size;box-sizing:border-box}` : la largeur est donnée par le contexte (couverture ou galerie) ; tout l'intérieur se dimensionne en `cqw` pour garder les mêmes proportions à toutes les tailles.
- `.phone-tile` : `padding:6cqw; border-radius:15cqw;` fond en dégradé : `radial-gradient(120% 70% at 0% 0%, var(--phone-a) 0%, transparent 62%), radial-gradient(120% 70% at 100% 100%, var(--phone-a) 0%, transparent 62%), var(--phone-b)` ; ombre `0 1.5cqw 6cqw #00000026` ; `box-sizing:border-box`.
- Couleurs du dégradé, déclarées sur les classes produit (couverture et galerie) :
  - `libfuel` : `--phone-a:#e8643a; --phone-b:#f7d7c2;`
  - `aminteu` : `--phone-a:#2c8a91; --phone-b:#cfe7e6;`
- `.phone-screen` : `position:relative; overflow:hidden; border-radius:10cqw; background:#fff; display:flex; flex-direction:column;`
- `.phone-status` : `flex:0 0 auto; height:9cqw; display:flex; align-items:center; justify-content:space-between; padding:0 7cqw 0 9cqw; font-family:-apple-system,BlinkMacSystemFont,"SF Pro Text",system-ui,sans-serif; font-size:4cqw; font-weight:600; letter-spacing:-.01em; color:#111;` ; `.phone-icons{display:flex;align-items:center;gap:1.2cqw}`, SVG en `height:3.2cqw; width:auto`.
- L'image : `display:block; width:100%; height:auto; border:0; border-radius:0; box-shadow:none;` (pas de rognage).
- `.phone-home` : `flex:0 0 auto; height:6cqw; display:grid; place-items:center; background:#fff;` et `.phone-home i{display:block;width:36%;height:1.3cqw;border-radius:1cqw;background:#111;}`
- Pas de pseudo-éléments de boutons, pas d'île, pas de coque noire.

### 3. Tailles et positions

- Couverture : `.screenshot-cover.is-mobile{--phone-w:min(30cqw,52cqh)}` ; chaque `.cover-shot` (le `.phone-frame`) : `position:absolute; width:var(--phone-w); height:auto;` ; positions inchangées (téléphone *k* à `left: calc((100cqw - var(--phone-w)) * k / 2)`, `top:50%; transform:translateY(-50%)`, même `z-index`). Les trois tuiles doivent rester entièrement dans `.screenshot-cover-media` à 1440, 1024 et 375 px de large ; sinon, réduire le second terme de `min()` et le signaler.
- Galerie : `.screenshot-gallery figure.is-mobile .phone-frame{width:min(320px,100%)}`, centrée comme aujourd'hui ; dans la media query mobile, `min(80vw,320px)`.

## Hors périmètre

- Couvertures et galeries des produits d'ordinateur, `LibOrgaShowcase`, `App.tsx`, `index.css`, contenus, images.

## Critères d'acceptation

- [ ] En couverture et en galerie, les écrans de Libfuel et LibMedoc apparaissent dans des tuiles en dégradé coloré, avec barre d'état iOS (9:41, réseau, Wi-Fi, batterie), sans île ni coque noire, et l'indicateur d'accueil en bas.
- [ ] Proportions identiques en couverture et en galerie (tout en `cqw`).
- [ ] Les trois tuiles de chaque couverture sont de même taille et entièrement dans l'encart aux trois largeurs.
- [ ] Plus aucune règle `.phone-island` ni `.phone-indicators` dans le CSS.
- [ ] `npm run build` passe.

## Vérifications à lancer

- `npm run build`
- `grep -n "phone-island\|phone-indicators" src/components/` ne renvoie rien.

## Rapport attendu

~~~
## Lot iphone-tuiles — Écrans iPhone en tuiles colorées

### Fichiers modifiés
- chemin — une ligne : ce qui a changé

### Écarts à la spécification
<« Aucun » sinon.>

### Points d'attention pour le lead dev
<« Aucun » sinon.>

### Vérifications
- <commande> : OK / ÉCHEC
~~~
