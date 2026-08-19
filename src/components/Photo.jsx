import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

/**
 * Marco de foto vertical 9:16 con estética de viñeta de cómic.
 * La imagen hace parallax dentro del marco al hacer scroll (profundidad
 * tipo GTA VI). Con imagen real: <Photo src="/fotos/1.jpg" alt="..." />
 */
export default function Photo({ src, alt = "", label, tilt = 0 }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-7%", "7%"]);

  return (
    <motion.figure
      ref={ref}
      className="photo panel"
      initial={{ opacity: 0, y: 40, rotate: tilt - 3, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, rotate: tilt, scale: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ type: "spring", stiffness: 340, damping: 22 }}
      whileHover={{ rotate: 0, scale: 1.03, y: -6 }}
    >
      {src ? (
        <motion.img className="photo__img" src={src} alt={alt} style={{ y }} />
      ) : (
        <div className="photo__ph" aria-hidden="true">
          <span className="photo__ph-hint">Foto 9:16</span>
        </div>
      )}
      {label && <figcaption className="photo__cap">{label}</figcaption>}
    </motion.figure>
  );
}
