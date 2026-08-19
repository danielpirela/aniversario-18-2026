import { useMemo } from "react";
import { motion } from "framer-motion";
import { BrickHeart } from "./Figures";

const COLORS = ["var(--red)", "var(--yellow)", "var(--blue)", "var(--green)"];
const SIDES = ["var(--red-side)", "var(--yellow-side)", "var(--blue-side)", "var(--green-side)"];

/** Ladrillos y corazones que caen suavemente, sin bloquear clics. */
export default function BrickRain({ count = 12 }) {
  const pieces = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        ci: i % COLORS.length,
        size: 14 + Math.random() * 16,
        heart: Math.random() > 0.6,
        duration: 11 + Math.random() * 12,
        delay: Math.random() * 14,
        drift: (Math.random() - 0.5) * 120,
        spin: (Math.random() - 0.5) * 360,
      })),
    [count]
  );

  return (
    <div
      aria-hidden="true"
      style={{ position: "fixed", inset: 0, zIndex: 1, pointerEvents: "none", overflow: "hidden" }}
    >
      {pieces.map((p) => (
        <motion.div
          key={p.id}
          style={{ position: "absolute", left: `${p.left}%`, top: "-8vh" }}
          initial={{ y: "-10vh", x: 0, rotate: 0, opacity: 0 }}
          animate={{ y: "112vh", x: p.drift, rotate: p.spin, opacity: [0, 0.5, 0.5, 0] }}
          transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: "linear" }}
        >
          {p.heart ? (
            <BrickHeart color={COLORS[p.ci]} size={p.size * 1.6} />
          ) : (
            <div
              style={{
                width: p.size * 1.9,
                height: p.size,
                borderRadius: 4,
                border: "2px solid var(--ink)",
                background: COLORS[p.ci],
                boxShadow: `inset 0 -4px 0 ${SIDES[p.ci]}`,
              }}
            />
          )}
        </motion.div>
      ))}
    </div>
  );
}
