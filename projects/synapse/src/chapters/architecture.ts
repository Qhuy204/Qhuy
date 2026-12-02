import {
  BufferAttribute,
  BufferGeometry,
  Color,
  DirectionalLight,
  DoubleSide,
  HemisphereLight,
  Mesh,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  PCFShadowMap,
  PerspectiveCamera,
  PlaneGeometry,
  PMREMGenerator,
  Quaternion,
  Scene,
  ShaderMaterial,
  Vector2,
  Vector3,
  WebGLRenderer,
} from 'three'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import { STUDIO } from '../gl/chunks'
import { clamp, easeInOut, lerp, smoothstep } from '../util'

const SEG = 420
const RIBBONS = 5
const GRAPHITE = new Color('#26272c')

export type Rect = { x: number; y: number; w: number; h: number }

const PANEL_VERT = /* glsl */ `
uniform float uBend;
uniform float uHover;
uniform vec2 uPtr;
varying vec2 vUv;
varying float vShade;
void main(){
  vUv = uv;
  vec3 p = position;
  p.z -= uBend * (p.x * p.x * 2.0 + p.y * p.y * 0.6);
  vec2 d = uv - uPtr;
  p.z += uHover * 0.06 * exp(-dot(d, d) * 6.0);
  vShade = 1.0 - uBend * p.x * p.x * 1.4;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}
`

