import { content } from "../data/content";
import Reveal from "./Reveal";
import Photo from "./Photo";

const tilts = [-2.5, 2, -1.5, 2.5, -2, 1.5];

export default function Gallery() {
  return (
    <section className="section gallery baseplate" id="galeria">
      <div className="wrap">
        <Reveal as="h2" className="section-title center gallery__title">
          Archivo de misiones
        </Reveal>

        <div className="gallery__grid">
          {content.gallery.map((photo, i) => (
            <Photo key={photo.src} src={photo.src} alt={photo.alt} tilt={tilts[i % tilts.length]} />
          ))}
        </div>
      </div>
    </section>
  );
}
