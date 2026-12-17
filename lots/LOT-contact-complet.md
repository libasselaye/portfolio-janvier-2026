# LOT contact-complet — Page contact : en-tête, flèches et huit liens

**Branche :** `feat/contact-complet`, créée par le lead dev depuis `main`.

## Le besoin

La page `contact.html` (déjà en ligne sur contact.libasse.tech) plaît à l'utilisateur : on garde les mêmes couleurs, les mêmes cartes, le même style. Trois changements : un nouvel en-tête, des flèches plus fines à droite de chaque carte, et huit liens au lieu de trois, dans un ordre précis.

## L'état actuel

`contact.html` (racine) : page autonome, CSS en ligne, aucun JS. Portrait rond, `h1` « Mame Libasse Mboup », `.subtitle` « Data Scientist & ML Engineer », puis `<nav class="links">` avec trois `a.link-card` (Instagram, Snapchat, Portfolio). Chaque carte : icône SVG (classe `.icon`), `.label` (`strong` + `small`), et `span.arrow` contenant le caractère « ↗ ».

## Fichiers autorisés

**Modifier :**
- `contact.html`

Tout autre fichier : ne pas le toucher, le signaler dans le rapport.

## Spécification

### 1. En-tête
- `h1` : « Mame Libasse Mboup » (inchangé).
- `.subtitle` : « Data & AI Engineer » (`&amp;` en HTML).
- Sous elle, une seconde ligne plus discrète (nouvelle classe `.tagline`, même couleur secondaire, ~.9rem, un peu d'espace au-dessus) : « Data • Machine Learning • Artificial Intelligence ». Prévoir un retour à la ligne propre sur petit écran (`text-wrap:balance`). Ajuster les marges pour que l'espace avant les cartes reste équilibré.
- Mettre à jour `<title>` inutile : le garder. Mettre à jour `meta description` et `og:description` : « Data & AI Engineer — retrouvez Mame Libasse Mboup sur ses réseaux et son portfolio. »

### 2. Flèches
Remplacer le caractère « ↗ » de `span.arrow` par un SVG en ligne, fin, de type « flèche haut-droite » : `viewBox="0 0 24 24"`, `fill="none"`, `stroke="currentColor"`, `stroke-width="1.6"`, `stroke-linecap="round"`, `stroke-linejoin="round"`, `aria-hidden="true"`, chemin `<path d="M7 17 17 7M8.5 7H17v8.5" />`, affiché en 18×18 px, couleur `var(--muted)`. Garder `.arrow` comme conteneur (`display:flex`).

### 3. Les huit liens, dans cet ordre exact
Même structure de carte que l'existant ; icônes SVG en ligne au même style (contour, `stroke-width:1.8`, 24×24, couleur cuivre via `.icon`). Libellé (`strong`) / sous-libellé (`small`) / lien :

1. **Portfolio** / `libasse.tech` / `https://libasse.tech`
2. **Téléphone** / `+33 6 51 98 36 14` / `tel:+33651983614`
3. **Instagram** / `@_libaasse` / `https://instagram.com/_libaasse`
4. **Snapchat** / `libasse_mlm` / `https://www.snapchat.com/add/libasse_mlm`
5. **WhatsApp** / `+33 6 51 98 36 14` / `https://wa.me/33651983614`
6. **LinkedIn** / `Mame Libasse Mboup` / `https://www.linkedin.com/in/mame-libasse-mboup-3a26871a0/`
7. **E-mail** / `libasselaye01@gmail.com` / `mailto:libasselaye01@gmail.com`
8. **GitHub** / `libasselaye` / `https://github.com/libasselaye`

- `target="_blank" rel="noopener noreferrer"` pour les liens web (http/https) ; pas de `target` pour `tel:` et `mailto:`.
- Icônes : réutiliser celles d'Instagram, Snapchat et Portfolio (globe) existantes ; dessiner en contour simple : téléphone (combiné), WhatsApp (bulle de discussion avec petite queue et un combiné ou, plus simplement, une bulle ronde), LinkedIn (carré arrondi avec « in » stylisé : un point, un trait vertical, et un « n »), e-mail (enveloppe), GitHub (silhouette de chat/octocat simplifiée en contour). Elles doivent rester lisibles à 24 px et cohérentes entre elles.
- Le sous-libellé d'e-mail peut être long : `overflow-wrap:anywhere`, et la colonne `.label` doit pouvoir rétrécir (`min-width:0`).
- Le pied de page « libasse.tech » reste.

### 4. Le reste ne change pas
Couleurs, thème sombre automatique, animations, focus, portrait, polices, mise en page : inchangés. Toujours aucun JavaScript.

## Hors périmètre
Pas de bouton « Enregistrer mon contact », pas de fichier vCard, pas de modification d'un autre fichier.

## Critères d'acceptation
- [ ] Huit cartes, dans l'ordre : Portfolio, Téléphone, Instagram, Snapchat, WhatsApp, LinkedIn, E-mail, GitHub.
- [ ] Chaque lien a exactement l'URL ci-dessus.
- [ ] Plus aucun caractère « ↗ » : les flèches sont des SVG.
- [ ] En-tête : nom, « Data & AI Engineer », « Data • Machine Learning • Artificial Intelligence ».
- [ ] Aucun défilement horizontal à 360 px ; adresse e-mail lisible sans déborder.
- [ ] `grep -c "<script" dist/contact.html` donne `0`.

## Vérifications à lancer
- `npm run build`
- `grep -c "<script" dist/contact.html`
- `grep -c "↗" contact.html` doit donner `0`.

## Rapport attendu
~~~
## Lot contact-complet — Page contact complète

### Fichiers modifiés
- chemin — une ligne : ce qui a changé

### Écarts à la spécification
<« Aucun » sinon le détail.>

### Points d'attention pour le lead dev
<« Aucun » sinon le détail.>

### Vérifications
- <commande> : OK / ÉCHEC
~~~
