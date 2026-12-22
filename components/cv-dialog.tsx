"use client";

import { useEffect, useRef } from "react";
import type { Content } from "../content/types";
import { site } from "../content/site";
import { Close, Download } from "./icons";

// Every link marked data-cv opens this window. Without JavaScript the same link
// simply downloads the CV in the page's language.
export function CvDialog({ cv }: { cv: Content["cv"] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const first = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      if (!(e.target instanceof Element) || !e.target.closest("a[data-cv]")) return;
      e.preventDefault();
      dialog.current?.showModal();
      first.current?.focus();
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const close = () => dialog.current?.close();

  return (
    <dialog
      ref={dialog}
      className="cv-dialog"
      aria-labelledby="cv-title"
      aria-describedby="cv-text"
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className="cv-box">
        <h2 id="cv-title">{cv.title}</h2>
        <p id="cv-text">{cv.text}</p>
        <button type="button" className="lb-close" onClick={close} aria-label={cv.close}>
          <Close size={18} />
        </button>
        <ul className="cv-options">
          {cv.options.map((o, i) => (
            <li key={o.lang}>
              <a ref={i === 0 ? first : undefined} className="c-link c-down" href={site.cv[o.lang]} download onClick={close}>
                <span className="c-link-ico cv-code" aria-hidden="true">
                  {o.lang.toUpperCase()}
                </span>
                <span className="c-link-text">
                  {o.name}
                  <small>{o.note}</small>
                </span>
                <Download size={18} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </dialog>
  );
}
