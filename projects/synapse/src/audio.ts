// Procedural score: every sound is synthesised at runtime with the Web Audio API.
const CHORDS = [
  [146.83, 220.0, 329.63, 369.99],
  [130.81, 196.0, 293.66, 329.63],
  [116.54, 174.61, 261.63, 293.66],
  [164.81, 246.94, 369.99, 415.3],
]
const PING = [880, 1046.5, 1318.5]

export type AudioState = {
  weights: number[]
  deform: number
  scrollVel: number
  prog2: number
  archU: number
  archMotion: number
  beyondXW: number
  beyondYW: number
  beyondEnergy: number
}

export class Sound {
  ctx: AudioContext | null = null
  enabled = false
  private master!: GainNode
  private send!: GainNode
  private layers: GainNode[] = []
  private droneFilter!: BiquadFilterNode
  private fmIndex!: GainNode
  private noiseBand!: BiquadFilterNode
  private padFilter!: BiquadFilterNode
  private chordOsc: OscillatorNode[] = []
  private chordFilter!: BiquadFilterNode
  private sub!: GainNode


  private chordIndex = 0

  private init() {
    const ctx = new AudioContext()
    this.ctx = ctx
    const comp = ctx.createDynamicsCompressor()
    comp.threshold.value = -20
    comp.ratio.value = 3
    comp.connect(ctx.destination)
    this.master = ctx.createGain()
    this.master.gain.value = 0
    this.master.connect(comp)
    const verb = ctx.createConvolver()
    verb.buffer = this.impulse(4.2)
    const verbGain = ctx.createGain()
    verbGain.gain.value = 0.42
    verb.connect(verbGain).connect(this.master)
    this.send = ctx.createGain()
    this.send.gain.value = 1
    this.send.connect(verb)
    for (let i = 0; i < 5; i++) {
      const g = ctx.createGain()
      g.gain.value = 0
      g.connect(this.master)
      const s = ctx.createGain()
      s.gain.value = 0.6
      g.connect(s).connect(this.send)
      this.layers.push(g)
    }

    // sub bed
    this.sub = ctx.createGain()
    this.sub.gain.value = 0.09
    this.sub.connect(this.master)
    this.osc('sine', 41.2).connect(this.sub)

    // 01 harmonic resonance + metallic tension
    this.droneFilter = ctx.createBiquadFilter()
    this.droneFilter.type = 'lowpass'
    this.droneFilter.frequency.value = 700
    this.droneFilter.Q.value = 2
    this.droneFilter.connect(this.layers[0])
    ;[1, 2, 3, 4.01, 6.03, 8.02].forEach((h, i) => {
      const g = ctx.createGain()
      g.gain.value = 0.11 / (i + 1)
      const o = this.osc(i % 2 ? 'triangle' : 'sine', 82.41 * h)
      o.detune.value = (i - 2) * 3
      o.connect(g).connect(this.droneFilter)
    })
    const car = this.osc('sine', 659.25)
    const mod = this.osc('sine', 659.25 * 1.414)
    this.fmIndex = ctx.createGain()
    this.fmIndex.gain.value = 0
    mod.connect(this.fmIndex).connect(car.frequency)
    const fmOut = ctx.createGain()
    fmOut.gain.value = 0.018
    car.connect(fmOut).connect(this.layers[0])

    // 02 spectral modulation
    const noise = ctx.createBufferSource()
    noise.buffer = this.pink(4)
    noise.loop = true
    this.noiseBand = ctx.createBiquadFilter()
    this.noiseBand.type = 'bandpass'
    this.noiseBand.Q.value = 9
    this.noiseBand.frequency.value = 600
    const nGain = ctx.createGain()
    nGain.gain.value = 0.5
    const pan = ctx.createStereoPanner()
    const lfo = this.osc('sine', 0.07)
    const lfoG = ctx.createGain()
    lfoG.gain.value = 0.7
    lfo.connect(lfoG).connect(pan.pan)
    noise.connect(this.noiseBand).connect(nGain).connect(pan).connect(this.layers[1])
    noise.start()
    this.padFilter = ctx.createBiquadFilter()
    this.padFilter.type = 'lowpass'
    this.padFilter.frequency.value = 900
    this.padFilter.Q.value = 6
    const padG = ctx.createGain()
    padG.gain.value = 0.035
    ;[110, 110.6, 164.8, 220.9].forEach((f) => this.osc('sawtooth', f).connect(this.padFilter))
    this.padFilter.connect(padG).connect(this.layers[1])

    // 05 evolving chord
    this.chordFilter = ctx.createBiquadFilter()
    this.chordFilter.type = 'lowpass'
    this.chordFilter.frequency.value = 1400
    this.chordFilter.connect(this.layers[4])
    CHORDS[0].forEach((f, i) => {
      const g = ctx.createGain()
      g.gain.value = 0.05 - i * 0.007
      const o = this.osc(i % 2 ? 'triangle' : 'sine', f)
      o.connect(g).connect(this.chordFilter)
      this.chordOsc.push(o)
    })
    this.layers[3].gain.value = 1

    this.initArch()
  }

