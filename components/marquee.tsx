import type { Content } from "../content/types";

// A strip of tools that moves with the page scroll (not on its own), so it never needs a pause button.
export function Marquee({ m }: { m: Content["marquee"] }) {
  const list = (copy?: boolean) => (
    <ul className="mq-list" aria-hidden={copy || undefined}>
      {m.items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
  return (
    <div className="marquee" role="region" aria-label={m.label}>
      <div className="mq-track" data-marquee>
        {list()}
        {list(true)}
        {list(true)}
      </div>
    </div>
  );
}
