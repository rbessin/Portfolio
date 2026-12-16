# Portfolio

My personal site: a single page built with Next.js, React and Tailwind v4.

```bash
npm run dev     # http://localhost:3000
npm run build
```

## Where things live

```
app/                    Next.js entry: layout, the one page, global styles
  page.tsx              the order of the sections
  layout.tsx            fonts, metadata, theme script
  globals.css           colour tokens, .card / .sticker, animations

content/                ← the words: edit these to update the site
  site.ts               name, email, links, cities, nav, banner items, section ids
  projects.tsx          project cards (first = featured; `game` adds a mini-game pop-up)
  experience.tsx        jobs, teams and schools (cards show 3 bullets,
                        the rest behind "+ N more")
  skills.ts             skill categories and spoken languages
  hobbies.tsx           "When I'm not coding…" cards

components/
  layout/               Navigation, Footer
  sections/             one file per page section: Hero, Ticker, About,
                        Experience, Projects, Skills
  ui/                   shared building blocks: SectionHeading, GameDialog
                        (the pop-up every game opens in), HobbyCard,
                        AnimateOnScroll
  games/                the interactive bits
    index.ts            which game each hobby card opens, and its pop-up size
    chess/              ChessGame + engine.ts (rules, bot, mate solver)
    MarathonGame, HikingGame, PhotoGame
    AdderCircuit        the Signal Relay mini-game; AdderGame is its pop-up button
  reaction-diffusion/   the hero / project-preview simulation
    ReactionField.tsx   the React component and animation loop
    gpu-engine.ts       WebGL2 shaders (used when available)
    cpu-engine.ts       fallback for devices without fast WebGL2
    seed.ts             grows the starting pattern from on-page text

public/                 images, resume.pdf
```

### Common edits

- **Change text or add a project / job / skill:** `content/`. Components only
  handle layout, so you shouldn't need to touch them.
- **Add a hobby game:** build it in `components/games/`, register it in
  `components/games/index.ts`, then add a card in `content/hobbies.tsx`.
- **Rename or add a section:** add its id in `content/site.ts` (`sections`
  and `nav`), then its component in `components/sections/` and `app/page.tsx`.
- **Colours and shared styles:** `app/globals.css`.

All imports use the `@/` alias for the project root, e.g.
`import { profile } from "@/content/site"`.
