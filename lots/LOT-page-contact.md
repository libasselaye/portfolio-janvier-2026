# LOT page-contact — Page de contact pour la puce NFC (contact.libasse.tech)

**Branche :** `feat/page-contact`, créée par le lead dev depuis `main` à `c2194b4`.

## Le besoin

L'utilisateur a une puce NFC sur un porte-clés. Quand on l'approche d'un téléphone, elle ouvre `https://contact.libasse.tech`. Cette page doit être très simple : trois gros boutons, vers son Instagram, son Snapchat et son portfolio. Elle sera ouverte presque toujours sur téléphone, par des gens qui viennent de le rencontrer.

## L'état actuel

- Le site est une SPA Vite (`index.html` + `src/main.tsx`), sans configuration multi-pages (`vite.config.ts` ne contient que le plugin React).
- Charte du site (`src/index.css` lignes 1-30) : police DM Sans, titres en Instrument Serif (Google Fonts), fond `#f5f3ed`, encre `#252521`, texte secondaire `#68695f`, traits `#d9d9ce`, cuivre `#a34a30` ; thème sombre : fond `#1d211f`, encre `#f0eee6`, secondaire `#b5b8ac`, traits `#42493f`, cuivre `#e59c7e`.
- Photo disponible : `public/photos/optimized/portrait.jpg`. Favicon : `public/favicon.svg`.
- La page sera servie par Nginx sur le sous-domaine `contact.libasse.tech`, avec la même racine que le site (le dossier `dist`), la requête `/` renvoyant `contact.html`.

## Fichiers autorisés

**Modifier :**
- `vite.config.ts`

**Créer :**
- `contact.html` (à la racine du projet)

Tout autre fichier : ne pas le toucher, le signaler dans le rapport.

## Spécification

### 1. Une seconde entrée Vite

Dans `vite.config.ts`, déclarer deux entrées Rollup (`build.rollupOptions.input`) : `main` → `index.html` et `contact` → `contact.html`, résolues avec `path.resolve` depuis le dossier du fichier (utiliser `fileURLToPath(new URL(..., import.meta.url))`, le projet est en ESM). Le build doit produire `dist/index.html` ET `dist/contact.html`, et le site principal ne doit pas changer.

### 2. `contact.html`

Page autonome : HTML + un bloc `<style>` en ligne, **aucun JavaScript**, aucune dépendance au reste du code.

- `<html lang="fr">`, `viewport` mobile, `<title>Mame Libasse Mboup — Contact</title>`, `meta description` courte, `theme-color`, favicon `/favicon.svg` (+ `/favicon.ico` en alternate), balises Open Graph minimales (titre, description, `og:url` = `https://contact.libasse.tech`, image `https://libasse.tech/photos/optimized/portrait.jpg`). `<meta name="robots" content="noindex">` : la page n'a pas vocation à être référencée.
- Polices : mêmes Google Fonts que le site (DM Sans et Instrument Serif), avec `preconnect`.
- Contenu, centré, colonne unique de largeur max ~420 px, marges confortables :
  1. Portrait rond (`/photos/optimized/portrait.jpg`, ~112 px, `object-fit:cover`, fin liseré cuivre), `alt` descriptif, `width`/`height` renseignés.
  2. Nom « Mame Libasse Mboup » en Instrument Serif, grande taille.
  3. Une ligne de sous-titre : « Data Scientist & ML Engineer ».
  4. Trois boutons empilés, pleine largeur, hauteur ≥ 56 px, coins arrondis, icône à gauche (SVG en ligne, pas d'image externe), libellé à gauche, petite flèche ↗ à droite :
     - **Instagram** — `https://instagram.com/_libaasse` — sous-libellé `@_libaasse`
     - **Snapchat** — `https://www.snapchat.com/add/libasse_mlm` — sous-libellé `libasse_mlm`
     - **Portfolio** — `https://libasse.tech` — sous-libellé `libasse.tech`
     Liens avec `target="_blank"` et `rel="noopener noreferrer"`.
  5. Pied de page discret : « Mame Libasse Mboup » n'est pas répété ; mettre seulement `libasse.tech` en petit si utile, sinon rien.
- Style : charte du site (variables CSS reprises de `src/index.css`), fond papier, boutons blancs avec trait `#d9d9ce`, texte encre ; au survol/focus : trait cuivre ; état `:active` : léger enfoncement. Thème sombre automatique via `@media (prefers-color-scheme: dark)` avec les couleurs sombres du site. Focus clavier visible. `@media (prefers-reduced-motion: reduce)` supprime les transitions.
- Petite apparition douce au chargement en CSS pur (fondu + léger décalage, ≤ 400 ms), désactivée si mouvement réduit.
- Accessibilité : contraste suffisant, zones tactiles généreuses, `min-height:100dvh`, pas de zoom bloqué.
- Textes en français uniquement (page personnelle destinée à la rencontre en personne).

## Hors périmètre

- Aucune modification de `src/`, `index.html`, `package.json`, ni de la config Nginx/Docker (gérée hors dépôt).
- Pas de React, pas de suivi / analytics, pas de formulaire.
- Ne pas ajouter d'autres liens que les trois demandés.

## Critères d'acceptation

- [ ] `npm run build` réussit et produit `dist/contact.html` en plus de `dist/index.html`.
- [ ] `dist/index.html` du site principal fonctionne comme avant (même entrée, mêmes assets).
- [ ] `dist/contact.html` référence ses ressources par chemins absolus (`/favicon.svg`, `/photos/...`) qui existent dans `dist`.
- [ ] Les trois liens ont exactement les URL ci-dessus.
- [ ] Lisible et sans défilement horizontal à 360 px de large ; thème sombre pris en charge.

## Vérifications à lancer

- `npm run build`
- `ls dist/contact.html dist/favicon.svg dist/photos/optimized/portrait.jpg`
- `grep -c "<script" dist/contact.html` doit afficher `0`.

## Rapport attendu

~~~
## Lot page-contact — Page de contact pour la puce NFC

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
