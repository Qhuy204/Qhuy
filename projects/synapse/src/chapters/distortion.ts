import { CanvasTexture, LinearFilter, Mesh, OrthographicCamera, PlaneGeometry, Scene, ShaderMaterial, Vector2, Vector4 } from 'three'
import { FULLSCREEN_VERT, STUDIO } from '../gl/chunks'
import { damp } from '../util'

const FRAG = /* glsl */ `
uniform sampler2D tText1;
uniform sampler2D tText2;
uniform float uTime, uProg, uIntro, uAspect, uLensAmt, uExit;
uniform vec2 uLens;
uniform vec4 uTextRect;
varying vec2 vUv;
${STUDIO}

float rule(float d, float w){
  float fw = fwidth(d) * 1.2;
  return 1.0 - smoothstep(w, w + fw, abs(d));
}
float textAt(sampler2D t, vec2 p){
  vec2 q = (p - uTextRect.xy) / uTextRect.zw + 0.5;
  if (q.x < 0.0 || q.y < 0.0 || q.x > 1.0 || q.y > 1.0) return 0.0;
  return texture(t, q).r;
}
float texts(vec2 p){
  float m = smoothstep(0.42, 0.58, uProg);
  return mix(textAt(tText1, p), textAt(tText2, p), m);
}

vec3 composition(vec2 p, float withText){
  p.x += uTime * 0.008;
  vec3 c = vec3(0.009, 0.009, 0.011);
  float ax = abs(fract(p.x * 6.0 + 0.5) - 0.5) / 6.0;
  c += 0.16 * rule(ax, 0.0006);
  float bx = abs(fract(p.x * 2.0 + 0.5) - 0.5) / 2.0;
  c += 0.5 * rule(bx, 0.0011);
  c += 0.75 * rule(p.y + 0.62, 0.0012);
  c += 0.75 * rule(p.y - 0.71, 0.0012);
  c += 0.25 * rule(p.y + 0.66, 0.0006);
  vec2 ac = p - vec2(0.95, -0.35);
  float ar = length(ac);
  c += 0.85 * rule(ar - 0.42, 0.0012);
  c += 0.85 * rule(ar - 0.66, 0.0009);
  c += 0.85 * rule(ar - 0.685, 0.0009);
  c += 0.4 * rule(ar - 1.05, 0.0008);
  vec2 dg = normalize(vec2(1.0, 1.0));
  c += 0.45 * rule(dot(p - vec2(-1.6, -1.0), vec2(-dg.y, dg.x)), 0.0009);
  float bar = step(1.05, p.x) * step(p.x, 1.2) * step(p.y, 0.3);
  c = mix(c, vec3(0.92), bar);
  float band = step(-0.95, p.y) * step(p.y, -0.8) * step(-2.5, p.x) * step(p.x, -0.4);
  c = mix(c, vec3(0.0), band * 0.85);
  c = mix(c, vec3(1.05), texts(p) * withText);
  return c;
}

float field(vec2 p){
  float t = uTime * 0.15;
  float s1 = smoothstep(0.0, 0.3, uProg);
  float s2 = smoothstep(0.25, 0.55, uProg);
  float s3 = smoothstep(0.5, 0.8, uProg) + uExit * 1.5;
  vec2 c1 = vec2(0.35 * sin(t * 0.7), 0.08 * cos(t));
  float h = (0.18 + 0.5 * s1) * exp(-dot(p - c1, p - c1) * 0.9);
  h += s2 * 0.05 * sin(p.x * 5.0 + p.y * 2.5 + t * 2.0);
  h += s2 * 0.035 * sin(p.y * 7.0 - p.x * 1.5 - t * 1.4);
  h += s3 * 0.32 * sin(p.y * 2.1 - p.x * 1.3 + t) * exp(-p.x * p.x * 0.25);
  return h;
}

void main(){
  vec2 p = (vUv - 0.5) * vec2(uAspect, 1.0) * 2.0;
  vec2 dl = p - uLens;
  float r2 = dot(dl, dl);
  vec2 lensOff = -dl / (r2 + 0.015) * 0.02 * uLensAmt * smoothstep(0.7, 0.0, sqrt(r2));

  float e = 0.003;
  float h0 = field(p);
  vec2 g = vec2(field(p + vec2(e, 0.0)) - h0, field(p + vec2(0.0, e)) - h0) / e;

  float s1 = smoothstep(0.02, 0.28, uProg);
  float s3 = smoothstep(0.5, 0.8, uProg);
  float s4 = smoothstep(0.78, 1.0, uProg);
  vec2 rc = vec2(-0.1 + 0.25 * sin(uTime * 0.05), 0.0);
  vec2 rad = mix(vec2(uAspect * 1.4, 1.4), vec2(min(uAspect * 0.78, 1.45), 0.82 + 0.1 * s3), s1);
  vec2 rq = (p - rc) / rad;
  float wob = 0.04 * sin(atan(rq.y, rq.x) * 3.0 + uTime * 0.3) * s1;
  float sd = length(rq) - 1.0 - wob;
  float fw = fwidth(sd);
  float inside = 1.0 - smoothstep(-fw, fw, sd);
  inside = max(inside, 1.0 - s1);

  float ior = 0.18 + 0.55 * s3 + uExit * 0.8;
  vec2 mag = (p - rc) * (0.07 * s1);
  vec2 off = -g * ior * 0.12 - mag;
  vec2 pr = p + lensOff;
  vec3 refr;
  float wt = 1.0 - s4;
  refr.r = composition(pr + off * 1.0, wt).r;
  refr.g = composition(pr + off * 1.035, wt).g;
  refr.b = composition(pr + off * 1.07, wt).b;
  vec3 N = normalize(vec3(-g * 0.6, 1.0));
  vec3 V = normalize(vec3(-p * 0.18, 1.0));
  vec3 R = reflect(-V, N);
  float fres = 0.04 + 0.96 * pow(1.0 - clamp(dot(N, V), 0.0, 1.0), 5.0);
  vec3 spec = studioEnv(R, 0.06) * fres * 0.5;
  vec3 glass = refr * vec3(0.96, 0.97, 1.0) + spec;

  vec3 mirror = studioEnv(R, 0.02) * vec3(0.9, 0.91, 0.94);
  glass = mix(mirror, glass, smoothstep(0.0, 1.0, uIntro));

  vec3 outside = composition(pr, 1.0) * 0.55;
  vec3 col = mix(outside, glass, inside);
  float rim = exp(-abs(sd) * 140.0) * s1 * (1.0 - s4 * 0.5);
  col += vec3(0.75, 0.78, 0.85) * rim;
  col = mix(col, vec3(1.08), textAt(tText2, p + lensOff * 0.5) * s4);
  gl_FragColor = vec4(col, 1.0);
}
`

