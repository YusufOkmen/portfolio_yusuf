import type { CSSProperties } from "react";
import type { Content } from "../content/types";

export function Skills({ s }: { s: Content["skills"] }) {
  return (
    <section id={s.id} className="section" aria-labelledby="skills-title">
      <div className="wrap">
        <header className="sec-head" data-reveal>
          <p className="sec-label">{s.label}</p>
          <h2 id="skills-title">{s.title}</h2>
          <p className="sk-hint">{s.hint}</p>
        </header>

        <div className="skills">
          {s.groups.map((g, i) => (
            <article key={g.name} className="card spot sk" data-reveal style={{ "--d": `${i * 70}ms` } as CSSProperties}>
              <h3>{g.name}</h3>
              <ul className="sk-list">
                {g.items.map((it) => (
                  <li key={it.label}>
                    {it.tag ? (
                      // Clicking filters the projects above (handled in effects.tsx and projects.tsx).
                      <button type="button" className="sk-chip" data-filter={it.tag} aria-label={`${it.label}: ${s.showProjects}`}>
                        {it.label}
                      </button>
                    ) : (
                      <span className="sk-chip">{it.label}</span>
                    )}
                  </li>
                ))}
              </ul>
            </article>
          ))}

          <article className="card spot sk" data-reveal style={{ "--d": "280ms" } as CSSProperties}>
            <h3>{s.langs.name}</h3>
            <ul className="langs">
              {s.langs.items.map((l) => (
                <li key={l.label}>
                  <span className="lang-name">{l.label}</span>
                  <span className="lang-level">{l.level}</span>
                  <span className="lang-meter" role="img" aria-label={l.sr}>
                    {Array.from({ length: 6 }, (_, n) => (
                      <i key={n} className={n < l.value ? "on" : undefined} style={{ "--n": n } as CSSProperties} />
                    ))}
                  </span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
