# IFT1005 — Projet 2 : notions autorisées

Ce fichier résume les notions vues dans les 16 présentations PDF du dossier.
Le projet 2 doit utiliser **seulement** ces notions.

> **Attention :** ce document est une synthèse des diapositives. Il ne remplace pas
> l'énoncé du projet 2. Les PDF ne contiennent pas les exigences du projet 2
> (seulement le plan du cours et la pondération : projets + travaux = 35 %).
> Vérifie toujours l'énoncé et les consignes du professeur.

## Sources analysées

| PDF | Contenu utile pour le projet |
|---|---|
| `Introduction-2026 v2.2.pdf` | Internet, HTTP, HTTP/1.1-2-3, URL, architectures 1/2/3-tier, WCAG (contexte) |
| `Introduction-2026 v2.1 part 1.pdf` | Début du même cours (réseaux TCP/IP) |
| `HTML-2026-affiche.pdf` | **Toute la matière HTML** (57 diapos) |
| `HTML-2026-part 1.pdf` | 20 premières diapos du cours HTML (version courte) |
| `CSS-2026 v1.1.pdf` | **Toute la matière CSS de base** (couleurs, texte, sélecteurs, cascade) |
| `effets-visuels-2026.pdf` | Bordures, images, formats, arrière-plans, ombres, coins ronds, dégradés |
| `Layout-2026 v1.1.pdf` | Modèle de boîte, float, position, z-index, navigation, impression |
| `Layout-Avance-2026 v1.1.pdf` | Flexbox, Grid, media queries, images responsives |
| `Tables-2026 v1.0.pdf` | Tableaux HTML + style CSS |
| `Forms-2026 v1.0.pdf` | Formulaires HTML + traitement côté serveur (notions) |
| `Multimedia-2026 v1.2.pdf` | Audio/vidéo, transform, transition, animation, menu déroulant |
| `SVG-2026 v1.1.pdf` | SVG dans HTML, formes, groupes, transformations, animations, dégradés |
| `JavaScript-2026- v1.1.pdf` | JavaScript (DOM, événements, validation) et jQuery |
| `Security_2026_v1.0.pdf` | Notions de sécurité (aucun code) |
| `web-design-2026 v1.0.pdf` | Principes de design, accessibilité, couleurs, typographie |
| `IFT1005-Plan-2026.pdf` | Plan du cours et évaluation |

---

## 0. Règles générales tirées des cours

- HTML valide : `<!DOCTYPE html>`, `lang`, `charset`, balises fermées et bien imbriquées.
- Séparer le contenu (HTML) de la présentation (CSS).
- CSS externe dans un fichier `.css` : recommandé pour un site de plusieurs pages.
- Code sémantique : choisir la balise qui décrit le contenu (`<nav>`, `<main>`, `<section>`…).
- Accessibilité : `alt` sur les images, `label` sur les champs, contraste suffisant, focus visible.
- Responsive : mobile-first + `<meta name="viewport" ...>`.
- Validation : `validator.w3.org` (HTML) et `jigsaw.w3.org/css-validator/` (CSS).

---

## 1. HTML

### Structure du document
- `<!DOCTYPE html>`, `<html lang="fr">`, `<head>`, `<title>`, `<meta charset="utf-8">`, `<body>`
- `<meta name="viewport" content="width=device-width, initial-scale=1">`
- Structure HTML5 : `<header>`, `<nav>`, `<main>`, `<footer>`, `<section>`, `<article>`, `<aside>`, `<div>`
- `<time datetime="AAAA-MM-JJ">`, `<span>`

### Texte
- Titres `<h1>` à `<h6>`, paragraphes `<p>`, saut de ligne `<br>`, ligne `<hr>`, `<blockquote>`
- Éléments de phrase : `<strong>`, `<em>`, `<b>`, `<i>`, `<cite>`, `<abbr title="...">`
- Caractères spéciaux : `&copy;` `&ldquo;` `&rdquo;` `&rsquo;` `&lt;` `&gt;` `&amp;` `&nbsp;` `&mdash;` `&#124;`

### Listes
- `<ul>`, `<ol>` (`type`, `start`, `reversed`), `<li>`
- Liste de description : `<dl>`, `<dt>`, `<dd>`