function makeTextTexture(lines: string[]) {
  const cv = document.createElement('canvas')
  cv.width = 2048
  cv.height = 1024
  const ctx = cv.getContext('2d')!
  ctx.fillStyle = '#000'
  ctx.fillRect(0, 0, cv.width, cv.height)
  ctx.fillStyle = '#fff'
  ctx.textBaseline = 'alphabetic'
  let size = 220
  ctx.font = `800 ${size}px Syne`
  const widest = Math.max(...lines.map((l) => ctx.measureText(l).width))
  size = Math.min(size, (size * 1900) / widest, 900 / (lines.length * 0.92))
  ctx.font = `800 ${size}px Syne`
  const lh = size * 0.92
  const top = (cv.height - lh * lines.length) / 2 + size * 0.78
  lines.forEach((l, i) => ctx.fillText(l, 64, top + i * lh))
  const tex = new CanvasTexture(cv)
  tex.minFilter = LinearFilter
  tex.generateMipmaps = false
  return tex
}

export class Distortion {
  scene = new Scene()
  camera = new OrthographicCamera(-1, 1, 1, -1, 0, 1)
  mat: ShaderMaterial
  prog = 0
  intro = 1
  exit = 0
  lensTarget = new Vector2(0, 0)
  lensAmt = 0
  private moved = 0
  aspect = 1

  constructor() {
    this.mat = new ShaderMaterial({
      vertexShader: FULLSCREEN_VERT,
      fragmentShader: FRAG,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        tText1: { value: null },
        tText2: { value: null },
        uTime: { value: 0 },
        uProg: { value: 0 },
        uIntro: { value: 1 },
        uExit: { value: 0 },
        uAspect: { value: 1 },
        uLens: { value: new Vector2(0, 0) },
        uLensAmt: { value: 0 },
        uTextRect: { value: new Vector4(-0.2, 0.05, 3, 1.5) },
      },
    })
    const q = new Mesh(new PlaneGeometry(2, 2), this.mat)
    q.frustumCulled = false
    this.scene.add(q)
  }

  async buildText() {
    await document.fonts.load('800 200px Syne')
    this.mat.uniforms.tText1.value = makeTextTexture(['PERCEPTION', 'IS A', 'CONSTRUCTION.'])
    this.mat.uniforms.tText2.value = makeTextTexture(['WE DESIGN WHAT', 'EXISTS BETWEEN', 'THE REAL AND', 'THE POSSIBLE.'])
  }

  resize(w: number, h: number) {
    this.aspect = w / h
    this.mat.uniforms.uAspect.value = this.aspect
    const tw = Math.min(2.9, this.aspect * 2 * 0.88)
    const cx = this.aspect > 1 ? -this.aspect + tw / 2 + 0.16 * this.aspect : 0
    this.mat.uniforms.uTextRect.value.set(cx, 0.08, tw, tw / 2)
  }

  pointer(ndcX: number, ndcY: number) {
    this.lensTarget.set(ndcX * this.aspect, ndcY)
    this.moved = 1
  }

  update(dt: number, time: number) {
    const u = this.mat.uniforms
    u.uTime.value = time
    u.uProg.value = this.prog
    u.uIntro.value = this.intro
    u.uExit.value = this.exit
    u.uLens.value.x = damp(u.uLens.value.x, this.lensTarget.x, 7, dt)
    u.uLens.value.y = damp(u.uLens.value.y, this.lensTarget.y, 7, dt)
    this.moved = damp(this.moved, 0, 0.6, dt)
    this.lensAmt = damp(this.lensAmt, 0.35 + 0.65 * this.moved, 4, dt)
    u.uLensAmt.value = this.lensAmt
  }
}
