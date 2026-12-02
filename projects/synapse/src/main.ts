import '@fontsource/syne/700.css'
import '@fontsource/syne/800.css'
import '@fontsource/instrument-sans/400.css'
import '@fontsource/instrument-sans/500.css'
import '@fontsource/geist-mono/400.css'
import './styles.css'
import { Blend, Pipeline } from './gl/pipeline'
import { Perception } from './chapters/perception'
import { Distortion } from './chapters/distortion'
import { Architecture } from './chapters/architecture'
import { Beyond, FORMS } from './chapters/beyond'
import { Sound } from './audio'
import { CHAPTERS, PROJECTS } from './content'
import { clamp, damp, easeInOut, easeOut, smoothstep } from './util'

const $ = <T extends HTMLElement = HTMLElement>(s: string) => document.querySelector(s) as T
const $$ = <T extends HTMLElement = HTMLElement>(s: string) => Array.from(document.querySelectorAll(s)) as T[]

const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
const mobile = matchMedia('(pointer: coarse)').matches || innerWidth < 760
const html = document.documentElement

function buildWorks() {
  const grid = $('#works-grid')
  grid.innerHTML = PROJECTS.map(
    (p, i) => `
    <li class="work" data-i="${i}">
      <button type="button" aria-label="Open case study: ${p.title}, ${p.category}">
        <span class="work-media" aria-hidden="true"></span>
        <span class="work-cap">
          <span class="work-num">${String(i + 1).padStart(2, '0')}</span>
          <span class="work-title">${p.title}</span>
          <span class="work-cat mono"><span>${p.category} · ${p.year}</span></span>
        </span>
      </button>
    </li>`,
  ).join('')
}

function hasWebGL2() {
  try {
    return !!document.createElement('canvas').getContext('webgl2')
  } catch {
    return false
  }
}

buildWorks()
if (!hasWebGL2()) {
  html.classList.add('no-webgl')
  $('#loader').remove()
} else {
  boot()
}

