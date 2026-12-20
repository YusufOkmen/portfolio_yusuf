"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { Content } from "../content/types";

type Props = { nav: Content["nav"]; ui: Content["ui"]; email: string };

export function Nav({ nav, ui, email }: Props) {
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);

  // Glass background after scrolling, and the dot under the section in view.
  useEffect(() => {
    const ids = nav.map((n) => n.href.slice(1));
    let raf = 0;
    const update = () => {
      raf = 0;
      setScrolled(window.scrollY > 8);
      const line = window.innerHeight * 0.4;
      let current = "";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      setActive(atEnd ? ids[ids.length - 1] : current);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [nav]);

  // Mobile menu: lock scrolling, move focus in, close with Escape.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.style.overflow = "hidden";
    menu.current?.querySelector("a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };
    const wide = window.matchMedia("(min-width: 861px)");
    const onWide = () => wide.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      root.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  return (
    <>
      <header className="nav" data-scrolled={scrolled || open || undefined}>
        <div className="wrap nav-in">
          <a className="brand" href="#top" aria-label={ui.home} onClick={() => setOpen(false)}>
            yusuf<span>_</span>ökmen
          </a>
          <nav className="nav-main" aria-label={ui.navLabel}>
            <ul className="nav-links">
              {nav.map((n) => (
                <li key={n.href}>
                  <a href={n.href} aria-current={active === n.href.slice(1) ? "true" : undefined}>
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="nav-end">
            <a className="nav-lang" href={ui.other.href} hrefLang={ui.other.lang} lang={ui.other.lang} aria-label={ui.other.full}>
              {ui.other.label}
            </a>
            <button
              ref={button}
              type="button"
              className="menu-btn"
              aria-expanded={open}
              aria-controls="menu"
              onClick={() => setOpen((o) => !o)}
            >
              {open ? ui.close : ui.menu}
              <span className="menu-ico" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <div id="menu" ref={menu} className="menu" data-open={open || undefined} inert={!open}>
        <nav aria-label={ui.navLabel}>
          <ul className="menu-links">
            {nav.map((n, i) => (
              <li key={n.href}>
                <a href={n.href} style={{ "--i": i } as CSSProperties} onClick={() => setOpen(false)}>
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="menu-foot">
          <a href={`mailto:${email}`}>{email}</a>
          <a href={ui.other.href} hrefLang={ui.other.lang} lang={ui.other.lang}>
            {ui.other.full}
          </a>
        </div>
      </div>
    </>
  );
}