const PANEL_FRAG = /* glsl */ `
uniform float uTime, uReveal, uHover, uProject, uFade, uFocus, uAspect;
uniform vec2 uPtr;
varying vec2 vUv;
varying float vShade;
${STUDIO}

float rule(float d, float w){ float fw = fwidth(d) * 1.2; return 1.0 - smoothstep(w, w + fw, abs(d)); }
vec3 spectral(float x){
  x = clamp(x, 0.0, 1.0);
  vec3 c = clamp(vec3(abs(x * 6.0 - 3.0) - 1.0, 2.0 - abs(x * 6.0 - 2.0), 2.0 - abs(x * 6.0 - 4.0)), 0.0, 1.0);
  return c * c;
}
float boxMask(vec2 q, vec2 c, vec2 hs){ vec2 d = abs(q - c) - hs; return 1.0 - smoothstep(0.0, 0.002, max(d.x, d.y)); }

vec3 parallaxArt(vec2 uv, vec2 ptr, float t){
  vec3 col = vec3(0.80, 0.805, 0.815);
  vec2 par = ptr - 0.5;
  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float depth = 0.12 + fi * 0.2;
    vec2 q = uv + par * depth * 0.14 + vec2(sin(t * 0.17 + fi * 1.7) * 0.015 * depth, 0.0);
    q.x *= uAspect;
    vec2 c = vec2((0.18 + fract(fi * 0.618 + 0.12) * 0.64) * uAspect, 0.22 + fract(fi * 0.382 + 0.31) * 0.56);
    vec2 hs = vec2((0.07 + 0.025 * fi) * min(uAspect, 1.6), 0.36 - 0.035 * fi);
    float sh = boxMask(q + vec2(-0.012, 0.018) * (1.0 + depth), c, hs);
    col *= 1.0 - sh * 0.16;
    float m = boxMask(q, c, hs);
    float a = fi * 0.71 + 0.3;
    float freq = 26.0 + fi * 14.0;
    float st = step(0.5, fract(dot(q, vec2(cos(a), sin(a))) * freq + t * 0.05 * (fi + 1.0)));
    vec3 face = mix(vec3(0.03), vec3(0.88), st);
    if (mod(fi, 3.0) == 1.0) face = vec3(0.025);
    col = mix(col, face, m);
  }
  return col;
}

vec3 chromaticArt(vec2 uv, vec2 ptr, float t){
  vec2 q = vec2(uv.x * uAspect, uv.y);
  vec3 col = vec3(0.008, 0.008, 0.012);
  vec2 prism = vec2(0.42 * uAspect + (ptr.x - 0.5) * 0.08, 0.5 + (ptr.y - 0.5) * 0.08);
  vec2 d = q - prism;
  vec2 bdir = normalize(vec2(1.0, -0.42));
  float along = dot(d, bdir);
  float beam = exp(-pow(dot(d, vec2(-bdir.y, bdir.x)) * 140.0, 2.0)) * step(along, 0.0);
  col += vec3(1.6) * beam;
  float ang = atan(d.y, d.x) + 0.12 * sin(t * 0.3);
  float fan = smoothstep(0.46, 0.4, abs(ang)) * step(0.0, d.x);
  float h = (ang + 0.42) / 0.84;
  col += spectral(h) * fan * (1.1 + 0.4 * sin(h * 40.0 + t)) * exp(-length(d) * 0.9);
  for (int i = 0; i < 3; i++) {
    float fi = float(i);
    vec2 c = vec2((0.62 + 0.14 * fi) * uAspect, 0.32 + 0.2 * fi + 0.03 * sin(t * 0.4 + fi));
    float r = length(q - c);
    float R = 0.16 + 0.05 * fi;
    float disc = 1.0 - smoothstep(R - 0.003, R, r);
    vec3 film = thinFilm(sqrt(max(0.0, 1.0 - pow(r / R, 2.0))), 380.0 + 520.0 * r / R + 60.0 * sin(t * 0.5 + fi));
    col = mix(col, col * 0.4 + film * 0.55, disc * 0.85);
    col += vec3(0.9) * exp(-abs(r - R) * 900.0);
  }
  return col;
}

float formField(vec2 p, float t){
  return sin(p.x * 3.4 + sin(p.y * 2.6 + t * 0.21) * 1.6) + 0.7 * cos(p.y * 4.2 - t * 0.16 + sin(p.x * 1.9 + t * 0.1) * 1.2) + 0.35 * sin(length(p - vec2(0.6, 0.4)) * 9.0 - t * 0.3);
}
vec3 formArt(vec2 uv, vec2 ptr, float t){
  vec2 p = vec2(uv.x * uAspect, uv.y) + (ptr - 0.5) * 0.05;
  float f = formField(p, t);
  float e = 0.002;
  vec2 g = vec2(formField(p + vec2(e, 0.0), t) - f, formField(p + vec2(0.0, e), t) - f) / e;
  vec3 n = normalize(vec3(-g * 0.08, 1.0));
  float lit = clamp(dot(n, normalize(vec3(-0.5, 0.6, 0.65))), 0.0, 1.0);
  vec3 col = vec3(0.86, 0.865, 0.875) * (0.55 + 0.5 * lit);
  float lines = rule(abs(fract(f * 4.0 + 0.5) - 0.5) / 4.0 / max(length(g), 0.3), 0.0016);
  col = mix(col, vec3(0.04), lines * 0.85);
  float band = smoothstep(0.02, 0.0, abs(fract(f * 0.5 + t * 0.02) - 0.5) - 0.06);
  col = mix(col, vec3(0.06), band * 0.55);
  return col;
}

void main(){
  vec2 ptr = mix(vec2(0.5), uPtr, uHover);
  vec2 uv = vUv + (ptr - 0.5) * 0.02 * uHover;
  vec3 art = uProject < 0.5 ? parallaxArt(uv, ptr, uTime) : (uProject < 1.5 ? chromaticArt(uv, ptr, uTime) : formArt(uv, ptr, uTime));
  vec3 porcelain = vec3(0.88, 0.885, 0.89) * (0.82 + 0.18 * vUv.y) * vShade;
  vec3 col = mix(porcelain, art, uReveal);
  vec2 d = vUv - uPtr;
  col += vec3(0.12) * exp(-dot(d, d) * 9.0) * uHover * uReveal;
  float edge = smoothstep(0.0, 0.003, min(min(vUv.x, 1.0 - vUv.x), min(vUv.y, 1.0 - vUv.y)));
  col *= mix(0.92, 1.0, edge);
  gl_FragColor = vec4(col * (1.0 - uFade), 1.0 - uFade);
}
`

type Frame = { c: Vector3; side: Vector3; w: number }
type PanelPose = { pos: Vector3; quat: Quaternion; scale: Vector2; bend: number }

const tmpA: Frame[] = Array.from({ length: SEG + 1 }, () => ({ c: new Vector3(), side: new Vector3(), w: 0 }))
const tmpB: Frame[] = Array.from({ length: SEG + 1 }, () => ({ c: new Vector3(), side: new Vector3(), w: 0 }))

const v1 = new Vector3()
const v2 = new Vector3()
const q1 = new Quaternion()
const axisA = [new Vector3(1, 0.3, 0.6), new Vector3(-0.4, 1, 0.2), new Vector3(0.2, -0.5, 1), new Vector3(1, 1, 0), new Vector3(0.6, -1, 0.7)].map((v) => v.normalize())

