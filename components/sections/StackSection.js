import SectionHead from "./SectionHead";
import { stack } from "../../data/portfolio";

export default function StackSection() {
  return (
    <section className="s" id="stack">
      <div className="wrap">
        <SectionHead title="Stack" n="04" />
        <div className="skills">
          {stack.map((g) => (
            <div key={g.group}>
              <h4>{g.group}</h4>
              <ul>
                {g.items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