### Liens
- `<a href="url">`, lien absolu, lien relatif, `mailto:`
- Fragment / ancre interne : `<a href="#top">` et `<div id="top">`
- Lien « Aller au contenu » pour l'accessibilité

### Images et médias HTML
- `<img src alt width height title>`, image dans un lien
- `<figure>` + `<figcaption>`
- Carte d'images : `<map>`, `<area>` (`shape`, `coords`, `href`, `alt`), `usemap`
- `<meter value min max>`, `<progress value max>`
- `<details>` + `<summary>` (contenu ouvrable)
- `<picture>` + `<source media srcset>` + `<img>` (image responsive)
- `<audio>`, `<video>`, `<source>` (voir section Multimédia)

---

## 2. CSS de base

### Trois façons d'inclure le CSS
- En ligne : `style="..."` sur une balise
- Interne : `<style>` dans le `<head>`
- Externe : `<link rel="stylesheet" href="styles.css">`
- Import : `@import "commun.css";`

### Sélecteurs
- Élément : `p`, `h1`
- Classe : `.nom` (`class="nom"`)
- Id : `#nom` (`id="nom"`, une seule fois par page)
- Descendant : `div p`, `#content p`
- Enfant direct : `.parent > p`
- Groupe : `h1, p { ... }`
- Universel : `* { box-sizing: border-box; }`
- Pseudo-classes de liens : `:link`, `:visited`, `:focus`, `:hover`, `:active` (dans cet ordre)
- Pseudo-classes structurelles : `:first-of-type`, `:last-of-type`, `:first-child`, `:last-child`, `:nth-of-type(n)` (`even`, `odd`)
- Pseudo-éléments : `::before`, `::after` (avec `content` et `attr(href)`)

### Cascade et spécificité
- Priorité croissante : sélecteur d'élément, puis classe, puis id, puis style en ligne.
- À spécificité égale, la dernière règle écrite gagne.

### Couleurs
- Nom (`red`), hexadécimal (`#FF0000`, `#F00`), `rgb(255,0,0)`, `hsl(0,100%,50%)`
- `rgba(r,g,b,a)` et `hsla(h,s%,l%,a)` pour la transparence
- Propriétés : `color`, `background-color`, `opacity` (0 à 1)
- `border-radius`, `box-shadow` (et `inset`), `text-shadow`

### Texte
- `font-family` (liste de polices + générique), `font-size`, `font-weight`, `font-style`, `line-height`
- `text-align`, `text-indent`, `letter-spacing`, `word-spacing`, `white-space`, `text-transform`, `text-decoration`
- Unités : `px`, `em`, `pt`, `%`, `vw`, `vh`, `fr`, `deg`, `s` / `ms`

### Modèle de boîte
- `width`, `height`, `min-width`, `max-width`
- `padding` (1 à 4 valeurs), `margin` (1 à 4 valeurs), `margin: 0 auto` pour centrer
- `border`, `border-top/right/bottom/left`, `border-width`, `border-style`, `border-color`
- `box-sizing: border-box`
- `overflow`: `visible`, `hidden`, `auto`, `scroll`

### Arrière-plans et effets
- `background-image`, `background-repeat`, `background-position`, `background-attachment`
- `background-size` (`cover`, `contain`), `background-clip`, `background-origin`
- `background` avec plusieurs images
- Dégradés : `linear-gradient(...)`, `radial-gradient(...)` via `background-image`
- Formats d'image : GIF, JPEG, PNG, WebP (choisir selon photo/dessin/transparence)

### Display et affichage
- `display`: `none`, `block`, `inline`, `inline-block`
- `list-style-type`, `list-style-image`, `list-style-position`

---

## 3. Mise en page

### Largeur et centrage
- `width: 80%`, `max-width: 1200px`, `margin: 0 auto`
- Images flexibles : `img { max-width: 100%; height: auto; }`

### Float (méthode classique)
- `float: left` / `float: right`, `clear: left|right|both`, `overflow` pour contenir les flottants
- Page à deux colonnes avec `float`
- Float sert surtout à habiller une image avec du texte.

### Positionnement
- `position`: `static`, `relative`, `absolute`, `fixed`, `sticky`
- `top`, `right`, `bottom`, `left`
- `z-index` (sur un élément positionné)