function superRect(theta: number, w: number, h: number, n = 8) {
  const c = Math.cos(theta)
  const s = Math.sin(theta)
  return [Math.sign(c) * Math.pow(Math.abs(c), 2 / n) * w, Math.sign(s) * Math.pow(Math.abs(s), 2 / n) * h]
}

export class Architecture {
  scene = new Scene()
  camera = new PerspectiveCamera(38, 1, 0.1, 120)
  ribbons: Mesh[] = []
  ribbonMats: (MeshStandardMaterial | MeshPhysicalMaterial)[] = []
  baseColors: Color[] = []
  panels: Mesh<PlaneGeometry, ShaderMaterial>[] = []
  wall: Mesh
  key: DirectionalLight
  phase = 0
  reveal = 0
  time = 0
  w = 1
  h = 1
  getRects: () => { panels: Rect[]; header: Rect | null } = () => ({ panels: [], header: null })
  caseIndex = -1
  caseT = 0
  hover = [0, 0, 0]
  hoverTarget = [0, 0, 0]
  ptr = [new Vector2(0.5, 0.5), new Vector2(0.5, 0.5), new Vector2(0.5, 0.5)]

  constructor(renderer: WebGLRenderer, private mobile: boolean) {
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = PCFShadowMap
    this.scene.background = new Color('#c9cbd0')
    const pm = new PMREMGenerator(renderer)
    this.scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture
    this.scene.environmentIntensity = 0.55

    this.key = new DirectionalLight(0xffffff, 3.1)
    this.key.position.set(-7, 10, 11)
    this.key.castShadow = true
    const sc = this.key.shadow.camera
    sc.left = -15
    sc.right = 15
    sc.top = 12
    sc.bottom = -12
    sc.near = 1
    sc.far = 45
    this.key.shadow.mapSize.set(mobile ? 1024 : 2048, mobile ? 1024 : 2048)
    this.key.shadow.bias = -0.0003
    this.key.shadow.normalBias = 0.03
    this.key.shadow.radius = 4
    this.scene.add(this.key, new HemisphereLight(0xffffff, 0x8e929b, 0.55))

    this.wall = new Mesh(new PlaneGeometry(120, 80), new MeshStandardMaterial({ color: '#d4d6db', roughness: 0.92 }))
    this.wall.position.z = -5
    this.wall.receiveShadow = true
    this.scene.add(this.wall)

    const mats = [
      new MeshStandardMaterial({ color: '#f2f2f0', roughness: 0.5, side: DoubleSide }),
      new MeshStandardMaterial({ color: '#232428', roughness: 0.38, side: DoubleSide }),
      new MeshStandardMaterial({ color: '#d9dbe0', roughness: 0.22, metalness: 1, side: DoubleSide }),
      new MeshStandardMaterial({ color: '#f2f2f0', roughness: 0.5, side: DoubleSide }),
      new MeshPhysicalMaterial({ color: '#e3e6ec', roughness: 0.16, metalness: 1, iridescence: 1, iridescenceIOR: 1.55, iridescenceThicknessMinimum: 180, iridescenceThicknessMaximum: 820, side: DoubleSide }),
    ]
    for (let k = 0; k < RIBBONS; k++) {
      const g = new BufferGeometry()
      const pos = new Float32Array((SEG + 1) * 2 * 3)
      g.setAttribute('position', new BufferAttribute(pos, 3))
      g.setAttribute('normal', new BufferAttribute(new Float32Array(pos.length), 3))
      const idx: number[] = []
      for (let i = 0; i < SEG; i++) {
        const a = i * 2
        idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2)
      }
      g.setIndex(idx)
      const m = new Mesh(g, mats[k])
      m.castShadow = true
      m.receiveShadow = true
      m.frustumCulled = false
      this.scene.add(m)
      this.ribbons.push(m)
      this.ribbonMats.push(mats[k])
      this.baseColors.push(mats[k].color.clone())
    }

