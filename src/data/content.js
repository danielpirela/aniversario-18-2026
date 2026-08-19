// ============================================================
//  💛  EDITÁ TODO ACÁ — es el único archivo que necesitás tocar
//      para personalizar la página. El resto se acomoda solo.
// ============================================================

export const content = {
  // --- Portada ---
  eyebrow: "Primer aniversario",
  titleLines: ["Un", "año", "contigo"], // la última se muestra en caligrafía
  herName: "Andrea Valentina",
  herNickname: "Negrita",
  startDate: "18 · 08 · 2025",
  endDate: "18 · 08 · 2026",

  // --- Contador (se anima solo al llegar) ---
  counterCaption: "…y ni uno solo lo cambiaría.",

  // --- Nuestra historia (timeline, orden cronológico) ---
  // img: ruta dentro de /public. Poné null para dejar el placeholder.
  moments: [
    {
      tag: "01 — El reencuentro",
      title: "Nos volvimos a encontrar",
      text: "Fue en el cumpleaños de una amiga. Después de tantos años, bastó una mirada para saber que la química seguía intacta. Esa misma noche empezó todo de nuevo.",
      img: "/fotos/portada.jpg",
      alt: "Andrea y Daniel juntos",
    },
    {
      tag: "02 — Nuestro hogar",
      title: "El día que te mudaste conmigo",
      text: "Compartir un mismo techo, los desayunos, los silencios cómodos y el desorden de todos los días. Ahí dejamos de ser dos vidas paralelas para volvernos una sola.",
      img: "/fotos/hogar.jpg",
      alt: "Andrea en casa, descansando",
    },
    {
      tag: "03 — Toddy",
      title: "Adoptamos a nuestro cachorro",
      text: "Toddy llegó para quedarse, y con él, la certeza de que esto va en serio. Cuidar juntos a alguien tan pequeño es casi como tener un bebé: el compromiso más lindo que elegimos.",
      img: "/fotos/toddy.jpg",
      alt: "Toddy, el cachorro",
    },
  ],

  // --- Galería (fotos verticales 9:16). Agregá o quitá objetos. ---
  gallery: [
    { src: "/fotos/andrea.jpg", alt: "Retrato de Andrea" },
    { src: "/fotos/juntos.jpg", alt: "Nuestros pies, juntos" },
    { src: "/fotos/portada.jpg", alt: "Andrea y Daniel" },
    { src: "/fotos/toddy.jpg", alt: "Toddy" },
  ],

  // --- La carta ---
  letter: {
    open: "Andrea, mi Negrita,",
    paragraphs: [
      "Nos conocimos siendo apenas unos chicos, y quizás éramos demasiado pequeños para entender lo que teníamos. La vida nos separó, pero algo nunca se apagó del todo. Años después, el destino nos volvió a cruzar, y esta vez llegamos preparados para quedarnos.",
      "Este primer año contigo me confirmó lo que en el fondo siempre supe: que contigo todo tiene más sentido. Gracias por nuestro hogar, por Toddy, por cada día común que a tu lado se vuelve extraordinario.",
    ],
    close: "Feliz primer aniversario, mi amor.",
    signOff: "Tuyo, siempre,",
    yourName: "Daniel",
  },

  // --- Cierre ---
  finaleScript: "Y esto",
  finaleTitle: "recién empieza",
};
