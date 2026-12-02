import { Color, DoubleSide, Mesh, PerspectiveCamera, PlaneGeometry, Scene, ShaderMaterial, Vector2, Vector3 } from 'three'
import { NOISE, STUDIO } from '../gl/chunks'
import { clamp, easeInOut, easeOut, smoothstep } from '../util'

const VERT = /* glsl */ `
uniform float uTime, uFlatten, uUnfold, uPortrait, uSpring;
uniform vec2 uPtr, uPtrVel, uFlatSize;
varying vec3 vW;
varying vec3 vN;
varying vec3 vT;
varying vec2 vUv;
varying float vCav;
${NOISE}

vec3 surf(vec2 uv){
  float t = uTime;
  float n1 = snoise(vec3(uv * vec2(0.8, 1.1), t * 0.06));
  float n2 = snoise(vec3(uv * vec2(1.7, 2.1) + 4.0, t * 0.09));
  float L = 3.7;
  float hw = 1.25 * (1.0 + 0.12 * n2);
  float ang = (uv.x * 1.7 + 0.7 * sin(t * 0.11 + uv.x * 1.4) + n1 * 0.35) * uUnfold;
  float r = uv.y * hw;
  vec3 p = vec3(uv.x * L, r * cos(ang), r * sin(ang));
  p.z += 0.55 * sin(uv.x * 2.4 - t * 0.15) * (0.55 + 0.45 * uv.y) * uUnfold;
  p.y += 0.32 * sin(uv.x * 1.6 + t * 0.08) * uUnfold;
  p += vec3(0.06 * n2, 0.1 * n1, 0.18 * n2 * n1) * uUnfold;
  float c = cos(uPortrait * 1.5708), s = sin(uPortrait * 1.5708);
  p.xy = mat2(c, s, -s, c) * p.xy;
  p.xy *= mix(1.0, 0.82, uPortrait);

  vec2 d = p.xy - uPtr;
  float g = exp(-dot(d, d) * 0.55);
  p.z += g * uSpring * 2.4;
  p.xy -= d * g * uSpring * 0.28;
  p.xy += uPtrVel * g * 0.4;
  p.z -= dot(uPtrVel, normalize(d + 1e-4)) * g * 0.25;

  vec3 flatP = vec3(uv * uFlatSize, 0.0);
  return mix(p, flatP, uFlatten);
}

void main(){
  vec2 uv = position.xy;
  float e = 0.0035;
  vec3 p0 = surf(uv);
  vec3 px = surf(uv + vec2(e, 0.0));
  vec3 py = surf(uv + vec2(0.0, e));
  vT = normalize(px - p0);
  vN = normalize(cross(px - p0, py - p0));
  vUv = uv;
  vCav = snoise(vec3(uv * vec2(1.25, 2.3) + vec2(0.0, uTime * 0.035), uTime * 0.03 + 7.0));
  vec4 w = modelMatrix * vec4(p0, 1.0);
  vW = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`

const FRAG = /* glsl */ `
uniform float uTime, uFlatten, uCavity;
varying vec3 vW;
varying vec3 vN;
varying vec3 vT;
varying vec2 vUv;
varying float vCav;
${STUDIO}

void main(){
  float th = mix(0.58, 2.0, max(uFlatten, 1.0 - uCavity));
  if (vCav > th) discard;
  vec3 N = normalize(vN);
  if (!gl_FrontFacing) N = -N;
  vec3 V = normalize(cameraPosition - vW);
  float rough = 0.04 + 0.22 * smoothstep(0.2, 0.9, sin(vUv.x * 3.1 + vUv.y * 5.0 + uTime * 0.05) * 0.5 + 0.5);
  rough = mix(rough, 0.02, uFlatten);
  float film = 320.0 + 230.0 * sin(vUv.x * 2.2 - vUv.y * 1.3 + uTime * 0.07) + 120.0 * vCav;
  vec3 col = chromeShade(N, V, normalize(vT), rough, 0.35, 0.42, film);
  float rim = smoothstep(th - 0.07, th, vCav);
  col += vec3(2.2, 2.25, 2.4) * rim * (1.0 - uFlatten);
  float edge = smoothstep(0.92, 1.0, max(abs(vUv.x), abs(vUv.y)));
  col *= 1.0 - edge * 0.85 * (1.0 - uFlatten);
  gl_FragColor = vec4(col, 1.0);
}
`

