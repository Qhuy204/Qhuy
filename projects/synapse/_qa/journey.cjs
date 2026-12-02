// Full journey recording for review: page load -> end of chapter 05,
// with mouse interactions and sound enabled. 1920x1080 webm + fps/error log.
// Usage: node _qa/journey.cjs [url]
const { chromium } = require('F:/3Ddrive/igloo-clone/_shots/node_modules/playwright-core')
const url = process.argv[2] || process.env.URL || 'http://127.0.0.1:5180/'
const W = 1920
const H = 1080

;(async () => {
  const b = await chromium.launch({
    executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
    headless: true,
    args: ['--use-angle=d3d11', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'],
  })
  const ctx = await b.newContext({ viewport: { width: W, height: H }, recordVideo: { dir: '_qa/out/video', size: { width: W, height: H } } })
  const p = await ctx.newPage()
  const errs = []
  p.on('pageerror', (e) => errs.push('pageerror: ' + e.message))
  p.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') errs.push(m.text()) })

  const sleep = (ms) => p.waitForTimeout(ms)
  const y = (i, v) => p.evaluate(([i, v]) => { const s = [...document.querySelectorAll('.seg')]; return s[i].offsetTop + (s[i].offsetHeight - innerHeight) * v }, [i, v])
  const scrollY = (yy) => p.evaluate((yy) => scrollTo(0, yy), yy)
  // smooth scrub between two absolute scroll positions over ms, optional mouse path fn(t)->[x,y]
  async function scrub(y0, y1, ms, mouseFn) {
    const step = 80
    const n = Math.max(1, Math.round(ms / step))
    for (let k = 0; k <= n; k++) {
      const t = k / n
      await scrollY(y0 + (y1 - y0) * t)
      if (mouseFn) { const [mx, my] = mouseFn(t); await p.mouse.move(mx, my) }
      await sleep(step)
    }
  }
  async function mouseTo(x, y2, ms = 900) { await p.mouse.move(x, y2, { steps: Math.max(2, Math.round(ms / 40)) }); await sleep(120) }

  console.log('loading', url)
  await p.goto(url)
  await p.waitForSelector('#loader.done', { state: 'attached', timeout: 90000 })
  await sleep(1200)
  // sound on — the toggle bars stay visible in the top bar for the whole film
  await p.click('#sound')
  await sleep(3400) // aperture intro plays out

  const chap = await p.evaluate(() => [...document.querySelectorAll('.seg')].map((s) => [s.offsetTop, s.offsetHeight]))
  console.log('segments:', JSON.stringify(chap))

  // ---- 01 Perception ----------------------------------------------------
  const c1a = await y(0, 0.02)
  const c1b = await y(0, 0.3)
  const c1c = await y(0, 0.62)
  const c1d = await y(0, 0.99)
  await scrub(c1a, c1b, 7000, (t) => [W * 0.45 + Math.sin(t * 4) * 140, H * 0.45 + Math.cos(t * 3) * 90])
  await mouseTo(W * 0.45, H * 0.45, 500)
  await p.mouse.down(); await sleep(2400) // press & hold: membrane pulled in
  await p.mouse.up(); await sleep(1300)   // spring-back overshoot
  await scrub(c1b, c1c, 6500, (t) => [W * 0.5 + Math.sin(t * 5 + 1) * 220, H * 0.5 + Math.cos(t * 4) * 130])
  await p.mouse.down(); await sleep(1500); await p.mouse.up(); await sleep(1000)
  await scrub(c1c, c1d, 6000, (t) => [W * 0.5 + Math.sin(t * 3) * 160, H * 0.45 + Math.cos(t * 2.4) * 110])

  // ---- 02 Distortion ----------------------------------------------------
  const c2a = await y(1, 0.02)
  const c2b = await y(1, 0.99)
  await scrub(c1d, c2a, 2600) // flatten transition
  await scrub(c2a, c2b, 17000, (t) => [W * 0.5 + Math.sin(t * 6.2) * 320, H * 0.5 + Math.cos(t * 4.6) * 200])

  // ---- 03 Dimensions ----------------------------------------------------
  const c3 = async (v) => y(2, v)
  await scrub(c2b, await c3(0.02), 2600) // refraction warp transition
  await scrub(await c3(0.02), await c3(0.15), 5200) // establishing
  await sleep(1400)
  await scrub(await c3(0.15), await c3(0.35), 6000) // gravity reorientation
  await sleep(1200)
  await scrub(await c3(0.35), await c3(0.5), 4200)  // impossible connections
  await sleep(1500) // appreciate the aligned penrose loop
  // perspective paradox: break and restore the illusion with the pointer
  await mouseTo(W * 0.5, H * 0.5, 600)
  await mouseTo(W * 0.78, H * 0.45, 1500); await sleep(900)
  await mouseTo(W * 0.5, H * 0.5, 1500); await sleep(1100)
  await mouseTo(W * 0.24, H * 0.55, 1400); await sleep(900)
  await mouseTo(W * 0.5, H * 0.5, 1400); await sleep(1300)
  await scrub(await c3(0.5), await c3(0.62), 4200)  // spatial inversion
  await sleep(900)
  await scrub(await c3(0.62), await c3(0.8), 5200)
  await scrub(await c3(0.8), await c3(0.99), 5000)  // architecture becomes portfolio

  // ---- 04 Selected Works ------------------------------------------------
  const c4 = async (v) => y(3, v)
  await scrub(await c3(0.99), await c4(0.3), 3600)
  await sleep(800)
  // hover across the three panels
  for (const n of [0, 1, 2]) {
    const box = await p.locator('.work').nth(n).boundingBox()
    if (box) { await mouseTo(box.x + box.width / 2, box.y + box.height / 2, 800); await sleep(1400) }
  }
  // open FORM / ZERO case study
  const box3 = await p.locator('.work').nth(2).boundingBox()
  await p.mouse.click(box3.x + box3.width / 2, box3.y + box3.height / 2)
  await sleep(3000)
  await p.keyboard.press('Escape')
  await sleep(1600)
  await scrub(await c4(0.3), await c4(0.99), 6000)

  // ---- 05 Beyond --------------------------------------------------------
  const c5 = async (v) => y(4, v)
  await scrub(await c4(0.99), await c5(0.1), 3000) // inversion transition
  await scrub(await c5(0.1), await c5(0.35), 6000)
  // drag: rotate through the 4th dimension
  await mouseTo(W * 0.58, H * 0.5, 500)
  await p.mouse.down()
  await p.mouse.move(W * 0.82, H * 0.34, { steps: 24 })
  await p.mouse.up(); await sleep(1400)
  await p.mouse.down()
  await p.mouse.move(W * 0.42, H * 0.62, { steps: 24 })
  await p.mouse.up(); await sleep(1400)
  // click: cycle the form
  await p.mouse.click(W * 0.58, H * 0.55)
  await sleep(2600)
  await scrub(await c5(0.35), await c5(0.8), 7000)
  await p.mouse.click(W * 0.55, H * 0.5)
  await sleep(2400)
  const total = await p.evaluate(() => document.documentElement.scrollHeight - innerHeight)
  await scrub(await c5(0.8), total, 6500) // contact + closing aperture
  await sleep(3200)

  console.log('errors:', errs.length ? errs.join('\n  ') : 'none')
  const fps = await p.evaluate(() => (window.__synapse ? +window.__synapse.fps.toFixed(1) : 'n/a'))
  console.log('fps at end:', fps)
  await ctx.close()
  await b.close()
  console.log('video written to _qa/out/video/')
})()
