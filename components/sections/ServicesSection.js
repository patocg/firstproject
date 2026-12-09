import SectionHead from "./SectionHead";
import { services, clients } from "../../data/portfolio";

function ClientCard({ c }) {
  const inner = (
    <>
      <span className="lg">
        {c.logo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={c.logo}
            alt={c.name}
            className={c.cover ? "cover" : undefined}
            loading="lazy"
          />
        ) : (
          <b aria-hidden="true">{c.initials}</b>
        )}
      </span>
      <span className="nm">{c.name}</span>
      <span className="dm">{c.detail}</span>
    </>
  );
  if (!c.href) return <div className="cli">{inner}</div>;
  return (
    <a className="cli" href={c.href} target="_blank" rel="noopener noreferrer">
      {inner}
    </a>
  );
}

export default function ServicesSection() {
  return (
    <section className="s" id="servicos">
      <div className="wrap">
        <SectionHead title="Jnths Tecnologia" n="03" />
        <div className="grid">
          {services.map((s) => (
            <div className="card" key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
        <div className="clients-block">
          <h3 className="cli-t">Clientes e parceiros</h3>
          <div className="clients">
            {clients.map((c) => (
              <ClientCard c={c} key={c.name} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
