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
- `node _qa/journey.cjs [url]` — choreographed review film: load to end of ch5 with sound on, interactions, 1920x1080 to `_qa/out/video/`
- `node _qa/perf.cjs` — headed fps per chapter at 1920x1080 @2x
- `node _qa/ch3video.cjs` — chapter 03 recording (02 → 03 → 04 and back, with the paradox pointer move) to `_qa/out/video/`
- `node _qa/drift.cjs` — rapid random scrolling must return chapter 03 to a pixel-identical pose
- `shot.cjs` extra `peek` moves the pointer to the right edge (reveals the Penrose gap in chapter 03)
- All QA scripts read the `URL` env var (default http://127.0.0.1:5180/)
- Output goes to `_qa/out/` (gitignored). Treat any console error/warning as a failure.

## Layout
- `src/main.ts` — scroll→chapter state machine, render orchestration, UI/a11y, pointer, boot sequence
- `src/gl/pipeline.ts` — HalfFloat MSAA targets, composite (aperture/slit + transitions), bloom, ACES, grain
- `src/gl/chunks.ts` — simplex noise, analytic studio environment, thin-film, chrome shading
- `src/chapters/*` — perception (membrane), distortion (refraction field), architecture (chapter 03 monument + chapter 04 gallery wall), panels (project display shaders), beyond (4D Lawson surfaces)
- Chapter 03 is driven by `arch.u` (0..1 = section progress * 0.8 + transition * 0.2). Every module is a deterministic keyframe list (`Module.key(u, pose)`), so reverse scrolling never drifts. The Penrose crown's 4th flight is built from the hero camera position `c3`: change `c3` and the illusion re-aligns automatically.
- `src/audio.ts` — procedural Web Audio score (muted until the user enables sound)
- `src/content.ts` — copy for chapters and projects
- Large shell heredocs get truncated by the agent tool — write big files with the file tool.
