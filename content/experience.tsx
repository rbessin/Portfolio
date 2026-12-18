import type { ReactNode } from "react";

/** Bullets can use <b> for emphasis. `span` places the entry on the timeline, in fractional years. */
export type Entry = {
  org: string;
  role: string;
  period: string;
  span: [number, number];
  /** The standout result, marked with a purple diamond. */
  highlight?: string;
  place?: string;
  url: string;
  stack?: string[];
  bullets: ReactNode[];
};

export const university: Entry[] = [
  {
    org: "WHOOP",
    role: "Backend Co-op, Longevity team · incoming",
    period: "Jan 11 — Jul 1, 2027",
    span: [2027.03, 2027.5],
    highlight: "Incoming co-op",
    place: "Boston",
    url: "https://www.whoop.com",
    stack: [],
    bullets: [
      <>
        Starting my first co-op at <b>WHOOP</b> on January 11, 2027, on the
        backend for the <b>Longevity</b> team, through July 1.
      </>,
    ],
  },
  {
    org: "FADEL",
    role: "Software Engineering Intern",
    period: "May — Jul 2026",
    span: [2026.37, 2026.58],
    place: "New York",
    url: "https://fadel.com",
    stack: ["Java", "Spring", "SQL", "Oracle DB", "Swagger", "Claude Code"],
    bullets: [
      <>
        Architected an <b>API proxy</b> unifying <b>3 backend systems</b> across{" "}
        <b>13 domains</b> for <b>300+ clients</b>, with live testing and
        documentation.
      </>,
      <>
        Integrated <b>63 API endpoints</b> onto the proxy and shipped{" "}
        <b>20+ into production</b>, including enterprise SSO (
        <b>Google, Microsoft, SAML/OKTA</b>) and an async Invoice Payment batch
        API with <b>webhook callbacks</b> and exponential backoff.
      </>,
      <>
        Built <b>Claude Code agents</b> for database querying and bulk testing
        that surfaced silent errors across upstream services, wrote{" "}
        <b>10+ remediation proposals</b>, and found and patched an{" "}
        <b>SQL injection</b>.
      </>,
    ],
  },
  {
    org: "Northeastern Electric Racing",
    role: "Software Lead, NERSim · before that, FinishLine",
    period: "Sep 2025 — Now",
    span: [2025.67, 2027],
    highlight: "Software lead",
    place: "Boston",
    url: "https://nurecing.com",
    stack: [
      "Python",
      "JavaScript",
      "FastAPI",
      "Redis",
      "TypeScript",
      "Dash",
      "React",
      "Node.js",
      "Express",
      "NumPy",
      "Pandas",
      "PostgreSQL",
      "Prisma",
      "SQLAlchemy",
      "Docker",
      "Vite",
      "Git",
      "Claude Code",
    ],
    bullets: [
      <>
        Since May 2026, leading software for <b>NERSim</b>, NER&apos;s vehicle
        dynamics simulator, and onboarding new developers.
      </>,
      <>
        Leading NERSim&apos;s move from Dash to <b>FastAPI + React</b>: 20+
        pages and tools ported so far, from the simulation and track editor to
        tire fitting and an AI assistant, with analysis runs cached in{" "}
        <b>Redis</b>.
      </>,
      <>
        Overhauled the database migrations: every migration runs in{" "}
        <b>one transaction with full rollback</b>, and a CI schema check reports
        stored-row changes on every pull request.
      </>,
      <>
        Replaced polling with <b>WebSockets</b>, cutting flicker by <b>80%+</b>,
        and led a UI/UX overhaul with a <b>React</b> graph editor and presets.
      </>,
      <>
        Engineered a <b>CI/CD data-validation pipeline</b> on a self-hosted
        GitHub Actions runner that caught <b>8 broken data entries</b>, with
        schema checks against production snapshots.
      </>,
      <>
        Architected a <b>unit conversion system</b> built on invertible
        functions: <b>20+ bidirectional conversions</b> without duplicated
        logic.
      </>,
      <>
        Set up our <b>Claude Code</b> harness, locked down .env access, and
        added a post-edit hook that runs the code-quality tools.
      </>,
      <>
        Before that, on <b>FinishLine</b> (Sep 2025 to Apr 2026): shipped
        site-wide car filtering for <b>200+ users</b> as one middleware-backed
        component across <b>20+ endpoints</b>, and built its first developer
        docs, a <b>Docusaurus</b> site for <b>30+ developers</b>.
      </>,
    ],
  },
  {
    org: "NUSci Magazine",
    role: "Web Developer",
    period: "Fall 2025",
    span: [2025.67, 2026],
    url: "https://nusci.org",
    stack: ["TypeScript", "JavaScript", "Next.js", "Express", "MongoDB"],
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
    span: [2022, 2024.5],
    highlight: "Worlds ×2 · top 16 of 8,000+",
    url: "https://www.sharkbots.org",
    stack: ["Next.js", "Firebase", "Tailwind"],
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
    span: [2024.45, 2024.67],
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
    span: [2023.45, 2023.67],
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
    span: [2025.67, 2029.3],
    highlight: "GPA 4.00",
    place: "Boston",
    url: "https://northeastern.edu",
    bullets: [
      <>
        <b>GPA 4.00 / 4.00</b> · Dean&apos;s List, Fall 2025 & Spring 2026 ·
        John Martinson Honors College. Graduating April 2029.
      </>,
      <>
        Object-Oriented Design, Algorithms & Data Structures, Mathematical
        Foundations of AI, Computer Systems.
      </>,
    ],
  },
  {
    org: "French American School of New York",
    role: "High School Diploma & French Baccalaureate",
    period: "2021 — 2025",
    span: [2021.67, 2025.45],
    highlight: "Ranked 1st",
    place: "New York",
    url: "https://fasny.org",
    bullets: [
      <>
        <b>Ranked 1st in my grade</b> · Mention Très Bien (Highest Honors) ·
        High Honors in Math & Physics.
      </>,
    ],
  },
];

export type TimelineEntry = Entry & {
  group: "College" | "High school" | "School";
};

export const timeline: TimelineEntry[] = [
  ...university.map((e) => ({ ...e, group: "College" as const })),
  ...earlier.map((e) => ({ ...e, group: "High school" as const })),
  ...schooling.map((e) => ({ ...e, group: "School" as const })),
];
