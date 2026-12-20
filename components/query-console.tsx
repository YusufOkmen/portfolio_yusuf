"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import type { Content } from "../content/types";
import { Check, Database, FileCode, Pause, Play } from "./icons";

type Token = { t: string; k: string };
type Phase = "typing" | "running" | "done";

const KEYWORDS = new Set(["SELECT", "FROM", "JOIN", "USING", "GROUP", "BY", "ORDER", "DESC", "LIMIT", "AS"]);
const FUNCTIONS = new Set(["SUM", "COUNT"]);

function lex(sql: string): Token[] {
  const out: Token[] = [];
  const re = /(\s+)|([A-Za-z_][A-Za-z0-9_]*)|(\d+)|(.)/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(sql))) {
    if (m[1]) out.push({ t: m[1], k: "" });
    else if (m[2]) out.push({ t: m[2], k: KEYWORDS.has(m[2]) ? "kw" : FUNCTIONS.has(m[2]) ? "fn" : "" });
    else if (m[3]) out.push({ t: m[3], k: "num" });
    else out.push({ t: m[4], k: "p" });
  }
  return out;
}

function Num({ value, run, motion, fmt }: { value: number; run: boolean; motion: boolean; fmt: Intl.NumberFormat }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!motion || !run) {
      el.textContent = fmt.format(run || !motion ? value : 0);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / 900);
      el.textContent = fmt.format(Math.round(value * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, run, motion, fmt]);
  return <span ref={ref}>{fmt.format(value)}</span>;
}

