export type Link = { label: string; href: string };

export type Project = {
  title: string;
  meta: string;
  text: string;
  tech: string;
  link?: Link;
};

export type Content = {
  lang: "tr" | "en";
  title: string;
  description: string;
  skip: string;
  other: { label: string; href: string; lang: string };
  nav: Link[];
  hero: { role: string; text: string; status: string; email: string };
  chart: {
    title: string;
    note: string;
    unit: string;
    rows: { label: string; value: number }[];
    link: Link;
  };
  projects: {
    id: string;
    heading: string;
    featured: {
      id: string;
      title: string;
      meta: string;
      intro: string;
      tableHead: [string, string];
      fixes: [string, string][];
      result: string;
      tech: string;
      link: Link;
      images: { src: string; alt: string; caption: string; width: number; height: number }[];
    };
    rest: Project[];
  };
  experience: {
    id: string;
    heading: string;
    items: { title: string; org: string; date: string; text: string }[];
  };
  skills: { heading: string; groups: { name: string; items: string }[] };
  contact: { id: string; heading: string; text: string };
};
