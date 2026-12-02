import { Color, DoubleSide, Mesh, PerspectiveCamera, PlaneGeometry, Scene, ShaderMaterial, Vector2 } from 'three'
import { STUDIO } from '../gl/chunks'
import { clamp, damp, easeInOut, lerp, smoothstep } from '../util'

export const FORMS = ['Clifford torus', 'Lawson τ1,2 · Klein bottle', 'Lawson τ2,3', 'Lawson τ3,1']

const VERT = /* glsl */ `
uniform float uTime, uMix, uModeA, uModeB, uXW, uYW, uZW, uScale, uCollapse, uFold;
uniform vec2 uOffset;
varying vec3 vW;
varying vec3 vN;
varying vec3 vT;
varying vec2 vUv;

vec4 lawson(float u, float v, float m, float k){
  return vec4(cos(m * u) * cos(v), sin(m * u) * cos(v), cos(k * u) * sin(v), sin(k * u) * sin(v));
}
vec4 form(float id, float u, float v){
  if (id < 0.5) return vec4(cos(u), sin(u), cos(v), sin(v)) * 0.70710678;
  if (id < 1.5) return lawson(u, v * 0.5, 1.0, 2.0);
  if (id < 2.5) return lawson(u, v * 0.5, 2.0, 3.0);
  return lawson(u, v * 0.5, 3.0, 1.0);
}
mat2 rot(float a){ float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }

vec3 evalP(vec2 uv){
  float u = uv.x * 6.2831853;
  float v = uv.y * 6.2831853;
  vec4 p = normalize(mix(form(uModeA, u, v), form(uModeB, u, v), uMix) + vec4(1e-5));
  // recursive fold: a rotation whose angle depends on the surface itself
  p.xw = rot(sin(v * 2.0 + uTime * 0.21) * uFold) * p.xw;
  p.yz = rot(sin(u * 3.0 - uTime * 0.17) * uFold * 0.6) * p.yz;
  p.xw = rot(uXW) * p.xw;
  p.yw = rot(uYW) * p.yw;
  p.zw = rot(uZW) * p.zw;
  p.xy = rot(uTime * 0.04) * p.xy;
  vec3 q = p.xyz / (1.27 - p.w);
  q *= uScale;
  q.yz *= 1.0 - uCollapse;
  q.x *= 1.0 + uCollapse * 1.6;
  return q + vec3(uOffset, 0.0);
}

void main(){
  vec2 uv = position.xy + 0.5;
  float e = 0.0015;
  vec3 p0 = evalP(uv);
  vec3 px = evalP(uv + vec2(e, 0.0));
  vec3 py = evalP(uv + vec2(0.0, e));
  vT = normalize(px - p0 + 1e-6);
  vN = normalize(cross(px - p0, py - p0) + 1e-6);
  vUv = uv;
  vec4 w = modelMatrix * vec4(p0, 1.0);
  vW = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`

const FRAG = /* glsl */ `
uniform float uTime, uMix, uCollapse;
varying vec3 vW;
varying vec3 vN;
varying vec3 vT;
varying vec2 vUv;
${STUDIO}
void main(){
  vec3 N = normalize(vN);
  float inner = 0.0;
  if (!gl_FrontFacing) { N = -N; inner = 1.0; }
  vec3 V = normalize(cameraPosition - vW);
  float film = 260.0 + 300.0 * sin(vUv.x * 12.566 + uTime * 0.12) * sin(vUv.y * 6.283) + 200.0 * uMix * (1.0 - uMix) * 4.0;
  vec3 col = chromeShade(N, V, vT, 0.05 + 0.08 * inner, 0.25, 0.55, film);
  col *= mix(1.0, 0.42, inner);
  float stripe = smoothstep(0.985, 1.0, sin(vUv.y * 6.283 * 24.0) * 0.5 + 0.5);
  col += vec3(0.25, 0.27, 0.32) * stripe * (1.0 - inner) * 0.6;
  col += vec3(4.0) * uCollapse * uCollapse;
  gl_FragColor = vec4(col, 1.0);
}
`

const BG_VERT = /* glsl */ `
varying vec2 vUv;
void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.999, 1.0); }
`
const BG_FRAG = /* glsl */ `
uniform float uAspect, uTime, uDensity, uRadius, uFade;
uniform vec2 uCenter;
varying vec2 vUv;
float rule(float d, float w){ float fw = fwidth(d) * 1.2; return 1.0 - smoothstep(w, w + fw, abs(d)); }
void main(){
  vec2 p = (vUv - 0.5) * vec2(uAspect, 1.0) * 2.0;
  vec2 q = p - uCenter;
  float r2 = dot(q, q);
  q *= 1.0 + uRadius * uRadius / (r2 + 0.04) * 0.55;
  float y = q.y * uDensity + uTime * 0.03;
  float l = rule(abs(fract(y + 0.5) - 0.5) / uDensity, 0.0007);
  float shade = 0.05 + 0.07 * smoothstep(2.2, 0.0, length(p - uCenter));
  vec3 c = vec3(0.006, 0.006, 0.008) + vec3(0.85, 0.88, 1.0) * l * shade * uFade;
  gl_FragColor = vec4(c, 1.0);
}
`

