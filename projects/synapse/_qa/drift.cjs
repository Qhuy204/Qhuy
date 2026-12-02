// Rapid back-and-forth scrolling must return chapter 03 to an identical pose.
const { chromium } = require('F:/3Ddrive/igloo-clone/_shots/node_modules/playwright-core')
;(async () => {
  const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--use-angle=d3d11'] })
  const p = await (await b.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce' })).newPage()
  await p.goto(process.env.URL || 'http://127.0.0.1:5180/')
  await p.waitForSelector('#loader.done', { state: 'attached', timeout: 60000 })
  const y = (v) => p.evaluate((v) => { const s = document.querySelectorAll('.seg')[2]; return s.offsetTop + (s.offsetHeight - innerHeight) * v }, v)
  const target = await y(0.5)
  await p.evaluate((t) => scrollTo(0, t), target); await p.waitForTimeout(1500)
  const a = await p.screenshot()
  for (let i = 0; i < 40; i++) { await p.evaluate((t) => scrollTo(0, t), await y(Math.random())); await p.waitForTimeout(30) }
  await p.evaluate((t) => scrollTo(0, t), target); await p.waitForTimeout(1500)
  const c = await p.screenshot()
  require('fs').writeFileSync('_qa/out/drift_a.png', a); require('fs').writeFileSync('_qa/out/drift_b.png', c)
  await b.close()
})()
