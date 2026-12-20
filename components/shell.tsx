import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import localFont from "next/font/local";
import { GeistSans } from "geist/font/sans";
import "./styles.css";
import type { Content } from "../content/types";
import { site } from "../content/site";

export const viewport: Viewport = { themeColor: "#07080a", colorScheme: "dark" };

// JetBrains Mono (OFL licence, see fonts/). Two files: basic Latin, then the extra
// Latin letters Turkish needs (ğ, ş, İ). The browser takes each letter from the first file that has it.
const monoLatin = localFont({
  src: "../fonts/jetbrains-mono-latin.woff2",
  weight: "100 800",
  variable: "--font-mono-latin",
  display: "swap",
  // No system fallback here, or it would take over ğ, ş and İ before the second file.
  adjustFontFallback: false,
});
const monoExtra = localFont({
  src: "../fonts/jetbrains-mono-latin-ext.woff2",
  weight: "100 800",
  variable: "--font-mono-extra",
  display: "swap",
});

export function metadataFor(c: Content): Metadata {
  const path = c.lang === "tr" ? "/" : "/en/";
  return {
    metadataBase: new URL(site.url),
    title: c.meta.title,
    description: c.meta.description,
    alternates: { canonical: path, languages: { tr: "/", en: "/en/", "x-default": "/" } },
    openGraph: {
      type: "website",
      url: path,
      siteName: site.name,
      title: c.meta.title,
      description: c.meta.description,
      locale: c.lang === "tr" ? "tr_TR" : "en_US",
    },
    twitter: { card: "summary_large_image", title: c.meta.title, description: c.meta.description },
  };
}

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  email: `mailto:${site.email}`,
  sameAs: [site.github, site.linkedin],
  affiliation: { "@type": "CollegeOrUniversity", name: "Karadeniz Teknik Üniversitesi" },
  address: { "@type": "PostalAddress", addressLocality: "Trabzon", addressCountry: "TR" },
  knowsAbout: ["Data analysis", "Power BI", "SQL", "Python", "React Native", "Artificial intelligence", "LLM integration"],
};

export function Shell({ lang, children }: { lang: string; children: ReactNode }) {
  return (
    <html
      lang={lang}
      className={`${GeistSans.variable} ${monoLatin.variable} ${monoExtra.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Marks that JavaScript runs, so content hidden for animations is still visible without it. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      </body>
    </html>
  );
}
