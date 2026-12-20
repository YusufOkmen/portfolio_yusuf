"use client";

import Image from "next/image";
import { useEffect, useState, type CSSProperties } from "react";
import { flushSync } from "react-dom";
import type { Card, Content } from "../content/types";
import { Gallery } from "./gallery";
import { HistoScopeArt, NaviGoArt } from "./art";
import { ArrowUpRight, StepIcon } from "./icons";

type P = Content["projects"];
type VTDocument = Document & { startViewTransition?: (cb: () => void) => unknown };

export function Projects({ p }: { p: P }) {
  const [tag, setTag] = useState<string | null>(null);

  // Smoothly re-lay the grid when the filter changes (where the browser supports it).
  const apply = (next: string | null) => {
    const doc = document as VTDocument;
    const update = () => flushSync(() => setTag(next));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (doc.startViewTransition && !reduced) doc.startViewTransition(update);
    else update();
  };

  // Skill chips further down the page can filter this list.
  useEffect(() => {
    const onFilter = (e: Event) => {
      apply((e as CustomEvent<string>).detail);
      document.getElementById(p.id)?.scrollIntoView({ block: "start" });
    };
    window.addEventListener("portfolio:filter", onFilter);
    return () => window.removeEventListener("portfolio:filter", onFilter);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [p.id]);

  const visible = (tags: string[]) => !tag || tags.includes(tag);
  const count = [p.featured.tags, ...p.cards.map((c) => c.tags)].filter(visible).length;
  const f = p.featured;

  return (
    <section id={p.id} className="section" aria-labelledby="projects-title">
      <div className="wrap">
        <header className="sec-head" data-reveal>
          <p className="sec-label">{p.label}</p>
          <h2 id="projects-title">{p.title}</h2>
          <p>{p.text}</p>
        </header>

        <div className="filters" role="group" aria-label={p.filterLabel} data-reveal>
          <button type="button" className="chip-btn" aria-pressed={tag === null} onClick={() => apply(null)}>
            {p.all}
          </button>
          {p.filters.map((t) => (
            <button
              key={t}
              type="button"
              className="chip-btn"
              aria-pressed={tag === t}
              onClick={() => apply(tag === t ? null : t)}
            >
              {t}
            </button>
          ))}
        </div>
        <p className="sr" aria-live="polite">
          {tag ? p.showing.replace("{n}", String(count)) : ""}
        </p>

        <article
          className="card spot featured"
          data-reveal
          hidden={!visible(f.tags)}
          style={{ viewTransitionName: "project-featured" } as CSSProperties}
        >
          <div className="f-copy">
            <p className="f-eyebrow">
              <span className="badge">{f.eyebrow}</span>
              {f.date}
            </p>
            <h3>{f.title}</h3>
            <p className="f-lead">{f.lead}</p>
            <dl className="f-stats">
              {f.stats.map((s) => (
                <div key={s.label}>
                  <dt>{s.label}</dt>
                  <dd>{s.value}</dd>
                </div>
              ))}
            </dl>
            <p className="f-tech">{f.tech}</p>
            <a className="text-link" href={f.link.href}>
              {f.link.label}
              <ArrowUpRight size={16} />
            </a>
          </div>

          <Gallery g={f.gallery} />

          <ol className="pipe" data-reveal>
            {f.steps.map((s, i) => (
              <li key={s.title} className="step" style={{ "--i": i } as CSSProperties}>
                <span className="step-ico" aria-hidden="true">
                  <StepIcon name={s.icon} />
                </span>
                <div>
                  <h4>{s.title}</h4>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </article>

        <div className="pgrid">
          {p.cards.map((c, i) => (
            <ProjectCard key={c.id} c={c} i={i} hidden={!visible(c.tags)} illustration={p.illustration} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ c, i, hidden, illustration }: { c: Card; i: number; hidden: boolean; illustration: string }) {
  const m = c.media;
  return (
    <article
      className="card spot pcard"
      data-reveal
      hidden={hidden}
      style={{ "--d": `${(i % 2) * 90}ms`, viewTransitionName: `project-${c.id}` } as CSSProperties}
    >
      <div className="pcard-media">
        {m.kind === "image" ? (
          <Image
            src={m.src}
            alt={m.alt}
            width={m.width}
            height={m.height}
            sizes="(min-width: 1240px) 600px, (min-width: 760px) 50vw, 100vw"
          />
        ) : (
          <>
            {m.kind === "histoscope" ? <HistoScopeArt label={m.alt} ask={m.ask} /> : <NaviGoArt label={m.alt} />}
            <span className="illu-tag">{illustration}</span>
          </>
        )}
      </div>
      <div className="pcard-body">
        <p className="pcard-meta">
          {c.live && <span className="live" aria-hidden="true" />}
          {c.meta}
        </p>
        <h3>{c.title}</h3>
        <p className="pcard-text">{c.text}</p>
        <ul className="chips">
          {c.tech.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        {c.link && (
          <a className="text-link" href={c.link.href}>
            {c.link.label}
            <ArrowUpRight size={16} />
          </a>
        )}
      </div>
    </article>
  );
}