function boot() {
  const canvas = $<HTMLCanvasElement>('#gl')
  const pipe = new Pipeline(canvas, mobile)
  const perception = new Perception(mobile)
  const distortion = new Distortion()
  const arch = new Architecture(pipe.renderer, mobile)
  const beyond = new Beyond(mobile)
  const sound = new Sound()

  // ---------- layout ----------
  const segs = $$('.seg')
  const tops: number[] = []
  const heights: number[] = []
  let vw = innerWidth
  let vh = innerHeight
  function measure() {
    vw = innerWidth
    vh = innerHeight
    segs.forEach((s, i) => {
      tops[i] = s.offsetTop
      heights[i] = s.offsetHeight
    })
    pipe.resize(vw, vh)
    perception.resize(vw, vh)
    distortion.resize(vw, vh)
    arch.resize(vw, vh)
    beyond.resize(vw, vh)
  }
  measure()
  addEventListener('resize', measure)

  // ---------- works ----------
  const works = $$('.work')
  const medias = $$('.work-media')
  const head = $('.works-head')
  const gridEl = $('#works-grid')
  arch.getRects = () => {
    const panels = medias.map((el) => {
      const r = el.getBoundingClientRect()
      return { x: r.left, y: r.top, w: r.width, h: r.height }
    })
    const h = head.getBoundingClientRect()
    return { panels, header: { x: h.left, y: h.top, w: h.width, h: h.height } }
  }
  const setHover = (i: number, on: boolean) => {
    works[i].classList.toggle('is-hover', on)
    arch.hoverTarget[i] = on ? 1 : 0
    gridEl.classList.toggle('has-hover', works.some((w) => w.classList.contains('is-hover')))
    if (on) sound.ping(i)
  }
  works.forEach((li, i) => {
    const btn = li.querySelector('button')!
    if (!mobile) {
      li.addEventListener('pointerenter', () => setHover(i, true))
      li.addEventListener('pointerleave', () => setHover(i, false))
    }
    btn.addEventListener('focus', () => setHover(i, true))
    btn.addEventListener('blur', () => setHover(i, false))
    li.addEventListener('pointermove', (e) => {
      const r = medias[i].getBoundingClientRect()
      arch.ptr[i].set(clamp((e.clientX - r.left) / r.width, 0, 1), clamp(1 - (e.clientY - r.top) / r.height, 0, 1))
    })
    btn.addEventListener('click', () => openCase(i))
  })

  // ---------- case study ----------
  const caseEl = $('#case')
  let caseIdx = -1
  let lastFocus: HTMLElement | null = null
  function fillCase(i: number) {
    const p = PROJECTS[i]
    $('#case-cat').textContent = `${p.category} · ${p.year}`
    $('#case-title').textContent = p.title
    $('#case-lede').textContent = p.lede
    $('#case-facts').innerHTML = p.facts.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')
    $('#case-body').innerHTML = p.sections.map((s) => `<h3>${s.heading}</h3><p>${s.body}</p>`).join('')
    $('#case-next').textContent = `Next: ${PROJECTS[(i + 1) % PROJECTS.length].title}`
    caseEl.scrollTop = 0
  }
  function openCase(i: number) {
    lastFocus = document.activeElement as HTMLElement
    caseIdx = i
    arch.caseIndex = i
    works.forEach((_, k) => setHover(k, false))
    fillCase(i)
    caseEl.hidden = false
    html.classList.add('locked')
    requestAnimationFrame(() => caseEl.classList.add('open'))
    setTimeout(() => $('#case-close').focus({ preventScroll: true }), 50)
    sound.ping(i, true)
  }
  function closeCase(restore = true) {
    if (caseIdx < 0) return
    caseIdx = -1
    arch.caseIndex = -1
    caseEl.classList.remove('open')
    html.classList.remove('locked')
    setTimeout(() => {
      if (caseIdx < 0) caseEl.hidden = true
    }, 900)
    if (restore) lastFocus?.focus({ preventScroll: true })
  }
  $('#case-close').addEventListener('click', () => closeCase())
  $('#case-next').addEventListener('click', () => {
    const n = (caseIdx + 1) % PROJECTS.length
    closeCase(false)
    setTimeout(() => openCase(n), 650)
  })
  caseEl.addEventListener('click', (e) => {
    if (e.target === caseEl) closeCase()
  })

  // ---------- about / behind the experience ----------
  const aboutEl = $('#about')
  let aboutOpen = false
  function openAbout() {
    if (aboutOpen) return
    if (caseIdx >= 0) closeCase(false)
    lastFocus = document.activeElement as HTMLElement
    aboutOpen = true
    aboutEl.hidden = false
    html.classList.add('locked')
    requestAnimationFrame(() => aboutEl.classList.add('open'))
    setTimeout(() => $('#about-close').focus({ preventScroll: true }), 50)
  }
  function closeAbout(restore = true) {
    if (!aboutOpen) return
    aboutOpen = false
    aboutEl.classList.remove('open')
    html.classList.remove('locked')
    setTimeout(() => {
      if (!aboutOpen) aboutEl.hidden = true
    }, 900)
    if (restore) lastFocus?.focus({ preventScroll: true })
  }
  $('#about-open').addEventListener('click', openAbout)
  $('#about-open-2')?.addEventListener('click', openAbout)
  $('#about-close').addEventListener('click', () => closeAbout())
  aboutEl.addEventListener('click', (e) => {
    if (e.target === aboutEl) closeAbout()
  })

  // ---------- navigation ----------
  const gotoChapter = (key: string) => {
    if (caseIdx >= 0) closeCase(false)
    const i = key === 'contact' ? 4 : Number(key)
    let y = tops[i] + 2
    if (key === 'contact') y = tops[4] + (heights[4] - vh) * 0.78
    scrollTo({ top: y, behavior: reduced ? 'auto' : 'smooth' })
  }
  $$('[data-goto]').forEach((el) =>
    el.addEventListener('click', (e) => {
      e.preventDefault()
      gotoChapter(el.dataset.goto!)
    }),
  )
  const railBtns = $$('.rail-list button')
  const railLabel = $('#rail-label')
  const railFill = $('#rail-fill')
  const layers = $$('.layer')
  const byStages = [$('.by-a'), $('.by-b'), $('.by-c')]

  // ---------- sound ----------
  const soundBtn = $('#sound')
  soundBtn.addEventListener('click', async () => {
    const on = await sound.toggle()
    soundBtn.setAttribute('aria-pressed', String(on))
    soundBtn.querySelector('.sound-label')!.textContent = on ? 'Sound on' : 'Sound off'
  })
  arch.onLock = (pan) => sound.lock(pan)
  arch.onResolve = () => sound.resolve()
  beyond.onMode = (i) => {
    $('#form-index').textContent = String(i + 1).padStart(2, '0')
    $('#form-name').textContent = FORMS[i]
    sound.form(i)
  }
  $('#form-next').addEventListener('click', () => beyond.nextMode())

  // ---------- pointer ----------
  let ui = 0
  let p4 = 0
  let dragging = false
  let touchPeek = false
  let touchX = 0
  let dragMoved = 0
  let lastX = 0
  let lastY = 0
  const ptrUv = { x: 0.5, y: 0.5 }
  const interactive = (t: EventTarget | null) => t instanceof Element && !!t.closest('a,button,.case,.top,.rail')
  addEventListener('pointermove', (e) => {
    const nx = (e.clientX / vw) * 2 - 1
    const ny = -(e.clientY / vh) * 2 + 1
    perception.ptrNdc.set(nx, ny)
    if (e.pointerType !== 'touch') arch.pointer.set(nx, ny)
    else if (touchPeek) arch.pointer.set(clamp((e.clientX - touchX) / (vw * 0.35), -1, 1), 0)
    distortion.pointer(nx, ny)
    ptrUv.x = e.clientX / vw
    ptrUv.y = 1 - e.clientY / vh
    if (dragging) {
      const dx = e.clientX - lastX
      const dy = e.clientY - lastY
      dragMoved += Math.abs(dx) + Math.abs(dy)
      beyond.drag(dx, dy)
      lastX = e.clientX
      lastY = e.clientY
    }
  })
  addEventListener('pointerdown', (e) => {
    if (interactive(e.target) || caseIdx >= 0) return
    if (ui === 0) perception.press = true
    if (ui === 2 && e.pointerType === 'touch') {
      touchPeek = true
      touchX = e.clientX
    }
    if (ui === 4 && p4 < 0.7) {
      dragging = true
      dragMoved = 0
      lastX = e.clientX
      lastY = e.clientY
    }
  })
  const release = (click: boolean) => {
    perception.press = false
    if (touchPeek) arch.pointer.set(0, 0)
    touchPeek = false
    if (dragging && click && dragMoved < 6) beyond.nextMode()
    dragging = false
  }
  addEventListener('pointerup', () => release(true))
  addEventListener('pointercancel', () => release(false))
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeCase()
      closeAbout()
    }
    if (ui === 4 && !(e.target instanceof HTMLInputElement)) {
      const k: Record<string, [number, number]> = { ArrowLeft: [-40, 0], ArrowRight: [40, 0], ArrowUp: [0, -40], ArrowDown: [0, 40] }
      if (e.shiftKey && k[e.key]) {
        e.preventDefault()
        beyond.drag(...k[e.key])
      }
    }
  })

  // ---------- loop ----------
  let introT = reduced ? 10 : -1
  let sy = scrollY
  let lastScroll = scrollY
  let scrollVel = 0
  let last = performance.now()
  let elapsed = 0
  let frames = 0
  let frameAcc = 0
  let fps = 0
  const st = { cur: 0, T: 0, ui: 0, p: [0, 0, 0, 0, 0] }
  const debug = { get fps() { return fps }, get pr() { return pipe.pr }, state: st, perception, beyond, arch }
  ;(window as unknown as { __synapse: typeof debug }).__synapse = debug

  const prog = (i: number, y: number) => clamp((y - tops[i]) / Math.max(1, heights[i] - vh), 0, 1)
  const trans = (i: number, y: number) => (i >= 4 ? 0 : clamp((y - (tops[i + 1] - vh)) / vh, 0, 1))

  let lastDistLabel = ''
  let lastDimStage = -2
  const dimLines = $$('.dim-line')
  const dimHint = $('.dim-hint')
  const dimBody = $('.dim-body')

  function frame(now: number) {
    requestAnimationFrame(frame)
    const dt = Math.min(0.05, (now - last) / 1000)
    last = now
    if (document.hidden) return
    const time = (elapsed += dt * (reduced ? 0.35 : 1))

    // adaptive pixel ratio
    frames++
    frameAcc += dt
    if (frameAcc > 1.5) {
      fps = frames / frameAcc
      if (elapsed > 4) {
        if (fps < 42) pipe.setPixelRatio(pipe.pr - 0.15)
        else if (fps > 58 && pipe.pr < pipe.maxPr) pipe.setPixelRatio(pipe.pr + 0.1)
      }
      frames = 0
      frameAcc = 0
    }

    const raw = scrollY
    scrollVel = damp(scrollVel, (raw - lastScroll) / Math.max(dt, 1e-3) / vh, 6, dt)
    lastScroll = raw
    sy = reduced ? raw : damp(sy, raw, 9, dt)
    if (Math.abs(sy - raw) < 0.5) sy = raw
    const y = sy

    let cur = 0
    while (cur < 4 && y >= tops[cur + 1]) cur++
    const T = trans(cur, y)
    for (let i = 0; i < 5; i++) st.p[i] = prog(i, y)
    st.cur = cur
    st.T = T
    ui = cur + (T > 0.6 ? 1 : 0)
    st.ui = ui
    p4 = st.p[4]

    // intro: slit -> aperture -> unfold
    if (introT >= 0) introT += dt
    const it = Math.max(0, introT)
    const slitLen = easeOut(it / 0.9) * 0.62
    const aperture = reduced ? 1 : easeInOut((it - 0.9) / 2.3)
    perception.intro = clamp((it - 0.7) / 3.6, 0, 1)
    if (it > 2.0) document.body.classList.remove('intro-hold')

    const u = pipe.u
    u.uType.value = Blend.None
    u.uMix.value = 0
    u.uRipple.value = 0
    u.uPtr.value.set(ptrUv.x, ptrUv.y)

    const r = pipe.renderer
    if (cur === 0) {
      perception.flatten = easeInOut(smoothstep(0, 0.72, T))
      perception.scroll = st.p[0]
      perception.update(dt, time)
      pipe.draw(perception.scene, perception.camera, pipe.rtA)
      u.uRipple.value = perception.intensity * (1 - perception.flatten)
      if (T > 0) {
        distortion.prog = 0
        distortion.exit = 0
        distortion.intro = smoothstep(0.55, 1, T)
        distortion.update(dt, time)
        pipe.draw(distortion.scene, distortion.camera, pipe.rtB)
        u.uType.value = Blend.Flatten
        u.uMix.value = smoothstep(0.62, 0.96, T)
      }
    } else if (cur === 1) {
      distortion.prog = st.p[1]
      distortion.intro = 1
      distortion.exit = T
      distortion.update(dt, time)
      pipe.draw(distortion.scene, distortion.camera, pipe.rtA)
      if (T > 0) {
        arch.u = 0
        arch.reveal = 0
        arch.update(dt, time)
        pipe.draw(arch.scene, arch.camera, pipe.rtB)
        u.uType.value = Blend.Refract
        u.uMix.value = easeInOut(T)
      }
    } else if (cur === 2 || cur === 3) {
      if (cur === 2) {
        arch.u = st.p[2] * 0.8 + T * 0.2
        arch.reveal = smoothstep(0.84, 0.95, arch.u)
      } else {
        arch.u = 1
        arch.reveal = 1
      }
      arch.update(dt, time)
      pipe.draw(arch.scene, arch.camera, pipe.rtA)
      if (cur === 3 && T > 0) {
        beyond.prog = 0
        beyond.update(dt, time)
        pipe.draw(beyond.scene, beyond.camera, pipe.rtB)
        u.uType.value = Blend.Invert
        u.uMix.value = easeInOut(T)
      }
    } else {
      beyond.prog = st.p[4]
      beyond.update(dt, time)
      pipe.draw(beyond.scene, beyond.camera, pipe.rtA)
    }

    // aperture: opens at the start, closes into a slit at the very end
    const close = cur === 4 ? smoothstep(0.9, 0.985, st.p[4]) : 0
    u.uAperture.value = Math.max(0.0015, aperture * (1 - close * 0.9985))
    const slitOpen = 1 - smoothstep(1.4, 3.0, it)
    u.uSlit.value = Math.max(slitOpen, close)
    u.uSlitLen.value = close > 0 ? 0.62 * (1 - 0.4 * close) : slitLen
    const light = cur === 2 || cur === 3 ? 1 - (cur === 3 ? T : 0) : cur === 1 ? T : 0
    pipe.bloom.strength = 0.25 * (1 - light * 0.7)
    r.toneMappingExposure = 1 - light * 0.04
    pipe.present(time)

    updateUI(cur, T)
    const weights = [0, 0, 0, 0, 0]
    weights[cur] = 1 - T
    if (cur < 4) weights[cur + 1] += T
    weights[2] += weights[3] * 0.5
    sound.update({
      weights,
      deform: perception.intensity * weights[0],
      scrollVel,
      prog2: st.p[1],
      archU: cur === 2 || (cur === 1 && T > 0) ? arch.u : cur === 3 ? 1 : 0,
      archMotion: arch.motion * (weights[2] + weights[3] * 0.3),
      beyondXW: beyond.xw,
      beyondYW: beyond.yw,
      beyondEnergy: beyond.energy,
    })
  }

  function updateUI(cur: number, T: number) {
    layers.forEach((l, i) => {
      const on = i === ui && caseIdx < 0
      if (l.classList.contains('is-on') !== on) {
        l.classList.toggle('is-on', on)
        l.setAttribute('aria-hidden', String(!on))
      }
    })
    document.body.dataset.theme = ui === 2 || ui === 3 ? 'light' : 'dark'
    railBtns.forEach((b, i) => (i === ui ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current')))
    const label = `${String(ui + 1).padStart(2, '0')} · ${CHAPTERS[ui]}`
    if (railLabel.textContent !== label) railLabel.textContent = label
    const total = (tops[4] + heights[4] - vh) || 1
    railFill.style.height = `${clamp(sy / total, 0, 1) * 100}%`

    const dl = `Refraction index ${(1 + st.p[1] * 0.82 + (cur === 1 ? T * 0.6 : 0)).toFixed(2)}`
    if (dl !== lastDistLabel) {
      $('#dist-state').textContent = dl
      lastDistLabel = dl
    }
    const du = arch.u
    const dimStage = du < 0.15 ? 0 : du < 0.35 ? 1 : du < 0.6 ? 2 : du < 0.8 ? 3 : -1
    if (dimStage !== lastDimStage) {
      dimLines.forEach((el, i) => el.classList.toggle('on', i === dimStage))
      dimBody.classList.toggle('on', dimStage === 0)
      lastDimStage = dimStage
    }
    dimHint.classList.toggle('on', ui === 2 && du > 0.46 && du < 0.6)
    const p = st.p[4]
    const stage = p < 0.7 ? 0 : p < 0.9 ? 1 : 2
    byStages.forEach((el, i) => el.classList.toggle('on', i === stage && ui === 4))
    byStages[2].querySelectorAll('.mask').forEach((m) => m.classList.toggle('on', stage === 2 && ui === 4))
  }

  // ---------- boot sequence ----------
  const pct = $('#loader-pct')
  const loader = $('#loader')
  document.body.classList.add('intro-hold')
  ;(async () => {
    loader.classList.add('ready')
    const steps: [number, () => Promise<unknown>][] = [
      [20, () => Promise.all([document.fonts.load('800 100px Syne'), document.fonts.load('400 16px "Instrument Sans"'), document.fonts.load('400 11px "Geist Mono"')])],
      [35, () => distortion.buildText()],
      [55, () => pipe.renderer.compileAsync(perception.scene, perception.camera)],
      [70, () => pipe.renderer.compileAsync(distortion.scene, distortion.camera)],
      [85, () => pipe.renderer.compileAsync(arch.scene, arch.camera)],
      [100, () => pipe.renderer.compileAsync(beyond.scene, beyond.camera)],
    ]
    for (const [n, fn] of steps) {
      try {
        await fn()
      } catch (err) {
        console.warn('Preparation step failed, continuing:', err)
      }
      pct.textContent = String(n)
    }
    loader.classList.add('done')
    if (introT < 0) introT = 0
  })()
  requestAnimationFrame(frame)
}
