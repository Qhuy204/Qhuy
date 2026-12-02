const { chromium } = require('F:/3Ddrive/igloo-clone/_shots/node_modules/playwright-core')
const url = process.argv[2] || 'http://127.0.0.1:5180/'
const headed = process.argv[3] === 'headed'
;(async () => {
  const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: !headed, args: ['--use-angle=d3d11', '--ignore-gpu-blocklist'] })
  const ctx = await b.newContext({ viewport: { width: 1280, height: 800 }, recordVideo: headed ? undefined : { dir: '_qa/out/video', size: { width: 1280, height: 800 } } })
  const p = await ctx.newPage()
  const errs = []
  p.on('pageerror', (e) => errs.push(e.message))
  p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()) })
  await p.goto(url)
  await p.waitForSelector('#loader.done', { state: 'attached', timeout: 60000 })
  await p.waitForTimeout(4500)
  const total = await p.evaluate(() => document.documentElement.scrollHeight - innerHeight)
  const fps = []
  const steps = 260
  for (let i = 0; i <= steps; i++) {
    await p.evaluate((y) => scrollTo(0, y), (total * i) / steps)
    await p.waitForTimeout(110)
    if (i % 20 === 0) fps.push(await p.evaluate(() => [window.__synapse.state.ui, +window.__synapse.fps.toFixed(1), window.__synapse.pr]))
    if (i === 160) { await p.mouse.move(500, 450); await p.waitForTimeout(1200) }
  }
  await p.waitForTimeout(1500)
  // reverse scroll back to the start
  for (let i = steps; i >= 0; i -= 4) { await p.evaluate((y) => scrollTo(0, y), (total * i) / steps); await p.waitForTimeout(60) }
  await p.waitForTimeout(1500)
  console.log('fps samples [chapter, fps, pixelRatio]:', JSON.stringify(fps))
  console.log('errors:', errs.length ? errs : 'none')
  await ctx.close()
  await b.close()
})()
