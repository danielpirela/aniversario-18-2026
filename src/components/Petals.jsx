import { useMemo } from "react";
import { motion } from "framer-motion";

const HEART = (
  <svg width="14" height="13" viewBox="0 0 32 29.6" fill="currentColor" aria-hidden="true">
    <path d="M23.6,0c-2.7,0-5.2,1.3-6.8,3.4C15.2,1.3,12.7,0,10,0C4.5,0,0,4.5,0,10c0,7.2,7.5,12.3,16,19.6
             C24.5,22.3,32,17.2,32,10C32,4.5,27.5,0,22,0" />
  </svg>
);

/** Corazones/pétalos que caen suavemente en bucle, sin bloquear clics. */
export default function Petals({ count = 14 }) {
  const petals = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 0.6 + Math.random() * 1.1,
        duration: 12 + Math.random() * 12,
        delay: Math.random() * 14,
        drift: (Math.random() - 0.5) * 160,
        rotate: Math.random() * 360,
      })),
    [count]
  );

  return (
    <div className="petals" aria-hidden="true">
      {petals.map((p) => (
        <motion.span
          key={p.id}
          className="petal"
          style={{ left: `${p.left}%`, fontSize: `${p.size}rem` }}
          initial={{ y: "-10vh", x: 0, rotate: 0, opacity: 0 }}
          animate={{
            y: "110vh",
            x: p.drift,
            rotate: p.rotate,
            opacity: [0, 0.6, 0.6, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {HEART}
        </motion.span>
      ))}
    </div>
  );
}
