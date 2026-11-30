# MENTOR4U Website

Responsive static landing page for **MENTOR4U — live 1:1 DSA coaching**, implemented from the approved design.
Frontend only: there is no backend, authentication or database in this version.

**Current version:** in development on `dev/v1` (first release will be tagged `v1`).

## Tech stack

- [React 19](https://react.dev) + TypeScript
- [Vite](https://vite.dev) (dev server and build)
- Plain CSS with design tokens (`src/styles/tokens.css`), light + dark theme
- [Fontsource](https://fontsource.org) — Newsreader, IBM Plex Sans and IBM Plex Mono, bundled locally
- [Vitest](https://vitest.dev) for tests, [oxlint](https://oxc.rs) for linting

## Prerequisites

- [Node.js](https://nodejs.org) 22 or newer (developed on Node 26 LTS) and npm
- Git

## Getting started

```bash
npm install
npm run dev        # http://localhost:5173
```

## Scripts

| Command             | What it does                              |
| ------------------- | ----------------------------------------- |
| `npm run dev`       | Start the dev server with hot reload      |
| `npm run build`     | Type-check, then create a production build in `dist/` |
| `npm run preview`   | Serve the production build locally        |
| `npm run typecheck` | TypeScript check only                     |
| `npm run lint`      | Lint with oxlint                          |
| `npm test`          | Run the unit tests                        |

## Project structure

```
src/
  components/
    common/        shared UI (icons, control button)
    layout/        Header, Footer
    sections/      one component + stylesheet per page section
    visualizer/    FrameView — renders one step of an algorithm walkthrough
  pages/           HomePage and LegalPage (Privacy, Terms), wired up with React Router
  data/
    site.ts        contact details (WhatsApp number, LinkedIn) — edit contact info here
    content.ts     page copy
    legal.ts       Privacy Policy and Terms of Use text
    walkthroughs/  step-by-step data for the 12 problems, 10 patterns and the DP table
  hooks/           theme, reduced-motion, typewriter, carousel and player hooks
  styles/          design tokens + global styles
  types/           shared TypeScript types
  __tests__/       unit tests
```

## Deploying

`npm run build` produces a static site in `dist/`. The site uses real URLs (`/privacy`, `/terms`), so the host must
serve `index.html` for unknown paths (a "single-page app" fallback). Most hosts — Netlify, Vercel, Cloudflare Pages —
support this with one setting.

## Accessibility and motion

Semantic landmarks and headings, visible focus states, labelled controls, `aria-live` announcements for the
animated walkthroughs, and `prefers-reduced-motion` support (animations stop and walkthroughs show their final step).

## Future development

The frontend keeps data (`src/data`) separate from presentation (`src/components`), so a backend can later replace
the static data through a service layer. Not part of this version: APIs, authentication, database, booking/payments,
dashboards and admin tools.

VERSION 1.0.0
