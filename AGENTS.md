# Rules for coding agents

- All text lives in `content/`. Never add a fact, number, date or skill that the owner has not confirmed.
- Update `content/tr.ts` and `content/en.ts` together.
- Keep the design simple: one typeface (Archivo), black and white, one blue accent, square corners, thin rules. No gradients, shadows, cards or emoji icons.
- Use the color variables at the top of `components/styles.css`. Text contrast stays at 4.5:1 or higher in light and dark mode.
- Links and buttons are at least 44px high, with visible keyboard focus. Respect `prefers-reduced-motion`.
- Do not publish the owner's phone number or commit secrets.
- Run `npm run build` before committing.
