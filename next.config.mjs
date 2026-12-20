// The site is exported as plain files to out/, which GitHub Pages serves.

/** @type {import('next').NextConfig} */
const config = {
  output: "export",
  // /en/ is served from en/index.html
  trailingSlash: true,
  // GitHub Pages cannot resize images on request; the images in public/ are already compressed WebP
  images: { unoptimized: true },
};

export default config;
