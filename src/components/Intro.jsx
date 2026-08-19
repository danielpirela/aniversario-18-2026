import { motion } from "framer-motion";

/**
 * Intro cinematográfica estilo Marvel Studios: fondo negro, montaje
 * rápido de palabras en blanco, el título aparece y el telón sube
 * revelando lo que hay detrás (el loading). Avisa con onDone al terminar.
 */
const FLASH = ["Un equipo", "Un hogar", "Toddy", "Aventuras", "Complicidad", "Para siempre"];

export default function Intro({ onDone }) {
  return (
    <motion.div
      className="intro"
      initial={{ y: "0%", rotate: 0 }}
      animate={{ y: ["0%", "0%", "-108%"], rotate: [0, 0, -6] }}
      transition={{ duration: 4.1, times: [0, 0.82, 1], ease: [0.76, 0, 0.24, 1] }}
      onAnimationComplete={() => onDone && onDone()}
    >
      <div className="intro__grain" aria-hidden="true" />

      {/* montaje de palabras que parpadean */}
      <div className="intro__flash">
        {FLASH.map((w, i) => (
          <motion.span
            key={w}
            className="intro__word"
            initial={{ opacity: 0, scale: 1.14, filter: "blur(6px)" }}
            animate={{
              opacity: [0, 1, 1, 0],
              scale: [1.14, 1, 1, 0.98],
              filter: ["blur(6px)", "blur(0px)", "blur(0px)", "blur(4px)"],
            }}
            transition={{ duration: 0.42, delay: 0.25 + i * 0.26, times: [0, 0.25, 0.7, 1], ease: "easeOut" }}
          >
            {w}
          </motion.span>
        ))}
      </div>

      {/* título final */}
      <div className="intro__title-wrap">
        <motion.h1
          className="intro__title"
          initial={{ scale: 1.25, opacity: 0, letterSpacing: "0.4em" }}
          animate={{ scale: 1, opacity: 1, letterSpacing: "0.12em" }}
          transition={{ delay: 2.0, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          Un año épico
        </motion.h1>
        <motion.div
          className="intro__bar"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 2.5, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        />
        <motion.p
          className="intro__sub"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.8, duration: 0.6 }}
        >
          Andrea &amp; Daniel · Vol. 1
        </motion.p>
      </div>
    </motion.div>
  );
}
