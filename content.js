/* =====================================================================
   LŪM — CONTENU DU SITE
   ---------------------------------------------------------------------
   C'est le SEUL fichier à modifier pour mettre le site à jour :
   textes, membres, coordonnées, projets photo, films, backstage.

   Règles simples :
   • Tout texte entre [crochets] est un EMPLACEMENT À REMPLIR.
     Sur le site il apparaît souligné en pointillés pour être repéré.
   • Une photo sans "src" s'affiche comme un cadre vide « à remplacer »,
     au format indiqué par w et h (ex. w:2, h:3 = vertical).
   • Photos : elles sont dans la PHOTOTHÈQUE (library) plus bas, chacune
     avec un numéro. Pour en ajouter une : exporter en JPEG (voir README),
     la nommer NUMÉRO-l.jpg (2200 px) et NUMÉRO-m.jpg (1100 px), la mettre
     dans assets/photos/, puis ajouter sa ligne dans library.
   • Pour DÉPLACER une photo : changer l'ordre des numéros dans les listes.
   • Vidéos : "provider" = "vimeo" ou "youtube", "id" = l'identifiant
     de la vidéo (la fin de l'adresse). Sans id → cadre « à venir ».
   • "slug" = nom court de la page du projet, en minuscules, sans
     accent ni espace (ex. "artiste-olympia-2026").
   ===================================================================== */

