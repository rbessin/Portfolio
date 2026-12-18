# Portfolio

My personal site: a single page built with Next.js, React and Tailwind v4.

```bash
npm run dev     # http://localhost:3000
npm run build
```

## Where things live

```
app/                    layout, the page, global styles, link-preview image
content/                the words: edit these to update the site
  site.ts               name, links, hero and About copy
  experience.tsx        jobs, teams and schools, with their timeline spans
  projects.tsx          projects (`game` adds the Signal Relay mini-game)
  skills.ts             skill categories, languages, Skills filter chips
  hobbies.tsx           hobby cards and the mini-game each one opens
components/
  site/                 one file per section, plus theme.ts (palette, section ids) and ui.tsx
  games/                the mini-games, GameDialog (their pop-up) and popups.tsx
  reaction-diffusion/   the live pattern shown for the Reaction–Diffusion project
public/                 images, resume.pdf
```

### Common edits

- **Change text or add a project, job or skill:** `content/`.
- **Add a hobby game:** build it in `components/games/`, register it in
  `components/games/index.ts`, then add a card in `content/hobbies.tsx`.
- **Colours:** `components/site/theme.ts` for the page, `app/globals.css` for the mini-games.