export class Perception {
  scene = new Scene()
  camera = new PerspectiveCamera(30, 1, 0.1, 100)
  mat: ShaderMaterial
  spring = { x: 0, v: 0 }
  press = false
  ptrNdc = new Vector2(0, 0)
  ptrWorld = new Vector2(0, 0)
  ptrVel = new Vector2(0, 0)
  private last = new Vector2(0, 0)
  intro = 0
  flatten = 0
  intensity = 0
  portrait = 0
  scroll = 0
  private tmp = new Vector3()

  constructor(mobile: boolean) {
    this.scene.background = new Color(0x050507)
    const geo = new PlaneGeometry(2, 2, mobile ? 220 : 380, mobile ? 140 : 230)
    this.mat = new ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: FRAG,
      side: DoubleSide,
      uniforms: {
        uTime: { value: 0 },
        uFlatten: { value: 0 },
        uUnfold: { value: 0.2 },
        uPortrait: { value: 0 },
        uSpring: { value: 0 },
        uCavity: { value: 1 },
        uPtr: { value: new Vector2(99, 99) },
        uPtrVel: { value: new Vector2() },
        uFlatSize: { value: new Vector2(4, 2.5) },
      },
    })
    const mesh = new Mesh(geo, this.mat)
    mesh.frustumCulled = false
    this.scene.add(mesh)
    this.camera.position.set(0, 0, 9)
  }

  resize(w: number, h: number) {
    this.camera.aspect = w / h
    this.portrait = w / h < 0.85 ? 1 : 0
    this.camera.fov = this.portrait ? 42 : 30
    this.camera.updateProjectionMatrix()
    const halfH = 9 * Math.tan((this.camera.fov * Math.PI) / 360)
    this.mat.uniforms.uFlatSize.value.set(halfH * this.camera.aspect * 1.25, halfH * 1.25)
    this.mat.uniforms.uPortrait.value = this.portrait
  }

  update(dt: number, time: number) {
    const u = this.mat.uniforms
    u.uTime.value = time
    u.uFlatten.value = this.flatten
    const unfold = 0.15 + 0.85 * easeInOut(this.intro)
    u.uUnfold.value = unfold
    u.uCavity.value = smoothstep(0.55, 1, this.intro)

    const cam = this.camera
    const lateral = (1 - easeOut(this.intro)) * -1.6
    cam.position.set(lateral + Math.sin(time * 0.05) * 0.35 - this.scroll * 0.6, Math.sin(time * 0.037) * 0.2 + this.scroll * 0.4, 9 - this.scroll * 1.4)
    cam.lookAt(lateral * 0.35, 0, 0)
    cam.updateMatrixWorld()

    // pointer ray onto z=0
    this.tmp.set(this.ptrNdc.x, this.ptrNdc.y, 0.5).unproject(cam).sub(cam.position).normalize()
    const k = -cam.position.z / this.tmp.z
    const wx = cam.position.x + this.tmp.x * k
    const wy = cam.position.y + this.tmp.y * k
    const vx = (wx - this.last.x) / Math.max(dt, 1e-3)
    const vy = (wy - this.last.y) / Math.max(dt, 1e-3)
    this.last.set(wx, wy)
    const a = 1 - Math.exp(-dt * 6)
    this.ptrVel.x += (clamp(vx * 0.08, -1.2, 1.2) - this.ptrVel.x) * a
    this.ptrVel.y += (clamp(vy * 0.08, -1.2, 1.2) - this.ptrVel.y) * a
    this.ptrWorld.lerp(new Vector2(wx, wy), 1 - Math.exp(-dt * 10))
    u.uPtr.value.copy(this.ptrWorld)
    u.uPtrVel.value.copy(this.ptrVel)

    // damped elastic response: firm pull while held, underdamped on release
    const s = this.spring
    const target = this.press ? 1 : 0
    const kk = this.press ? 26 : 70
    const cc = this.press ? 9 : 3.2
    const steps = Math.ceil(dt / 0.008)
    const h = dt / steps
    for (let i = 0; i < steps; i++) {
      s.v += (kk * (target - s.x) - cc * s.v) * h
      s.x += s.v * h
    }
    u.uSpring.value = s.x
    this.intensity = Math.min(1, Math.abs(s.v) * 0.12 + this.ptrVel.length() * 0.35 + Math.abs(s.x) * 0.3)
  }
}
