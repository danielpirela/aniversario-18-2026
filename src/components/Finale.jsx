import { useMemo } from "react";
import { motion } from "framer-motion";
import { content } from "../data/content";
import Reveal from "./Reveal";

const COLORS = ["var(--red)", "var(--yellow)", "var(--blue)", "var(--green)"];
const SIDES = ["var(--red-side)", "var(--yellow-side)", "var(--blue-side)", "var(--green-side)"];

/** Estallido de ladrillos que dispara una sola vez al entrar en vista. */
function Confetti() {
  const bits = useMemo(
    () =>
      Array.from({ length: 26 }, (_, i) => ({
        id: i,
        angle: (i / 26) * Math.PI * 2,
        dist: 120 + (i % 5) * 46,
        ci: i % COLORS.length,
        spin: (i % 2 ? 1 : -1) * (180 + (i % 4) * 90),
      })),
    []
  );
  return (
    <div className="finale__confetti" aria-hidden="true">
      {bits.map((b) => (
        <motion.span
          key={b.id}
          initial={{ x: 0, y: 0, rotate: 0, opacity: 0 }}
          whileInView={{
            x: Math.cos(b.angle) * b.dist,
            y: Math.sin(b.angle) * b.dist - 40,
            rotate: b.spin,
            opacity: [0, 1, 1, 0],
          }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          style={{
            position: "absolute",
            width: 22,
            height: 12,
            borderRadius: 3,
            border: "2px solid var(--ink)",
            background: COLORS[b.ci],
            boxShadow: `inset 0 -4px 0 ${SIDES[b.ci]}`,
          }}
        />
      ))}
    </div>
  );
}

export default function Finale() {
  return (
    <footer className="section finale baseplate baseplate--red" id="cierre">
      <div className="finale__inner">
        <Confetti />

        <motion.h2
          className="finale__title comic-display"
          initial={{ scale: 0.6, opacity: 0, rotate: -4 }}
          whileInView={{ scale: 1, opacity: 1, rotate: -2 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ type: "spring", stiffness: 260, damping: 14 }}
        >
          Continuará…
        </motion.h2>

        <Reveal className="finale__credits panel" delay={0.2}>
          <span className="finale__credits-tag">Escena post-créditos</span>
          <p>
            Un año fue apenas el episodio uno. Vienen más misiones, más hogares,
            más paseos con Toddy y muchísimos más "para siempre".
          </p>
          <p className="finale__team">Andrea &amp; Daniel · Vol. 2 — próximamente.</p>
        </Reveal>
      </div>
    </footer>
  );
}
