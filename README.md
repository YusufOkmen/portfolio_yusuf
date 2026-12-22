# Yusuf Ökmen portfolio

A one-page portfolio built with Next.js: Turkish at `/`, English at `/en/`.
Dark theme with one green accent, Geist and JetBrains Mono fonts, and motion that respects the visitor's "reduce motion" setting.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000. Needs Node.js 20.9 or newer.

## Change the content

| What | File |
|---|---|
| Turkish text | `content/tr.ts` |
| English text | `content/en.ts` |
| Numbers, SQL queries and image sizes shared by both languages | `content/data.ts` |
| Email and profile links | `content/site.ts` |
| Colours, fonts, spacing and animations | `components/styles.css` |
| Each section | `components/*.tsx` (hero, about, projects, experience, skills, contact) |
| Images | `public/projects/` |
| CV (public copies, no phone number) | `public/Yusuf_Okmen_CV.pdf` (Turkish), `public/Yusuf_Okmen_CV_EN.pdf` (English) |
| Link preview images | `app/(tr)/opengraph-image.png`, `app/(en)/en/opengraph-image.png` |

Change both language files together so the two pages stay the same.

### Replace an illustration with a screenshot

HistoScope and NaviGo use drawn illustrations because there were no screenshots.
To use a real screenshot:

1. Put the image in `public/projects/`, for example `navigo.webp` (16:10 works best).
2. Add its size to `images` in `content/data.ts`.
3. In both language files, change the project's `media` to
   `{ kind: "image", alt: "...", ...images.navigo }`.

## How the animations work

- Hero: letters rise in, then an SQL console types three real queries from the e-commerce project and draws the results. Visitors can switch tabs, pause or run again.
- Scrolling: sections fade in, numbers count up, the tool strip moves with the scroll, the timeline line fills, and the project illustrations draw themselves.
- Pointer: a green spotlight follows the cursor on the dot grid and on cards.
- With "reduce motion" turned on in the operating system, everything shows in its final state instead.

All of this is plain CSS and a little JavaScript, with no animation library.

## Publishing

The site lives at https://yusufokmen.github.io and is published by GitHub Pages.

- `npm run build` exports the whole site as plain files to `out/`.
- `.github/workflows/deploy.yml` runs that build and publishes `out/` on every push to `main`.
  You can follow each run in the repository's **Actions** tab, and start one by hand there with **Run workflow**.
- In **Settings > Pages**, the source must be **GitHub Actions**.

To use your own domain later, change `url` in `content/site.ts` and add the domain in **Settings > Pages**.
