# Synapse

Immersive five-chapter WebGL site (Vite + TypeScript + three.js). Fictional studio, concept portfolio.

## Commands
- `npm run dev` — dev server at http://127.0.0.1:5180
- `npm run build` — typecheck (`tsc --noEmit`) + production build to `dist/`
- `npm run preview` — serve `dist/` at http://127.0.0.1:5181

## QA (uses playwright-core + ffmpeg from F:/3Ddrive/igloo-clone/_shots/node_modules, local Chrome)
- `node _qa/shot.cjs <name> 1440x900 c0:0,t0:0.5,c4:0.98 [touch|reduced|press|lens]` — screenshots at chapter progress `c<i>:<p>` or transition `t<i>:<T>`; set `URL` env to test the preview build
- `node _qa/interact.cjs` — press/hold, lens, works hover, case study open/close, 4D drag/mode, sound, rail nav
- `node _qa/intro.cjs [reduced]` — opening aperture frames
- `node _qa/record.cjs [url] [headed]` — full scroll journey video to `_qa/out/journey.webm` (headed = fps sampling only)
- `node _qa/perf.cjs` — headed fps per chapter at 1920x1080 @2x
- Output goes to `_qa/out/` (gitignored). Treat any console error/warning as a failure.

## Layout
- `src/main.ts` — scroll→chapter state machine, render orchestration, UI/a11y, pointer, boot sequence
- `src/gl/pipeline.ts` — HalfFloat MSAA targets, composite (aperture/slit + transitions), bloom, ACES, grain
- `src/gl/chunks.ts` — simplex noise, analytic studio environment, thin-film, chrome shading
- `src/chapters/*` — perception (membrane), distortion (refraction field), architecture (dimensions + works), beyond (4D Lawson surfaces)
- `src/audio.ts` — procedural Web Audio score (muted until the user enables sound)
- `src/content.ts` — copy for chapters and projects
- Large shell heredocs get truncated by the agent tool — write big files with the file tool.
