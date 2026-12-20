import type { CSSProperties } from "react";

// Original illustrations for projects that have no screenshots yet.
// Replace them with real screenshots when you have them (see README).

export function HistoScopeArt({ label, ask }: { label: string; ask: string }) {
  return (
    <svg className="art" viewBox="0 0 640 400" role="img" aria-label={label} preserveAspectRatio="xMidYMid slice">
      <defs>
        <pattern id="hs-grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" fill="none" stroke="rgb(74 222 128 / 0.08)" />
        </pattern>
        <radialGradient id="hs-bg" cx="50%" cy="35%" r="75%">
          <stop offset="0" stopColor="#0f2219" />
          <stop offset="1" stopColor="#060b09" />
        </radialGradient>
      </defs>
      <rect width="640" height="400" fill="url(#hs-bg)" />
      <rect width="640" height="400" fill="url(#hs-grid)" />
      <g className="draw" fill="none" stroke="#4ade80" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path pathLength={1} d="M120 316H520" />
        <path pathLength={1} d="M214 316V250H426V316" />
        <path pathLength={1} d="M236 250A84 84 0 0 1 404 250" />
        <path pathLength={1} d="M250 250A70 70 0 0 1 390 250" opacity="0.4" />
        <path pathLength={1} d="M320 166V140M313 148H327" />
        <path pathLength={1} d="M214 268A24 24 0 0 1 262 268M378 268A24 24 0 0 1 426 268" />
        <path
          pathLength={1}
          d="M238 316V296A9 9 0 0 1 256 296V316M270 316V292A11 11 0 0 1 292 292V316M309 316V288A11 11 0 0 1 331 288V316M348 316V292A11 11 0 0 1 370 292V316M384 316V296A9 9 0 0 1 402 296V316"
        />
        <path pathLength={1} d="M166 316V152M178 316V152M164 152L172 112L180 152M162 200H182M162 248H182" />
        <path pathLength={1} d="M462 316V152M474 316V152M460 152L468 112L476 152M458 200H478M458 248H478" />
        <path pathLength={1} d="M190 316V198M198 316V198M188 198L194 174L200 198" />
        <path pathLength={1} d="M442 316V198M450 316V198M440 198L446 174L452 198" />
      </g>
      <g className="draw" fill="none" stroke="rgb(242 245 243 / 0.32)" strokeWidth="1">
        <path pathLength={1} d="M236 118H404M236 111V125M404 111V125" />
      </g>
      <g className="bubble">
        <rect x="30" y="338" width="334" height="42" rx="14" fill="rgb(7 8 10 / 0.78)" stroke="rgb(255 255 255 / 0.16)" />
        <circle cx="52" cy="359" r="5" fill="#4ade80" />
        <text className="art-text" x="68" y="364" fill="#e6ebe8">
          {ask}
        </text>
      </g>
    </svg>
  );
}

const ROUTE = "M96 318C150 300 170 250 230 248S330 270 360 220 430 140 476 150 552 120 566 84";
const PINS: [number, number][] = [
  [96, 318],
  [230, 248],
  [360, 220],
  [566, 84],
];

export function NaviGoArt({ label }: { label: string }) {
  return (
    <svg className="art" viewBox="0 0 640 400" role="img" aria-label={label} preserveAspectRatio="xMidYMid slice">
      <defs>
        <radialGradient id="ng-bg" cx="72%" cy="18%" r="95%">
          <stop offset="0" stopColor="#10201f" />
          <stop offset="1" stopColor="#07090b" />
        </radialGradient>
        <filter id="ng-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
      </defs>
      <rect width="640" height="400" fill="url(#ng-bg)" />
      <g fill="none" stroke="rgb(255 255 255 / 0.07)" strokeWidth="1.2">
        <path d="M380 92c60-30 150-10 170 40s-20 110-90 120-150-20-160-70 20-70 80-90z" />
        <path d="M402 112c45-20 110-5 125 30s-15 80-65 88-110-15-118-52 15-50 58-66z" />
        <path d="M426 134c28-12 68-3 77 19s-9 50-40 55-68-9-73-33 9-31 36-41z" />
        <path d="M58 262c50-40 140-50 190-10s40 110-30 120-170-10-180-50 0-40 20-60z" />
        <path d="M84 278c35-28 100-35 135-7s28 78-21 85-120-7-127-35 0-28 13-43z" />
        <path d="M0 52c90 30 180 20 260-10s170-30 230 0 110 20 150 4" />
        <path d="M0 372c120-40 260-20 360-60s180-60 280-46" />
      </g>
      <path className="route" d={ROUTE} pathLength={1} fill="none" stroke="rgb(74 222 128 / 0.5)" strokeWidth="9" filter="url(#ng-glow)" />
      <path className="route" d={ROUTE} pathLength={1} fill="none" stroke="#4ade80" strokeWidth="3" strokeLinecap="round" />
      {PINS.map(([x, y], i) => (
        <g key={i} className="pin" style={{ "--i": i } as CSSProperties}>
          <circle cx={x} cy={y} r="17" fill="rgb(74 222 128 / 0.14)" />
          <circle cx={x} cy={y} r="7" fill="#07080a" stroke="#4ade80" strokeWidth="3" />
        </g>
      ))}
      <path className="spark" d="M520 236l6 16 16 6-16 6-6 16-6-16-16-6 16-6z" fill="#5eead4" />
    </svg>
  );
}
