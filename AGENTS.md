# Rules for coding agents

## Content
- All text lives in `content/`. Never add a fact, number, date, skill or result that the owner has not confirmed.
- Numbers shown on the site come from the owner's real project output. Do not round them differently or invent new ones.
- Update `content/tr.ts` and `content/en.ts` together.
- Do not publish the owner's phone number or commit secrets.

## Design
- Dark theme only. Use the colour variables at the top of `components/styles.css`; the only accent is green (`--accent`, `--accent-2`).
- Fonts: Geist for text, JetBrains Mono for code, data and small labels.
- Cards use `.card`; add `.spot` for the cursor-following border.
- No emoji icons. Add new icons as SVG in `components/icons.tsx`.

## Motion
- Animate only `transform` and `opacity` (plus SVG stroke offsets).
- Every animation must have a final state that shows under `prefers-reduced-motion: reduce`.
- Content hidden for an entrance animation must stay visible without JavaScript (use `data-reveal`, which only hides when the `js` class is on `<html>`).
- Anything that moves on its own for more than five seconds needs a pause control.

## Accessibility
- Links and buttons are at least 44px high where possible, with visible keyboard focus.
- Text contrast stays at 4.5:1 or higher.

## Before committing
- Run `npm run build`.
