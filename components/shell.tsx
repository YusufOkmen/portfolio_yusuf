import type { Metadata, Viewport } from "next";
import "@fontsource-variable/archivo/wdth.css";
import "./styles.css";
import type { Content } from "../content/types";
import { site } from "../content/site";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
    { media: "(prefers-color-scheme: dark)", color: "#0c0c0e" },
  ],
};

export function metadataFor(c: Content): Metadata {
  const path = c.lang === "tr" ? "/" : "/en";
  return {
    metadataBase: new URL(site.url),
    title: c.title,
    description: c.description,
    alternates: { canonical: path, languages: { tr: "/", en: "/en" } },
    openGraph: { title: c.title, description: c.description, url: path, type: "website" },
  };
}

export function Shell({ lang, children }: { lang: string; children: React.ReactNode }) {
  return (
    <html lang={lang}>
      <body>{children}</body>
    </html>
  );
}
