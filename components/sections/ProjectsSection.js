import SectionHead from "./SectionHead";
import { projects } from "../../data/portfolio";

export default function ProjectsSection() {
  return (
    <section className="s" id="projetos">
      <div className="wrap">
        <SectionHead title="Projetos" n="02" />
        <div className="grid">
          {projects.map((p) => (
            <article className="card" key={p.title}>
              <div className="meta">
                <span>{p.kind}</span>
                <span className="st">{p.status}</span>
              </div>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
              <div className="chips">
                {p.tags.map((t) => (
                  <span className="chip" key={t}>
                    {t}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
