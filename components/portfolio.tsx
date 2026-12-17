import Image from "next/image";
import type { Content, Link } from "../content/types";
import { site } from "../content/site";

function Out({ link }: { link: Link }) {
  return (
    <a className="link" href={link.href}>
      {link.label}
      <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
        <path d="M4 12 12 4M5.5 4H12v6.5" fill="none" stroke="currentColor" strokeWidth="1.75" />
      </svg>
    </a>
  );
}

export function Portfolio({ c }: { c: Content }) {
  const f = c.projects.featured;
  const max = Math.max(...c.chart.rows.map((r) => r.value));
  const num = (v: number) =>
    v.toLocaleString(c.lang === "tr" ? "tr-TR" : "en-GB", { minimumFractionDigits: 2 });

  return (
    <>
      <a className="skip" href={`#${c.projects.id}`}>{c.skip}</a>

      <div className="top">
        <div className="lead">
          <header>
            <nav aria-label={c.lang === "tr" ? "Ana menü" : "Main"}>
              {c.nav.map((n) => (
                <a key={n.href} href={n.href}>{n.label}</a>
              ))}
            </nav>
            <a className="lang" href={c.other.href} lang={c.other.lang} hrefLang={c.other.lang}>
              {c.other.label}
            </a>
          </header>

          <div className="intro">
            <h1>{site.name}</h1>
            <p className="role">{c.hero.role}</p>
            <p className="about">{c.hero.text}</p>
            <p className="status">{c.hero.status}</p>
            <div className="actions">
              <a className="button" href={`mailto:${site.email}`}>{c.hero.email}</a>
              {site.links.map((l) => (
                <Out key={l.href} link={l} />
              ))}
            </div>
          </div>
        </div>

        <figure className="chart">
          <figcaption>
            <strong>{c.chart.title}</strong>
            <span>{c.chart.note}</span>
          </figcaption>
          <ul>
            {c.chart.rows.map((r, i) => (
              <li key={r.label}>
                <span>{r.label}</span>
                <b>{num(r.value)}<span className="sr"> {c.chart.unit}</span></b>
                <i style={{ width: `${(r.value / max) * 100}%`, animationDelay: `${i * 60}ms` }} />
              </li>
            ))}
          </ul>
          <a href={c.chart.link.href}>{c.chart.link.label}</a>
        </figure>
      </div>

      <main>
        <section id={c.projects.id}>
          <h2>{c.projects.heading}</h2>
          <div>
            <article className="featured" id={f.id}>
              <h3>{f.title}</h3>
              <p className="meta">{f.meta}</p>
              <p className="big">{f.intro}</p>
              <div className="shots">
                {f.images.map((img) => (
                  <figure key={img.src}>
                    <Image
                      src={img.src}
                      alt={img.alt}
                      width={img.width}
                      height={img.height}
                      sizes="(min-width: 1000px) 880px, 100vw"
                    />
                    <figcaption>{img.caption}</figcaption>
                  </figure>
                ))}
              </div>
              <table>
                <thead>
                  <tr>{f.tableHead.map((h) => <th key={h} scope="col">{h}</th>)}</tr>
                </thead>
                <tbody>
                  {f.fixes.map(([problem, fix]) => (
                    <tr key={problem}><td>{problem}</td><td>{fix}</td></tr>
                  ))}
                </tbody>
              </table>
              <p>{f.result}</p>
              <p className="tech">{f.tech}</p>
              <Out link={f.link} />
            </article>

            {c.projects.rest.map((p) => (
              <article className="row" key={p.title}>
                <div>
                  <h3>{p.title}</h3>
                  <p className="meta">{p.meta}</p>
                </div>
                <div>
                  <p>{p.text}</p>
                  <p className="tech">{p.tech}</p>
                  {p.link && <Out link={p.link} />}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id={c.experience.id}>
          <h2>{c.experience.heading}</h2>
          <div>
            {c.experience.items.map((e) => (
              <article className="row" key={e.title}>
                <p className="meta">{e.date}</p>
                <div>
                  <h3>{e.title}</h3>
                  <p className="org">{e.org}</p>
                  <p>{e.text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section>
          <h2>{c.skills.heading}</h2>
          <dl>
            {c.skills.groups.map((g) => (
              <div className="row" key={g.name}>
                <dt>{g.name}</dt>
                <dd>{g.items}</dd>
              </div>
            ))}
          </dl>
        </section>
      </main>

      <footer id={c.contact.id}>
        <h2>{c.contact.heading}</h2>
        <div>
          <p>{c.contact.text}</p>
          <a className="mail" href={`mailto:${site.email}`}>{site.email}</a>
          <p className="actions">
            {site.links.map((l) => (
              <Out key={l.href} link={l} />
            ))}
          </p>
        </div>
      </footer>
    </>
  );
}