### Flexbox (1 dimension)
- `display: flex`
- `flex-direction`, `flex-wrap`, `flex-flow`
- `justify-content`, `align-items`, `gap`
- `flex-grow`, `flex-shrink`, `flex-basis`, raccourci `flex`
- `order`

### Grid (2 dimensions)
- `display: grid`
- `grid-template-columns`, `grid-template-rows` (`px`, `%`, `auto`, `fr`, `repeat()`, `minmax()`)
- `repeat(auto-fit, minmax(200px, 1fr))` pour une grille responsive sans media query
- `gap`, `row-gap`, `column-gap`
- `grid-row`, `grid-column`, `grid-area`
- `grid-template-areas`, `grid-template` (raccourci), `.` pour une zone vide

### Navigation
- Navigation avec une liste : `nav ul { list-style-type: none; }`, `nav a { text-decoration: none; }`
- Verticale ou horizontale (`nav li { display: inline; }` ou flex)
- Bouton en CSS avec `:hover`
- Menu déroulant CSS : `display: none` puis `display: block` sur `:hover`

### Responsive
- `<meta name="viewport">` obligatoire sur mobile
- `@media (max-width: 480px) { ... }`, `@media (min-width: ...) and (max-width: ...)`
- `<link ... media="(max-width: 480px)">`
- Stratégie mobile-first (petit → moyen → grand)
- Images responsives : `max-width: 100%`, `background-size: cover`, `<picture>`

### Impression
- `<link ... media="print">` ou `@media print { ... }`
- Cacher la navigation (`display: none`), `break-before: page`, `::after` + `attr(href)`

### Site d'une seule page
- Navigation par fragments (`#id`) vers les sections

---

## 4. Tableaux

- `<table>`, `<tr>`, `<td>`, `<th>`, `<caption>`
- `<thead>`, `<tbody>`, `<tfoot>`
- `colspan`, `rowspan`
- Accessibilité : `scope="col|row"`, `headers` + `id` (tableaux complexes)
- CSS : `border`, `border-collapse`, `border-spacing`, `vertical-align`, `caption-side`
- Rayures avec `:nth-of-type(even)`
- Tableau **uniquement** pour des données tabulaires, jamais pour la mise en page

---

## 5. Formulaires

