import type { ReactNode } from "react";

/**
 * Experience and education cards. Each list is one group on the page:
 * `university` → "In college", `earlier` → "In high school",
 * `schooling` → "School". Bullets can use <b> for emphasis.
 */
export type Entry = {
  org: string;
  role: string;
  period: string;
  place?: string;
  url: string;
  bullets: ReactNode[];
};

export const university: Entry[] = [
  {
    org: "FADEL",
    role: "Software Engineering Intern",
    period: "May — Jul 2026",
    url: "https://fadel.com",
    bullets: [
      <>
        Built a <b>Spring Boot</b> proxy and API documentation platform across{" "}
        <b>13 domains</b>, with JSON/XML switching and enterprise SSO (
        <b>Google, Microsoft, SAML/OKTA</b>) wired directly into{" "}
        <b>Swagger UI</b>.
      </>,
      <>
        Found and patched a live <b>SQL injection</b>; built{" "}
        <b>Claude Code skills</b> for DB querying and bulk testing that surfaced
        silent errors upstream, authoring <b>10+ remediation proposals</b>.
      </>,
      <>
        Designed and shipped <b>63 API endpoints</b> — incl. nested-merge Party
        resources and an async Invoice Payment batch API with{" "}
        <b>webhook callbacks</b> and retry backoff; 20+ integrated into
        production.
      </>,
    ],
  },
  {
    org: "Northeastern Electric Racing",
    role: "Software Lead — Simulation",
    period: "Sep 2025 — Now",
    url: "https://nurecing.com",
    bullets: [
      <>
        Migrated NERSim&apos;s Dash <b>v3.4 → v4.4</b>, replacing polling with{" "}
        <b>WebSockets</b> to cut flicker by <b>80%+</b>; led a full UI/UX
        overhaul with a reusable <b>React</b> graph selector and presets.
      </>,
      <>
        Engineered a <b>CI/CD data-validation pipeline</b> — self-hosted GitHub
        Actions runner, schema checks against production snapshots, fail-safe
        deploy-time reserialization.
      </>,
      <>
        Shipped global car filtering on <b>FinishLine</b> (200+ users) as one
        middleware-backed component across <b>20+ endpoints</b>, after the
        feature had stalled.
      </>,
      <>
        Architected a <b>canonical-unit conversion system</b> with global
        metric/imperial defaults across <b>20+ conversions</b>.
      </>,
      <>
        Proposed and built FinishLine&apos;s first developer docs — a{" "}
        <b>Docusaurus</b> site that auto-generates Claude skills, one source of
        truth for <b>30+ developers</b>.
      </>,
    ],
  },
  {
    org: "NUSci Magazine",
    role: "Web Developer",
    period: "Fall 2025",
    url: "https://nusci.org",
    bullets: [
      <>
        Full-stack features on a <b>Next.js / Express / MongoDB</b> platform
        rebuild with <b>10 developers</b>; refactored <b>JWT auth</b> and
        authorization middleware; added <b>Jest</b> coverage before launch.
      </>,
    ],
  },
];

export const earlier: Entry[] = [
  {
    org: "FIRST Tech Challenge — Sharkbots",
    role: "Web Co-Lead & Outreach",
    period: "2022 — 2024",
    url: "https://www.sharkbots.org",
    bullets: [
      <>
        Competed at <b>World Championships twice</b>, placing{" "}
        <b>top 16 of 8,000+ teams</b>; built The Ocean Scout.
      </>,
      <>
        Ran outreach with teams in <b>5 countries</b> (Tunisia, Burkina Faso,
        Brazil, Kazakhstan, India), refereed an FLL event for{" "}
        <b>50+ students</b>, and helped raise <b>$7,000+</b>.
      </>,
    ],
  },
  {
    org: "Greycroft",
    role: "Technology Intern",
    period: "Summer 2024",
    url: "https://greycroft.com",
    bullets: [
      <>
        Sat in on live deal meetings at a <b>top NYC venture firm</b> and wrote
        a <b>gene-editing market analysis</b>.
      </>,
    ],
  },
  {
    org: "Citigroup",
    role: "Technology Intern",
    period: "Summer 2023",
    url: "https://citi.com",
    bullets: [
      <>
        Shadowed infrastructure teams on <b>enterprise data systems</b> and
        pipeline architecture at Citi&apos;s headquarters.
      </>,
    ],
  },
];

export const schooling: Entry[] = [
  {
    org: "Northeastern University",
    role: "B.S. Computer Science · Honors College · Khoury",
    period: "2025 — 2029",
    place: "Boston",
    url: "https://northeastern.edu",
    bullets: [
      <>
        <b>GPA 4.00 / 4.00</b> · Dean&apos;s List, Fall 2025 & Spring 2026.
      </>,
      <>
        Object-Oriented Design, Algorithms & Data Structures, Discrete
        Structures, Mathematical Foundations of AI, Computer Systems.
      </>,
    ],
  },
  {
    org: "French American School of New York",
    role: "High School Diploma & French Baccalaureate",
    period: "2021 — 2025",
    place: "New York",
    url: "https://fasny.org",
    bullets: [
      <>
        <b>Ranked 1st in my grade</b> · Highest Honors · High Honors in Math &
        Physics.
      </>,
    ],
  },
];
