import { motion } from "framer-motion";

const bricks = [
  { c: "var(--red)", s: "var(--red-side)", d: 0 },
  { c: "var(--yellow)", s: "var(--yellow-side)", d: 0.14 },
  { c: "var(--blue)", s: "var(--blue-side)", d: 0.28 },
];

export default function Loader() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ delay: 1.9, duration: 0.6, ease: "easeInOut" }}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 200,
        display: "grid",
        placeContent: "center",
        justifyItems: "center",
        gap: "1.6rem",
        background: "var(--sky)",
        backgroundImage:
          "radial-gradient(circle at 50% 38%, rgba(255,255,255,.22) 0 20%, rgba(0,0,0,.12) 46% 52%, transparent 54%)",
        backgroundSize: "42px 42px",
        pointerEvents: "none",
      }}
    >
      <div style={{ display: "grid", gap: "8px" }}>
        {bricks.map((b, i) => (
          <motion.div
            key={i}
            initial={{ y: -140, opacity: 0, rotate: -6 }}
            animate={{ y: 0, opacity: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 480, damping: 18, delay: b.d }}
            style={{
              width: 120 - i * 16,
              height: 34,
              borderRadius: 9,
              border: "2.5px solid var(--ink)",
              background: b.c,
              boxShadow: `inset 0 3px 0 rgba(255,255,255,.35), inset 0 -8px 0 ${b.s}`,
              justifySelf: "center",
            }}
          />
        ))}
      </div>
      <p
        style={{
          fontFamily: "var(--font-comic)",
          fontSize: "1.6rem",
          color: "var(--ink)",
          letterSpacing: "0.04em",
          textTransform: "uppercase",
        }}
      >
        Cargando misión…
      </p>
    </motion.div>
  );
}