export class Beyond {
  scene = new Scene()
  camera = new PerspectiveCamera(35, 1, 0.1, 100)
  mat: ShaderMaterial
  bg: ShaderMaterial
  prog = 0
  modeA = 0
  modeB = 0
  mix = 1
  xw = 0
  yw = 0
  targetXW = 0.4
  targetYW = 0.2
  energy = 0
  aspect = 1
  onMode: (i: number) => void = () => {}

  constructor(mobile: boolean) {
    this.scene.background = new Color(0x050507)
    this.bg = new ShaderMaterial({
      vertexShader: BG_VERT,
      fragmentShader: BG_FRAG,
      depthWrite: false,
      depthTest: false,
      uniforms: {
        uAspect: { value: 1 },
        uTime: { value: 0 },
        uDensity: { value: 14 },
        uRadius: { value: 0.6 },
        uFade: { value: 1 },
        uCenter: { value: new Vector2() },
      },
    })
    const bgm = new Mesh(new PlaneGeometry(2, 2), this.bg)
    bgm.frustumCulled = false
    bgm.renderOrder = -1
    this.scene.add(bgm)
    this.mat = new ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: FRAG,
      side: DoubleSide,
      uniforms: {
        uTime: { value: 0 },
        uMix: { value: 1 },
        uModeA: { value: 0 },
        uModeB: { value: 0 },
        uXW: { value: 0 },
        uYW: { value: 0 },
        uZW: { value: 0 },
        uScale: { value: 1 },
        uCollapse: { value: 0 },
        uFold: { value: 0.3 },
        uOffset: { value: new Vector2() },
      },
    })
    const m = new Mesh(new PlaneGeometry(1, 1, mobile ? 260 : 440, mobile ? 130 : 220), this.mat)
    m.frustumCulled = false
    this.scene.add(m)
    this.camera.position.set(0, 0, 8)
  }

  resize(w: number, h: number) {
    this.aspect = w / h
    this.camera.aspect = this.aspect
    this.camera.fov = this.aspect < 0.85 ? 55 : 35
    this.camera.updateProjectionMatrix()
    this.bg.uniforms.uAspect.value = this.aspect
  }

  drag(dx: number, dy: number) {
    this.targetXW += dx * 0.006
    this.targetYW += dy * 0.006
    this.energy = Math.min(1, this.energy + Math.hypot(dx, dy) * 0.004)
  }

  nextMode() {
    if (this.mix < 1) this.modeA = this.modeB
    this.modeB = (this.modeB + 1) % FORMS.length
    this.mix = 0
    this.onMode(this.modeB)
  }

  update(dt: number, time: number) {
    const u = this.mat.uniforms
    const p = this.prog
    this.mix = Math.min(1, this.mix + dt / 1.8)
    if (this.mix >= 1) this.modeA = this.modeB
    this.xw = damp(this.xw, this.targetXW, 4, dt)
    this.yw = damp(this.yw, this.targetYW, 4, dt)
    this.energy = damp(this.energy, 0, 1.5, dt)

    const portrait = this.aspect < 0.85
    const e1 = easeInOut(smoothstep(0, 0.18, p))
    const e2 = easeInOut(smoothstep(0.7, 0.88, p))
    const collapse = easeInOut(smoothstep(0.88, 0.97, p))
    let scale = lerp(0.6, 1.05, e1) + 0.22 * smoothstep(0.18, 0.6, p) - 0.6 * e2
    let ox = portrait ? 0 : lerp(lerp(1.9, 0.35, e1), 2.45, e2)
    let oy = portrait ? lerp(lerp(0.6, 0.2, e1), 1.1, e2) : lerp(0, 0.75, e2)
    scale *= portrait ? 0.8 : 1
    ox = lerp(ox, 0, collapse)
    oy = lerp(oy, 0, collapse)

    u.uTime.value = time
    u.uMix.value = easeInOut(this.mix)
    u.uModeA.value = this.modeA
    u.uModeB.value = this.modeB
    u.uXW.value = this.xw + time * 0.05
    u.uYW.value = this.yw
    u.uZW.value = time * 0.08
    u.uScale.value = scale
    u.uCollapse.value = collapse
    u.uFold.value = 0.32 + 0.22 * Math.sin(time * 0.19) + this.energy * 0.5
    u.uOffset.value.set(ox, oy)

    const b = this.bg.uniforms
    b.uTime.value = time
    b.uDensity.value = lerp(9, 26, smoothstep(0.1, 0.75, p))
    const halfH = 8 * Math.tan((this.camera.fov * Math.PI) / 360)
    b.uCenter.value.set((ox / halfH), oy / halfH)
    b.uRadius.value = clamp(scale * 0.55, 0, 1) * (1 - collapse)
    b.uFade.value = 1 - collapse
    this.camera.position.set(Math.sin(time * 0.05) * 0.15, Math.cos(time * 0.04) * 0.1, 8)
    this.camera.lookAt(0, 0, 0)
  }
}
