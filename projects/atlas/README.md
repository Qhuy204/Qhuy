# Atlas — The Living Twin for Every City

Portfolio concept site for **Atlas Urban Systems**, a fictional company that builds living 3D digital twins of cities.
All names, cities, clients, people, figures and programs on the site are invented.

Built with Next.js 16 (App Router) + Tailwind CSS v4. 3D renders and videos were generated procedurally in Blender
(scripts in `../atlas-assets`).

## Commands

```bash
npm run dev      # http://localhost:3000
npm run build && npm run start
npm run lint
npx tsc --noEmit
```

## Structure

- `src/app/**/page.tsx` – routes: `/`, `/platform/*`, `/studio/*`, `/cases`, `/funding`, `/company/*`, `/contact`, `/policy/*`
- `src/components/layout/` – Header, Footer, QuickMenu, PageHero, SectionTabs, CtaBanner, Logo
- `src/components/<page>/` – page sections
- `src/lib/` – nav, projects, funding-program data, media paths, scroll helpers
- `src/app/api/contact/route.ts` – demo form endpoint (set `CONTACT_WEBHOOK_URL` to forward submissions)
- `public/media/atlas/` – Blender renders and videos; `public/media/logo/`, `public/media/cert/` – generated 2D assets
