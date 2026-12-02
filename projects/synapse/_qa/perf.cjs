const { chromium } = require('F:/3Ddrive/igloo-clone/_shots/node_modules/playwright-core')
;(async () => {
  const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: false, args: ['--use-angle=d3d11', '--ignore-gpu-blocklist'] })
  const ctx = await b.newContext({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 2 })
  const p = await ctx.newPage()
  await p.goto(process.env.URL || 'http://127.0.0.1:5180/')
  await p.waitForSelector('#loader.done', { state: 'attached', timeout: 60000 })
  await p.waitForTimeout(4000)
  const out = []
  for (const [i, v] of [[0, 0.2], [1, 0.5], [2, 0.3], [2, 0.9], [3, 0.5], [4, 0.4]]) {
    await p.evaluate(([i, v]) => { const s = [...document.querySelectorAll('.seg')]; scrollTo(0, s[i].offsetTop + (s[i].offsetHeight - innerHeight) * v) }, [i, v])
    await p.waitForTimeout(3500)
    out.push(await p.evaluate(() => ({ ch: window.__synapse.state.ui + 1, fps: +window.__synapse.fps.toFixed(1), pr: window.__synapse.pr })))
  }
  const gpu = await p.evaluate(() => { const gl = document.createElement('canvas').getContext('webgl2'); const d = gl.getExtension('WEBGL_debug_renderer_info'); return d ? gl.getParameter(d.UNMASKED_RENDERER_WEBGL) : 'n/a' })
  console.log(gpu)
  console.log(JSON.stringify(out))
  await b.close()
})()
