/* ===========================================================
   CONTENIDO DE LA PRESENTACIÓN: edita aquí textos y orden.
   - Cada "node" es un capítulo (un nodo en el canvas).
   - "pages" se muestran una a una, como pasar páginas de un libro.
   - Tipos de página: image | video | youtube | zoom (mapa animado) | text | list
   - "flag": "hn" o "sv" en una página = la bandera y el país de esa foto (arriba a la izquierda).
   - "script"  = guion (tecla N y modo presentador P; el público no lo ve).
   - "speaker" = quién habla: "Eugenia", "Alexis" o "Ensemble".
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
      "Bonjour à tous ! Aujourd’hui, nous allons vous présenter une tradition que nos deux pays partagent : les tapis de la Semaine sainte."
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
      script:
        "Regardez la carte : voici l’Amérique. Au centre, il y a l’Amérique centrale. Ici, le Honduras, et ici, le Salvador. Je viens du Honduras et mon collègue vient du Salvador. Ce sont deux pays voisins. Nous avons choisi cette tradition parce qu’elle fait partie de la culture de nos deux pays. C’est une tradition religieuse et culturelle commune, et c’est un sujet qui nous rapproche.",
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
      chips: ["Époque coloniale", "Jésus-Christ", "Comayagua, 1963"],
      script:
        "Cette tradition est liée à la religion catholique. Les tapis servent à honorer Jésus-Christ. Faire des tapis pour les processions, c’est une coutume ancienne : elle date de l’époque coloniale. Mais à Comayagua, la tradition est plus récente. Le 13 mars 1963, Miriam Mejía de Zapata, une femme d’origine salvadorienne, a réalisé un tapis devant la cathédrale de Comayagua. C’était un agneau, pour célébrer la nomination de l’évêque Bernardino Mazzarella. Ensuite, sa famille a transmis la tradition. Cette histoire montre le lien entre nos deux pays. Les églises sont le cœur de la tradition : voici la cathédrale de Comayagua, au Honduras, et la cathédrale de Sonsonate, au Salvador.",
      pages: [
        { type: "image", src: "media/comayagua-cathedrale.webp", flag: "hn", caption: "La cathédrale de Comayagua", placeholder: "La cathédrale de Comayagua" },
        { type: "image", src: "media/sonsonate-cathedrale.webp", flag: "sv", caption: "La cathédrale de Sonsonate", placeholder: "La cathédrale de Sonsonate" }
      ]
    },
    {
      id: "quand-ou",
      emoji: "📅",
      kicker: "🇭🇳 Honduras · Salvador 🇸🇻",
      title: "Quand et où ?",
      color: "#e05263",
      speaker: "Eugenia",
      chips: ["Mars ou avril", "Vendredi saint", "Comayagua", "Sonsonate"],
      script:
        "La tradition a lieu chaque année pendant la Semaine sainte, en mars ou en avril. La date change chaque année. Le jour le plus important, c’est le Vendredi saint. Les tapis décorent les rues où passent les processions. Au Honduras, Comayagua est particulièrement connue pour cette tradition. Au Salvador, on peut voir ces tapis à Sonsonate.",
      pages: [
        { type: "image", src: "media/carte-villes.svg", caption: "Comayagua (Honduras) et Sonsonate (Salvador)" },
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
      script:
        "D’abord, on prépare la sciure de bois et les couleurs. Ensuite, on dessine des motifs avec des pochoirs. Après, on remplit les motifs avec la sciure colorée. On termine le tapis avant la procession. Les familles et les bénévoles travaillent ensemble. On utilise aussi du sable et du sel colorés. Les motifs peuvent représenter des fleurs ou des symboles religieux.",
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
      chips: ["Dimanche des Rameaux", "Vendredi saint", "Samedi saint"],
      script:
        "La Semaine sainte commence avec le dimanche des Rameaux. Ce jour-là, tout le monde sort avec des rameaux. Le Vendredi saint, c’est le jour le plus important : tout le monde participe à la procession. Regardez : voici la procession du Vendredi saint à Izalco, au Salvador. Elle sort de l’église et elle passe sur les tapis. (Vidéo : 1 min 10 s.) Ensuite, il y a le Samedi saint : chez nous, on l’appelle « Sábado de Gloria ». C’est un jour plus calme. Le soir, on célèbre la veillée pascale avec des bougies.",
      links: [
        { text: "YouTube : Procession du Santo Entierro à Izalco (Sonsonate)", href: "https://www.youtube.com/watch?v=FknAaZPFKSU" },
        { text: "YouTube : Miércoles Santo à Sonsonate (2024)", href: "https://www.youtube.com/watch?v=Xa-sT6O0StM" }
      ],
      pages: [
        { type: "image", src: "media/semaine-sainte-jours.svg", caption: "Rameaux, Vendredi saint et Samedi saint" },
        { type: "image", src: "media/rameaux.webp", caption: "Le dimanche des Rameaux", placeholder: "Le dimanche des Rameaux : tout le monde sort avec des rameaux" },
        { type: "image", src: "media/vendredi-saint.webp", caption: "Le Vendredi saint", placeholder: "Le Vendredi saint : la procession sur les tapis" },
        // vidéo YouTube incrustée (jamais téléchargée) : de 2:00 à 3:10, la procession sort de l’église et passe sur les tapis
        { type: "youtube", id: "FknAaZPFKSU", start: 120, end: 190, flag: "sv", poster: "media/izalco-procession.webp", caption: "Vendredi saint : la procession à Izalco" },
        { type: "image", src: "media/samedi-saint.webp", caption: "Le Samedi saint (Sábado de Gloria)", placeholder: "Le Samedi saint : la veillée pascale" }
      ]
    },
    {
      id: "participants",
      emoji: "👥",
      kicker: "Communauté",
      title: "Les participants",
      color: "#4fb3bf",
      speaker: "Alexis",
      chips: ["Familles", "Jeunes", "Bénévoles", "Visiteurs"],
      script:
        "Les familles, les jeunes et les bénévoles participent. Les gens de la communauté fabriquent les tapis dans les rues, même les enfants. Pendant la procession, des hommes portent les statues sur leurs épaules. Ils portent une tunique violette ou rouge. Les croyants suivent la procession et les visiteurs admirent les tapis. Les tapis sont des décorations temporaires qui demandent beaucoup de travail.",
      pages: [
        { type: "image", src: "media/familles-tapis.webp", caption: "Les familles fabriquent les tapis, même les enfants", placeholder: "Les familles fabriquent les tapis" },
        { type: "image", src: "media/procession-violette.webp", caption: "Des hommes portent la statue sur leurs épaules", placeholder: "Des hommes portent la statue" },
        { type: "image", src: "media/comayagua-procession.webp", flag: "hn", caption: "La procession à Comayagua", placeholder: "La procession à Comayagua" },
        { type: "image", src: "media/izalco-procession.webp", flag: "sv", caption: "La procession à Izalco (Sonsonate)", placeholder: "La procession à Izalco" }
      ]
    },
    {
      id: "repas",
      emoji: "🍞",
      kicker: "À table",
      title: "Les repas traditionnels",
      color: "#c99bff",
      speaker: "Eugenia",
      chips: ["Pas de viande", "Poisson « forrado »", "Pas d’alcool", "Torrejas"],
      script:
        "Pendant la Semaine sainte, on ne mange pas de viande. C’est une tradition de manger du poisson « forrado » : c’est du poisson sec, enrobé d’œuf et frit. On le mange souvent en soupe. On ne boit pas d’alcool non plus. Les familles préparent aussi la soupe de poisson et les torrejas. Les torrejas, c’est un dessert à base de pain, avec du sirop et de la cannelle. Ce sont des repas partagés en famille.",
      pages: [
        { type: "image", src: "media/semaine-sainte-table.svg", caption: "Pas de viande, pas d’alcool : du poisson" },
        { type: "image", src: "media/poisson-forrado.webp", caption: "Le poisson « forrado », en soupe", placeholder: "Le poisson « forrado »" },
        { type: "image", src: "media/soupe-poisson.webp", caption: "La soupe de poisson", placeholder: "La soupe de poisson" },
        { type: "image", src: "media/torrejas.webp", caption: "Les torrejas, avec du sirop et de la cannelle", placeholder: "Les torrejas" }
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
      script:
        "Cette tradition représente la foi des croyants et le respect. Elle montre aussi la solidarité, le travail en équipe et la créativité. Elle est importante parce qu’elle rassemble les familles et les communautés. Les enfants apprennent les traditions de leurs parents et de leurs grands-parents.",
      pages: [
        { type: "image", src: "media/procession-foi.webp", caption: "La foi des croyants", placeholder: "La foi des croyants pendant la procession" },
        { type: "image", src: "media/san-salvador-tapis.webp", flag: "sv", caption: "Un long tapis à San Salvador", placeholder: "Un long tapis dans une rue" },
        { type: "image", src: "media/comayagua-procession-2.webp", flag: "hn", caption: "La procession à Comayagua", placeholder: "La procession à Comayagua" }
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
          items: [
            { text: "El Heraldo : histoire des tapis de Comayagua", href: "https://www.elheraldo.hn/honduras/comayagua-mostrara-hermosas-alfombras-en-semana-santa-CKEH611542" },
            { text: "La Prensa : photos des tapis de Comayagua", href: "https://www.laprensa.hn/fotogalerias/honduras/honduras-coloridas-religiosas-alfombras-embellecen-comayagua-semana-santa-GB25427364" },
            { text: "Ministerio de Cultura : Semaine sainte à Sonsonate", href: "https://www.cultura.gob.sv/semana-santa-del-departamento-de-sonsonate-cumplio-10-anos-como-patrimonio-cultural-religioso-de-el-salvador/" },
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
            { text: "Cathédrale de Comayagua : Einkimadu, CC BY-SA 4.0", href: "https://commons.wikimedia.org/wiki/File:La_Catedral_de_Comaygua_en_2018.jpg" },
            { text: "Cathédrale de Sonsonate : Xnia, CC BY-SA 3.0", href: "https://commons.wikimedia.org/wiki/File:CATEDRAL_DE_SONSONATE.JPG" },
            { text: "Semaine sainte à Sonsonate : Tatiana Flores de Constante, CC BY 4.0", href: "https://commons.wikimedia.org/wiki/File:20230403_Jes%C3%BAs_Nazareno_Sonsonate.jpg" },
            { text: "Procession à Izalco : Aherrera1996, CC BY-SA 4.0", href: "https://commons.wikimedia.org/wiki/File:Procesi%C3%B3n_de_Semana_Santa_en_Izalco.jpg" },
            { text: "Tapis à San Salvador : PatriciaTT, CC BY-SA 3.0", href: "https://commons.wikimedia.org/wiki/File:Alfombra_de_Semana_Santa_en_el_barrio_de_San_Jacinto.JPG" },
            { text: "Photos redimensionnées. Source : Wikimedia Commons." },
            { text: "Images d’illustration (fabrication, participants, foi, repas) : fournies par Eugenia et Alexis." },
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
      "Nous partageons une tradition qui rassemble nos communautés. Même si nous venons de deux pays différents, nous partageons des traditions et des valeurs communes. Merci de votre attention !"
  }
};
