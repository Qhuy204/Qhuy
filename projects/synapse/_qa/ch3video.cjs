// Records chapter 03 from the end of chapter 02 into chapter 04, forward then back.
const { chromium } = require('F:/3Ddrive/igloo-clone/_shots/node_modules/playwright-core')
const url = process.env.URL || 'http://127.0.0.1:5180/'
;(async () => {
  const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--use-angle=d3d11'] })
  const ctx = await b.newContext({ viewport: { width: 1280, height: 800 }, recordVideo: { dir: '_qa/out/video', size: { width: 1280, height: 800 } } })
  const p = await ctx.newPage()
  const errs = []
  p.on('pageerror', (e) => errs.push(e.message))
  p.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') errs.push(m.text()) })
  await p.goto(url)
  await p.waitForSelector('#loader.done', { state: 'attached', timeout: 60000 })
  await p.waitForTimeout(3000)
  const [a, z] = await p.evaluate(() => { const s = [...document.querySelectorAll('.seg')]; return [s[2].offsetTop - innerHeight * 1.0, s[3].offsetTop + innerHeight * 0.3] })
  await p.evaluate((y) => scrollTo(0, y), a)
  await p.waitForTimeout(1500)
  const steps = 300
  for (let i = 0; i <= steps; i++) {
    await p.evaluate((y) => scrollTo(0, y), a + ((z - a) * i) / steps)
    await p.waitForTimeout(95)
    if (i === 150) {
      await p.mouse.move(640, 400)
      await p.mouse.move(1200, 300, { steps: 25 })
      await p.waitForTimeout(1800)
      await p.mouse.move(640, 400, { steps: 25 })
      await p.waitForTimeout(1500)
    }
  }
  await p.waitForTimeout(1200)
  for (let i = steps; i >= 0; i -= 6) { await p.evaluate((y) => scrollTo(0, y), a + ((z - a) * i) / steps); await p.waitForTimeout(40) }
  await p.waitForTimeout(1500)
  console.log('errors:', errs.length ? errs : 'none')
  await ctx.close()
  await b.close()
})()