    for (let i = 0; i < 3; i++) {
      const mat = new ShaderMaterial({
        vertexShader: PANEL_VERT,
        fragmentShader: PANEL_FRAG,
        side: DoubleSide,
        transparent: true,
        uniforms: {
          uTime: { value: 0 },
          uReveal: { value: 0 },
          uHover: { value: 0 },
          uProject: { value: i },
          uFade: { value: 0 },
          uFocus: { value: 0 },
          uBend: { value: 0 },
          uAspect: { value: 1 },
          uPtr: { value: new Vector2(0.5, 0.5) },
        },
      })
      const m = new Mesh(new PlaneGeometry(1, 1, 48, 32), mat)
      m.castShadow = true
      m.frustumCulled = false
      this.panels.push(m)
      this.scene.add(m)
    }
  }

  resize(w: number, h: number) {
    this.w = w
    this.h = h
    this.camera.aspect = w / h
    this.camera.fov = w / h < 0.85 ? 58 : 38
    this.camera.updateProjectionMatrix()
  }

  // ---- configurations -------------------------------------------------
  private frame(cfg: number, k: number, s: number, out: Frame, grid: GridGeo) {
    const t = this.time
    const sc = this.mobile && this.w < this.h ? 0.62 : 1
    if (cfg === 0) {
      // interlocking Möbius loops
      const th = s * Math.PI * 2
      const R = (3.4 - k * 0.32) * sc
      const knot = k === 2
      if (knot) {
        const p = 2
        const q = 3
        const r = Math.cos(q * th) + 2.2
        out.c.set(r * Math.cos(p * th), r * Math.sin(p * th), -Math.sin(q * th)).multiplyScalar(1.15 * sc)
      } else {
        out.c.set(R * Math.cos(th), R * 0.62 * Math.sin(th), Math.sin(th * 2 + k) * 0.8)
      }
      q1.setFromAxisAngle(axisA[k], k * 1.1 + t * 0.045 * (k % 2 ? 1 : -1))
      out.c.applyQuaternion(q1)
      // tangent via forward difference
      const th2 = th + 0.002
      if (knot) {
        const r2 = Math.cos(3 * th2) + 2.2
        v1.set(r2 * Math.cos(2 * th2), r2 * Math.sin(2 * th2), -Math.sin(3 * th2)).multiplyScalar(1.15 * sc)
      } else {
        v1.set(R * Math.cos(th2), R * 0.62 * Math.sin(th2), Math.sin(th2 * 2 + k) * 0.8)
      }
      v1.applyQuaternion(q1).sub(out.c).normalize()
      v2.copy(out.c).normalize()
      const n = v2.sub(v1.clone().multiplyScalar(v2.dot(v1))).normalize()
      const b = v1.clone().cross(n)
      const phi = th * 0.5 + k * 0.9 + t * 0.1
      out.side.copy(n).multiplyScalar(Math.cos(phi)).addScaledVector(b, Math.sin(phi))
      out.w = (k === 2 ? 0.42 : 0.62 + 0.12 * k) * sc
    } else if (cfg === 1) {
      // stacked bands folding through each other
      const span = this.mobile && this.w < this.h ? 6 : 10.5
      const x = (s - 0.5) * 2 * span
      const y = (k - 2) * 1.15 * sc + 0.35 * Math.sin(s * Math.PI * 3 + k * 1.3 + t * 0.2)
      const z = 0.9 * Math.sin(s * Math.PI * 2 + k * 0.9 - t * 0.15)
      out.c.set(x, y, z)
      const phi = s * Math.PI * 1.6 + k * 0.85 + t * 0.22
      out.side.set(0, Math.cos(phi), Math.sin(phi))
      out.w = 1.0 * sc
    } else if (cfg === 2) {
      // Borromean frames + orbit rings: an impossible interlock
      const th = s * Math.PI * 2
      if (k < 3) {
        const [a, b] = superRect(th, 3.3 * sc, 2.05 * sc)
        if (k === 0) {
          out.c.set(a, b, 0)
          out.side.set(0, 0, 1)
        } else if (k === 1) {
          out.c.set(0, a, b)
          out.side.set(1, 0, 0)
        } else {
          out.c.set(b, 0, a)
          out.side.set(0, 1, 0)
        }
        out.w = 0.55 * sc
      } else {
        const R = (k === 3 ? 5.0 : 5.5) * sc
        out.c.set(R * Math.cos(th), R * Math.sin(th), 0)
        out.side.set(Math.cos(th), Math.sin(th), 0)
        q1.setFromAxisAngle(axisA[k], k === 3 ? 1.15 : -0.85)
        out.c.applyQuaternion(q1)
        out.side.applyQuaternion(q1)
        out.w = 0.16 * sc
      }
      q1.setFromAxisAngle(v1.set(1, 1, 0.3).normalize(), 0.62 + t * 0.035)
      out.c.applyQuaternion(q1)
      out.side.applyQuaternion(q1)
    } else {
      const seg = grid.lines[k]
      out.c.set(lerp(seg.a.x, seg.b.x, s), lerp(seg.a.y, seg.b.y, s), 0.02)
      out.side.copy(seg.side)
      out.w = grid.px * 1.4
    }
  }

  private panelPose(cfg: number, i: number, out: PanelPose, grid: GridGeo) {
    const t = this.time
    const sc = this.mobile && this.w < this.h ? 0.62 : 1
    if (cfg === 0) {
      const P = [
        [-5.2, 1.4, -2.0],
        [5.0, -1.3, -2.4],
        [0.6, 3.0, -3.4],
      ][i]
      out.pos.set(P[0] * sc, P[1] * sc, P[2])
      out.quat.setFromAxisAngle(axisA[i], 0.5 + i * 0.7 + t * 0.06 * (i === 1 ? -1 : 1))
      out.scale.set(2.8 * sc, 3.8 * sc)
      out.bend = 0.12
    } else if (cfg === 1) {
      out.pos.set((i - 1) * 3.4 * sc, -3.3 * sc, 0.6)
      out.quat.setFromAxisAngle(v1.set(1, 0.15, 0).normalize(), -1.25 + 0.1 * Math.sin(t * 0.2 + i))
      out.scale.set(2.9 * sc, 1.7 * sc)
      out.bend = 0.05
    } else if (cfg === 2) {
      const P = [
        [0, 0, 0],
        [0, 0, 0],
        [0, 0, 0],
      ][i]
      out.pos.set(P[0], P[1], P[2])
      const axes = [new Vector3(0, 0, 1), new Vector3(1, 0, 0), new Vector3(0, 1, 0)]
      out.quat.setFromUnitVectors(new Vector3(0, 0, 1), axes[i])
      if (i === 2) out.quat.premultiply(q1.setFromAxisAngle(new Vector3(0, 1, 0), Math.PI / 2))
      out.quat.premultiply(q1.setFromAxisAngle(v1.set(1, 1, 0.3).normalize(), 0.62 + t * 0.035))
      out.scale.set(4.6 * sc, 2.2 * sc)
      out.bend = 0
    } else {
      const r = grid.panels[i]
      out.pos.set(r.x, r.y, 0)
      out.quat.identity()
      out.scale.set(r.w, r.h)
      out.bend = 0
    }
  }

  private gridGeo(): GridGeo {
    const cam = this.camera
    const D = 14
    const halfH = D * Math.tan((cam.fov * Math.PI) / 360)
    const px = (2 * halfH) / this.h
    const toW = (r: Rect) => ({
      x: (r.x + r.w / 2 - this.w / 2) * px,
      y: -(r.y + r.h / 2 - this.h / 2) * px,
      w: r.w * px,
      h: r.h * px,
    })
    const { panels, header } = this.getRects()
    const P = panels.length === 3 ? panels : [0, 1, 2].map((i) => ({ x: this.w * (0.08 + i * 0.29), y: this.h * 0.3, w: this.w * 0.26, h: this.h * 0.5 }))
    const W = P.map(toW)
    const left = Math.min(...P.map((r) => r.x))
    const right = Math.max(...P.map((r) => r.x + r.w))
    const top = Math.min(...P.map((r) => r.y))
    const bottom = Math.max(...P.map((r) => r.y + r.h))
    const hl = (y: number, x0: number, x1: number): Line => ({
      a: new Vector2((x0 - this.w / 2) * px, -(y - this.h / 2) * px),
      b: new Vector2((x1 - this.w / 2) * px, -(y - this.h / 2) * px),
      side: new Vector3(0, 1, 0),
    })
    const vl = (x: number, y0: number, y1: number): Line => ({
      a: new Vector2((x - this.w / 2) * px, -(y0 - this.h / 2) * px),
      b: new Vector2((x - this.w / 2) * px, -(y1 - this.h / 2) * px),
      side: new Vector3(1, 0, 0),
    })
    const gutter = (a: Rect, b: Rect) => (b.x >= a.x + a.w - 1 ? vl((a.x + a.w + b.x) / 2, top - 14, bottom + 14) : hl((a.y + a.h + b.y) / 2, left - 14, right + 14))
    const lines = [
      hl(top - 14, left - 40, right + 40),
      hl(bottom + 14, left - 40, right + 40),
      gutter(P[0], P[1]),
      gutter(P[1], P[2]),
      header ? hl(header.y + header.h + 10, header.x, header.x + header.w) : hl(top - 60, left, right),
    ]
    return { panels: W, lines, px }
  }

  // ---- per-frame -----------------------------------------------------
  update(dt: number, time: number, cameraPortrait: boolean) {
    this.time = time
    const phase = clamp(this.phase, 0, 3)
    const a = Math.min(2, Math.floor(phase))
    const f = phase - a
    const t = easeInOut(f)
    const grid = this.gridGeo()
    const gridAmt = smoothstep(2, 3, phase)

    for (let k = 0; k < RIBBONS; k++) {
      for (let i = 0; i <= SEG; i++) {
        const s = i / SEG
        this.frame(a, k, s, tmpA[i], grid)
        this.frame(a + 1, k, s, tmpB[i], grid)
      }
      const g = this.ribbons[k].geometry
      const pos = g.attributes.position.array as Float32Array
      for (let i = 0; i <= SEG; i++) {
        const A = tmpA[i]
        const B = tmpB[i]
        v1.copy(A.c).lerp(B.c, t)
        if (A.side.dot(B.side) < 0) B.side.negate()
        v2.copy(A.side).lerp(B.side, t).normalize()
        const w = lerp(A.w, B.w, t) * 0.5
        const o = i * 6
        pos[o] = v1.x + v2.x * w
        pos[o + 1] = v1.y + v2.y * w
        pos[o + 2] = v1.z + v2.z * w
        pos[o + 3] = v1.x - v2.x * w
        pos[o + 4] = v1.y - v2.y * w
        pos[o + 5] = v1.z - v2.z * w
      }
      g.attributes.position.needsUpdate = true
      g.computeVertexNormals()
      const m = this.ribbonMats[k]
      m.color.lerpColors(this.baseColors[k], GRAPHITE, gridAmt)
      if (m instanceof MeshPhysicalMaterial) m.iridescence = 1 - gridAmt
      this.ribbons[k].castShadow = gridAmt < 0.98
    }

    const pa: PanelPose = { pos: new Vector3(), quat: new Quaternion(), scale: new Vector2(), bend: 0 }
    const pb: PanelPose = { pos: new Vector3(), quat: new Quaternion(), scale: new Vector2(), bend: 0 }
    this.caseT += ((this.caseIndex >= 0 ? 1 : 0) - this.caseT) * (1 - Math.exp(-dt * 5))
    const caseE = easeInOut(this.caseT)
    const D = 14
    const halfH = D * Math.tan((this.camera.fov * Math.PI) / 360)
    for (let i = 0; i < 3; i++) {
      this.panelPose(a, i, pa, grid)
      this.panelPose(a + 1, i, pb, grid)
      const m = this.panels[i]
      m.position.copy(pa.pos).lerp(pb.pos, t)
      m.quaternion.copy(pa.quat).slerp(pb.quat, t)
      let sw = lerp(pa.scale.x, pb.scale.x, t)
      let sh = lerp(pa.scale.y, pb.scale.y, t)
      const u = m.material.uniforms
      if (this.caseIndex === i || (this.caseIndex < 0 && this.lastCase === i && this.caseT > 0.001)) {
        m.position.lerp(v1.set(0, 0, 0.05), caseE)
        sw = lerp(sw, halfH * 2 * this.camera.aspect + 0.02, caseE)
        sh = lerp(sh, halfH * 2 + 0.02, caseE)
        m.renderOrder = 5
        u.uFade.value = 0
      } else {
        m.renderOrder = 1
        u.uFade.value = caseE
        m.position.y -= caseE * 1.2
      }
      m.scale.set(sw, sh, 1)
      u.uBend.value = lerp(pa.bend, pb.bend, t)
      u.uTime.value = time
      u.uReveal.value = this.reveal
      u.uAspect.value = sw / sh
      this.hover[i] += (this.hoverTarget[i] - this.hover[i]) * (1 - Math.exp(-dt * 6))
      u.uHover.value = this.hover[i]
      u.uPtr.value.lerp(this.ptr[i], 1 - Math.exp(-dt * 10))
    }
    if (this.caseIndex >= 0) this.lastCase = this.caseIndex

    this.wall.position.z = lerp(-5, -0.8, gridAmt)
    const cam = this.camera
    const drift = 1 - gridAmt
    v1.set(Math.sin(time * 0.03) * 0.7 * drift, 0.6 * drift + (cameraPortrait ? 0 : 0), lerp(15.5, D, gridAmt))
    cam.position.copy(v1)
    cam.lookAt(0, 0, 0)
    cam.updateMatrixWorld()
  }

  lastCase = -1
}

type Line = { a: Vector2; b: Vector2; side: Vector3 }
type GridGeo = { panels: { x: number; y: number; w: number; h: number }[]; lines: Line[]; px: number }
