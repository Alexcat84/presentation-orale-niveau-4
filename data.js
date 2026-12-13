/* ===========================================================
   CONTENIDO DE LA PRESENTACIÓN: edita aquí textos y orden.
   - Cada "node" es un capítulo (un nodo en el canvas).
   - "pages" se muestran una a una, como pasar páginas de un libro.
   - Tipos de página: image | video | youtube | zoom (mapa animado) | text | list
   - "flag": "hn" o "sv" en una página = la bandera y el país de esa foto (arriba a la izquierda).
   - "script"  = guion (tecla N y modo presentador P; el público no lo ve).
   - "speaker" = quién habla: "Eugenia", "Alexis" o "Ensemble".
   - "bullets" (opcional) = lista corta (máx. 5) que la portada del capítulo muestra en lugar de "chips".
   - "appendix: true" = el nodo va después del "Merci" (fuentes).
   - Si un archivo de "src" todavía no está en media/ (ver media/disponibles.js),
     la página muestra un placeholder con el texto de "placeholder".
   - Fuente: Deux_pays_une_tradition.pptx (ver MEDIOS.md y REFERENCIA.md).
   =========================================================== */
window.PRESENTATION = {
  title: "Deux pays, une tradition",
  titleLines: ["Deux pays,", "une tradition"],
  subtitle: "Les tapis de la Semaine sainte",
  eyebrow: "À la découverte de nos pays !",
  author: "Eugenia & Alexis",
  route: ["🇭🇳 Honduras", "+", "Salvador 🇸🇻"],
  meta: "Présentation orale • Français",
  channel: "presentation-tapis-semaine-sainte",

  speakers: {
    Eugenia: { label: "Eugenia", flag: "🇭🇳", color: "#1fb6e0" },
    Alexis: { label: "Alexis", flag: "🇸🇻", color: "#2f6bff" },
    Ensemble: { label: "Ensemble", flag: "🇭🇳🇸🇻", color: "#ffd166" }
  },

  intro: {
    speaker: "Ensemble",
    script:
      "Eugenia : Bonjour à tous ! Je m’appelle Eugenia et je viens du Honduras. Alexis : Bonjour ! Je m’appelle Alexis et je viens du Salvador. Eugenia : Aujourd’hui, nous allons vous présenter une tradition que nos deux pays partagent : les tapis de la Semaine sainte."
  },

  nodes: [
    {
      id: "pays",
      emoji: "🤝",
      kicker: "🇭🇳 Honduras · Salvador 🇸🇻",
      title: "Nos deux pays",
      mark: "H + S",
      color: "#e9b949",
      speaker: "Eugenia",
      chips: ["Deux pays voisins", "Amérique centrale", "Une tradition commune"],
      bullets: ["Deux pays voisins en Amérique centrale", "Honduras : Comayagua", "Salvador : Sonsonate", "Une tradition commune"],
      script:
        "Eugenia : Regardez la carte : voici l’Amérique. Au centre, il y a l’Amérique centrale. Ici, le Honduras, mon pays, et ici, le Salvador, le pays d’Alexis. Ce sont deux pays voisins. Et voici nos deux villes : Comayagua et Sonsonate. Alexis : Nous avons choisi ce sujet parce que, chez nous, tout le monde connaît les tapis : chaque année, on les voit dans les rues. C’est une tradition religieuse et culturelle commune, et c’est un sujet qui nous rapproche.",
      pages: [
        // carte animée : l’Amérique, puis l’Amérique centrale, puis nos deux pays (tools/generar-mapa-zoom.py)
        { type: "zoom", poster: "media/carte-pays.svg", caption: "Le Honduras et le Salvador, deux pays voisins",
          zoom: { s: 23.926, sm: 4.891, hn: [58.02, 44.75], sv: [38.87, 80.0] } }
      ]
    },
    {
      id: "origine",
      emoji: "✝️",
      kicker: "🇭🇳 Honduras · Salvador 🇸🇻",
      title: "L’origine de la tradition",
      mark: "1963",
      color: "#a25ae6",
      speaker: "Alexis",
      chips: ["Espagne", "Années 1950", "Comayagua, 1963"],
      bullets: ["Une tradition catholique : honorer Jésus-Christ", "Origine : les tapis de fleurs d’Espagne", "Années 1950 : les tapis de sciure au Guatemala", "1963 : premier tapis à Comayagua, fait par une Salvadorienne", "Ancienne ou récente ? Les deux !"],
      script:
        "Cette tradition est liée à la religion catholique : les tapis servent à honorer Jésus-Christ. Son origine ? Les tapis de fleurs pour les processions viennent d’Espagne. Selon les historiens, la tradition des tapis de sciure arrive au Guatemala dans les années 1950, puis au Salvador et au Honduras. À Comayagua, le 13 mars 1963, Miriam Mejía de Zapata, une femme d’origine salvadorienne, a fait le premier tapis devant la cathédrale. C’était un agneau, pour célébrer l’arrivée du nouvel évêque. Ensuite, sa famille a transmis la tradition. Alors, est-ce une tradition ancienne ou récente ? L’idée vient d’une vieille tradition d’Espagne, mais nos tapis de sciure sont récents : ils ont environ soixante ans. Cette histoire montre le lien entre nos deux pays. Voici la cathédrale de Comayagua, au Honduras, et la cathédrale de Sonsonate, au Salvador.",
      pages: [
        { type: "image", src: "media/comayagua-cathedrale.webp", flag: "hn", caption: "La cathédrale de Comayagua", placeholder: "La cathédrale de Comayagua" },
        { type: "image", src: "media/sonsonate-cathedrale.webp", flag: "sv", caption: "La cathédrale de Sonsonate", placeholder: "La cathédrale de Sonsonate" }
      ]
    },
    {
      id: "quand-ou",
      emoji: "🌿",
      kicker: "🇭🇳 Honduras · Salvador 🇸🇻",
      title: "Quand et où ?",
      mark: "Mars · avril",
      color: "#e05263",
      speaker: "Eugenia",
      chips: ["Mars ou avril", "Vendredi saint", "Comayagua", "Sonsonate"],
      bullets: ["Chaque année, en mars ou en avril", "Le jour des tapis : le Vendredi saint", "Honduras : Comayagua", "Salvador : Sonsonate et Izalco (patrimoine depuis 2013)"],
      script:
        "Eugenia : La tradition a lieu chaque année pendant la Semaine sainte, en mars ou en avril. La date change chaque année. Le jour le plus important, c’est le Vendredi saint : les tapis décorent les rues où passe le cortège. Au Honduras, Comayagua est la ville la plus connue pour cette tradition. Alexis : Au Salvador, la Semaine sainte de Sonsonate est très importante : en 2013, elle a été déclarée patrimoine culturel religieux du pays. À Izalco, près de Sonsonate, on fait des tapis avec du sel, de la sciure, des fleurs et des feuilles.",
      pages: [
        { type: "image", src: "media/comayagua-rue.webp", flag: "hn", caption: "Une rue de Comayagua couverte de tapis", placeholder: "Une rue de Comayagua avec des tapis" },
        { type: "image", src: "media/sonsonate-nazareno.webp", flag: "sv", caption: "La Semaine sainte à Sonsonate", placeholder: "La Semaine sainte à Sonsonate" }
      ]
    },
    {
      id: "fabrication",
      emoji: "🎨",
      kicker: "Savoir-faire",
      title: "Comment fabrique-t-on les tapis ?",
      color: "#f2922b",
      speaker: "Eugenia",
      chips: ["Sciure de bois", "Pochoirs", "Couleurs"],
      bullets: ["1. Préparer la sciure et les couleurs", "2. Poser les pochoirs", "3. Remplir avec la sciure, le sable ou le sel", "4. Finir avant le passage du cortège"],
      script:
        "Il y a quatre étapes. D’abord, on prépare la sciure de bois et les couleurs. Ensuite, on pose des pochoirs, comme des moules, pour faire les motifs. Après, on remplit les motifs avec la sciure colorée. On termine le tapis avant le passage du cortège. Les familles et les bénévoles travaillent ensemble. On utilise aussi du sable et du sel colorés. Les motifs peuvent représenter des fleurs ou des symboles religieux.",
      links: [
        { text: "YouTube : Les tapis de sciure de Comayagua (Un MINuto con Honduras)", href: "https://www.youtube.com/watch?v=N3bkXOAS4YE" },
        { text: "YouTube : Documental Alfombras de Comayagua", href: "https://www.youtube.com/watch?v=WYgR9-o9tC8" }
      ],
      pages: [
        { type: "image", src: "media/fabrication-sciure.webp", caption: "On prépare la sciure colorée et les pochoirs", placeholder: "La sciure colorée et les pochoirs" },
        { type: "image", src: "media/fabrication-remplir.webp", caption: "On remplit les motifs avec la sciure", placeholder: "On remplit les motifs avec la sciure" },
        { type: "image", src: "media/tapis-termine.webp", caption: "Le tapis est terminé avant la procession", placeholder: "Un tapis terminé" }
      ]
    },
    {
      id: "grands-jours",
      emoji: "🌿",
      kicker: "Semaine sainte",
      title: "Les grands jours",
      color: "#5fb46f",
      speaker: "Alexis",
      chips: ["Vendredi saint", "Samedi saint", "Dimanche des Rameaux"],
      bullets: ["Dimanche des Rameaux : les rameaux", "Vendredi saint : les tapis", "Samedi saint : « Sábado de Gloria »", "Dimanche de Pâques : la résurrection"],
      script:
        "La Semaine sainte commence avec le dimanche des Rameaux : ce jour-là, tout le monde sort avec des rameaux. Ensuite, le Vendredi saint, c’est le jour des tapis. Le Samedi saint, chez nous, on l’appelle « Sábado de Gloria » : c’est un jour plus calme. Le soir, on célèbre la veillée pascale avec des bougies. Enfin, le dimanche de Pâques, on célèbre la résurrection de Jésus. Maintenant, regardez : voici le Vendredi saint à Izalco, au Salvador. Le cortège sort de l’église et passe sur les tapis. (Vidéo : 1 min 10 s.) Après la vidéo : Vous avez vu ? Le tapis disparaît en quelques secondes.",
      links: [
        { text: "YouTube : Procession du Santo Entierro à Izalco (Sonsonate)", href: "https://www.youtube.com/watch?v=FknAaZPFKSU" },
        { text: "YouTube : Miércoles Santo à Sonsonate (2024)", href: "https://www.youtube.com/watch?v=Xa-sT6O0StM" }
      ],
      pages: [
        // vidéo YouTube incrustée (jamais téléchargée) : de 2:00 à 3:10, le cortège sort de l’église et passe sur les tapis
        { type: "youtube", id: "FknAaZPFKSU", start: 120, end: 190, flag: "sv", poster: "media/izalco-procession.webp", caption: "Vendredi saint : le cortège à Izalco" }
      ]
    },
    {
      id: "participants",
      emoji: "👥",
      kicker: "Communauté",
      title: "Les participants, les activités et les vêtements",
      color: "#4fb3bf",
      speaker: "Alexis",
      chips: ["Familles et bénévoles", "Activités", "Cucuruchos", "Violet"],
      bullets: ["Qui ? Familles, jeunes, bénévoles, visiteurs", "Activités : tapis, messe, chemin de croix, cortège", "Vêtements : les « cucuruchos » et leur tunique", "Le violet : la couleur de la pénitence"],
      script:
        "Alexis : Les familles, les jeunes et les bénévoles participent. Il y a beaucoup d’activités : la fabrication des tapis pendant la nuit, la messe, le chemin de croix et le grand cortège du Vendredi saint. Les hommes qui portent les statues s’appellent les « cucuruchos ». Ils portent une longue tunique, souvent violette, et un tissu sur la tête. Le violet est la couleur de la pénitence. Eugenia : Sur cette photo de Comayagua, chez moi, la tunique est rouge et blanche. Alexis : Les visiteurs admirent les tapis : ce sont des décorations temporaires qui demandent beaucoup de travail.",
      pages: [
        { type: "image", src: "media/comayagua-pochoirs.webp", flag: "hn", caption: "Les jeunes et les bénévoles fabriquent les tapis", placeholder: "Les jeunes et les bénévoles fabriquent les tapis" },
        { type: "image", src: "media/procession-violette.webp", caption: "Les cucuruchos en violet", placeholder: "Les cucuruchos en violet" },
        { type: "image", src: "media/comayagua-procession.webp", flag: "hn", caption: "Les cucuruchos à Comayagua", placeholder: "Les cucuruchos à Comayagua" }
      ]
    },
    {
      id: "repas",
      emoji: "🍞",
      kicker: "À table",
      title: "Les repas traditionnels",
      color: "#c99bff",
      speaker: "Eugenia",
      chips: ["Pas de viande", "Poisson sec", "Torrejas", "En famille"],
      bullets: ["Pas de viande", "Le poisson sec : « forrado » ou en soupe", "Le dessert : les torrejas", "Des repas en famille"],
      script:
        "Eugenia : Pendant la Semaine sainte, on ne mange pas de viande, et beaucoup de familles ne boivent pas d’alcool. Traditionnellement, on mange du poisson sec. Alexis : Au Salvador, on le mange « forrado » : enrobé d’œuf et frit. Eugenia : Au Honduras, on le prépare souvent en soupe. Comme dessert, il y a les torrejas : du pain avec un sirop de panela et de la cannelle. Ce sont des repas partagés en famille.",
      pages: [
        { type: "image", src: "media/poisson-forrado.webp", caption: "Le poisson sec « forrado », enrobé d’œuf (Salvador)", placeholder: "Le poisson « forrado »" },
        { type: "image", src: "media/soupe-poisson.webp", caption: "La soupe de poisson (Honduras)", placeholder: "La soupe de poisson" },
        { type: "image", src: "media/torrejas.webp", caption: "Les torrejas, avec du sirop de panela et de la cannelle", placeholder: "Les torrejas" }
      ]
    },
    {
      id: "valeurs",
      emoji: "💜",
      kicker: "Ce que ça représente",
      title: "Le sens et les valeurs",
      color: "#d94fa6",
      speaker: "Alexis",
      chips: ["Foi", "Solidarité", "Créativité", "Transmission"],
      bullets: ["Le tapis : un chemin pour la procession", "Chaque dessin : une scène de la Bible", "Valeurs : foi, respect, solidarité, créativité", "Les enfants apprennent la tradition"],
      script:
        "Alexis : Que représente le tapis ? C’est un chemin décoré pour la procession. Chaque dessin raconte une scène de la Bible. Quand le cortège passe, il marche sur le tapis, et le tapis disparaît. Des heures de travail pour un seul passage ! Cette tradition représente la foi des croyants et le respect. Elle montre aussi la solidarité, le travail en équipe et la créativité. Elle est importante parce qu’elle rassemble les familles et les communautés. Eugenia : Et les enfants apprennent les traditions de leurs parents et de leurs grands-parents.",
      pages: [
        { type: "image", src: "media/familles-tapis.webp", caption: "Toute la famille travaille ensemble, même les enfants", placeholder: "Toute la famille travaille ensemble" },
        { type: "image", src: "media/san-salvador-tapis.webp", flag: "sv", caption: "Un long tapis à San Salvador", placeholder: "Un long tapis dans une rue" }
      ]
    },
    {
      id: "sources",
      appendix: true,
      emoji: "📚",
      kicker: "Références",
      title: "Sources et photos à consulter",
      color: "#9a93d9",
      chips: ["El Heraldo", "La Prensa", "Ministerio de Cultura"],
      script: "",
      pages: [
        {
          type: "list",
          emoji: "📚",
          title: "Sources",
          caption: "Sources",
          small: true,
          items: [
            { text: "El Heraldo : histoire des tapis de Comayagua", href: "https://www.elheraldo.hn/honduras/comayagua-mostrara-hermosas-alfombras-en-semana-santa-CKEH611542" },
            { text: "La Prensa : photos des tapis de Comayagua", href: "https://www.laprensa.hn/fotogalerias/honduras/honduras-coloridas-religiosas-alfombras-embellecen-comayagua-semana-santa-GB25427364" },
            { text: "Ministerio de Cultura : Semaine sainte à Sonsonate (patrimoine, décret n° 330 de 2013)", href: "https://www.cultura.gob.sv/semana-santa-del-departamento-de-sonsonate-cumplio-10-anos-como-patrimonio-cultural-religioso-de-el-salvador/" },
            { text: "El Heraldo : origine des tapis (Espagne, Guatemala, 1963)", href: "https://www.elheraldo.hn/honduras/alfombras-aserrin-semana-santa-fe-arte-tradicion-EG17110015" },
            { text: "La Prensa : le premier tapis de Comayagua (1963)", href: "https://www.laprensa.hn/honduras/las-alfombras-tradicion-de-medio-siglo-en-semana-santa-ERLP941630" },
            { text: "Diario El Salvador : le poisson enrobé d’œuf", href: "https://diarioelsalvador.com/el-pescado-envuelto-de-dona-enma-en-semana-santa/644647" },
            { text: "El Salvador.com : poisson sec, torrejas et fruits au miel", href: "https://www.elsalvador.com/?p=1212558" },
            { text: "Illustrations (Rameaux, Vendredi saint, Samedi saint, repas) : créées pour cette présentation." }
          ]
        },
        {
          type: "list",
          emoji: "📷",
          title: "Photos et cartes",
          caption: "Crédits des photos",
          small: true,
          items: [
            { text: "Photos de Comayagua (tapis et processions) : LeRoc, CC BY-SA 3.0", href: "https://commons.wikimedia.org/wiki/Category:Holy_Week_in_Comayagua" },
            { text: "Cathédrale de Comayagua : Montebrujo1, CC BY-SA 4.0 (photo recadrée)", href: "https://commons.wikimedia.org/wiki/File:CATEDRAL_DE_COMAYAGUA_circa_2008.JPG" },
            { text: "Cathédrale de Sonsonate : Xnia, CC BY-SA 3.0", href: "https://commons.wikimedia.org/wiki/File:CATEDRAL_DE_SONSONATE.JPG" },
            { text: "Semaine sainte à Sonsonate : Tatiana Flores de Constante, CC BY 4.0", href: "https://commons.wikimedia.org/wiki/File:20230403_Jes%C3%BAs_Nazareno_Sonsonate.jpg" },
            { text: "Procession à Izalco : Aherrera1996, CC BY-SA 4.0", href: "https://commons.wikimedia.org/wiki/File:Procesi%C3%B3n_de_Semana_Santa_en_Izalco.jpg" },
            { text: "Tapis à San Salvador : PatriciaTT, CC BY-SA 3.0", href: "https://commons.wikimedia.org/wiki/File:Alfombra_de_Semana_Santa_en_el_barrio_de_San_Jacinto.JPG" },
            { text: "Photos redimensionnées. Source : Wikimedia Commons." },
            { text: "Images d’illustration (fabrication, participants, valeurs, repas) : fournies par Eugenia et Alexis." },
            { text: "Vidéo (extrait de 2:00 à 3:10) : SINOPSIS FILMS, YouTube", href: "https://www.youtube.com/watch?v=FknAaZPFKSU" },
            { text: "Cartes, aussi la carte animée : créées pour cette présentation (données Natural Earth, domaine public)." }
          ]
        }
      ]
    }
  ],

  closing: {
    speaker: "Ensemble",
    title: "Deux pays, une tradition",
    big: ["Merci de votre", "attention !"],
    script:
      "Eugenia : Pour conclure, les tapis de la Semaine sainte sont une tradition qui unit nos deux pays. C’est un mélange de foi, d’art et de travail en famille. Alexis : Ici, au Canada, nous gardons cette tradition dans notre cœur, et nous sommes contents de la partager avec vous. Merci de votre attention ! Eugenia : Avez-vous des questions ?"
  }
};