export function QueryConsole({ q, locale }: { q: Content["console"]; locale: string }) {
  const count = q.queries.length;
  const [idx, setIdx] = useState(0);
  const [typed, setTyped] = useState(q.queries[0].sql.length);
  const [phase, setPhase] = useState<Phase>("done");
  const [ready, setReady] = useState(false);
  const [motion, setMotion] = useState(false);
  const [paused, setPaused] = useState(false);
  const [hover, setHover] = useState(false);
  const [inView, setInView] = useState(true);
  const [tabHidden, setTabHidden] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const firstDelay = useRef(true);
  const fast = useRef(false);

  const tokens = useMemo(() => q.queries.map((x) => lex(x.sql)), [q.queries]);
  const fmt = useMemo(() => new Intl.NumberFormat(locale), [locale]);
  const query = q.queries[idx];
  const length = query.sql.length;
  const active = motion && inView && !tabHidden;

  // Start typing only after hydration and only when motion is welcome.
  useEffect(() => {
    const ok = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setMotion(ok);
    if (ok) {
      setTyped(0);
      setPhase("typing");
    }
    setReady(true);
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.15 });
    if (root.current) io.observe(root.current);
    const onVis = () => setTabHidden(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  // Typing
  useEffect(() => {
    if (!active || phase !== "typing") return;
    if (typed >= length) {
      setPhase("running");
      return;
    }
    const wait = typed === 0 ? (firstDelay.current ? 1100 : 250) : fast.current ? 10 : 26;
    const t = window.setTimeout(() => {
      firstDelay.current = false;
      setTyped((n) => Math.min(length, n + (fast.current ? 4 : 2)));
    }, wait);
    return () => window.clearTimeout(t);
  }, [active, phase, typed, length]);

  // "Running" for a moment, then results
  useEffect(() => {
    if (phase !== "running") return;
    const t = window.setTimeout(() => setPhase("done"), motion ? 650 : 0);
    return () => window.clearTimeout(t);
  }, [phase, motion]);

  // Next query after a pause, unless the visitor paused, hovers or took control
  useEffect(() => {
    if (phase !== "done" || !active || paused || hover) return;
    const t = window.setTimeout(() => {
      fast.current = false;
      setIdx((i) => (i + 1) % count);
      setTyped(0);
      setPhase("typing");
    }, 5200);
    return () => window.clearTimeout(t);
  }, [phase, active, paused, hover, count]);

  const show = (i: number) => {
    setPaused(true);
    setIdx(i);
    if (motion) {
      fast.current = true;
      setTyped(0);
      setPhase("typing");
    } else {
      setTyped(q.queries[i].sql.length);
      setPhase("done");
    }
  };

  const rerun = () => {
    if (!motion) return;
    fast.current = false;
    setTyped(0);
    setPhase("typing");
  };

  const togglePause = () => {
    if (!paused && phase !== "done") {
      setTyped(length);
      setPhase("done");
    }
    setPaused((p) => !p);
  };

  const onTabKey = (e: KeyboardEvent) => {
    let next = idx;
    if (e.key === "ArrowRight") next = (idx + 1) % count;
    else if (e.key === "ArrowLeft") next = (idx - 1 + count) % count;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = count - 1;
    else return;
    e.preventDefault();
    show(next);
    tabs.current[next]?.focus();
  };

  // Show the typed part of the query with simple syntax colours.
  const parts = [];
  let left = typed;
  for (let i = 0; i < tokens[idx].length && left > 0; i++) {
    const tk = tokens[idx][i];
    const text = tk.t.length <= left ? tk.t : tk.t.slice(0, left);
    left -= text.length;
    parts.push(
      <span key={i} className={tk.k ? `tk-${tk.k}` : undefined}>
        {text}
      </span>,
    );
  }

  const shown = phase === "done";
  const max = Math.max(...query.rows.map((r) => r[1]));

  return (
    <figure className="console-wrap">
      <div
        ref={root}
        className="card console"
        data-ready={ready || undefined}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
      >
        <div className="c-bar">
          <div className="c-tabs" role="tablist" aria-label={q.label} onKeyDown={onTabKey}>
            {q.queries.map((x, i) => (
              <button
                key={x.file}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`q-tab-${i}`}
                aria-selected={i === idx}
                aria-controls="q-panel"
                tabIndex={i === idx ? 0 : -1}
                className="c-tab"
                onClick={() => show(i)}
              >
                <FileCode size={14} />
                <span>
                  {x.file.replace(/\.sql$/, "")}
                  <span className="c-ext">.sql</span>
                </span>
              </button>
            ))}
          </div>
          <div className="c-actions">
            {motion && (
              <button type="button" className="c-icon" onClick={togglePause} aria-label={paused ? q.play : q.pause} title={paused ? q.play : q.pause}>
                {paused ? <Play size={14} /> : <Pause size={14} />}
              </button>
            )}
            <button type="button" className="c-run" onClick={rerun} data-busy={phase === "running" || undefined}>
              <Play size={11} />
              <span className="c-run-label">{q.run}</span>
            </button>
          </div>
        </div>

        <div className="c-body" id="q-panel" role="tabpanel" aria-labelledby={`q-tab-${idx}`}>
          <pre className="c-code">
            <code aria-hidden="true">
              {parts}
              {motion && phase === "typing" && <span className="caret" />}
            </code>
            <span className="sr">{query.sql}</span>
          </pre>
          <div className="c-result" data-shown={shown || undefined}>
            <p className="c-status">
              {phase === "running" ? (
                <span className="c-spin">{q.running}</span>
              ) : shown ? (
                <span className="c-ok">
                  <Check size={14} />
                  {query.rows.length} {q.rows}
                </span>
              ) : (
                <span />
              )}
              <span className="c-db">
                <Database size={13} />
                {q.db}
              </span>
            </p>
            <table className="c-table">
              <caption className="sr">{query.file}</caption>
              <thead>
                <tr>
                  <th scope="col">{query.cols[0]}</th>
                  <th scope="col">{query.cols[1]}</th>
                </tr>
              </thead>
              <tbody>
                {query.rows.map(([name, value], i) => (
                  <tr key={`${idx}-${name}`} className="c-row" style={{ "--i": i } as CSSProperties}>
                    <td className="c-name">
                      <span>{name}</span>
                      <span className="c-track" aria-hidden="true">
                        <span className="c-fill" style={{ "--w": Math.max(value / max, 0.012) } as CSSProperties} />
                      </span>
                    </td>
                    <td className="c-val">
                      <Num value={value} run={shown} motion={motion} fmt={fmt} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <figcaption className="console-cap">{q.caption}</figcaption>
    </figure>
  );
}
