const { chromium } = require('F:/3Ddrive/igloo-clone/_shots/node_modules/playwright-core')
;(async () => {
  const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--use-angle=d3d11'] })
  const reduced = process.argv[2] === 'reduced'
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: reduced ? 'reduce' : 'no-preference' })
  const p = await ctx.newPage()
  const errs = []; p.on('pageerror', (e) => errs.push(e.message))
  await p.goto('http://127.0.0.1:5180/')
  await p.waitForSelector('#loader.done', { state: 'attached', timeout: 60000 })
  for (const t of reduced ? [300] : [350, 1300, 2200, 3200]) { await p.waitForTimeout(t === 350 ? 350 : 900); await p.screenshot({ path: `_qa/out/intro_${reduced ? 'rm' : t}.png` }) }
  console.log('errors', errs)
  await b.close()
})()
