const { chromium } = require('F:/3Ddrive/igloo-clone/_shots/node_modules/playwright-core')
const W = 1440, H = 900
;(async () => {
  const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--use-angle=d3d11', '--ignore-gpu-blocklist'] })
  const ctx = await browser.newContext({ viewport: { width: W, height: H } })
  const page = await ctx.newPage()
  const errors = []
  page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') errors.push(m.text()) })
  page.on('pageerror', (e) => errors.push('pageerror: ' + e.message))
  await page.goto(process.env.URL || 'http://127.0.0.1:5180/')
  await page.waitForSelector('#loader.done', { state: 'attached', timeout: 60000 })
  await page.waitForTimeout(4800)
  const shot = (n) => page.screenshot({ path: `_qa/out/i_${n}.png` })
  const go = (k, i, v) => page.evaluate(([k, i, v]) => { const s = [...document.querySelectorAll('.seg')]; const vh = innerHeight; scrollTo(0, k === 'c' ? s[i].offsetTop + (s[i].offsetHeight - vh) * v : s[i + 1].offsetTop - vh + vh * v) }, [k, i, v])
  // press & hold membrane
  await page.mouse.move(W * 0.45, H * 0.45); await page.mouse.down(); await page.waitForTimeout(900); await shot('press_hold')
  await page.mouse.up(); await page.waitForTimeout(260); await shot('press_release')
  // lens
  await go('c', 1, 0.15); await page.waitForTimeout(1500)
  await page.mouse.move(W * 0.3, H * 0.4); await page.mouse.move(W * 0.42, H * 0.42, { steps: 10 }); await page.waitForTimeout(300); await shot('lens')
  // works hover + case
  await go('c', 3, 0.5); await page.waitForTimeout(1800)
  const box = await page.locator('.work').nth(1).boundingBox()
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2); await page.waitForTimeout(1200); await shot('hover')
  await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2); await page.waitForTimeout(1600); await shot('case_open')
  console.log('focus after open:', await page.evaluate(() => document.activeElement?.id))
  await page.keyboard.press('Escape'); await page.waitForTimeout(1200); await shot('case_closed')
  console.log('case hidden:', await page.evaluate(() => document.getElementById('case').hidden))
  // beyond drag + mode
  await go('c', 4, 0.35); await page.waitForTimeout(1800)
  await page.mouse.move(W * 0.6, H * 0.5); await page.mouse.down(); await page.mouse.move(W * 0.8, H * 0.35, { steps: 12 }); await page.mouse.up(); await page.waitForTimeout(900); await shot('drag')
  await page.mouse.click(W * 0.6, H * 0.6); await page.waitForTimeout(2200); await shot('mode2')
  console.log('form:', await page.textContent('#form-name'))
  await page.click('#form-next'); await page.waitForTimeout(2200); await shot('mode3')
  console.log('form:', await page.textContent('#form-name'))
  // sound toggle
  await page.click('#sound'); await page.waitForTimeout(800)
  console.log('sound:', await page.getAttribute('#sound', 'aria-pressed'), await page.evaluate(() => window.__synapse && 'ok'))
  // rail nav keyboard
  await page.focus('.rail-list button[data-goto="1"]'); await page.keyboard.press('Enter'); await page.waitForTimeout(2500)
  console.log('after rail:', await page.evaluate(() => JSON.stringify(window.__synapse.state)))
  console.log('ERRORS:', errors.length ? errors.join('\n  ') : 'none')
  await browser.close()
})()
