export type Link = { label: string; href: string };

export type Query = {
  file: string;
  sql: string;
  cols: [string, string];
  rows: [string, number][];
};

export type Shot = {
  tab: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  bg: string;
};

export type Media =
  | { kind: "image"; src: string; alt: string; width: number; height: number }
  | { kind: "histoscope"; alt: string; ask: string }
  | { kind: "navigo"; alt: string };

export type Card = {
  id: string;
  title: string;
  meta: string;
  live?: boolean;
  text: string;
  tech: string[];
  tags: string[];
  media: Media;
  link?: Link;
};

export type StepIconName = "break" | "clean" | "model" | "analyze";
export type FocusIconName = "chart" | "spark" | "code";

export type Content = {
  lang: "tr" | "en";
  locale: string;
  meta: { title: string; description: string };
  ui: {
    skip: string;
    navLabel: string;
    menu: string;
    close: string;
    home: string;
    other: { label: string; full: string; href: string; lang: string };
  };
  nav: Link[];
  // label: hero button, file: contact card, full: what screen readers hear; the rest is the language window
  cv: {
    label: string;
    file: string;
    full: string;
    title: string;
    text: string;
    close: string;
    options: { lang: "tr" | "en"; name: string; note: string }[];
  };
  hero: {
    lead: string;
    text: string;
    primary: string;
    secondary: string;
    social: { github: string; linkedin: string; email: string };
  };
  console: {
    label: string;
    pause: string;
    play: string;
    run: string;
    running: string;
    rows: string;
    db: string;
    caption: string;
    queries: Query[];
  };
  marquee: { label: string; items: string[] };
  about: {
    id: string;
    label: string;
    title: string;
    bio: string[];
    location: string;
    stats: { value: number; decimals?: number; suffix?: string; label: string }[];
    focus: { icon: FocusIconName; title: string; text: string }[];
  };
  projects: {
    id: string;
    label: string;
    title: string;
    text: string;
    filterLabel: string;
    all: string;
    filters: string[];
    showing: string;
    illustration: string;
    featured: {
      tags: string[];
      eyebrow: string;
      date: string;
      title: string;
      lead: string;
      gallery: { label: string; expand: string; close: string; window: string; items: Shot[] };
      steps: { icon: StepIconName; title: string; text: string }[];
      stats: { label: string; value: string }[];
      tech: string;
      link: Link;
    };
    cards: Card[];
  };
  experience: {
    id: string;
    label: string;
    title: string;
    items: { date: string; type: string; title: string; org: string; text: string }[];
  };
  skills: {
    id: string;
    label: string;
    title: string;
    hint: string;
    showProjects: string;
    groups: { name: string; items: { label: string; tag?: string }[] }[];
    langs: { name: string; items: { label: string; level: string; value: number; sr: string }[] };
  };
  contact: {
    id: string;
    label: string;
    title: string;
    text: string;
    copy: string;
    copied: string;
    send: string;
    time: string;
    links: { label: "GitHub" | "LinkedIn"; handle: string; href: string }[];
  };
  footer: { built: string; top: string };
};
