import type { CSSProperties } from "react";
import type { Content } from "../content/types";
import { Counter } from "./counter";
import { FocusIcon, Pin } from "./icons";

export function About({ a, locale }: { a: Content["about"]; locale: string }) {
  return (
    <section id={a.id} className="section" aria-labelledby="about-title">
      <div className="wrap">
        <header className="sec-head" data-reveal>
          <p className="sec-label">{a.label}</p>
          <h2 id="about-title">{a.title}</h2>
        </header>

        <div className="bento">
          <article className="card spot b-bio" data-reveal>
            {a.bio.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
            <p className="b-loc">
              <Pin size={16} />
              {a.location}
            </p>
          </article>

          {a.stats.map((s, i) => (
            <article
              key={s.label}
              className="card spot b-stat"
              data-reveal
              style={{ "--d": `${(i + 1) * 80}ms` } as CSSProperties}
            >
              <p className="b-num">
                <Counter value={s.value} decimals={s.decimals} locale={locale} />
                {s.suffix && <small>{s.suffix}</small>}
              </p>
              <p className="b-label">{s.label}</p>
            </article>
          ))}

          <div className="card b-focus" data-reveal>
            {a.focus.map((f) => (
              <article key={f.title} className="focus">
                <span className="focus-ico" aria-hidden="true">
                  <FocusIcon name={f.icon} />
                </span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
