import SectionHead from "./SectionHead";
import { experience } from "../../data/portfolio";

export default function ExperienceSection() {
  return (
    <section className="s" id="experiencia">
      <div className="wrap">
        <SectionHead title="Experiência" n="01" />
        <div className="tl">
          {experience.map((e) => (
            <div className="tli" key={e.title}>
              <div className="when">{e.when}</div>
              <div>
                <h3>{e.title}</h3>
                <p>{e.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
