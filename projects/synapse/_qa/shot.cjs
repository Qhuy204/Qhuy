// usage: node _qa/shot.cjs <name> <w>x<h> <spec,...>   spec: c<i>:<p> chapter progress | t<i>:<T> transition
const { chromium } = require('F:/3Ddrive/igloo-clone/_shots/node_modules/playwright-core')
const [name = 'run', size = '1440x900', specs = 'c0:0', extra = ''] = process.argv.slice(2)
const [w, h] = size.split('x').map(Number)
;(async () => {
  const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] })
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: extra.includes('touch'), isMobile: extra.includes('touch'), reducedMotion: extra.includes('reduced') ? 'reduce' : 'no-preference' })
  const page = await ctx.newPage()
  const errors = []
  page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') errors.push(m.type() + ': ' + m.text()) })
  page.on('pageerror', (e) => errors.push('pageerror: ' + e.message))
  await page.goto('' + (process.env.URL || 'http://127.0.0.1:5180/') + '', { waitUntil: 'load' })
  await page.waitForSelector('#loader.done', { timeout: 60000, state: 'attached' })
  await page.waitForTimeout(4800)
  for (const spec of specs.split(',')) {
    const m = spec.match(/^([ct])(\d):([\d.]+)$/)
    const y = await page.evaluate(([k, i, v]) => {
      const segs = [...document.querySelectorAll('.seg')]
      const vh = innerHeight
      const s = segs[i]
      if (k === 'c') return s.offsetTop + (s.offsetHeight - vh) * v
      return segs[+i + 1].offsetTop - vh + vh * v
    }, [m[1], +m[2], +m[3]])
    await page.evaluate((y) => scrollTo(0, y), y)
    await page.waitForTimeout(1600)
    if (extra.includes('press')) { await page.mouse.move(w * 0.55, h * 0.45); await page.mouse.down(); await page.waitForTimeout(700) }
    if (extra.includes('peek')) { await page.mouse.move(w * 0.5, h * 0.5); await page.waitForTimeout(200); await page.mouse.move(w * 0.98, h * 0.3, { steps: 6 }); await page.waitForTimeout(1600) }
    if (extra.includes('lens')) { await page.mouse.move(w * 0.3, h * 0.5); await page.waitForTimeout(300); await page.mouse.move(w * 0.45, h * 0.45, { steps: 8 }); await page.waitForTimeout(400) }
    const file = `_qa/out/${name}_${spec.replace(':', '-')}.png`
    await page.screenshot({ path: file })
    if (extra.includes('press')) await page.mouse.up()
    const info = await page.evaluate(() => ({ fps: window.__synapse?.fps?.toFixed(1), pr: window.__synapse?.pr, st: JSON.stringify(window.__synapse?.state) }))
    console.log(file, info.fps, info.pr, info.st)
  }
  console.log('ERRORS:', errors.length ? errors.join('\n  ') : 'none')
  await browser.close()
})()
