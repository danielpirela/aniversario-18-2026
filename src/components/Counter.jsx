import { useEffect, useRef } from "react";
import { useInView, useMotionValue, animate } from "framer-motion";
import { content } from "../data/content";
import Reveal from "./Reveal";

function CountUp({ to, duration = 2 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const value = useMotionValue(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(value, to, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = Math.floor(v).toLocaleString("es-ES");
      },
    });
    return controls.stop;
  }, [inView, to, duration, value]);

  return <span ref={ref}>0</span>;
}

const stats = [
  { to: 365, label: "días", accent: "red" },
  { to: 8760, label: "horas", accent: "blue" },
  { to: 525600, label: "minutos", accent: "green" },
];

export default function Counter() {
  return (
    <section className="section counter baseplate baseplate--red">
      <div className="wrap center">
        <Reveal as="h2" className="section-title counter__title">
          Estadísticas del equipo
        </Reveal>

        <div className="counter__grid">
          {stats.map((s, i) => (
            <Reveal key={s.label} className={`counter__tile counter__tile--${s.accent}`} delay={i * 0.12}>
              <span className="counter__num">
                <CountUp to={s.to} />
              </span>
              <span className="counter__label">{s.label}</span>
            </Reveal>
          ))}
        </div>

        <Reveal as="p" className="counter__caption" delay={0.3}>
          {content.counterCaption}
        </Reveal>
      </div>
    </section>
  );
}
