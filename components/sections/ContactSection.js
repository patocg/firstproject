import { contacts } from "../../data/portfolio";

export default function ContactSection() {
  return (
    <section className="s" id="contato">
      <div className="wrap contact">
        <h2>Vamos conversar?</h2>
        <div className="links">
          {contacts.map((c) => {
            const external = c.href.startsWith("http");
            return (
              <a
                key={c.label}
                href={c.href}
                aria-label={c.label}
                {...(external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
              >
                {c.label} <span>{c.detail}</span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
