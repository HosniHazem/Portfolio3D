import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  springboot,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  figma,
  laravel,
  nextjs,
  angular,
  native,
  ecommerce,
  timdesks,
  gpt,
  bank,
  nativee,
  restaur,
  threejs,
  git,
  symfony,
  flutter,
  csharp,
  swift,
  postgresql,
  docker,
} from "../assets";

import timdesk from "../assets/company/timdesk.png";
import wellness from "../assets/company/wellness.png";
import aiesec from "../assets/company/aiesec.png";
import asyncgroup from "../assets/company/asyncgroup.jfif";
import smartskills from "../assets/company/smartskills.png";
import kiffcom from "../assets/company/kiffcom.webp";
import overlord from "../assets/company/overlord.png";
export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Full-Stack Developer",
    icon: web,
  },
  {
    title: "Native macOS & Mobile",
    icon: mobile,
  },
  {
    title: "Backend Developer",
    icon: backend,
  },
  {
    title: "AI & LLM Integration",
    icon: creator,
  },
];

const technologies = [
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "Javascript",
    icon: javascript,
  },
  {
    name: "C#",
    icon: csharp,
  },
  {
    name: "Swift",
    icon: swift,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "nextjs",
    icon: nextjs,
  },
  {
    name: "react native",
    icon: native,
  },
  {
    name: "PostgreSQL",
    icon: postgresql,
  },
  {
    name: "Docker",
    icon: docker,
  },
  {
    name: "angular",
    icon: angular,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },

  {
    name: "laravel",
    icon: laravel,
  },
  {
    name: "springboot",
    icon: springboot,
  },
  {
    name: "Three JS",
    icon: threejs,
  },
  {
    name: "git",
    icon: git,
  },
  {
    name: "symfony",
    icon: symfony,
  },
  {
    name: "flutter",
    icon: flutter,
  },
];

const experiences = [
  {
    title: "Vice President of B2B & B2C & Local President",
    company_name: "AIESEC Tunisia",
    icon: aiesec,
    iconBg: "#383E56",
    date: "2019 - 2023",
    points: [
      "Supervised over 15 members and led international impact projects across Tunisia and Costa Rica.",
      "Managed partnerships and marketing campaigns that increased organizational reach by 35%.",
    ],
  },
  {
    title: "Fullstack Developer Internship",
    company_name: "Timsoft",
    icon: timdesk,
    iconBg: "#383E56",
    date: "Feb 2022 - Jul 2022",
    points: [
      " Realization of a 'Ticketing Portal for the follow-up of the Classic & TMA support activity'",
      " Functional study and needs analysis",
      " Design and layout of the Ticketing portal",
      " Portal Development,",
      " Testing and implementation in a pre-production environment at the client's site",
      " Technologies: MYSQL, Laravel , React , Figma.",
    ],
  },
  {
    title: "Full-stack Developer (Freelance Project)",
    company_name: "Async GROUP",
    icon: asyncgroup,
    iconBg: "#E6DEDD",
    date: "Mar 2022 - Aug 2023",
    points: [
      " Developed web apps with Next.js and Laravel for scalable solutions.",
      " Collaborated with teams to deliver user-centric products.",
      " Implemented responsive designs with cross-browser compatibility.",
      " Improved code quality through reviews and best practices.",
      " Managed code using version control for team collaboration.",
      " Adapted to remote workflows with strong communication.",
    ],
  },

  {
    title: "Full-Stack Developer",
    company_name: "Smart Skills",
    icon: smartskills,
    iconBg: "#E6DEDD",
    date: "Aug 2022 - Jun 2024",
    points: [
      "Developed full-stack web applications with React, Laravel, Node.js/Express and MongoDB.",
      "Designed reusable REST API modules, JWT/OAuth authentication flows and role-based access control.",
      "Built and deployed a React Native mobile prototype for automated security audit planning.",
      "Created an automated vulnerability report generator with Nessus and OWASP ZAP, cutting manual reporting time by over 60%.",
      "Managed continuous deployment pipelines and maintained virtualization infrastructure.",
    ],
  },
  {
    title: "Full-Stack Developer",
    company_name: "Kiffcom Tunisia",
    icon: kiffcom,
    iconBg: "#E6DEDD",
    date: "Jun 2024 - Jan 2026",
    points: [
      "Developed responsive web interfaces from Figma mockups with React and Material UI.",
      "Implemented secure Flask APIs with multi-factor authentication and role-based access control.",
      "Managed real-time communication over WebSockets, integrating Odoo, Nextcloud and Home Assistant.",
      "Integrated single sign-on across internal apps (Odoo, Nextcloud, Home Assistant) for the Oki ecosystem.",
      "Set up GitLab CI/CD pipelines and Docker containerization for microservice-based components.",
      "Developed a Chrome extension (popup and sidebar) version of the Oki project.",
    ],
  },
  {
    title: "Software Engineer (B2B Contractor)",
    company_name: "Storyteller",
    icon: web,
    iconBg: "#383E56",
    date: "Feb 2026 - Present",
    points: [
      "Developed React/Next.js/TypeScript features and C#/.NET APIs for the Storypilot product: analytics dashboards, campaign management, report sharing and role-based access.",
      "Built a tenant-scoped API and MCP tool aggregating LLM usage per model configuration: tokens, costs, failure rates and failover attempts.",
      "Developed native Swift screen recording and screenshot features for the StoryMeet macOS app, with resilient uploads and local transcription.",
      "Optimized PostgreSQL delivery-metadata parsing, cutting projection latency by 59.3% in a production-sized benchmark.",
      "Implemented organization-hierarchy imports and scoped authorization for the StoryOS platform.",
      "Hardened macOS release validation (signing, notarization, Sparkle updates) and contributed to Azure and Cloudflare release workflows.",
    ],
  },
  {
    title: "Full-Stack Developer (Freelance Contract)",
    company_name: "Overlord Media / ITfacto group",
    icon: overlord,
    iconBg: "#E6DEDD",
    date: "Apr 2026 - Present",
    points: [
      "Sole developer of Tour de Contrôle, the group's internal paid-ads cockpit (Meta, Google Ads, LinkedIn), built with Next.js 16, PostgreSQL 17 and Entra ID SSO.",
      "Built Meta, Google Ads and LinkedIn Ads API connectors behind a platform-agnostic contract, with a sync engine and guarded campaign actions.",
      "Built an LLM extraction pipeline for company statutes (Claude) and an in-house templating and PDF engine for the Annonces Legales platform.",
      "Built the Firebase Cloud Messaging backend for the Le Revenu iOS/Android apps in Strapi, covered by 177 tests.",
      "Engineered gated B2B lead-generation campaigns for the group's media brands on WordPress and Astro + Strapi.",
      "Ran production operations on legacy PHP 8 systems for Le Monde Informatique, including outage recovery and SEO fixes.",
    ],
  },
];

