import SectionHead from "./SectionHead";
import { GITHUB_USER } from "../../data/portfolio";

const fmt = (n) => new Intl.NumberFormat("pt-BR").format(n);

function level(count, max) {
  if (!count || !max) return 0.1;
  return Math.min(1, 0.25 + (0.75 * count) / max);
}

export default function GithubSection({ stats }) {
  const profileUrl = stats?.profileUrl || `https://github.com/${GITHUB_USER}`;
  const cards = [];
  if (stats?.contributions)
    cards.push([fmt(stats.contributions.total), "contribuições no último ano"]);
  if (stats?.repos != null)
    cards.push([
      fmt(stats.repos),
      stats.reposIncludePrivate ? "repositórios" : "repositórios públicos",
    ]);
  if (stats?.languages?.[0])
    cards.push([stats.languages[0], "linguagem mais usada"]);
  if (stats?.languages?.[1])
    cards.push([stats.languages[1], "segunda linguagem"]);

  const weeks = stats?.contributions?.weeks || [];
  const max = Math.max(0, ...weeks.flat());

  return (
    <section className="s" id="github">
      <div className="wrap">
        <SectionHead title="No GitHub" n="05" />
        {cards.length > 0 && (
          <div className="gh">
            {cards.map(([value, label]) => (
              <div className="card" key={label}>
                <b>{value}</b>
                <span>{label}</span>
              </div>
            ))}
          </div>
        )}
        {weeks.length > 0 && (
          <div className="card heat-card">
            <span className="heat-t">
              Contribuições nas últimas {weeks.length} semanas
            </span>
            <div
              className="heat"
              style={{ gridTemplateColumns: `repeat(${weeks.length}, 1fr)` }}
            >
              {weeks.map((days, w) =>
                days.map((c, d) => (
                  <i
                    key={`${w}-${d}`}
                    style={{ opacity: level(c, max) }}
                    title={`${c}`}
                  />
                )),
              )}
            </div>
          </div>
        )}
        {cards.length === 0 && (
          <p className="gh-link">
            <a href={profileUrl} target="_blank" rel="noopener noreferrer">
              Ver perfil no GitHub
            </a>
          </p>
        )}
      </div>
    </section>
  );
}
