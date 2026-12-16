/**
 * Site-wide details: who I am, where to find me, and how the page is laid out.
 * Anything used in more than one place lives here.
 */

export const profile = {
  name: "Raphaël Bessin",
  email: "bessin.raphael@gmail.com",
  resume: "/resume.pdf",
};

export const social = {
  github: "https://github.com/rbessin",
  linkedin: "https://linkedin.com/in/raphael-bessin",
  devpost: "https://devpost.com/bessin-raphael",
  itch: "https://raphaelbessin.itch.io",
};

/** Section ids, used for anchors (#projects …) and the nav's active state. */
export const sections = {
  top: "top",
  about: "about",
  hobbies: "hobbies",
  projects: "projects",
  experience: "experience",
  skills: "skills",
  contact: "contact",
} as const;

/** Top navigation, in page order. */
export const nav = [
  { id: sections.about, label: "About", n: "01" },
  { id: sections.experience, label: "Experience", n: "02" },
  { id: sections.projects, label: "Projects", n: "03" },
  { id: sections.skills, label: "Skills", n: "04" },
  { id: sections.contact, label: "Contact", n: "05" },
];

/** Hero passport stamps. */
export const cities = {
  grewUp: [
    { code: "TYO", city: "Tokyo", coord: "35.68°N" },
    { code: "LDN", city: "London", coord: "51.51°N" },
    { code: "NYC", city: "New York", coord: "40.71°N" },
  ],
  now: { code: "BOS", city: "Boston", coord: "42.36°N" },
};

/** The scrolling banner under the hero: things to try on the page. */
export const tryThings = [
  { text: "Play chess against my bot", href: `#${sections.hobbies}` },
  { text: "Race a 40-second marathon", href: `#${sections.hobbies}` },
  { text: "Beat Dijkstra up a mountain", href: `#${sections.hobbies}` },
  { text: "Frame a golden-hour shot", href: `#${sections.hobbies}` },
  { text: "Wire up a 2-bit adder", href: `#${sections.projects}` },
  { text: "Feed the simulation up top", href: `#${sections.top}` },
];