  private osc(type: OscillatorType, f: number) {
    const o = this.ctx!.createOscillator()
    o.type = type
    o.frequency.value = f
    o.start()
    return o
  }

  private impulse(sec: number) {
    const ctx = this.ctx!
    const len = Math.floor(ctx.sampleRate * sec)
    const b = ctx.createBuffer(2, len, ctx.sampleRate)
    for (let c = 0; c < 2; c++) {
      const d = b.getChannelData(c)
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2)
    }
    return b
  }

  private pink(sec: number) {
    const ctx = this.ctx!
    const len = Math.floor(ctx.sampleRate * sec)
    const b = ctx.createBuffer(1, len, ctx.sampleRate)
    const d = b.getChannelData(0)
    let b0 = 0, b1 = 0, b2 = 0
    for (let i = 0; i < len; i++) {
      const w = Math.random() * 2 - 1
      b0 = 0.99765 * b0 + w * 0.099046
      b1 = 0.963 * b1 + w * 0.2965164
      b2 = 0.57 * b2 + w * 1.0526913
      d[i] = (b0 + b1 + b2 + w * 0.1848) * 0.12
    }
    return b
  }

  // 03 architecture: concrete resonance, rumble while modules move,
  // metal friction, locks when a module seats, harmonic build to the paradox
  private archRumble!: GainNode
  private archFriction!: GainNode
  private archHarm!: GainNode
  private archPans: StereoPannerNode[] = []
  private initArch() {
    const ctx = this.ctx!
    const out = this.layers[2]
    const res = ctx.createBiquadFilter()
    res.type = 'lowpass'
    res.frequency.value = 320
    const resG = ctx.createGain()
    resG.gain.value = 0.32
    ;[36.71, 55, 73.42].forEach((f, i) => {
      const g = ctx.createGain()
      g.gain.value = 0.5 / (i + 1)
      this.osc(i ? 'triangle' : 'sine', f).connect(g).connect(res)
    })
    res.connect(resG).connect(out)
    const noise = ctx.createBufferSource()
    noise.buffer = this.pink(5)
    noise.loop = true
    noise.start()
    const lp = ctx.createBiquadFilter()
    lp.type = 'lowpass'
    lp.frequency.value = 170
    lp.Q.value = 1.4
    this.archRumble = ctx.createGain()
    this.archRumble.gain.value = 0
    noise.connect(lp).connect(this.archRumble).connect(out)
    const bp = ctx.createBiquadFilter()
    bp.type = 'bandpass'
    bp.frequency.value = 1850
    bp.Q.value = 22
    this.archFriction = ctx.createGain()
    this.archFriction.gain.value = 0
    const fp = ctx.createStereoPanner()
    const lfo = this.osc('sine', 0.11)
    const lg = ctx.createGain()
    lg.gain.value = 0.6
    lfo.connect(lg).connect(fp.pan)
    noise.connect(bp).connect(this.archFriction).connect(fp).connect(out)
    this.archHarm = ctx.createGain()
    this.archHarm.gain.value = 0
    this.archHarm.connect(out)
    ;[146.83, 220, 293.66, 440, 587.33].forEach((f, i) => {
      const g = ctx.createGain()
      g.gain.value = 0.05 / (1 + i * 0.5)
      const pan = ctx.createStereoPanner()
      this.archPans.push(pan)
      const o = this.osc('sine', f)
      o.detune.value = (i - 2) * 2
      o.connect(g).connect(pan).connect(this.archHarm)
    })
  }

  lock(panV: number) {
    const ctx = this.ctx
    if (!ctx || !this.enabled) return
    const t = ctx.currentTime
    const p = ctx.createStereoPanner()
    p.pan.value = clampPan(panV)
    p.connect(this.layers[2])
    const o = ctx.createOscillator()
    o.frequency.setValueAtTime(78, t)
    o.frequency.exponentialRampToValueAtTime(42, t + 0.22)
    const g = ctx.createGain()
    g.gain.setValueAtTime(0.0001, t)
    g.gain.exponentialRampToValueAtTime(0.4, t + 0.012)
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.6)
    o.connect(g).connect(p)
    o.start(t)
    o.stop(t + 0.7)
    const src = ctx.createBufferSource()
    const len = Math.floor(ctx.sampleRate * 0.06)
    const buf = ctx.createBuffer(1, len, ctx.sampleRate)
    const d = buf.getChannelData(0)
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 5)
    src.buffer = buf
    const f = ctx.createBiquadFilter()
    f.type = 'lowpass'
    f.frequency.value = 1400
    const cg = ctx.createGain()
    cg.gain.value = 0.22
    src.connect(f).connect(cg).connect(p)
    src.start(t)
  }

  resolve() {
    const ctx = this.ctx
    if (!ctx || !this.enabled) return
    const t = ctx.currentTime
    ;[293.66, 440, 587.33, 739.99, 880].forEach((fr, i) => {
      const o = ctx.createOscillator()
      o.frequency.value = fr
      const g = ctx.createGain()
      g.gain.setValueAtTime(0.0001, t)
      g.gain.exponentialRampToValueAtTime(0.045 / (1 + i * 0.4), t + 0.04 + i * 0.03)
      g.gain.exponentialRampToValueAtTime(0.0001, t + 4.5)
      o.connect(g).connect(this.layers[2])
      o.start(t)
      o.stop(t + 4.6)
    })
  }

  // 04 interface: glass tones, one pitch identity per project
  ping(project: number, open = false) {
    const ctx = this.ctx
    if (!ctx || !this.enabled) return
    const t = ctx.currentTime
    const base = PING[project % PING.length] * (open ? 0.5 : 1)
    ;[1, 2.76, 5.4].forEach((h, i) => {
      const o = ctx.createOscillator()
      o.frequency.value = base * h
      const g = ctx.createGain()
      g.gain.setValueAtTime(0.0001, t)
      g.gain.exponentialRampToValueAtTime((open ? 0.05 : 0.03) / (i + 1), t + 0.008)
      g.gain.exponentialRampToValueAtTime(0.0001, t + (open ? 1.6 : 0.9) / (i + 1))
      o.connect(g).connect(this.layers[3])
      o.start(t)
      o.stop(t + 2)
    })
 
  }

  form(index: number) {
    this.chordIndex = index % CHORDS.length
    if (!this.ctx) return
    const t = this.ctx.currentTime
    CHORDS[this.chordIndex].forEach((f, i) => this.chordOsc[i]?.frequency.setTargetAtTime(f, t, 0.6))
  }

  async toggle() {
    if (!this.ctx) this.init()
    const ctx = this.ctx!
    if (ctx.state === 'suspended') await ctx.resume()
    this.enabled = !this.enabled
    this.master.gain.setTargetAtTime(this.enabled ? 0.8 : 0, ctx.currentTime, 0.4)
    if (this.enabled) this.form(this.chordIndex)
    return this.enabled
  }

  update(s: AudioState) {

    const ctx = this.ctx
    if (!ctx || !this.enabled) return
    const t = ctx.currentTime
    const w = s.weights
    const gains = [w[0] * 0.9, w[1] * 0.8, w[2] * 0.9, 1, w[4] * 0.9]
    gains.forEach((g, i) => this.layers[i].gain.setTargetAtTime(g, t, 0.35))
    this.sub.gain.setTargetAtTime(0.06 + 0.05 * (w[0] + w[4]) + Math.min(0.05, Math.abs(s.scrollVel) * 0.02), t, 0.3)
    this.droneFilter.frequency.setTargetAtTime(500 + s.deform * 2600, t, 0.12)
    this.fmIndex.gain.setTargetAtTime(s.deform * 900, t, 0.1)
    this.noiseBand.frequency.setTargetAtTime(280 + s.prog2 * 2600 + Math.min(1800, Math.abs(s.scrollVel) * 500), t, 0.2)
    this.padFilter.frequency.setTargetAtTime(400 + s.prog2 * 1800, t, 0.3)
    this.chordFilter.frequency.setTargetAtTime(700 + s.beyondEnergy * 3500, t, 0.2)
    this.chordOsc.forEach((o, i) => o.detune.setTargetAtTime(Math.sin(s.beyondXW + i) * 12 + s.beyondYW * 4 * (i - 1.5), t, 0.3))
    const u = s.archU
    const tension = smoothstep(0.15, 0.22, u) * (1 - smoothstep(0.6, 0.7, u))
    this.archRumble.gain.setTargetAtTime(Math.min(0.9, s.archMotion * 1.6) + tension * 0.04, t, 0.08)
    this.archFriction.gain.setTargetAtTime(Math.min(0.12, s.archMotion * 0.25), t, 0.08)
    const harm = smoothstep(0.36, 0.5, u) * (1 - smoothstep(0.78, 0.95, u))
    this.archHarm.gain.setTargetAtTime(harm * 0.9, t, 0.4)
    const width = smoothstep(0.6, 0.8, u)
    this.archPans.forEach((pn, i) => pn.pan.setTargetAtTime(((i / 4) * 2 - 1) * (0.15 + 0.75 * width), t, 0.4))
  }
}

const clampPan = (v: number) => Math.max(-1, Math.min(1, v))
function smoothstep(a: number, b: number, v: number) {
  const x = Math.max(0, Math.min(1, (v - a) / (b - a)))
  return x * x * (3 - 2 * x)
}
