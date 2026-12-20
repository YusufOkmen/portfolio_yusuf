"use client";

import Image from "next/image";
import { useRef, useState, type KeyboardEvent } from "react";
import type { Content } from "../content/types";
import { Close, Expand } from "./icons";

type G = Content["projects"]["featured"]["gallery"];

export function Gallery({ g }: { g: G }) {
  const [i, setI] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const cur = g.items[i];

  const onKey = (e: KeyboardEvent) => {
    const n = g.items.length;
    let next = i;
    if (e.key === "ArrowRight") next = (i + 1) % n;
    else if (e.key === "ArrowLeft") next = (i - 1 + n) % n;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = n - 1;
    else return;
    e.preventDefault();
    setI(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="gallery">
      <div className="gal-tabs" role="tablist" aria-label={g.label} onKeyDown={onKey}>
        {g.items.map((it, k) => (
          <button
            key={it.src}
            ref={(el) => {
              tabs.current[k] = el;
            }}
            type="button"
            role="tab"
            id={`gal-tab-${k}`}
            aria-selected={k === i}
            aria-controls="gal-panel"
            tabIndex={k === i ? 0 : -1}
            className="gal-tab"
            onClick={() => setI(k)}
          >
            {it.tab}
          </button>
        ))}
      </div>

      <div className="gal-frame" id="gal-panel" role="tabpanel" aria-labelledby={`gal-tab-${i}`}>
        <div className="gal-bar" aria-hidden="true">
          <i />
          <i />
          <i />
          <span>
            {g.window} · {cur.tab}
          </span>
        </div>
        <div className="gal-stage" style={{ background: cur.bg }}>
          {g.items.map((it, k) => (
            <Image
              key={it.src}
              src={it.src}
              alt={k === i ? it.alt : ""}
              aria-hidden={k === i ? undefined : true}
              width={it.width}
              height={it.height}
              quality={90}
              sizes="(min-width: 1240px) 700px, (min-width: 900px) 56vw, 100vw"
              className={k === i ? "on" : undefined}
            />
          ))}
          <button type="button" className="gal-zoom" onClick={() => dialog.current?.showModal()}>
            <Expand size={15} />
            {g.expand}
          </button>
        </div>
      </div>

      <dialog
        ref={dialog}
        className="lightbox"
        aria-label={cur.tab}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
      >
        <button type="button" className="lb-close" onClick={() => dialog.current?.close()} aria-label={g.close}>
          <Close size={18} />
        </button>
        {/* The original file, so small text stays as sharp as possible when enlarged */}
        <Image src={cur.src} alt={cur.alt} width={cur.width} height={cur.height} unoptimized />
      </dialog>
    </div>
  );
}
