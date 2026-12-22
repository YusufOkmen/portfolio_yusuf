import type { CSSProperties } from "react";
import type { Content } from "../content/types";
import { site } from "../content/site";
import { QueryConsole } from "./query-console";
import { ArrowRight, Download, GitHub, LinkedIn, Mail } from "./icons";

export function Hero({ c }: { c: Content }) {
  let n = 0;
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="wrap">
        <h1 id="hero-title" className="mast">
          <span className="sr">{site.name}</span>
          <span className="mast-line" aria-hidden="true">
            {[...site.name].map((ch, k) =>
              ch === " " ? (
                <span key={k} className="mast-sp" />
              ) : (
                <span key={k} className="mast-ch" style={{ "--i": n++ } as CSSProperties}>
                  {ch}
                </span>
              ),
            )}
          </span>
        </h1>
        <div className="hero-rule" aria-hidden="true" />

        <div className="hero-grid">
          <div className="hero-copy">
            <p className="lead">{c.hero.lead}</p>
            <p className="sub">{c.hero.text}</p>
            <div className="cta">
              <a className="btn btn-primary" href={`#${c.projects.id}`}>
                {c.hero.primary}
                <ArrowRight />
              </a>
              <a className="btn btn-ghost" href={`#${c.contact.id}`}>
                {c.hero.secondary}
              </a>
              <a className="btn btn-ghost btn-down" href={site.cv[c.lang]} download data-cv aria-haspopup="dialog" aria-label={c.cv.full}>
                <Download />
                {c.cv.label}
              </a>
            </div>
            <ul className="socials">
              <li>
                <a className="icon-btn" href={site.github} aria-label={c.hero.social.github}>
                  <GitHub />
                </a>
              </li>
              <li>
                <a className="icon-btn" href={site.linkedin} aria-label={c.hero.social.linkedin}>
                  <LinkedIn />
                </a>
              </li>
              <li>
                <a className="icon-btn" href={`mailto:${site.email}`} aria-label={c.hero.social.email}>
                  <Mail />
                </a>
              </li>
            </ul>
          </div>

          <QueryConsole q={c.console} locale={c.locale} />
        </div>
      </div>
    </section>
  );
}
