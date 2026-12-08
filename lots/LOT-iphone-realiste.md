# LOT iphone-realiste — Un vrai iPhone autour des captures mobiles

**Branche :** `feat/iphone-realiste`, créée par le lead dev depuis `main` à `00a9ade`.

## Le besoin

L'utilisateur veut que les captures mobiles (Libfuel, LibMedoc) s'affichent dans un iPhone réaliste, comme le cadre du Simulateur iOS (iPhone 16) : épaisse bordure noire, fin liseré métallique sur la tranche, Dynamic Island, boutons latéraux, barre d'état (heure, Wi-Fi, batterie) et indicateur d'accueil, avec l'écran de l'application à l'intérieur. Ce cadre remplace les tuiles en dégradé actuelles, en couverture comme dans la galerie de la fenêtre du projet.

## L'état actuel

- `src/components/ProductShowcase.tsx`, composant interne `PhoneFrame` (lignes ~16-32) : `div.phone-frame` > `div.phone-tile` > `div.phone-screen` > [`div.phone-status` (`span.phone-time` « 9:41 », `span.phone-icons` avec trois SVG : réseau, Wi-Fi, batterie), `children` (l'image), `div.phone-home > i`].
- `src/components/ProductShowcase.css` : `.phone-frame{container-type:inline-size}` ; `.phone-tile` (padding 6cqw, dégradé `--phone-a` / `--phone-b`, ombre) ; `.phone-screen`, `.phone-status`, `.phone-icons`, `.phone-home` en `cqw` ; variables `--phone-a` / `--phone-b` déclarées pour `libfuel` et `aminteu` ; positions de couverture `.screenshot-cover.is-mobile{--phone-w:min(30cqw,52cqh)}` et `cover-shot-1..3` ; `.screenshot-cover.is-mobile .cover-shot{box-shadow:none;border-radius:0;border:0;background:none}` ; galerie `.screenshot-gallery figure.is-mobile .phone-frame{width:min(320px,100%)}` et `min(80vw,320px)` en media query.
- Captures mobiles : 780×1430, sans barre d'état.

## Fichiers autorisés

**Modifier :**
- `src/components/ProductShowcase.tsx`
- `src/components/ProductShowcase.css`

Tout autre fichier : ne pas le toucher, le signaler dans le rapport.

## Spécification

Toutes les dimensions intérieures sont en `cqw` (largeur du `.phone-frame`), pour un rendu identique en couverture (≈ 140 px de large) et en galerie (320 px).

### 1. Structure (`PhoneFrame`)

```tsx
<div className={`phone-frame${className ? ` ${className}` : ""}`}>
  <div className="phone-body">
    <i className="phone-btn phone-btn-action" aria-hidden="true" />
    <i className="phone-btn phone-btn-vol-up" aria-hidden="true" />
    <i className="phone-btn phone-btn-vol-down" aria-hidden="true" />
    <i className="phone-btn phone-btn-power" aria-hidden="true" />
    <div className="phone-screen">
      <div className="phone-status" aria-hidden="true">
        <span className="phone-time">9:41</span>
        <span className="phone-island" />
        <span className="phone-icons">{/* garder les SVG Wi-Fi et batterie ; retirer le SVG réseau */}</span>
      </div>
      {children}
      <span className="phone-home" aria-hidden="true" />
    </div>
  </div>
</div>
```

### 2. Style

Supprimer `.phone-tile`, les variables `--phone-a` / `--phone-b` et l'ancienne règle `.phone-home i`, puis :

- `.phone-frame` : `container-type:inline-size; position:relative; box-sizing:border-box;` (garder `position:absolute` des règles de couverture, qui l'emportent).
- `.phone-body` : `position:relative; padding:4.2cqw; border-radius:16cqw; background:#0b0b0c;` liseré métallique et ombre : `box-shadow: 0 0 0 .35cqw #9a9aa0, 0 0 0 .7cqw #2c2c2e, inset 0 0 0 .5cqw #1c1c1e, 0 4cqw 9cqw #00000040;`
- Boutons `.phone-btn` : `position:absolute; width:.9cqw; background:#2c2c2e; box-shadow: inset 0 0 0 .15cqw #8e8e93;`
  - à gauche (`left:-1.3cqw`, rayon `.6cqw 0 0 .6cqw`) : `action` `top:19%; height:6%` ; `vol-up` `top:28%; height:11%` ; `vol-down` `top:41%; height:11%` ;
  - à droite (`right:-1.3cqw`, rayon `0 .6cqw .6cqw 0`) : `power` `top:30%; height:16%`.
- `.phone-screen` : `position:relative; overflow:hidden; border-radius:12cqw; background:#fff; display:flex; flex-direction:column;`
- `.phone-status` : `position:relative; flex:0 0 auto; height:12cqw; display:flex; align-items:center; justify-content:space-between; padding:0 7.5cqw 0 10cqw; background:#fff; font-family:-apple-system,BlinkMacSystemFont,"SF Pro Text",system-ui,sans-serif; font-size:4.6cqw; font-weight:600; color:#111;` ; `.phone-icons{display:flex;align-items:center;gap:1.4cqw}` avec SVG `height:3.4cqw; width:auto`.
- `.phone-island` : `position:absolute; left:50%; top:2.6cqw; transform:translateX(-50%); width:28cqw; height:8.2cqw; border-radius:5cqw; background:#000;`
- Image : `display:block; width:100%; height:auto;` (capture entière, pas de rognage).
- `.phone-home` : `position:absolute; left:50%; bottom:2cqw; transform:translateX(-50%); width:34cqw; height:1.3cqw; border-radius:1cqw; background:#111; opacity:.85;` (posé sur le bas de l'écran, comme sur iOS).

### 3. Tailles et positions

- Couverture : garder `--phone-w`, les positions `cover-shot-1..3` et la règle qui neutralise ombre et bord de `.cover-shot` ; vérifier que les trois iPhone (boutons compris) restent entièrement dans `.screenshot-cover-media` à 1440, 1024 et 375 px de large, sinon réduire le second terme de `min()` et le signaler.
- Galerie : `min(320px,100%)` et `min(80vw,320px)` inchangés.

## Hors périmètre

- Produits d'ordinateur, `LibOrgaShowcase`, `App.tsx`, `index.css`, contenus, images.

## Critères d'acceptation

- [ ] En couverture et en galerie : iPhone noir réaliste avec liseré métallique, Dynamic Island, quatre boutons latéraux, heure, Wi-Fi, batterie et indicateur d'accueil ; capture entière.
- [ ] Plus de tuile en dégradé (`.phone-tile`, `--phone-a`, `--phone-b` supprimés).
- [ ] Trois iPhone de même taille par carte, entièrement dans l'encart aux trois largeurs.
- [ ] `npm run build` passe.

## Vérifications à lancer

- `npm run build`
- `grep -n "phone-tile\|--phone-a\|--phone-b" src/components/` ne renvoie rien.

## Rapport attendu

~~~
## Lot iphone-realiste

### Fichiers modifiés
- chemin — une ligne : ce qui a changé

### Écarts à la spécification
<« Aucun » sinon.>

### Points d'attention pour le lead dev
<« Aucun » sinon.>

### Vérifications
- <commande> : OK / ÉCHEC
~~~
