import type { Content } from "./types";

export const en: Content = {
  lang: "en",
  title: "Yusuf Ökmen | Data analysis and AI",
  description:
    "Data analysis, AI and software projects by Yusuf Ökmen, final-year Management Information Systems student at Karadeniz Technical University.",
  skip: "Skip to content",
  other: { label: "Türkçe", href: "/", lang: "tr" },
  nav: [
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
  ],
  hero: {
    role: "Management Information Systems student focused on data analysis and AI",
    text: "I'm in my final year at Karadeniz Technical University in Türkiye. I build data projects with Python, SQL and Power BI, and web and mobile apps with JavaScript and React Native.",
    status: "Looking for an internship in February 2027.",
    email: "Send an email",
  },
  chart: {
    title: "The six categories that earn the most",
    note: "Olist e-commerce data, 2016–2018. Million Brazilian reais.",
    unit: "million",
    rows: [
      { label: "Health and beauty", value: 1.26 },
      { label: "Watches and gifts", value: 1.21 },
      { label: "Bed, bath and table", value: 1.04 },
      { label: "Sports and leisure", value: 0.99 },
      { label: "Computer accessories", value: 0.91 },
      { label: "Furniture and decor", value: 0.73 },
    ],
    link: { label: "See this project", href: "#ecommerce" },
  },
  projects: {
    id: "projects",
    heading: "Projects",
    featured: {
      id: "ecommerce",
      title: "E-commerce data analytics",
      meta: "August 2026",
      intro:
        "Real data is rarely clean. So I first broke the Olist e-commerce dataset on purpose, then cleaned it with an ETL process and modelled it as a star schema.",
      tableHead: ["Error I added", "How I fixed it"],
      fixes: [
        ["500 duplicate orders", "Removed duplicates in SQL, keeping the latest record"],
        ["Commas instead of points in 2% of prices", "Corrected the format and converted to a numeric type"],
        ["100 payments with no matching order", "Moved to a separate audit table instead of deleting"],
      ],
      result:
        "The result is a three-page Power BI report covering 99,000 orders. It also shows the delivery rate (97%) and the products that sell well but rate below 3 stars.",
      tech: "Python, SQL, Power BI, DAX, Google Sheets",
      link: { label: "View on GitHub", href: "https://github.com/YusufOkmen/E-Commerce_Data_Analytics" },
      images: [
        {
          src: "/dashboard-operations.png",
          alt: "Power BI operations page with charts of order status, delivered revenue by state and payment methods",
          caption: "Operations page: order status, revenue by state, payment method",
          width: 1352,
          height: 724,
        },
        {
          src: "/dashboard-audit.png",
          alt: "Power BI risk and audit page with a list of low-rated products and a breakdown of 109 payment discrepancies",
          caption: "Risk and audit page: low-rated products, payment discrepancies",
          width: 1312,
          height: 748,
        },
      ],
    },
    rest: [
      {
        title: "HistoScope",
        meta: "TÜBİTAK 2209-⁠A, in progress",
        text: "An AI-driven 3D avatar of the Ottoman architect Mimar Sinan for history education. Students can ask it questions in conversation. I secured the project's acceptance to the TÜBİTAK 2209-⁠A research programme and am responsible for its development.",
        tech: "Unreal Engine 5, Gemini API, 3D modelling",
      },
      {
        title: "NaviGo",
        meta: "April 2026, team project",
        text: "A mobile travel app that prepares trip plans with AI. I integrated the Gemini API and added the Google Maps features.",
        tech: "React Native (Expo), Node.js, Express.js, MSSQL",
        // Uncomment when the repo is public:
        // link: { label: "View on GitHub", href: "https://github.com/YusufOkmen/navigo" },
      },
      {
        title: "Do-Do",
        meta: "October – November 2025",
        text: "A web app that combines a to-do list with a Pomodoro timer. It has user accounts, and it records and shows the time spent on each task.",
        tech: "JavaScript, Node.js, MySQL, HTML, CSS",
        link: { label: "View on GitHub", href: "https://github.com/YbskCode/Do-Do" },
      },
      {
        title: "CircuLife",
        meta: "EUCOP31, October 2026, team project",
        text: "A circular economy proposal that keeps unused items on campus from becoming waste through matching, repair and reuse. It is at the concept and pilot proposal stage.",
        tech: "Idea development, pilot plan, presentation",
        link: { label: "View on GitHub", href: "https://github.com/YusufOkmen/EUCop31_2026" },
      },
    ],
  },
  experience: {
    id: "experience",
    heading: "Experience and education",
    items: [
      {
        title: "Full-Stack Intern",
        org: "Badi Tech",
        date: "September 2025 – February 2026",
        text: "Built responsive web interfaces for client projects with HTML, CSS and JavaScript.",
      },
      {
        title: "Founder",
        org: "YBSK Code community",
        date: "May 2026",
        text: "Founded a software community and its GitHub organisation to prepare students for the TEKNOFEST and TÜBİTAK competitions.",
      },
      {
        title: "Academy Director",
        org: "KTÜ Management Information Systems Club",
        date: "May 2025 – May 2026",
        text: "Led a team of 10 and organised conference sponsorships and events.",
      },
      {
        title: "BSc, Management Information Systems",
        org: "Karadeniz Technical University",
        date: "2023 – 2027",
        text: "GPA 3.60. Built machine learning applications in Python for coursework.",
      },
    ],
  },
  skills: {
    heading: "Skills",
    groups: [
      { name: "Data analysis", items: "Power BI, DAX, ETL, star schema modelling, Google Sheets, pivot tables" },
      { name: "Programming", items: "Python (including machine learning), JavaScript, Node.js, HTML, CSS" },
      { name: "Databases", items: "MySQL, Microsoft SQL Server, SQLite" },
      { name: "Mobile and tools", items: "React Native (Expo), Git, GitHub" },
      { name: "Languages", items: "English, B2" },
    ],
  },
  contact: {
    id: "contact",
    heading: "Contact",
    text: "Write to me about a February 2027 internship or any of my projects. I'm based in Trabzon, Türkiye.",
  },
};
