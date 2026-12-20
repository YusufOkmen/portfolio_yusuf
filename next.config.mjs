// PREVIEW=1 builds a static copy for previewing outside Vercel. Vercel ignores it.
const preview = process.env.PREVIEW === "1";

/** @type {import('next').NextConfig} */
const config = {
  poweredByHeader: false,
  images: { qualities: [75, 90], unoptimized: preview },
  ...(preview ? { output: "export", trailingSlash: true } : {}),
};

export default config;
