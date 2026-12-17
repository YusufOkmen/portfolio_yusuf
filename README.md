# Yusuf Ökmen portfolio

Two static pages built with Next.js: Turkish at `/`, English at `/en`.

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
| Email and profile links | `content/site.ts` |
| Colors, type, spacing | `components/styles.css` |
| Page structure | `components/portfolio.tsx` |
| Screenshots | `public/` |

Change both language files together so the two pages stay the same.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. On vercel.com, choose **Add New > Project** and import the repository.
3. Keep the default settings and select **Deploy**.

Every later push to the main branch updates the live site.