- `<form action method name id autocomplete enctype>`
  - `method="get"` (données dans l'URL) / `method="post"` (dans le corps de la requête)
- `<input>` : `type` = `text`, `password`, `submit`, `reset`, `checkbox`, `radio`, `hidden`, `file`, `image`, `email`, `url`, `tel`, `search`, `range`, `number`, `date`, `datetime-local`, `time`, `month`, `week`, `color`
- Attributs : `name`, `id`, `value`, `size`, `maxlength`, `placeholder`, `required`, `readonly`, `disabled`, `autofocus`, `checked`, `multiple`, `accept`, `list`
- `<textarea>`, `<select>` + `<option>`, `<datalist>`, `<button>`
- Accessibilité : `<label for="id">`, `<fieldset>` + `<legend>`
- Mise en forme avec CSS Grid (pas de tableau pour aligner les champs)
- Notions de traitement côté serveur : GET vs POST, script serveur, validation serveur obligatoire
- Fichier : `method="post"` + `enctype="multipart/form-data"`

---

## 6. Multimédia et interactivité

- Lien vers un média : `<a href="fichier.mp3">`
- `<audio controls>` + `<source src type>` (`autoplay`, `loop`, `preload`)
- `<video controls poster width height>` + `<source>`
- Formats : MP3, WAV, AAC (.m4a), Ogg / MP4 (H.264), WebM
- Accessibilité : transcription (audio), sous-titres (vidéo)
- `transform` : `rotate()`, `scale()`, `scaleX()`, `scaleY()`, `skewX()`, `skewY()`, `translate()`, `translateX()`, `translateY()`
- `transition` + `transition-property`, `-duration`, `-timing-function` (`ease`, `linear`, `ease-in`, `ease-out`, `ease-in-out`), `-delay`
- `@keyframes` + `animation`
- Menu déroulant CSS (voir Navigation)
- `<details>` / `<summary>`
- Notion d'AJAX / requêtes asynchrones (concept seulement)

---

## 7. SVG

- `<svg width height viewBox>` intégré dans le HTML
- `viewBox="0 0 W H"` pour un dessin qui s'adapte
- Formes : `<rect>` (`rx`, `ry`), `<circle>` (`cx`, `cy`, `r`), `<ellipse>` (`cx`, `cy`, `rx`, `ry`), `<line>` (`x1`, `y1`, `x2`, `y2`), `<polyline>`, `<polygon>` (`points`), `<path>` (`d`, commandes `M L H V C Z` absolues et relatives)
- Styles : `fill`, `stroke`, `stroke-width`, `fill-opacity`, `stroke-opacity`, `style="..."`
- `fill-rule: nonzero | evenodd`
- Groupe : `<g>`
- Texte : `<text x y>`, `<tspan>`
- Transformations : `rotate(a x,y)`, `translate(x,y)`, `scale(x,y)`
- Animation : `<animate>`, `<animateMotion>`, `<animateTransform>` (`dur`, `from`, `to`, `values`, `repeatCount`, `attributeName`)
- Dégradés : `<defs>`, `<linearGradient>` + `<stop>`, `<radialGradient>` + `<stop>`
- Utilisation comme image : `<img src="logo.svg" alt="...">` (le fichier doit avoir `xmlns`)

---

## 8. JavaScript

### Inclusion
- `<script> ... </script>` (interne), attribut `onclick="..."` (en ligne), `<script src="app.js"></script>` (externe)
- `<script type="module" src="app.js">` + `export` / `import`
- Placer le script en bas du `<body>` (ou utiliser un module)

### Bases
- Variables : `let`, `const` (`var` : ancienne façon, à éviter)
- `alert()`, `prompt()`, `console.log()`
- Opérateurs : `=`, `+`, `-`, `*`, `/`, `===`, `!==`, `>`, `>=`, `<`, `<=`
- `if (...) { } else { }`
- Fonctions : `function nom() { ... }`

### DOM et événements
- DOM = arbre de nœuds, chaque élément HTML est un nœud
- `document.getElementById("id")`, `.textContent`, `document.write()` (déconseillé sur un vrai site)
- `document.forms[0].champ.value`
- Événements : `click`, `load`, `mouseover`, `mouseout`, `submit`, `change`, `pagehide` (attributs `onclick`, `onchange`, …)
- `element.addEventListener("click", fonction)` (approche recommandée)
- `DOMContentLoaded`

### Validation de formulaire
- Vérifier les champs avant l'envoi (nom vide, format du courriel, nombre, case obligatoire)
- `return false` pour bloquer l'envoi
- Amélioration progressive : le site doit fonctionner en HTML/CSS seul ; valider aussi côté serveur
- Validation HTML native aussi permise : `required`, `type="email"`

### jQuery (vu au cours)
- `<script src="https://code.jquery.com/jquery-4.1.0.min.js"></script>`
- `$(function() { ... })` (événement `ready`)
- Sélecteurs `$('li')`, `$('.classe')`, `$('#id')`, `$('nav a')`
- Méthodes `on()`, `css()`, `toggle()`, `fadeToggle()`, `slideToggle()`, `html()`, `attr()`
- Note du cours : « pour un nouveau projet, le JavaScript natif suffit »

---

## 9. Design web (principes à respecter)

- 4 principes : **répétition**, **contraste**, **proximité**, **alignement**
- WCAG 2.2 : perceptible, utilisable, compréhensible, robuste
  - `alt` sur les images, navigation au clavier, focus visible (ne pas faire `outline: none` sans remplacement)
  - Contraste AA : 4.5:1 (texte normal), 3:1 (grand texte)
- Typographie : 1 ou 2 polices, texte ≥ 16 px, lignes de 50 à 75 caractères, aligné à gauche
- Couleurs : une couleur dominante + accents, 5 couleurs maximum, contraste, ne pas transmettre une information par la couleur seule
- Schémas : monochrome, analogue, complémentaire, complémentaires séparés, triade, tétrade
- Organisation du site : hiérarchique, linéaire ou aléatoire ; menu de 4 à 6 éléments
- Navigation claire et au même endroit sur chaque page ; fil d'Ariane, recherche, index
- Écriture web : pyramide inversée, paragraphes courts, listes, sous-titres, liens explicites (pas « cliquez ici »)
- Images : WebP, < 100 Ko, `alt`, `loading="lazy"` (sauf image visible à l'ouverture)
- Pas de dark patterns
- Tester dans plusieurs navigateurs et à plusieurs largeurs

---

## 10. Sécurité (notions, pas de code)

- Services : authentification, non-répudiation, confidentialité, contrôle d'accès, intégrité, disponibilité
- Chiffrement symétrique (AES), système à clé publique, Diffie-Hellman
- Fonction de hachage (SHA-256 ; MD5 et SHA-1 sont cassés), signature digitale
- Mot de passe : **hacher** (Argon2id, bcrypt, scrypt), jamais chiffrer
- Certificat X.509, chaîne de confiance, HTTPS / TLS
- GET vs POST : GET met les données dans l'URL, POST dans le corps ; seul HTTPS chiffre
- `required` en HTML = confort, pas sécurité : le serveur doit tout revérifier

---

## 11. À éviter pour le projet 2

Ces éléments ne sont **pas** dans les présentations. Ne les utilise pas sans accord du professeur.

### Frameworks et bibliothèques
- Bootstrap, Tailwind, Bulma (cités seulement comme « ce qui va et vient »)
- React, Vue, Angular, Svelte
- Toute autre bibliothèque CSS ou JS (sauf jQuery, qui est vu au cours)

### CSS
- Variables CSS (`--couleur`, `var()`)
- `calc()`, `clamp()`, `min()`, `max()`
- `aspect-ratio`, `object-fit`, `object-position`
- `grid-auto-flow`, `grid-auto-rows`, `grid-auto-columns`
- Container queries (`@container`)
- `position: sticky` est vu ; `inset` seul n'est pas vu
- Préprocesseurs (Sass, Less)

### HTML
- `<iframe>`, `<canvas>`, `<template>`, `<slot>`, Web Components
- `<track>` (les sous-titres sont mentionnés, mais pas le code)
- Attributs de présentation obsolètes (`align`, `bgcolor`, `border` sur le tableau, `<font>`, `<center>`)

### JavaScript
- Boucles `for`, `while`, `forEach`, `map`, `filter`
- `querySelector` / `querySelectorAll`, `classList`, `createElement`, `appendChild`
- Fonctions fléchées (`=>`), classes, objets littéraux avancés, promesses, `async` / `await`
- `fetch()` et appels d'API réels (le concept est vu, pas le code)
- `localStorage`, `sessionStorage`, JSON côté client

### SVG
- `<symbol>` + `<use>` (sprite SVG), `<image>` dans le SVG, `<mask>`, `<clipPath>`, `<filter>`
- `<animate>` est vu ; les animations CSS sur SVG ne sont pas détaillées

### Autres
- Serveur, base de données, PHP, Node.js, Express, Django (vus comme notions d'architecture seulement)
- Analytics, publicité, cookies, authentification
- Génération de site (Jekyll, Hugo), bundlers (Vite, webpack)

---

## 12. Questions à poser au professeur

1. Un seul fichier HTML suffit-il, ou faut-il plusieurs pages ?
2. Le CSS doit-il être externe, ou l'interne est-il accepté ?
3. jQuery est-il accepté, ou faut-il seulement le JavaScript natif ?
4. Les boucles JavaScript (`for`) sont-elles permises, même si elles ne sont pas dans les diapos ?
5. Peut-on utiliser des images venant d'Internet (droits d'auteur) ?
6. Quel contenu et combien de pages le site doit-il avoir ?

## 13. Liste de vérification avant la remise

- [ ] HTML valide (`validator.w3.org`) et CSS valide (`jigsaw.w3.org/css-validator/`)
- [ ] `<!DOCTYPE html>`, `lang="fr"`, `charset="utf-8"`, `<title>` descriptif
- [ ] `<meta name="viewport">` présent
- [ ] CSS dans un fichier externe, lié par `<link>`
- [ ] `alt` sur chaque image, `label` sur chaque champ
- [ ] Contraste du texte vérifié (AA)
- [ ] Site lisible à 360 px, 768 px et 1024 px
- [ ] Menu de navigation identique sur chaque page
- [ ] Aucune notion de la section 11
- [ ] Contenu cliquable, sans erreur dans la console du navigateur
