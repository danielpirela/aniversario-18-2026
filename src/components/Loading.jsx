import { useEffect, useState } from "react";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { Minifig } from "./Figures";

/**
 * Loading cinematográfico inspirado en el mecanismo de
 * spiderman-brand-new-day de midudev: contador 0→100% y, al llegar,
 * el telón sube y rota revelando la página. Un héroe trepa por su
 * cuerda y levanta el telón.
 *
 * El trepador usa la imagen en /fotos/climber.png (poné ahí tu PNG
 * transparente). Si no existe, cae a una minifigura por defecto.
 *
 * Arranca cuando `start` es true (después de la intro Marvel).
 */
export default function Loading({ start = true, onDone }) {
  const [slide, setSlide] = useState(false);
  const [pct, setPct] = useState(0);
  const [imgOk, setImgOk] = useState(true);
  const progress = useMotionValue(0); // 0 → 1

  // el héroe trepa: de abajo hacia arriba según el progreso
  const climbY = useTransform(progress, [0, 1], ["4vh", "-72vh"]);

  useEffect(() => {
    if (!start) return;
    const controls = animate(0, 100, {
      duration: 1.8,
      ease: [0.4, 0, 0.4, 1],
      onUpdate: (v) => {
        setPct(Math.round(v));
        progress.set(v / 100);
      },
      onComplete: () => setSlide(true),
    });
    return controls.stop;
  }, [start, progress]);

  return (
    <motion.div
      className="loading"
      initial={{ y: 0, rotate: 0 }}
      animate={slide ? { y: "-116%", rotate: -7 } : { y: 0, rotate: 0 }}
      transition={{ duration: 0.65, ease: [0.55, 0.055, 0.675, 0.19] }}
      onAnimationComplete={() => {
        if (slide && onDone) onDone();
      }}
    >
      <div className="loading__grain" aria-hidden="true" />
      <div className="loading__rope" aria-hidden="true" />

      <motion.div className="loading__climber" style={{ y: climbY, x: "-50%" }}>
        <motion.div
          animate={{ rotate: [-4, 4, -4] }}
          transition={{ repeat: Infinity, duration: 0.55, ease: "easeInOut" }}
        >
          {imgOk ? (
            <img
              className="loading__climber-img"
              src="/fotos/climber.png"
              alt="Héroe trepando"
              onError={() => setImgOk(false)}
            />
          ) : (
            <Minifig body="#e3000b" legs="#10131a" arms="#e3000b" cape="#e3000b" mask maskColor="#0b1020" title="Héroe" />
          )}
        </motion.div>
      </motion.div>

      <div className="loading__bar">
        <span>Cargando…</span>
        <span>{pct}%</span>
      </div>
    </motion.div>
  );
}
