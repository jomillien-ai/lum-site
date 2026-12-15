# Site Lūm — mode d'emploi

Site statique (HTML, CSS, JavaScript), sans dépendance ni outil de compilation.
Il fonctionne tel quel sur GitHub Pages, Netlify, OVH, o2switch, etc.

## Ce qu'il faut modifier : un seul fichier, `content.js`

- Tout texte entre **[crochets]** est un emplacement à remplir (il apparaît souligné en pointillés sur le site).
- **Membres** : nom, rôle, présentation, lien Instagram, e-mail, portrait.
- **Adresse générale Lūm** : `site.email` (laisser `""` tant qu'elle n'existe pas).
- **Projets photo** (`photoProjects`) : un bloc par concert / artiste / événement = une page.
- **Films** (`films`) et **Backstage** (`backstage`) : `provider` = `"vimeo"` ou `"youtube"`, `id` = l'identifiant de la vidéo.

### Identifiant d'une vidéo
- Vimeo : `https://vimeo.com/123456789` → id `"123456789"`
- YouTube : `https://www.youtube.com/watch?v=AbCdEf12345` → id `"AbCdEf12345"`

### Ajouter un projet photo
1. Exporter les photos depuis Lightroom : JPEG, sRGB, **2400 px sur le grand côté**, qualité 75–80.
   (Les originaux 6000 × 4000 sont trop lourds pour le web.)
2. Les mettre dans `assets/photos/nom-du-projet/` (ex. `01.jpg`, `02.jpg`…).
3. Dans `content.js`, copier un bloc de `photoProjects`, changer le `slug` et lister les photos :
   ```js
   photos: [
     { src: "assets/photos/nom-du-projet/01.jpg", w: 2400, h: 1600 },
     { src: "assets/photos/nom-du-projet/02.jpg", w: 1600, h: 2400 }
   ]
   ```
   `w` et `h` sont facultatifs mais accélèrent l'affichage. Le ratio d'origine est toujours conservé.
4. `featured: true` le met en avant sur l'accueil (les 4 premiers).

## Mise en ligne
- **GitHub Pages** : déposer le dossier dans un dépôt, puis Settings → Pages → branche `main`.
- **Netlify** : glisser-déposer le dossier sur app.netlify.com/drop.
- Une fois le nom de domaine choisi, remplacer `https://www.votre-domaine.com` dans les fichiers `.html`, `robots.txt` et `sitemap.xml`.

## Structure
- `index.html` accueil · `photography.html` galeries (une page par projet : `photography.html#slug`)
- `film.html` · `backstage.html` · `about.html` · `contact.html` · `404.html`
- `assets/css/style.css` direction artistique · `assets/js/main.js` fonctionnement · `assets/fonts/` polices
- Polices : Bricolage Grotesque (titres, comme le logo) et Familjen Grotesk (textes), licence OFL, hébergées sur le site.

## Arranger la vitrine (affiches au centre, photos autour)
1. Ouvrir l'accueil en ajoutant `#arranger` à la fin de l'adresse (ex. `index.html#arranger`).
2. Un panneau apparaît : glisser-déposer les photos entre « Affiches », « Gauche », « Droite » et « Photothèque », ou utiliser les flèches. Le site se met à jour en direct, uniquement sur votre navigateur.
3. Cliquer « Copier pour content.js », puis coller à la place des lignes `posters`, `left` et `right` de `showcase` dans `content.js`.
4. Pour les galeries de projets : l'ordre des numéros dans `photos: [...]` est l'ordre à l'écran.
