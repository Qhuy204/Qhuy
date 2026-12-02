# Truong Quoc Huy — portfolio

Personal portfolio of Truong Quoc Huy, AI Engineer (Hanoi). Live: https://qhuy204.vercel.app

```
npm install
npm run dev      # http://127.0.0.1:5190
npm run build    # typecheck + build to dist/
```

Plain Vite + TypeScript, no framework. Content lives in `index.html`, styles in `src/style.css`.

## Web builds in `projects/`

Each folder is an independent app with its own `package.json` and Vercel project.

| Folder | Live | Stack |
|---|---|---|
| `projects/synapse` | https://synapse-qhuy204.vercel.app | Vite, TypeScript, three.js, GLSL, Web Audio |
| `projects/atlas` | https://atlas-qhuy204.vercel.app | Next.js 16, React 19, Tailwind CSS 4 |

Both are concept sites for fictional brands. `projects/` is excluded from the portfolio deployment via `.vercelignore`.

## Deploy

```
vercel deploy --prod                     # portfolio, from the repo root
cd projects/synapse && vercel deploy --prod
cd projects/atlas && vercel deploy --prod
```
