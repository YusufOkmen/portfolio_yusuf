"use client";

import { useEffect, useRef, useState } from "react";
import type { Content } from "../content/types";
import { site } from "../content/site";
import { ArrowUpRight, Check, Copy, Download, FileText, GitHub, LinkedIn, Mail } from "./icons";

const ICONS = { GitHub: <GitHub size={20} />, LinkedIn: <LinkedIn size={20} /> };

type Props = { k: Content["contact"]; cv: Content["cv"]; lang: Content["lang"]; email: string; locale: string };

export function Contact({ k, cv, lang, email, locale }: Props) {
  const [copied, setCopied] = useState(false);
  const [time, setTime] = useState("");
  const timer = useRef(0);

  // Live local time in Trabzon
  useEffect(() => {
    const f = new Intl.DateTimeFormat(locale, {
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
      timeZone: "Europe/Istanbul",
    });
    const tick = () => setTime(f.format(new Date()));
    tick();
    const id = window.setInterval(tick, 20000);
    return () => {
      window.clearInterval(id);
      window.clearTimeout(timer.current);
    };
  }, [locale]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <section id={k.id} className="section contact" aria-labelledby="contact-title">
      <div className="wrap">
        <div className="card spot contact-card" data-reveal>
          <div className="contact-glow" aria-hidden="true" />
          <div className="contact-main">
            <p className="sec-label">{k.label}</p>
            <h2 id="contact-title">{k.title}</h2>
            <p className="contact-text">{k.text}</p>
          </div>

          <div className="contact-side">
          <div className="mail-row">
            <button type="button" className="mail" onClick={copy} aria-label={`${email}, ${k.copy}`}>
              <span>{email}</span>
              <span className="mail-ico" aria-hidden="true">
                {copied ? <Check size={18} /> : <Copy size={18} />}
              </span>
            </button>
            <a className="btn btn-primary" href={`mailto:${email}`}>
              <Mail size={18} />
              {k.send}
            </a>
          </div>
          <p className="copy-status" role="status">
            {copied ? k.copied : ""}
          </p>

          <ul className="c-links">
            {k.links.map((l) => (
              <li key={l.href}>
                <a className="c-link" href={l.href}>
                  <span className="c-link-ico" aria-hidden="true">
                    {ICONS[l.label]}
                  </span>
                  <span className="c-link-text">
                    <small>{l.label}</small>
                    {l.handle}
                  </span>
                  <ArrowUpRight size={18} />
                </a>
              </li>
            ))}
            <li className="c-cv">
              <a className="c-link c-down" href={site.cv[lang]} download data-cv aria-haspopup="dialog" aria-label={cv.full}>
                <span className="c-link-ico" aria-hidden="true">
                  <FileText size={20} />
                </span>
                <span className="c-link-text">
                  <small>CV</small>
                  {cv.file}
                </span>
                <Download size={18} />
              </a>
            </li>
          </ul>

          <p className="clock">
            <span className="clock-dot" aria-hidden="true" />
            {time ? k.time.replace("{t}", time) : "\u00a0"}
          </p>
          </div>
        </div>
      </div>
    </section>
  );
}
