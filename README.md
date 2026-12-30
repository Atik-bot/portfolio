# Atik Shahrier Rakir — Portfolio

Single-page portfolio for a software developer. React 18 + TypeScript + Vite, plain CSS, no UI
or animation libraries. Runtime dependencies: `react`, `react-dom`, `react-icons`.

## Run

Use Node.js 18.18+ (22 LTS recommended; see `.nvmrc`) and npm. From this folder:

```bash
npm ci              # install exact dependency versions
npm run dev         # dev server at http://127.0.0.1:5173
npm run build       # typecheck + production build into dist/
npm run preview     # serve dist/ at http://127.0.0.1:4173
npm run lint
python verify_build.py   # after a build: checks every referenced asset is served
```

## Edit content

Nearly everything on the page comes from two files:

| What | Where |
| --- | --- |
| Name, role, contact links, About text, projects, research, experience, education, certification | `src/data/portfolio.json` |
| Skill groups (and which skills are highlighted as "core") | `src/data/skills.ts` |
| Navigation labels | `src/data/navigation.ts` |
| Résumé PDF | `public/resume/Atik_Shahrier_Rakir_CV.pdf` |

Notes on `portfolio.json`:

- **Projects** sort by `featuredPriority` (lower first). The first three with screenshots become
  large featured rows; `advertising-analytics` and `stranger-things` are listed in the archive
  (see `ARCHIVE_IDS` in `src/components/Projects.tsx`). Research projects show their figures
  uncropped.
- **Images** need `src`, `alt`, `width` and `height` (pixel size, used to prevent layout shift).
  Put screenshots in `public/images/projects/<id>/`. A project with `"hasValidScreenshot": false`
  shows its tech stack as a diagram instead.
- **Experience** entries show `responsibilities`, `technologies` and `website` only when present.
  The DataSoft entry currently has empty lists; add items there to show them.
- **Research metrics** (`metrics`) are the headline numbers; keep them quoted from the Results text.

## Structure

```
src/
  main.tsx, App.tsx       entry and page composition
  styles/tokens.css       design tokens: colour (dark + light), type scale, spacing, motion
  styles/base.css         reset, typography, buttons, chips, reveal-on-scroll, section header
  components/             one component + one stylesheet per section
  hooks/                  theme, active nav section, scroll reveal, Dhaka clock
  lib/                    small helpers
  data/                   all content
public/                   images, résumé, favicon, social preview, robots.txt
docs/legacy/              reports and hash manifests from the previous (3D template) version
```

## Design

Dark theme by default with a light theme toggle (saved in `localStorage` as `atik-v3-theme`;
first visit follows the system setting). Type: Geist, Geist Mono and Instrument Serif (Google
Fonts). One accent colour (signal orange). The recurring motif is a graph of nodes and edges:
the logo, the hero diagram, the experience rail and the stack diagrams, a nod to the GCN research.

Motion is CSS-only (entrance, reveal-on-scroll, hover) and is switched off under
`prefers-reduced-motion`. Content is never hidden if JavaScript fails to run.

## Deploy (Vercel)

Framework **Vite**, install `npm ci`, build `npm run build`, output `dist`. `vercel.json` already
sets these. Serve from the domain root (asset paths start with `/`).

After choosing the production domain, edit `index.html`: add `<link rel="canonical">` and
`og:url`, and make `og:image` an absolute URL so link previews work.

## Git note

This folder is owned by a different Windows account than the one you work in, so Git refuses to
run here until you trust it once:

```bash
git config --global --add safe.directory "C:/Users/Rakir/Desktop/portfolio v3/updated v3_youtube"
```

Branch `main` holds the pre-redesign snapshot; `redesign` holds this version.