const testimonials = [
  {
    testimonial:
      "Success is not final, failure is not fatal: it is the courage to continue that counts.",
    name: "Winston Churchill",
  },
  {
    testimonial:
      "The greatest glory in living lies not in never falling, but in rising every time we fall.",
    name: "Nelson Mandela",
  },
  {
    testimonial: "Believe you can and you're halfway there.",
    name: "Steve Jobs",
  },
];

const projects = [
  {
    name: "GPT Blog",
    description:
      "GPT Blog is an app created to provide useful information, tips, and insights on various topics using natural language processing and machine learning.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "tailwind",
        color: "pink-text-gradient",
      },
    ],
    image: gpt,
    source_code_link: "https://github.com/HosniHazem/gpt_project",
  },
  {
    name: "Restaurant Menu",
    description:
      "A restaurant menu website is an online platform that displays the food and drink options offered by a restaurant.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "tailwind",
        color: "green-text-gradient",
      },
      {
        name: "scss",
        color: "pink-text-gradient",
      },
    ],
    image: restaur,
    source_code_link: "https://github.com/HosniHazem/Resteaurent_Project",
  },
  {
    name: "Bank Website",
    description:
      "A bank website is a digital platform that provides customers with access to various banking services and information.",
    tags: [
      {
        name: "nextjs",
        color: "blue-text-gradient",
      },
      {
        name: "tailwind",
        color: "green-text-gradient",
      },
      {
        name: "css",
        color: "pink-text-gradient",
      },
    ],
    image: bank,
    source_code_link: "https://github.com/HosniHazem/Bank_Modern_Project",
  },
  {
    name: "Job Finder Mobile App",
    description:
      "A job search mobile app with dynamic filtering and external API integration.",
    tags: [
      {
        name: "react native",
        color: "blue-text-gradient",
      },
      {
        name: "tailwind",
        color: "green-text-gradient",
      },
    ],
    image: nativee,
    source_code_link: "https://github.com/HosniHazem/Jobs_Project",
  },
  {
    name: "Multiservices Ecommerce platform",
    description:
      "An ecommerce platform is an online platform that allows businesses to create an online store to sell products or services to customers over the internet.",
    tags: [
      {
        name: "angular",
        color: "blue-text-gradient",
      },
      {
        name: "nodejs",
        color: "green-text-gradient",
      },
      {
        name: "flutter",
        color: "pink-text-gradient",
      },
      {
        name: "Springboot",
        color: "blue-text-gradient",
      },
    ],
    image: ecommerce,
    source_code_link: "https://github.com/HosniHazem/Integration-Project",
  },
  {
    name: "Ticketing platform",
    description:
      "Realization of a 'Ticketing Portal for the follow-up of the Classic & TMA support activity.'",
    tags: [
      {
        name: "reactjs",
        color: "blue-text-gradient",
      },
      {
        name: "laravel",
        color: "green-text-gradient",
      },
      {
        name: "mysql",
        color: "pink-text-gradient",
      },
    ],
    image: timdesks,
    source_code_link: "https://github.com/HosniHazem/TimdeskFr",
  },
];

export { services, technologies, experiences, testimonials, projects };
