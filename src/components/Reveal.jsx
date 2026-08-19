import { motion } from "framer-motion";

/**
 * Encastre de ladrillo: la pieza cae desde arriba y hace "clic"
 * con un rebote al asentarse. Una sola fuente de verdad para el
 * gesto nativo de LEGO en toda la página.
 */
export default function Reveal({
  children,
  as = "div",
  delay = 0,
  from = -60,
  className,
  ...rest
}) {
  const MotionTag = motion[as] || motion.div;
  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y: from, rotate: -1.5 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{
        type: "spring",
        stiffness: 520,
        damping: 22,
        mass: 0.7,
        delay,
      }}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}
