import { motion } from "framer-motion";
import { content } from "../data/content";
import Reveal from "./Reveal";
import Photo from "./Photo";

function Mission({ moment, index }) {
  const reverse = index % 2 === 1;
  const isToddy = index === content.moments.length - 1;
  const number = index + 1;

  return (
    <article className={`mission${reverse ? " mission--reverse" : ""}`}>
      <div className="mission__media">
        <Photo src={moment.img} alt={moment.alt} label={moment.tag} tilt={reverse ? 2 : -2} />
        {isToddy && (
          <motion.span
            className="mission__burst burst"
            initial={{ scale: 0, rotate: -30 }}
            whileInView={{ scale: 1, rotate: -12 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 380, damping: 12, delay: 0.3 }}
          >
            ¡Nuevo integrante!
          </motion.span>
        )}
      </div>

      <motion.div
        className="mission__panel panel"
        initial={{ opacity: 0, x: reverse ? 50 : -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ type: "spring", stiffness: 320, damping: 26 }}
      >
        <span className="mission__badge">{number}</span>
        <h3 className="mission__title">{moment.title}</h3>
        <p className="mission__text">{moment.text}</p>
      </motion.div>
    </article>
  );
}

export default function Story() {
  return (
    <section className="section story baseplate baseplate--yellow" id="historia">
      <div className="wrap">
        <Reveal as="h2" className="section-title center story__title">
          La historia de origen
        </Reveal>

        <div className="story__list">
          {content.moments.map((m, i) => (
            <Mission moment={m} index={i} key={m.tag} />
          ))}
        </div>
      </div>
    </section>
  );
}
