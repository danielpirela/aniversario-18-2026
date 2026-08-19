import { content } from "../data/content";
import Reveal from "./Reveal";
import { BrickHeart } from "./Figures";

export default function Letter() {
  const { letter } = content;
  return (
    <section className="section letter baseplate baseplate--sky" id="carta">
      <Reveal className="letter__card panel">
        <span className="letter__tab">Transmisión para la heroína</span>

        <p className="letter__open">{letter.open}</p>
        {letter.paragraphs.map((p, i) => (
          <p className="letter__p" key={i}>
            {p}
          </p>
        ))}
        <p className="letter__close">{letter.close}</p>

        <div className="letter__sign">
          <span className="letter__signoff">{letter.signOff}</span>
          <span className="letter__name">
            {letter.yourName}
            <BrickHeart color="var(--red)" size={26} />
          </span>
        </div>
      </Reveal>
    </section>
  );
}
