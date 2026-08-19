/* ============================================================
   Piezas dibujadas a mano (SVG original) — nada de logos ni
   personajes con copyright. Los héroes son ustedes + Toddy.
============================================================ */

/**
 * Minifigura héroe. `body`, `legs`, `cape` configurables.
 * `mask` dibuja un antifaz de superhéroe (para Andrea, fan de Marvel).
 */
export function Minifig({
  body = "#e3000b",
  legs = "#0055bf",
  arms = body,
  cape,
  mask,
  maskColor = "#e3000b",
  className,
  title = "Héroe",
}) {
  const ink = "#10131a";
  const skin = "#ffcf00";
  return (
    <svg
      className={className}
      viewBox="0 0 120 200"
      role="img"
      aria-label={title}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* capa */}
      {cape && (
        <path
          d="M38 66 Q60 78 82 66 L94 168 Q60 150 26 168 Z"
          fill={cape}
          stroke={ink}
          strokeWidth="3"
          strokeLinejoin="round"
        />
      )}

      {/* piernas */}
      <path
        d="M40 132 h40 a4 4 0 0 1 4 4 v46 a4 4 0 0 1 -4 4 H64 v-34 h-8 v34 H40 a4 4 0 0 1 -4 -4 v-46 a4 4 0 0 1 4 -4 Z"
        fill={legs}
        stroke={ink}
        strokeWidth="3"
        strokeLinejoin="round"
      />

      {/* torso */}
      <path
        d="M34 82 a10 10 0 0 1 10 -10 h32 a10 10 0 0 1 10 10 l6 50 a4 4 0 0 1 -4 5 H32 a4 4 0 0 1 -4 -5 Z"
        fill={body}
        stroke={ink}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {/* brazos */}
      <path d="M34 86 q-16 6 -18 40 l14 4 q4 -26 12 -34 Z" fill={arms} stroke={ink} strokeWidth="3" strokeLinejoin="round" />
      <path d="M86 86 q16 6 18 40 l-14 4 q-4 -26 -12 -34 Z" fill={arms} stroke={ink} strokeWidth="3" strokeLinejoin="round" />
      {/* manos */}
      <circle cx="20" cy="128" r="9" fill={skin} stroke={ink} strokeWidth="3" />
      <circle cx="100" cy="128" r="9" fill={skin} stroke={ink} strokeWidth="3" />

      {/* cuello */}
      <rect x="52" y="66" width="16" height="10" fill={skin} stroke={ink} strokeWidth="2.5" />

      {/* cabeza */}
      <rect x="38" y="26" width="44" height="42" rx="14" fill={skin} stroke={ink} strokeWidth="3" />
      {/* stud de la cabeza */}
      <rect x="52" y="16" width="16" height="12" rx="4" fill={skin} stroke={ink} strokeWidth="3" />

      {/* antifaz de héroe (opcional) */}
      {mask && (
        <path
          d="M38 40 q22 -12 44 0 l-2 10 q-8 -3 -13 -1 q-7 4 -14 0 q-6 -2 -13 1 Z"
          fill={maskColor}
          stroke={ink}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
      )}

      {/* ojos */}
      <circle cx="50" cy="46" r="3.2" fill={ink} />
      <circle cx="70" cy="46" r="3.2" fill={ink} />
      {/* sonrisa */}
      <path d="M50 55 q10 8 20 0" fill="none" stroke={ink} strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

/** Toddy — el cachorro sidekick, construido en ladrillos. */
export function ToddyDog({ className, coat = "#c8792e", coatSide = "#9c5c1e" }) {
  const ink = "#10131a";
  return (
    <svg
      className={className}
      viewBox="0 0 160 130"
      role="img"
      aria-label="Toddy, el cachorro"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* cola */}
      <path d="M18 60 q-14 -10 -6 -24 l12 8 q-4 8 4 14 Z" fill={coat} stroke={ink} strokeWidth="3" strokeLinejoin="round" />
      {/* cuerpo (ladrillo) */}
      <rect x="20" y="56" width="86" height="46" rx="9" fill={coat} stroke={ink} strokeWidth="3.5" />
      <rect x="20" y="56" width="86" height="10" rx="6" fill="rgba(255,255,255,.28)" />
      <rect x="20" y="92" width="86" height="10" rx="6" fill={coatSide} />
      {/* patas */}
      <rect x="30" y="98" width="16" height="24" rx="5" fill={coat} stroke={ink} strokeWidth="3" />
      <rect x="80" y="98" width="16" height="24" rx="5" fill={coat} stroke={ink} strokeWidth="3" />
      {/* cabeza */}
      <rect x="92" y="34" width="52" height="52" rx="12" fill={coat} stroke={ink} strokeWidth="3.5" />
      <rect x="92" y="34" width="52" height="12" rx="7" fill="rgba(255,255,255,.28)" />
      {/* orejas */}
      <path d="M96 36 q-8 -18 6 -22 l6 16 Z" fill={coatSide} stroke={ink} strokeWidth="3" strokeLinejoin="round" />
      <path d="M140 36 q8 -18 -6 -22 l-6 16 Z" fill={coatSide} stroke={ink} strokeWidth="3" strokeLinejoin="round" />
      {/* hocico */}
      <rect x="126" y="60" width="24" height="20" rx="7" fill="#f2d9b0" stroke={ink} strokeWidth="3" />
      <circle cx="146" cy="66" r="4.5" fill={ink} />
      {/* ojos */}
      <circle cx="106" cy="56" r="4" fill={ink} />
      <circle cx="124" cy="56" r="4" fill={ink} />
    </svg>
  );
}

/** Corazón de ladrillo (pieza decorativa / confeti). */
export function BrickHeart({ className, color = "#e3000b", size = 28 }) {
  const ink = "#10131a";
  return (
    <svg
      className={className}
      width={size}
      height={(size * 30) / 32}
      viewBox="0 0 32 30"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M16 28 C6 20 1 15 1 9 A8 8 0 0 1 16 6 A8 8 0 0 1 31 9 C31 15 26 20 16 28 Z"
        fill={color}
        stroke={ink}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}