window.LUM = {

  /* ---------- Identité ---------- */
  site: {
    name: "Lūm",
    signature: "Photography, Film & Live Music.",
    intro: { en: "A photographer and a filmmaker. From the stage to the screen.",
             fr: "Un photographe et un réalisateur. De la scène à l'écran." },
    statement: {
      en: "Lūm is a photographer and a filmmaker. In every project, we go looking for the light: the light that reveals an artist, an emotion, a moment that never plays twice. We learned to find it at concerts, and today we chase it in every image we make: films, music videos, portraits and visual stories for artists, labels, brands and productions.",
      fr: "Lūm, c'est un photographe et un réalisateur. Dans chaque projet, on part à la recherche de la lumière : celle qui révèle un artiste, une émotion, un instant qui ne se rejoue pas. On a appris à la trouver dans les concerts, et aujourd'hui on la cherche dans toutes nos images : films, clips, portraits et récits visuels pour des artistes, des labels, des marques et des productions."
    },
    // Adresse générale de Lūm (laisser vide "" tant qu'elle n'existe pas)
    email: "lumphotofilm@gmail.com",
    instagram: "",            // ex. "https://instagram.com/lum.studio"
    city: "[Ville]",
    // Image d'ouverture de l'accueil. heroVideo (mp4, muet, en boucle) est facultatif.
    heroImage: "assets/img/hero/lum-duo.jpg",
    heroVideo: "",
    heroAlt: "The two members of Lūm back to back, one holding a photo camera, the other a camera on a gimbal"
  },

  /* ---------- Les deux membres ----------
     Textes bilingues : { en: "…", fr: "…" } (le bouton FR / EN du site choisit). */
  members: [
    {
      name: "Rémi Godard",
      role: { en: "Photographer, filmmaker, editor & colourist", fr: "Photographe, vidéaste, monteur & étalonneur" },
      portrait: "assets/img/about/membre-photographie.jpg",
      bio: {
        en: "A photographer, filmmaker, editor and colourist with many sides: sport, nature and concerts.",
        fr: "Photographe, vidéaste, monteur et étalonneur aux multiples facettes : le sport, la nature et les concerts."
      },
      instagram: "https://www.instagram.com/godard_rem/",
      instagramHandle: "@godard_rem",
      email: "godardrem@gmail.com",
      phone: "06 29 54 68 52"
    },
    {
      name: "Jonathan Millien",
      role: { en: "Camera operator & director", fr: "Cadreur & réalisateur" },
      portrait: "assets/img/about/membre-video.jpg",
      bio: {
        en: "Passionate about martial arts and a former high-level athlete. Today I move between camera work, directing and sport.",
        fr: "Passionné d’arts martiaux, ancien sportif de haut niveau. Aujourd’hui, j’alterne entre cadrage, réalisation et sport."
      },
      instagram: "https://www.instagram.com/through_the_alphalens/",
      instagramHandle: "@through_the_alphalens",
      email: "jo.millien@gmail.com",
      phone: "06 03 03 38 24"
    }
  ],

  /* Ce que fait Lūm (liste courte affichée sur About et l'accueil) */
  services: [
    { en: "Live photography & concert films", fr: "Photo live & films de concert" },
    { en: "Music videos & live sessions", fr: "Clips & live sessions" },
    { en: "Short films & directing", fr: "Courts métrages & réalisation" },
    { en: "Documentary & backstage", fr: "Documentaire & coulisses" },
    { en: "Portraits & artist imagery", fr: "Portraits & images d'artistes" },
    { en: "Brand & editorial content", fr: "Contenus de marque & éditoriaux" }
  ],

  /* ---------- PAGE « SERVICES » (Nos services) ----------
     3 cartes. Pour chacune : title (grand titre, en anglais), tags (petites
     étiquettes), text (description FR / EN), image : numéro de la photothèque
     ou chemin d'une image. On peut ajouter ou retirer une carte. */
  serviceCards: {
    title: { en: "Our services", fr: "Nos services" },
    cards: [
      {
        title: "Photography",
        tags: [{ en: "Live", fr: "Live" }, { en: "Portraits", fr: "Portraits" }],
        text: {
          en: "Concerts, tours and artist portraits: images that carry the light and the energy of the stage.",
          fr: "Concerts, tournées et portraits d'artistes : des images qui gardent la lumière et l'énergie de la scène."
        },
        image: "27"
      },
      {
        title: "Film & Direction",
        tags: [{ en: "Shooting", fr: "Tournage" }, { en: "Music videos", fr: "Clips" }],
        text: {
          en: "Concert films, music videos, live sessions and short films, from the idea to the shoot.",
          fr: "Films de concert, clips, live sessions et courts métrages, de l'idée au tournage."
        },
        image: "assets/img/backstage/backstage-01.jpg"
      },
      {
        title: "Post-production",
        tags: [{ en: "Editing", fr: "Montage" }, { en: "Colour grading", fr: "Étalonnage" }],
        text: {
          en: "Editing and colour grading in-house, for a consistent look from the first frame to the last.",
          fr: "Montage et étalonnage faits par nous, pour une image cohérente de la première à la dernière seconde."
        },
        image: "17"
      }
    ]
  },

  /* ---------- PHOTOTHÈQUE ----------
     Toutes les photos du site, rangées par numéro.
     Fichiers : assets/photos/NUMÉRO-m.jpg (grille) et NUMÉRO-l.jpg (plein écran).
     Ailleurs dans ce fichier, on cite une photo par son numéro, ex. "09".
     Le commentaire en fin de ligne = nom du fichier d'origine. */
  library: {
    "00": { w: 2200, h: 1724, artist: "Broken Back", venue: "La Nef, Angoulême" },   // 1f6b6aba-1.BROKENBACK.jpeg
    "01": { w: 1622, h: 2028, artist: "Fatoumata Diawara", venue: "L'Olympia, Paris" },   // 8894e919-A7407386-Editt.png
    "02": { w: 2200, h: 1523, artist: "Broken Back", venue: "La Nef, Angoulême" },   // 93553716-2.BROKENBACK.jpeg
    "03": { w: 1376, h: 1720 },   // 9e225399-Screenshot_2026-12-15_at_16-37-29_Instagram.png
    "04": { w: 1718, h: 2200, artist: "Pépite", venue: "Festival Transe Atlantique, Saintes" },   // d1ff4443-1.2.Pe_pite.jpg
    "05": { w: 1724, h: 2157, artist: "Pierre de Maere", venue: "L'Olympia, Paris" },   // e9f51f48-_ze_ezlmf_e.png
    "06": { w: 2200, h: 1620, artist: "James Baker", venue: "Festival Transe Atlantique, Saintes" },   // fc48ad12-1.2.FRE_RESGODARD.jpg
    "07": { w: 1513, h: 2121, artist: "Amy Gadiaga" },   // 2.godard_rem.png
    "08": { w: 1467, h: 2200, artist: "ZAZ", venue: "L'Olympia, Paris" },   // 6.png
    "09": { w: 1467, h: 2200, artist: "Pierre de Maere", venue: "L'Olympia, Paris" },   // A7400209-Edit.png
    "10": { w: 1760, h: 2200, artist: "Pierre de Maere", venue: "L'Olympia, Paris" },   // A7400471-Enhanced-NR-Edit.png
    "11": { w: 1760, h: 2200, artist: "EsDeeKid", venue: "L'Olympia, Paris" },   // A7408781-Enhanced-NR-Edit.png
    "12": { w: 2200, h: 1928, artist: "Broken Back", venue: "La Nef, Angoulême" },   // BROKEN.png
    "13": { w: 1652, h: 2066, artist: "EsDeeKid", venue: "L'Olympia, Paris" },   // Calque 0 copie 5@1x_1-1.png
    "14": { w: 1620, h: 2200, artist: "Julien Granel", venue: "Festival Transe Atlantique, Saintes" },   // FRÈRES.GODARD.jpg
    "15": { w: 1376, h: 1720 },   // Screenshot 2026-12-15 at 16-37-47 Instagram.png
    "16": { w: 1484, h: 1484 },   // Screenshot 2026-12-15 at 18-13-02 Instagram.png
    "17": { w: 2200, h: 1822, artist: "Favé", venue: "La Cigale, Paris" },   // Teinte_Saturation 1 copie.png
    "18": { w: 2200, h: 1467 },   // ZAZ.O@godard_rem.jpg
    "19": { w: 1954, h: 2200, artist: "Aupinard", venue: "Salle Pleyel, Paris" },   // aupinard18.png
    "20": { w: 1902, h: 2200, artist: "Aupinard", venue: "Salle Pleyel, Paris" },   // aupinard4.png
    "21": { w: 1706, h: 2136, artist: "EsDeeKid", venue: "L'Olympia, Paris" },   // ejfpz.png
    "22": { w: 1672, h: 2144, artist: "Fatoumata Diawara", venue: "L'Olympia, Paris" },   // fatoujoferfr copie.jpg
    "23": { w: 1571, h: 2200, artist: "Pierre de Maere", venue: "L'Olympia, Paris" },   // gsfgsfg.png
    "24": { w: 1467, h: 2200, artist: "Fatoumata Diawara", venue: "L'Olympia, Paris" },   // ikbj;.png
    "25": { w: 1650, h: 2200, artist: "Favé", venue: "La Cigale, Paris" },   // new.png
    "26": { w: 1759, h: 2200, artist: "Fatoumata Diawara", venue: "L'Olympia, Paris" },   // npkmllll.png
    "27": { w: 1760, h: 2200, artist: "Pierre de Maere", venue: "L'Olympia, Paris" },   // sdfsdfsd.png
    "28": { w: 1827, h: 1714, artist: "Aupinard", venue: "Salle Pleyel, Paris" },   // toooopaupinard.png
    "29": { w: 1290, h: 1720 },   // zaz affiche .png
    "30": { w: 1698, h: 2200 },   // zaz.png
    "31": { w: 1803, h: 2200 },   // zazzrez.png
    "32": { w: 1665, h: 2200, artist: "Favé", venue: "La Cigale, Paris" },   // zesfr.png
  },

  /* ---------- VITRINE (accueil) ----------
     Les affiches défilent au centre, les photos sont autour.
     L'ORDRE DES LISTES = L'ORDRE À L'ÉCRAN : déplacez simplement les numéros.
     Astuce : sur l'accueil, le bouton « Arranger » permet de les glisser-déposer
     puis de copier la nouvelle liste ici. */
  showcase: {
    title: "Selected work",
    posters: [
      { id: "03", artist: "ZAZ", caption: "Arena Tour 2026" },
      { id: "30", artist: "ZAZ", caption: "Tournée des Zéniths" },
      { id: "29", artist: "ZAZ", caption: "Festivals 2026" },
      { id: "15", artist: "ZAZ", caption: "Arenas Tour · Soutien associatif" },
      { id: "31", artist: "ZAZ", caption: "[Titre de l'affiche]" },
      { id: "16", artist: "ZAZ", caption: "Organique Tour · España" }
    ],
    left:  ["09", "22", "14", "28", "05", "20"],
    right: ["10", "27", "12", "25", "23", "32"]
  },

  /* ---------- PHOTOGRAPHY — LIVE ----------
     Chaque projet = une page. "featured: true" = affiché sur l'accueil.
     "photos" = liste de numéros de la photothèque, dans l'ordre voulu.
     Version 2 : toutes les séries sont sur UNE page, une section par thème.
     Au survol d'une photo : artiste, lieu, date. Pour les séries, on les renseigne
     photo par photo dans la photothèque, ex. "22": { w: .., h: .., artist: "Nom", venue: "Salle, Ville", date: "Mars 2026" }.
     Les photos sont classées en SÉRIES PAR LUMIÈRE (Blue, Red, Backlight, Amber)
     plutôt que par artiste. Pour créer un projet par artiste, copier un bloc,
     changer slug / artist / event et y déplacer les numéros. */
  /* ---------- Page Photography (v3) ----------
     artists : les noms affichés en haut de la page, dans cet ordre.
       Pour qu'un nom devienne cliquable (filtre), ajouter artist: "Nom"
       à ses photos dans la photothèque (library), ex. "10": { w:…, h:…, artist: "ZAZ", venue: "…", date: "…" }.
     palette : la mosaïque, bloc par bloc, de haut en bas (rangée par couleur / ambiance).
       Pour déplacer une photo : changer son numéro de place, ou d'un bloc à l'autre.
       Formes de blocs (nombre de photos entre parenthèses) :
         "big-left" (5)    une grande photo à gauche + 4 petites
         "big-right" (5)   4 petites + une grande à droite
         "big-center" (5)  2 petites, une grande au centre, 2 petites
         "wide-left" (3)   une photo en largeur (paysage) + 2 verticales
         "wide-center" (3) verticale, paysage au centre, verticale
         "three" (3)       trois verticales moyennes
         "four" (4)        quatre verticales
         "wides-big" (3)   deux paysages l'un sur l'autre + une grande verticale */
  artists: ["Pierre de Maere", "Fatoumata Diawara", "ZAZ", "Favé", "Aupinard", "EsDeeKid", "Broken Back", "Pépite", "Julien Granel", "James Baker", "Amy Gadiaga"],
  /* ---------- ACCUEIL : section « Photography — Live » ----------
     Une seule mosaïque, photos de tous les artistes mélangées.
     Mises en page possibles : big-left, big-right, big-center, wide-left,
     wide-center, three, four, wides-big (comme pour la palette). */
  homePhotos: [
    { layout: "big-left",  photos: ["27", "25", "08", "22", "14"] },
    { layout: "big-right", photos: ["19", "11", "04", "12", "30"] }
  ],

  palette: [
    { layout: "big-left",    photos: ["10", "27", "19", "23", "25"] },   // bleus
    { layout: "wide-center", photos: ["04", "17", "24"] },
    { layout: "wide-left",   photos: ["12", "26", "01"] },               // bleu → rouge
    { layout: "big-right",   photos: ["08", "14", "11", "28", "22"] },   // violets, magentas
    { layout: "wide-center", photos: ["13", "18", "32"] },               // rouges, orangés
    { layout: "four",        photos: ["31", "05", "20", "07"] },         // ambre, chaud
    { layout: "wide-center", photos: ["21", "00", "09"] },
    { layout: "wides-big",   photos: ["06", "02", "30"] }                // contre-jours, nuit
  ],

  /* ---------- SON au survol (page Photography) ----------
     Pour chaque artiste : le titre joué (extrait officiel de 15 s, trouvé
     automatiquement sur Apple Music à partir du nom + du titre) et le lien Spotify
     affiché pendant l'écoute. Laisser track vide = titre le plus connu trouvé. */
  sounds: {
    "Pierre de Maere":   { track: "Un jour je marierai un ange", spotify: "https://open.spotify.com/track/6IQZk98yvwlSVy9xSGvWbo", preview: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/1a/21/5a/1a215a99-8918-b2a7-b6ab-785828d754ac/mzaf_4419771295456785871.plus.aac.p.m4a" },
    "Fatoumata Diawara": { track: "Nterini", spotify: "https://open.spotify.com/track/4xAUEwVbO5BhqsH49CAOhI", preview: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/96/c5/55/96c5556b-4cf6-f3b0-0778-5978dd6049ab/mzaf_5162913060963294447.plus.aac.p.m4a" },
    "ZAZ":               { track: "Je veux", spotify: "https://open.spotify.com/track/734dz1YaFITwawPpM25fSt", preview: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/87/10/83/871083b9-3f9a-5cd0-38ae-a3fc1a6bdf95/mzaf_9494055021183912606.plus.aac.p.m4a" },
    "Favé":              { track: "Mode Avion", spotify: "https://open.spotify.com/artist/20JMfmzDb5cjHxEoMXXMyY", preview: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/4d/5d/ca/4d5dcab3-fdc1-1e51-50cd-be367b1a0d9a/mzaf_4607976353216584298.plus.aac.p.m4a" },
    "Aupinard":          { track: "j'ai encore rêvé d'elle", spotify: "https://open.spotify.com/track/60WnlL6rRVJbbEFjwHdSW1", preview: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/cd/d0/6d/cdd06dab-6594-e68f-9c2a-e916e4e32710/mzaf_8004745252142947618.plus.aac.p.m4a" },
    "EsDeeKid":          { track: "4 Raws", spotify: "https://open.spotify.com/track/554qQSs9lpRVq6TlaaiIKT" },
    "Broken Back":       { track: "Halcyon Birds", spotify: "https://open.spotify.com/track/1WC2ctyzNjpgkhF0dplias", preview: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/1d/73/3a/1d733aa8-2c36-ed89-2591-2621bc579a32/mzaf_4924517001590320776.plus.aac.p.m4a" },
    "Pépite":            { track: "Tant de peine", spotify: "https://open.spotify.com/artist/0oA0cg7ajEwV0EXKCAlQ63", preview: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/a0/a1/04/a0a1040b-4498-c146-995f-31c1e6331746/mzaf_6283412219159649981.plus.aac.p.m4a" },
    "Julien Granel":     { track: "Sunlight", spotify: "https://open.spotify.com/track/72dO0actkCPpF7dJIwXoV8", preview: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/48/81/8f/48818fd2-acb9-d8e7-cc34-7de8f9a8172c/mzaf_11531884643103876665.plus.aac.p.m4a" },
    "James Baker":       { track: "Ma base", spotify: "https://open.spotify.com/track/68KdYhrEppDrJKKfq2iPTC", preview: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview123/v4/52/b0/b3/52b0b359-7865-7243-ecb5-f0784b5c1f7b/mzaf_60611485085780918.plus.aac.p.m4a" },
    "Amy Gadiaga":       { track: "who knows", spotify: "https://open.spotify.com/artist/0dxlAHVTQOgD6ZRwSeit7x", preview: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/5f/e6/47/5fe647f0-0f21-9564-a5af-c9e5eb1d350c/mzaf_13421378008638635210.plus.aac.p.m4a" }
  },

  photoProjects: [
    {
      slug: "zaz",
      artist: "ZAZ",
      event: "Tours, live & posters",
      venue: "Arenas, Zéniths & festivals", city: "Europe", date: "2023 — 2026",
      type: "Tour", featured: true, cover: 1,
      photos: ["18", "30", "31", "03", "29", "15", "16"]
    },
    {
      slug: "blue-light",
      artist: "Blue Light",
      event: "Live series — cold light, haze and silhouettes",
      venue: "Various", city: "Various", date: "Ongoing",
      type: "Series", series: true, featured: true, cover: 1,
      photos: ["10", "27", "23", "19", "12", "24", "25", "17", "04"]
    },
    {
      slug: "red-light",
      artist: "Red Light",
      event: "Live series — red stage light, close and physical",
      venue: "Various", city: "Various", date: "Ongoing",
      type: "Series", series: true, featured: true, cover: 0,
      photos: ["22", "28", "14", "01", "08", "11", "26"]
    },
    {
      slug: "backlight",
      artist: "Backlight",
      event: "Live series — spotlights, shadows and contre-jour",
      venue: "Various", city: "Various", date: "Ongoing",
      type: "Series", series: true, featured: true, cover: 0,
      photos: ["09", "02", "06", "13", "07", "21"]
    },
    {
      slug: "amber",
      artist: "Amber",
      event: "Live series — warm light, tungsten and skin",
      venue: "Various", city: "Various", date: "Ongoing",
      type: "Series", series: true, featured: false, cover: 0,
      photos: ["05", "00", "20", "32"]
    }
  ],

  /* ---------- FILM — LIVE & CONCERTS ----------
     provider : "vimeo", "youtube" ou "instagram" ; id : identifiant de la vidéo.
     poster : image d'aperçu (facultatif, sinon cadre vide). */
  films: [
    {
      title: "Je pardonne",
      artist: "ZAZ",
      venue: "",
      date: "",
      type: "Making of",
      provider: "youtube", id: "lOtm85rpwGQ", poster: "",
      featured: true
    },
    {
      title: "Animaux fragiles",
      artist: "ZAZ & Ycare",
      venue: "",
      date: "",
      type: "Making of",
      provider: "youtube", id: "xO5xqCCmvdY", poster: "",
      featured: true
    },
    {
      title: "Sains et saufs",
      artist: "ZAZ",
      venue: "",
      date: "",
      type: { en: "Album making of", fr: "Making of de l'album" },
      provider: "youtube", id: "1-F7w9RUXHs", poster: "",
      featured: true
    },
    {
      title: "Tout là-haut",
      artist: "ZAZ",
      venue: "",
      date: "",
      type: "Making of",
      provider: "youtube", id: "9C1Qts8Me6M", poster: "",
      featured: false
    },
    {
      title: "Les Arts O'Matik 2025",
      artist: "Festival Les Arts O'Matik",
      venue: "",
      date: "2025",
      type: "Aftermovie",
      provider: "youtube", id: "nXzpQeiN0h4", poster: "",
      featured: false
    }
  ,
    {
      title: "[Titre de la vidéo]",
      artist: "[Nom de l'artiste]",
      venue: "[Lieu]",
      date: "[Mois Année]",
      type: "[Type de réalisation]",
      // Instagram : id = la partie après /p/ ou /reel/ dans l'adresse
      provider: "instagram", id: "DX9o_nbMXcX", poster: "",
      featured: false
    },
    {
      title: "[Titre de la vidéo]",
      artist: "[Nom de l'artiste]",
      venue: "[Lieu]",
      date: "[Mois Année]",
      type: "[Type de réalisation]",
      provider: "instagram", id: "DV_P8cgjMZJ", poster: "",
      featured: false
    },
    {
      title: "[Titre de la vidéo]",
      artist: "[Nom de l'artiste]",
      venue: "[Lieu]",
      date: "[Mois Année]",
      type: "[Type de réalisation]",
      provider: "instagram", id: "DU0bX-wDIgf", poster: "",
      featured: false
    }
  ],

  /* ---------- INSTAGRAM (accueil) : téléphone au centre ----------
     posts, dans l'ordre de défilement. Deux façons d'ajouter une vidéo :
     - vidéo hébergée sur le site (recommandé, lecture fiable) :
       { video: "assets/video/xx.mp4", poster: "assets/video/xx.jpg", title: "…", link: "adresse du reel (facultatif)" }
     - ou l'identifiant d'un reel Instagram (la partie après /p/ ou /reel/),
       affiché avec le lecteur d'Instagram (moins fiable). */
  instagramWall: {
    accounts: [
      { handle: "@through_the_alphalens", url: "https://www.instagram.com/through_the_alphalens/", who: "Jonathan Millien" },
      { handle: "@godard_rem", url: "https://www.instagram.com/godard_rem/", who: "Rémi Godard" }
    ],
    posts: [
      { video: "assets/video/zaz-1.mp4", poster: "assets/video/zaz-1.jpg", title: "ZAZ — Live" },
      { video: "assets/video/zaz-2.mp4", poster: "assets/video/zaz-2.jpg", title: { en: "ZAZ — On tour", fr: "ZAZ — En tournée" } },
      { video: "assets/video/zaz-3.mp4", poster: "assets/video/zaz-3.jpg", title: { en: "ZAZ — On tour", fr: "ZAZ — En tournée" } },
      { video: "assets/video/zaz-4.mp4", poster: "assets/video/zaz-4.jpg", title: "ZAZ — Live" },
      { video: "assets/video/zaz-5.mp4", poster: "assets/video/zaz-5.jpg", title: { en: "ZAZ — On tour", fr: "ZAZ — En tournée" } },
      { video: "assets/video/zaz-6.mp4", poster: "assets/video/zaz-6.jpg", title: "ZAZ — Live" }
    ]
  },

  /* ---------- BACKSTAGE ----------
     kind : "photo" ou "video". Pour une vidéo : provider + id comme pour les films. */
  backstage: [
    {
      kind: "photo",
      src: "assets/img/backstage/backstage-01.jpg", w: 3, h: 2,
      title: "ZAZ",
      artist: "",
      place: "",
      date: ""
    },
    {
      kind: "video", provider: "vimeo", id: "", poster: "",
      title: "[Répétitions]",
      artist: "[Nom de l'artiste]",
      place: "[Lieu]",
      date: "[Mois Année]"
    },
    {
      kind: "photo", src: "", w: 2, h: 3,
      title: "[Loges]",
      artist: "[Nom de l'artiste]",
      place: "[Lieu]",
      date: "[Mois Année]"
    },
    {
      kind: "photo", src: "", w: 3, h: 2,
      title: "[Balance son]",
      artist: "[Nom de l'artiste]",
      place: "[Lieu]",
      date: "[Mois Année]"
    },
    {
      kind: "video", provider: "youtube", id: "", poster: "",
      title: "[Sur la route]",
      artist: "[Nom de l'artiste]",
      place: "[Lieu]",
      date: "[Mois Année]"
    }
  ]
};
