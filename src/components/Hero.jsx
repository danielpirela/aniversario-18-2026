import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { content } from "../data/content";

export default function Hero() {
  const { herName, endDate } = content;
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const heroesY = useTransform(scrollYProgress, [0, 1], [0, -110]);
  const heroesScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const glowY = useTransform(scrollYProgress, [0, 1], [0, -60]);

  return (
    <header className="hero baseplate baseplate--sky" ref={ref}>
      {/* chrome de portada de cómic */}
      <div className="hero__cover-top">
        <span className="hero__issue">N.º 1</span>
        <span className="hero__price">{endDate} · $∞</span>
      </div>

      {/* luz de escenario + viñeta para dar drama */}
      <motion.div className="hero__glow" aria-hidden="true" style={{ y: glowY }} />
      <div className="hero__vignette" aria-hidden="true" />

      <div className="hero__inner">
        <motion.h1
          className="hero__title comic-display"
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.14, delayChildren: 0.2 } } }}
        >
          <span className="hero__title-clip">
            <motion.span
              className="hero__title-line hero__title-line--red"
              variants={{ hidden: { y: "115%" }, show: { y: "0%", transition: { type: "spring", stiffness: 420, damping: 20 } } }}
            >
              Un año
            </motion.span>
          </span>
          <span className="hero__title-clip">
            <motion.span
              className="hero__title-line hero__title-line--yellow"
              variants={{ hidden: { y: "115%" }, show: { y: "0%", transition: { type: "spring", stiffness: 420, damping: 20 } } }}
            >
              épico
            </motion.span>
          </span>
        </motion.h1>

        {/* protagonistas: render LEGO real de Andrea, Daniel y Toddy */}
        <div className="hero__stage">
          <div className="hero__shadow" aria-hidden="true" />
          <motion.div className="hero__heroes-wrap" style={{ y: heroesY, scale: heroesScale }}>
            <motion.img
              className="hero__heroes"
              src="/fotos/heroes.png"
              alt="Andrea, Daniel y Toddy como minifiguras LEGO"
              initial={{ y: 60, opacity: 0, scale: 0.92 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.5 }}
            />
          </motion.div>
        </div>

        <motion.div
          className="hero__nameplate"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 420, damping: 18, delay: 0.9 }}
        >
          {herName} <span>&amp;</span> Daniel
        </motion.div>

        <motion.p
          className="hero__tagline"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.6 }}
        >
          Un año. Un equipo. Una misión: ser felices para siempre… y con Toddy.
        </motion.p>

        <motion.div
          className="hero__scroll"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.35, duration: 0.6 }}
        >
          <span>Seguí la misión</span>
          <motion.div
            className="hero__arrow"
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.4, ease: "easeInOut" }}
            aria-hidden="true"
          />
        </motion.div>
      </div>
    </header>
  );
}
