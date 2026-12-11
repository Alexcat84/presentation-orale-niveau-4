/* ===========================================================
   CONTENIDO DE LA PRESENTACIÓN: edita aquí textos y orden.
   - Cada "node" es un capítulo (un nodo en el canvas).
   - "pages" se muestran una a una, como pasar páginas de un libro.
   - Tipos de página: image | video | text | list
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
      kicker: "🇭🇳 Honduras",
      title: "Nos deux pays",
      mark: "H + S",
      color: "#e9b949",
      speaker: "Eugenia",
      chips: ["Deux pays voisins", "Amérique centrale", "Une tradition commune"],
      script:
        "Je viens du Honduras et mon collègue vient du Salvador. Ce sont deux pays voisins en Amérique centrale. Nous avons choisi cette tradition parce qu’elle fait partie de la culture de nos deux pays. C’est une tradition religieuse et culturelle commune, et c’est un sujet qui nous rapproche.",
      pages: [
        { type: "image", src: "media/carte-pays.svg", caption: "Le Honduras et le Salvador, deux pays voisins" }
      ]
    },
    {
      id: "origine",
      emoji: "✝️",
      kicker: "🇸🇻 Salvador",
      title: "L’origine de la tradition",
      mark: "1963",
      color: "#a25ae6",
      speaker: "Alexis",
      chips: ["Époque coloniale", "Jésus-Christ", "Comayagua, 1963"],
      script:
        "Cette tradition est liée à la religion catholique. Les tapis servent à honorer Jésus-Christ. Faire des tapis pour les processions, c’est une coutume ancienne : elle date de l’époque coloniale. Mais à Comayagua, la tradition est plus récente. Le 13 mars 1963, Miriam Mejía de Zapata, une femme d’origine salvadorienne, a réalisé un tapis devant la cathédrale de Comayagua. C’était un agneau, pour célébrer la nomination de l’évêque Bernardino Mazzarella. Ensuite, sa famille a transmis la tradition. Cette histoire montre le lien entre nos deux pays.",
      pages: [
        { type: "image", src: "media/comayagua-cathedrale.webp", caption: "La cathédrale de Comayagua", placeholder: "La cathédrale de Comayagua" }
      ]
    },
    {
      id: "quand-ou",
      emoji: "📅",
      kicker: "🇭🇳 Honduras",
      title: "Quand et où ?",
      color: "#e05263",
      speaker: "Eugenia",
      chips: ["Mars ou avril", "Vendredi saint", "Comayagua", "Sonsonate"],
      script:
        "La tradition a lieu chaque année pendant la Semaine sainte, en mars ou en avril. La date change chaque année. Le jour le plus important, c’est le Vendredi saint. Les tapis décorent les rues où passent les processions. Au Honduras, Comayagua est particulièrement connue pour cette tradition. Au Salvador, on peut voir ces tapis à Sonsonate.",
      pages: [
        { type: "image", src: "media/carte-villes.svg", caption: "Comayagua (Honduras) et Sonsonate (Salvador)" },
        { type: "image", src: "media/comayagua-rue.webp", caption: "Une rue de Comayagua couverte de tapis", placeholder: "Une rue de Comayagua avec des tapis" },
        { type: "image", src: "media/sonsonate-nazareno.webp", caption: "La Semaine sainte à Sonsonate", placeholder: "La Semaine sainte à Sonsonate" }
      ]
    },
    {
      id: "fabrication",
      emoji: "🎨",
      kicker: "🇭🇳 Honduras",
      title: "Comment fabrique-t-on les tapis ?",
      color: "#f2922b",
      speaker: "Eugenia",
      chips: ["Sciure de bois", "Pochoirs", "Couleurs"],
      script:
        "D’abord, on prépare la sciure de bois et les couleurs. Ensuite, on dessine des motifs avec des pochoirs. Après, on remplit les motifs avec la sciure colorée. On termine le tapis avant la procession. Les familles et les bénévoles travaillent ensemble. On utilise aussi du sable et du sel colorés. Les motifs peuvent représenter des fleurs ou des symboles religieux. Voici notre mini tapis, fait à la maison !",
      links: [
        { text: "YouTube : Les tapis de sciure de Comayagua (Un MINuto con Honduras)", href: "https://www.youtube.com/watch?v=N3bkXOAS4YE" },
        { text: "YouTube : Documental Alfombras de Comayagua", href: "https://www.youtube.com/watch?v=WYgR9-o9tC8" }
      ],
      pages: [
        { type: "image", src: "media/comayagua-pochoirs.webp", caption: "Les pochoirs et la sciure colorée", placeholder: "Des personnes avec des pochoirs" },
        { type: "image", src: "media/comayagua-remplir.webp", caption: "On remplit les motifs", placeholder: "On remplit les motifs avec la sciure" },
        { type: "video", src: "media/tapis-timelapse.mp4", poster: "media/tapis-timelapse-poster.jpg", caption: "Notre mini tapis, en accéléré", placeholder: "Notre mini tapis de sciure, filmé en accéléré" }
      ]
    },
    {
      id: "activites",
      emoji: "🕯️",
      kicker: "🇸🇻 Salvador",
      title: "Les activités et les participants",
      color: "#5fb46f",
      speaker: "Alexis",
      chips: ["Dimanche des Rameaux", "Vendredi saint", "Familles", "Bénévoles"],
      script:
        "La Semaine sainte commence avec le dimanche des Rameaux. Ce jour-là, tout le monde sort avec des rameaux. Les familles, les jeunes et les bénévoles participent. Les gens de la communauté fabriquent les tapis dans les rues. Le Vendredi saint, tout le monde participe à la procession. La procession passe sur les tapis. Les visiteurs admirent les tapis. Les tapis sont des décorations temporaires qui demandent beaucoup de travail.",
      links: [
        { text: "YouTube : Miércoles Santo à Sonsonate (2024)", href: "https://www.youtube.com/watch?v=Xa-sT6O0StM" },
        { text: "YouTube : Procession du Santo Entierro à Izalco (Sonsonate)", href: "https://www.youtube.com/watch?v=FknAaZPFKSU" }
      ],
      pages: [
        { type: "image", src: "media/semaine-sainte-jours.svg", caption: "Le dimanche des Rameaux et le Vendredi saint" },
        { type: "image", src: "media/rameaux.webp", optional: true, caption: "Le dimanche des Rameaux" },
        { type: "image", src: "media/santa-tecla-tapis.webp", caption: "Un tapis dans une rue du Salvador", placeholder: "Un tapis dans une rue du Salvador" },
        { type: "image", src: "media/comayagua-procession.webp", caption: "La procession à Comayagua", placeholder: "La procession à Comayagua" },
        { type: "image", src: "media/izalco-procession.webp", caption: "La procession à Izalco (Sonsonate)", placeholder: "La procession à Izalco" },
        // vídeo de YouTube incrustado (nunca descargado): del minuto 2:00 al 4:00, necesita Internet
        { type: "youtube", id: "FknAaZPFKSU", start: 120, end: 240, poster: "media/izalco-procession.webp", caption: "La procession à Izalco, en vidéo" }
      ]
    },
    {
      id: "repas",
      emoji: "🍞",
      kicker: "🇭🇳 Honduras",
      title: "Les repas traditionnels",
      color: "#c99bff",
      speaker: "Eugenia",
      chips: ["Pas de viande", "Poisson « forrado »", "Pas d’alcool", "Torrejas"],
      script:
        "Pendant la Semaine sainte, on ne mange pas de viande. C’est une tradition de manger du poisson « forrado » : c’est du poisson sec, enrobé d’œuf et frit. On ne boit pas d’alcool non plus. Les familles préparent aussi d’autres plats traditionnels, par exemple la soupe de poisson et les torrejas. Les torrejas, c’est un dessert à base de pain. Les recettes peuvent varier selon les familles et les régions. Ce sont des repas partagés en famille.",
      pages: [
        { type: "image", src: "media/semaine-sainte-table.svg", caption: "Pas de viande, pas d’alcool : du poisson" },
        { type: "image", src: "media/poisson-forrado.webp", optional: true, caption: "Le poisson « forrado »" },
        { type: "image", src: "media/torrejas.webp", caption: "Nos torrejas", placeholder: "Nos torrejas (la photo des torrejas que nous apportons en classe)" }
      ]
    },
    {
      id: "valeurs",
      emoji: "💜",
      kicker: "🇸🇻 Salvador",
      title: "Le sens et les valeurs",
      color: "#d94fa6",
      speaker: "Alexis",
      chips: ["Foi", "Solidarité", "Créativité", "Transmission"],
      script:
        "Cette tradition représente la foi des croyants et le respect. Elle montre aussi la solidarité, le travail en équipe et la créativité. Elle est importante parce qu’elle rassemble les familles et les communautés. Les enfants apprennent les traditions de leurs parents et de leurs grands-parents.",
      pages: [
        { type: "image", src: "media/san-salvador-tapis.webp", caption: "Un long tapis à San Salvador", placeholder: "Un long tapis dans une rue" },
        { type: "image", src: "media/comayagua-procession-2.webp", caption: "La foi des croyants", placeholder: "La foi des croyants pendant la procession" }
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
            { text: "Illustrations (tapis, Rameaux, Vendredi saint, repas) : créées pour cette présentation." }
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
            { text: "Semaine sainte à Sonsonate : Tatiana Flores de Constante, CC BY 4.0", href: "https://commons.wikimedia.org/wiki/File:20230403_Jes%C3%BAs_Nazareno_Sonsonate.jpg" },
            { text: "Procession à Izalco : Aherrera1996, CC BY-SA 4.0", href: "https://commons.wikimedia.org/wiki/File:Procesi%C3%B3n_de_Semana_Santa_en_Izalco.jpg" },
            { text: "Tapis à Santa Tecla : Ll1324, CC0", href: "https://commons.wikimedia.org/wiki/File:Afombras_en_las_calles_de_El_Salvador_Viernes_Santo_.jpg" },
            { text: "Tapis à San Salvador : PatriciaTT, CC BY-SA 3.0", href: "https://commons.wikimedia.org/wiki/File:Alfombra_de_Semana_Santa_en_el_barrio_de_San_Jacinto.JPG" },
            { text: "Photos redimensionnées. Source : Wikimedia Commons." },
            { text: "Vidéo (extrait de 2:00 à 4:00) : SINOPSIS FILMS, YouTube", href: "https://www.youtube.com/watch?v=FknAaZPFKSU" },
            { text: "Cartes : créées pour cette présentation (données Natural Earth, domaine public)." }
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
