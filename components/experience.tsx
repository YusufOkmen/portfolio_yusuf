import type { CSSProperties } from "react";
import type { Content } from "../content/types";

export function Experience({ e }: { e: Content["experience"] }) {
  return (
    <section id={e.id} className="section" aria-labelledby="exp-title">
      <div className="wrap">
        <header className="sec-head" data-reveal>
          <p className="sec-label">{e.label}</p>
          <h2 id="exp-title">{e.title}</h2>
        </header>

        {/* The green line fills as you scroll (see effects.tsx). */}
        <ol className="tl" data-timeline>
          {e.items.map((it, i) => (
            <li key={it.title} className="tl-item" data-reveal style={{ "--d": `${i * 80}ms` } as CSSProperties}>
              <p className="tl-date">{it.date}</p>
              <span className="tl-dot" aria-hidden="true" />
              <article className="card spot tl-card">
                <span className="tag">{it.type}</span>
                <h3>{it.title}</h3>
                <p className="tl-org">{it.org}</p>
                <p className="tl-text">{it.text}</p>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
