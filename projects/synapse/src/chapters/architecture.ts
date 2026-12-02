import {
  BoxGeometry,
  BufferGeometry,
  CapsuleGeometry,
  Color,
  DirectionalLight,
  DoubleSide,
  Euler,
  Fog,
  Group,
  HemisphereLight,
  InstancedMesh,
  Matrix4,
  Mesh,
  MeshStandardMaterial,
  Object3D,
  PCFShadowMap,
  PerspectiveCamera,
  PlaneGeometry,
  PMREMGenerator,
  PointLight,
  Quaternion,
  Scene,
  ShaderMaterial,
  SphereGeometry,
  Vector2,
  Vector3,
  WebGLRenderer,
} from 'three'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { PANEL_FRAG, PANEL_VERT } from './panels'
import { clamp, easeInOut, lerp, smoothstep } from '../util'

export type Rect = { x: number; y: number; w: number; h: number }

// ---------------------------------------------------------------------------
// Materials
// ---------------------------------------------------------------------------

const NOISE2 = /* glsl */ `
float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vnoise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(h21(i), h21(i + vec2(1, 0)), u.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), u.x), u.y);
}
`

// Board-formed concrete: grain, mottling and formwork seams in object space so
// the pattern stays glued to each module while it moves.
function concrete(color: string, roughness = 0.88, seams = 1) {
  const m = new MeshStandardMaterial({ color, roughness, metalness: 0 })
  m.onBeforeCompile = (sh) => {
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vObjPos;\nvarying vec3 vObjN;')
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        #ifdef USE_INSTANCING
          vObjPos = (instanceMatrix * vec4(position, 1.0)).xyz;
          vObjN = mat3(instanceMatrix) * normal;
        #else
          vObjPos = position;
          vObjN = normal;
        #endif`,
      )
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>\nvarying vec3 vObjPos;\nvarying vec3 vObjN;\n${NOISE2}`)
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
        vec3 an = abs(normalize(vObjN));
        vec2 fp = an.y > 0.6 ? vObjPos.xz : (an.x > 0.6 ? vObjPos.zy : vObjPos.xy);
        float grain = vnoise(fp * 3.1) * 0.35 + vnoise(fp * 0.45) * 0.45 + vnoise(fp * 0.08) * 0.2;
        vec2 cell = fp / vec2(2.4, 1.2);
        vec2 g = 0.5 - abs(fract(cell) - 0.5);
        vec2 fw = fwidth(cell);
        vec2 l = 1.0 - smoothstep(fw * 0.6, fw * 1.6, g);
        float fade = 1.0 - smoothstep(0.06, 0.25, max(fw.x, fw.y));
        float seam = max(l.x, l.y) * fade * ${seams.toFixed(2)};
        diffuseColor.rgb *= (0.9 + 0.13 * grain) * (1.0 - seam * 0.16);`,
      )
  }
  return m
}

// ---------------------------------------------------------------------------
// Geometry helpers
// ---------------------------------------------------------------------------

const box = (w: number, h: number, d: number, x: number, y: number, z: number) => new BoxGeometry(w, h, d).translate(x, y, z)
const merge = (g: BufferGeometry[]) => mergeGeometries(g, false)!

// A flight of solid or slab steps between two points on the walking surface.
function flight(start: Vector3, end: Vector3, width: number, steps: number, slab = 0): BufferGeometry {
  const run = new Vector3(end.x - start.x, 0, end.z - start.z)
  const len = run.length()
  const rise = end.y - start.y
  const yaw = Math.atan2(run.x, run.z)
  const tread = len / steps
  const parts: BufferGeometry[] = []
  const m = new Matrix4()
  for (let i = 0; i < steps; i++) {
    const top = start.y + (rise * (i + 1)) / steps
    const h = slab > 0 ? slab : top - start.y + 0.0001 + (slab < 0 ? -slab : 0)
    const c = start.clone().addScaledVector(run, (i + 0.5) / steps)
    const g = new BoxGeometry(width, h, tread + 0.002)
    m.makeRotationY(yaw).setPosition(c.x, top - h / 2, c.z)
    g.applyMatrix4(m)
    parts.push(g)
  }
  return merge(parts)
}

function human(mat: MeshStandardMaterial) {
  const g = new Group()
  const body = new Mesh(new CapsuleGeometry(0.22, 1.05, 4, 10), mat)
  body.position.y = 0.75
  const head = new Mesh(new SphereGeometry(0.13, 12, 10), mat)
  head.position.y = 1.62
  body.castShadow = head.castShadow = true
  g.add(body, head)
  return g
}

// ---------------------------------------------------------------------------
// Deterministic pose timeline
// ---------------------------------------------------------------------------

type Pose = { p: Vector3; q: Quaternion; s: Vector3 }
type PoseSrc = Pose | (() => Pose)
type Key = { u: number; pose: PoseSrc }

const P = (x: number, y: number, z: number, rx = 0, ry = 0, rz = 0, s = new Vector3(1, 1, 1)): Pose => ({
  p: new Vector3(x, y, z),
  q: new Quaternion().setFromEuler(new Euler(rx, ry, rz)),
  s,
})
const deg = Math.PI / 180

// Heavy mechanical easing: a small wind-up, a long ease, no overshoot.
function heavy(t: number) {
  t = clamp(t, 0, 1)
  const a = 0.12
  if (t < a) return -0.018 * Math.sin((t / a) * Math.PI)
  return easeInOut((t - a) / (1 - a))
}

class Module {
  keys: Key[] = []
  private a = { p: new Vector3(), q: new Quaternion(), s: new Vector3() }
  lastT: number[] = []
  constructor(public obj: Object3D, public pan = 0) {}
  key(u: number, pose: PoseSrc) {
    this.keys.push({ u, pose })
    return this
  }
  // returns per-segment progress so the caller can detect locks
  apply(u: number) {
    const ks = this.keys
    const res = (k: Key) => (typeof k.pose === 'function' ? k.pose() : k.pose)
    let i = 0
    while (i < ks.length - 1 && u > ks[i + 1].u) i++
    const A = res(ks[i])
    const B = res(ks[Math.min(i + 1, ks.length - 1)])
    const span = ks[Math.min(i + 1, ks.length - 1)].u - ks[i].u
    const t = span > 0 ? heavy((u - ks[i].u) / span) : u >= ks[i].u ? 1 : 0
    this.a.p.copy(A.p).lerp(B.p, t)
    this.a.q.copy(A.q).slerp(B.q, clamp(t, 0, 1))
    this.a.s.copy(A.s).lerp(B.s, clamp(t, 0, 1))
    this.obj.position.copy(this.a.p)
    this.obj.quaternion.copy(this.a.q)
    this.obj.scale.copy(this.a.s)
  }
  // segment progress for every key pair (used for motion + lock sounds)
  progress(u: number) {
    const out: number[] = []
    for (let i = 0; i < this.keys.length - 1; i++) {
      const a = this.keys[i].u
      const b = this.keys[i + 1].u
      out.push(clamp((u - a) / Math.max(1e-6, b - a), 0, 1))
    }
    return out
  }
}

// Steps that slide out of a surface one after another.
class Telescope {
  mesh: InstancedMesh
  private base: Matrix4[] = []
  private tmp = new Matrix4()
  private off = new Vector3()
  constructor(mat: MeshStandardMaterial, mats: Matrix4[], private dir: Vector3, private depth: number[]) {
    this.mesh = new InstancedMesh(new BoxGeometry(1, 1, 1), mat, mats.length)
    this.mesh.castShadow = true
    this.mesh.receiveShadow = true
    this.mesh.frustumCulled = false
    this.base = mats
    this.set(0)
  }
  set(e: number) {
    const n = this.base.length
    for (let i = 0; i < n; i++) {
      const a = i / n
      const t = heavy(clamp((e - a * 0.55) / 0.45, 0, 1))
      this.off.copy(this.dir).multiplyScalar(-(1 - t) * (this.depth[i] + 0.25))
      this.tmp.makeTranslation(this.off.x, this.off.y, this.off.z).multiply(this.base[i])
      this.mesh.setMatrixAt(i, this.tmp)
    }
    this.mesh.instanceMatrix.needsUpdate = true
    this.mesh.visible = e > 0.001
  }
}

// Instance matrices for a solid flight whose "up" is `up` and run is `runDir`.
function stairMatrices(origin: Vector3, up: Vector3, runDir: Vector3, width: number, steps: number, rise: number, tread: number) {
  const side = new Vector3().crossVectors(runDir, up).normalize()
  const basis = new Matrix4().makeBasis(side, up, runDir)
  const out: Matrix4[] = []
  const depth: number[] = []
  for (let i = 0; i < steps; i++) {
    const h = rise * (i + 1)
    const c = origin.clone().addScaledVector(up, h / 2).addScaledVector(runDir, tread * (i + 0.5))
    out.push(new Matrix4().copy(basis).scale(new Vector3(width, h, tread + 0.002)).setPosition(c))
    depth.push(h)
  }
  return { out, depth }
}

// ---------------------------------------------------------------------------
// One monument: a hollow brutalist block whose own faces are the floors,
// walls and gallery of the chapter. Nothing arrives from outside the frame.
// ---------------------------------------------------------------------------

const FINAL_D = 75
const FINAL_FOV = 30
const WALL_Z = 15
const EYE_Y = 17
export const STAGES = [0, 0.15, 0.35, 0.6, 0.8, 1]

type CamKey = { u: number; p: Vector3; t: Vector3; fov: number }

export class Architecture {
  scene = new Scene()
  camera = new PerspectiveCamera(26, 1, 1, 1600)
  panels: Mesh<PlaneGeometry, ShaderMaterial>[] = []
  u = 0
  reveal = 0
  time = 0
  w = 1
  h = 1
  motion = 0
  pointer = new Vector2()
  getRects: () => { panels: Rect[]; header: Rect | null } = () => ({ panels: [], header: null })
  onLock: (pan: number) => void = () => {}
  onResolve: () => void = () => {}
  caseIndex = -1
  caseT = 0
  lastCase = -1
  hover = [0, 0, 0]
  hoverTarget = [0, 0, 0]
  ptr = [new Vector2(0.5, 0.5), new Vector2(0.5, 0.5), new Vector2(0.5, 0.5)]

  private mods: Module[] = []
  private displays: Matrix4[] = []
  private telescopes: { t: Telescope; a: number; b: number; c: number; d: number }[] = []
  private details: { g: Group; dir: Vector3 }[] = []
  private humans: Object3D[] = []
  private camKeys: CamKey[] = []
  private key: DirectionalLight
  private fog: Fog
  private camOff = new Vector2()
  private prevProg: number[][] = []
  private lastU = -1
  private c3 = new Vector3(112, 150, 142)
  private c3t = new Vector3(10, 38, 0)
  private finalRects: { x: number; y: number; w: number; h: number }[] = []

  constructor(renderer: WebGLRenderer, mobile: boolean) {
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = PCFShadowMap
    const bg = new Color('#e6e1d7')
    this.fog = new Fog(bg, 210, 640)
    this.scene.fog = this.fog
    // gradient sky: warm horizon into a cooler, deeper zenith — the darker
    // sky is what makes the porcelain mass read as sunlit architecture
    const sky = new Mesh(
      new SphereGeometry(820, 24, 16),
      new ShaderMaterial({
        side: 1,
        depthWrite: false,
        fog: false,
        vertexShader: 'varying vec3 vW; void main(){ vW = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
        fragmentShader: `varying vec3 vW;
          void main(){
            float h = clamp(normalize(vW).y, 0.0, 1.0);
            vec3 hor = vec3(0.93, 0.905, 0.865);
            vec3 zen = vec3(0.62, 0.66, 0.72);
            vec3 c = mix(hor, zen, pow(smoothstep(0.0, 0.55, h), 0.8));
            gl_FragColor = vec4(c, 1.0);
          }`,
      }),
    )
    sky.frustumCulled = false
    sky.renderOrder = -1
    this.scene.add(sky)
    const pm = new PMREMGenerator(renderer)
    this.scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture
    this.scene.environmentIntensity = 0.26

    this.key = new DirectionalLight(0xfff2e2, 3.7)
    this.key.castShadow = true
    const sc = this.key.shadow.camera
    sc.left = -90
    sc.right = 90
    sc.top = 90
    sc.bottom = -90
    sc.near = 1
    sc.far = 420
    this.key.shadow.mapSize.set(mobile ? 1024 : 2048, mobile ? 1024 : 2048)
    this.key.shadow.bias = -0.0004
    this.key.shadow.normalBias = 0.08
    this.scene.add(this.key, this.key.target, new HemisphereLight(0xe8ecf4, 0x7a736a, 0.42))

    const M = {
      concrete: concrete('#e9e4da'),
      inner: concrete('#cfc8bc'),
      stone: concrete('#f1ede6', 0.8, 0.6),
      warm: concrete('#ddd7cc'),
      crown: concrete('#c9c1b3', 0.8, 0.6),
      graphite: new MeshStandardMaterial({ color: '#2b2c30', roughness: 0.6 }),
      alu: new MeshStandardMaterial({ color: '#c9ccd1', roughness: 0.32, metalness: 1 }),
      people: new MeshStandardMaterial({ color: '#33343a', roughness: 0.7 }),
    }
    const mesh = (g: BufferGeometry, m: MeshStandardMaterial, shadow = true) => {
      const o = new Mesh(g, m)
      o.castShadow = shadow
      o.receiveShadow = true
      return o
    }
    const addMod = (obj: Object3D, pan = 0) => {
      if (!obj.parent) this.scene.add(obj)
      const m = new Module(obj, pan)
      this.mods.push(m)
      return m
    }
    const person = (parent: Object3D, x: number, y: number, z: number, rx = 0, rz = 0, ry = 0) => {
      const p = human(M.people)
      p.position.set(x, y, z)
      p.rotation.set(rx, ry, rz)
      parent.add(p)
      this.humans.push(p)
      return p
    }

    // --- ground: an endless scored plane, darker than the building so the
    // monument pops and the horizon reads as landscape, not a tabletop ------
    const plinth = new Group()
    plinth.add(mesh(box(900, 4, 900, 0, -2, 0), concrete('#c3bcaf', 0.94, 0.5)))
    this.scene.add(plinth)

    // --- shell: front (gallery) wall, back, left, roof -------------------
    // Monument spans x -32..32, y 0..34, z -15..15. The right face is a
    // separate module (it opens like a drawbridge).
    const shell = new Group()
    this.scene.add(shell)
    const doors = [-20, 0, 20]
    const dw = 12
    const dBot = 4
    const dTop = 24
    {
      const t = 2
      const z = WALL_Z - t / 2
      const parts: BufferGeometry[] = []
      // piers between and beside the three monumental openings
      const edges = [-32, ...doors.flatMap((c) => [c - dw / 2, c + dw / 2]), 32]
      for (let i = 0; i < edges.length; i += 2) parts.push(box(edges[i + 1] - edges[i], 34, t, (edges[i] + edges[i + 1]) / 2, 17, z))
      for (const c of doors) {
        parts.push(box(dw, dBot, t, c, dBot / 2, z))
        parts.push(box(dw, 34 - dTop, t, c, (34 + dTop) / 2, z))
      }
      shell.add(mesh(merge(parts), M.concrete))
      // deep reveals give the openings thickness and a lintel shadow
      const rev: BufferGeometry[] = []
      for (const c of doors) {
        rev.push(box(dw + 1.2, 0.8, 3.2, c, dTop + 0.4, WALL_Z - 1.6))
        rev.push(box(0.6, dTop - dBot, 3.2, c - dw / 2 - 0.3, (dTop + dBot) / 2, WALL_Z - 1.6))
        rev.push(box(0.6, dTop - dBot, 3.2, c + dw / 2 + 0.3, (dTop + dBot) / 2, WALL_Z - 1.6))
      }
      shell.add(mesh(merge(rev), M.warm))
      shell.add(mesh(merge([box(2, 34, 30, -31, 17, 0), box(64, 34, 2, 0, 17, -14)]), M.concrete))
      shell.add(mesh(box(66, 2, 32, 1, 35, 0), M.concrete))
      shell.add(mesh(box(66.4, 0.6, 32.4, 1, 36.3, 0), M.warm))
      // interior floor is darker so the opened atrium reads as inside
      shell.add(mesh(box(60, 0.2, 26, 0, 0.1, 0), M.inner))
      // shutters rise out of the sills to close the openings behind the works
      const sh = new Group()
      for (const c of doors) sh.add(mesh(box(dw, dTop - dBot, 0.6, c, (dTop + dBot) / 2, WALL_Z - 0.4), M.concrete, false))
      shell.add(sh)
      addMod(sh, 0).key(0, P(0, -(dTop - dBot) - 0.5, 0)).key(0.86, P(0, -(dTop - dBot) - 0.5, 0)).key(0.97, P(0, 0, 0))
      for (const c of doors) this.displays.push(new Matrix4().compose(new Vector3(c, (dTop + dBot) / 2, WALL_Z - 1.4), new Quaternion(), new Vector3(dw, dTop - dBot, 1)))
      const fd = new Group()
      shell.add(fd)
      this.details.push({ g: fd, dir: new Vector3(0, 0, -1) })
      for (const x of [-30, 30]) fd.add(mesh(box(1.6, 2.8, 0.12, x * 0.97, 1.4, WALL_Z + 0.06), M.graphite, false))
      person(shell, -1.5, dBot, WALL_Z - 1)
      person(shell, 18.6, dBot, WALL_Z - 0.6)
    }

    // --- entrance terrace stair across the front ------------------------
    {
      const st = new Group()
      st.add(mesh(flight(new Vector3(0, 0, WALL_Z + 9.8), new Vector3(0, dBot, WALL_Z + 0.2), 62, 16), M.stone))
      person(st, -10, 1.5, WALL_Z + 6)
      addMod(st, 0).key(0, P(0, 0, 0)).key(0.64, P(0, 0, 0)).key(0.74, P(0, -dBot - 0.6, 0))
    }

    // --- roof tower: gives the block its silhouette ---------------------
    {
      const tw = new Group()
      tw.add(mesh(box(9, 22, 9, -22, 47, -7), M.warm))
      const td = new Group()
      tw.add(td)
      for (let i = 0; i < 3; i++) td.add(mesh(box(0.8, 6, 0.12, -24 + i * 2, 49, -2.44), M.graphite, false))
      td.add(mesh(box(1.6, 2.8, 0.12, -22, 37.6 + 1.4, -2.44), M.graphite, false))
      shell.add(tw)
      addMod(tw, -0.6).key(0, P(0, 0, 0)).key(0.62, P(0, 0, 0)).key(0.72, P(0, -22.2, 0))
      person(shell, -14, 36.6, -4)
    }

    // --- right face: a wall that falls open and becomes a floor ---------
    const hingeR = new Vector3(32, 0, 0)
    const R = new Group()
    {
      const parts = [box(2, 34, 30, -1, 17, 0)]
      // opening (becomes a hole in the new floor)
      R.add(mesh(merge(parts), M.concrete))
      const rd = new Group()
      R.add(rd)
      this.details.push({ g: rd, dir: new Vector3(-1, 0, 0) })
      for (let i = 0; i < 4; i++) rd.add(mesh(box(0.12, 9, 1.2, 0.06, 15, -11 + i * 7.3), M.graphite, false))
      rd.add(mesh(box(0.12, 2.8, 1.6, 0.06, 1.4, 10), M.graphite, false))
      rd.add(mesh(box(0.12, 12, 8, -2.06, 8, -8), M.graphite, false))
    }
    R.position.copy(hingeR)
    this.scene.add(R)
    const floorQ = new Quaternion().setFromEuler(new Euler(0, 0, -90 * deg))
    addMod(R, 0.7)
      .key(0, { p: hingeR.clone(), q: new Quaternion(), s: new Vector3(1, 1, 1) })
      .key(0.17, { p: hingeR.clone(), q: new Quaternion(), s: new Vector3(1, 1, 1) })
      .key(0.28, { p: hingeR.clone(), q: floorQ, s: new Vector3(1, 1, 1) })
      .key(0.62, { p: hingeR.clone(), q: floorQ, s: new Vector3(1, 1, 1) })
      .key(0.72, { p: hingeR.clone(), q: new Quaternion(), s: new Vector3(1, 1, 1) })
    {
      // things that live on R's inner face, authored in the "floor" pose
      const asFloor = new Matrix4().compose(hingeR, floorQ, new Vector3(1, 1, 1))
      const inv = asFloor.clone().invert()
      const { out, depth } = stairMatrices(new Vector3(40, 2, 6), new Vector3(0, 1, 0), new Vector3(1, 0, 0), 6, 20, 0.3, 0.5)
      const t = new Telescope(M.stone, out.map((m) => inv.clone().multiply(m)), new Vector3(-1, 0, 0), depth)
      R.add(t.mesh)
      this.telescopes.push({ t, a: 0.27, b: 0.34, c: 0.6, d: 0.625 })
      const pl = new Group()
      pl.add(mesh(box(8, 6, 8, 54, 5, 6), M.warm))
      pl.add(mesh(merge([box(0.8, 6, 0.8, 52.4, 11, 6), box(0.8, 6, 0.8, 55.6, 11, 6), box(4, 0.8, 0.8, 54, 14.4, 6)]), M.concrete))
      pl.applyMatrix4(inv)
      R.add(pl)
      const p = person(R, 0, 0, 0)
      p.position.set(46, 8 - 3.2, 6).applyMatrix4(inv)
      p.quaternion.copy(floorQ.clone().invert())
    }

    // --- interior: stairs that obey other gravities ---------------------
    this.inner = new PointLight(0xfff0dc, 0, 80, 0)
    this.inner.position.set(8, 22, 2)
    this.scene.add(this.inner)
    {
      const a = stairMatrices(new Vector3(-6, 6, -13), new Vector3(0, 0, 1), new Vector3(1, 0, 0), 5, 22, 0.3, 0.55)
      const t1 = new Telescope(M.stone, a.out, new Vector3(0, 0, 1), a.depth)
      shell.add(t1.mesh)
      this.telescopes.push({ t: t1, a: 0.25, b: 0.33, c: 0.6, d: 0.63 })
      person(shell, 2, 6, -13 + 4.5, 90 * deg)
      const b = stairMatrices(new Vector3(20, 34, -2), new Vector3(0, -1, 0), new Vector3(-1, 0, 0), 4, 18, 0.3, 0.55)
      const t2 = new Telescope(M.stone, b.out, new Vector3(0, -1, 0), b.depth)
      shell.add(t2.mesh)
      this.telescopes.push({ t: t2, a: 0.28, b: 0.35, c: 0.6, d: 0.63 })
      person(shell, 14, 34 - 0.3 * 11, -2, Math.PI)
    }

    // --- crown: an impossible loop of stairs on the roof ----------------
    const crown = new Group()
    shell.add(crown)
    {
      const base = 36.6
      const r = 3
      const lt = [base + 0.3, base + 3.3, base + 6.3, base + 9.3]
      const cx = 10
      const half = 9.5
      const C = [new Vector3(cx + half, 0, -half), new Vector3(cx - half, 0, -half), new Vector3(cx - half, 0, half), new Vector3(cx + half, 0, half)]
      C.forEach((c, i) => crown.add(mesh(box(r, lt[i] - base, r, c.x, base + (lt[i] - base) / 2, c.z), M.crown)))
      const e = r / 2
      const fl: [Vector3, Vector3][] = [
        [new Vector3(C[0].x - e, lt[0], C[0].z), new Vector3(C[1].x + e, lt[1], C[1].z)],
        [new Vector3(C[1].x, lt[1], C[1].z + e), new Vector3(C[2].x, lt[2], C[2].z - e)],
        [new Vector3(C[2].x + e, lt[2], C[2].z), new Vector3(C[3].x - e, lt[3], C[3].z)],
      ]
      fl.forEach(([a, b]) => crown.add(mesh(flight(a, b, r, 12, 0.6), M.crown)))
      person(crown, cx, lt[2] + 1.6, half, 0, 0, 90 * deg)
      // flight 4 really ends in front of the first landing, on the hero
      // camera's ray, so from that viewpoint the loop closes.
      const startTop = new Vector3(C[0].x, lt[0], C[0].z + e)
      const ray = this.c3.clone().sub(startTop).normalize()
      const k = (lt[3] + 3 - startTop.y) / ray.y
      const ePrime = startTop.clone().addScaledVector(ray, k)
      const f4a = new Vector3(C[3].x, lt[3], C[3].z - e)
      const g = new Group()
      g.add(mesh(flight(f4a, ePrime, r, 12, 0.6).translate(-f4a.x, -f4a.y, -f4a.z), M.crown, false))
      g.position.copy(f4a)
      crown.add(g)
      this.flight4 = g
      const dir = ePrime.clone().sub(f4a)
      const axis = new Vector3(-dir.z, 0, dir.x).normalize()
      const up = new Quaternion().setFromAxisAngle(axis, -84 * deg)
      const m = new Module(g, 0.4)
      const id = new Quaternion()
      m.key(0, { p: f4a.clone(), q: up, s: new Vector3(1, 1, 1) })
        .key(0.43, { p: f4a.clone(), q: up, s: new Vector3(1, 1, 1) })
        .key(0.5, { p: f4a.clone(), q: id, s: new Vector3(1, 1, 1) })
        .key(0.6, { p: f4a.clone(), q: id, s: new Vector3(1, 1, 1) })
        .key(0.64, { p: f4a.clone(), q: up, s: new Vector3(1, 1, 1) })
      this.mods.push(m)
    }
    addMod(crown, 0.3).key(0, P(0, 0, 0)).key(0.63, P(0, 0, 0)).key(0.72, P(0, -12.5, 0))

    // --- displays live in the three openings ----------------------------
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
      const m = new Mesh(new PlaneGeometry(1, 1, 24, 16), mat)
      m.frustumCulled = false
      m.matrixAutoUpdate = false
      this.panels.push(m)
      this.scene.add(m)
    }
    this.prevProg = this.mods.map((m) => m.progress(0))

    const front = new Vector3(0, EYE_Y, WALL_Z)
    this.camKeys = [
      { u: 0, p: new Vector3(88, 24, 132), t: new Vector3(0, 25, 0), fov: 27 },
      { u: 0.15, p: new Vector3(118, 30, 108), t: new Vector3(8, 23, 0), fov: 26 },
      { u: 0.3, p: new Vector3(138, 58, 92), t: new Vector3(22, 14, 0), fov: 27 },
      { u: 0.36, p: new Vector3(126, 108, 124), t: new Vector3(12, 30, 0), fov: 20 },
      { u: 0.46, p: this.c3.clone(), t: this.c3t.clone(), fov: 13 },
      { u: 0.61, p: this.c3.clone(), t: this.c3t.clone(), fov: 13 },
      { u: 0.71, p: new Vector3(70, 50, 172), t: new Vector3(2, 18, 6), fov: 25 },
      { u: 0.8, p: new Vector3(0, EYE_Y + 4, WALL_Z + 125), t: front.clone(), fov: FINAL_FOV },
      { u: 1, p: new Vector3(0, EYE_Y, WALL_Z + FINAL_D), t: front.clone(), fov: FINAL_FOV },
    ]
  }

  private flight4!: Group
  private inner!: PointLight

  resize(w: number, h: number) {
    this.w = w
    this.h = h
    this.camera.aspect = w / h
    this.camera.updateProjectionMatrix()
  }

  private fovFor(fov: number) {
    const a = this.camera.aspect
    if (a >= 1.2) return fov
    const t = Math.tan((fov * Math.PI) / 360) * (1.2 / a) * (a < 0.8 ? 0.82 : 1)
    return (Math.atan(t) * 360) / Math.PI
  }

  // world-space rects of the DOM panels on the gallery wall plane
  private rectsWorld() {
    const fov = this.fovFor(FINAL_FOV)
    const halfH = FINAL_D * Math.tan((fov * Math.PI) / 360)
    const px = (2 * halfH) / this.h
    const { panels } = this.getRects()
    const P0 = panels.length === 3 ? panels : [0, 1, 2].map((i) => ({ x: this.w * (0.06 + i * 0.29), y: this.h * 0.3, w: this.w * 0.26, h: this.h * 0.56 }))
    return P0.map((r) => ({ x: (r.x + r.w / 2 - this.w / 2) * px, y: EYE_Y - (r.y + r.h / 2 - this.h / 2) * px, w: r.w * px, h: r.h * px }))
  }

  update(dt: number, time: number) {
    this.time = time
    const u = clamp(this.u, 0, 1)
    this.finalRects = this.rectsWorld()

    for (const m of this.mods) m.apply(u)
    for (const t of this.telescopes) t.t.set(smoothstep(t.a, t.b, u) * (1 - smoothstep(t.c, t.d, u)))
    const detailIn = smoothstep(0.66, 0.71, u)
    for (const d of this.details) d.g.position.copy(d.dir).multiplyScalar(detailIn * 0.4)
    this.inner.intensity = 1.6 * smoothstep(0.18, 0.3, u) * (1 - smoothstep(0.6, 0.7, u))
    const showHumans = u < 0.63
    for (const hmn of this.humans) hmn.visible = showHumans

    let motion = 0
    this.mods.forEach((m, i) => {
      const pr = m.progress(u)
      pr.forEach((v, j) => {
        const old = this.prevProg[i][j] ?? v
        motion += Math.abs(v - old)
        const moving = Math.abs(v - old) > 0
        if (moving && ((old < 1 && v >= 1) || (old > 0 && v <= 0))) this.onLock(m.pan)
      })
      this.prevProg[i] = pr
    })
    if (this.lastU >= 0 && this.lastU < 0.5 && u >= 0.5) this.onResolve()
    this.lastU = u
    this.motion = lerp(this.motion, Math.min(1, motion * 25), 1 - Math.exp(-dt * 8))

    // camera: one continuous move, plus the perspective-paradox offset
    const ks = this.camKeys
    let i = 0
    while (i < ks.length - 2 && u > ks[i + 1].u) i++
    const A = ks[i]
    const B = ks[i + 1]
    const t = clamp(easeInOut(clamp((u - A.u) / (B.u - A.u), 0, 1)), 0, 1)
    const cam = this.camera
    const pos = A.p.clone().lerp(B.p, t)
    const tgt = A.t.clone().lerp(B.t, t)
    const hold = smoothstep(0.44, 0.48, u) * (1 - smoothstep(0.6, 0.64, u))
    const amp = lerp(1.5, 30, hold) * (1 - smoothstep(0.75, 0.82, u))
    this.camOff.x += (this.pointer.x * amp - this.camOff.x) * (1 - Math.exp(-dt * 3.2))
    this.camOff.y += (this.pointer.y * amp * 0.5 - this.camOff.y) * (1 - Math.exp(-dt * 3.2))
    const fwd = tgt.clone().sub(pos).normalize()
    const right = new Vector3().crossVectors(fwd, new Vector3(0, 1, 0)).normalize()
    const upv = new Vector3().crossVectors(right, fwd)
    pos.addScaledVector(right, this.camOff.x).addScaledVector(upv, this.camOff.y)
    cam.position.copy(pos)
    cam.fov = this.fovFor(lerp(A.fov, B.fov, t))
    cam.updateProjectionMatrix()
    cam.lookAt(tgt)
    cam.updateMatrixWorld()

    const g = smoothstep(0.62, 0.85, u)
    const lightDir = new Vector3(-0.62, 0.58, 0.44)
      .lerp(new Vector3(-0.78, 0.55, 0.3), smoothstep(0.36, 0.46, u) * (1 - g))
      .lerp(new Vector3(-0.55, 0.6, 0.58), g)
      .normalize()
    this.key.target.position.set(lerp(12, 0, g), lerp(14, EYE_Y, g), lerp(0, WALL_Z, g))
    this.key.position.copy(this.key.target.position).addScaledVector(lightDir, 220)

    // displays: sit inside the openings, then settle on the DOM grid
    this.caseT += ((this.caseIndex >= 0 ? 1 : 0) - this.caseT) * (1 - Math.exp(-dt * 5))
    const caseE = easeInOut(this.caseT)
    const fovF = this.fovFor(FINAL_FOV)
    // the opened case sits 30 m in front of the camera, clear of the roof
    // overhang and the plinth that project past the gallery wall
    const caseDist = 30
    const halfH = caseDist * Math.tan((fovF * Math.PI) / 360)
    const settle = easeInOut(smoothstep(0.82, 0.96, u))
    const pa = new Vector3()
    const qa = new Quaternion()
    const sa = new Vector3()
    for (let k = 0; k < 3; k++) {
      this.displays[k].decompose(pa, qa, sa)
      const r = this.finalRects[k]
      const m = this.panels[k]
      const uu = m.material.uniforms
      const p = pa.clone().lerp(new Vector3(r.x, r.y, WALL_Z + 0.08), settle)
      let sw = lerp(sa.x, r.w, settle)
      let sh = lerp(sa.y, r.h, settle)
      if (this.caseIndex === k || (this.caseIndex < 0 && this.lastCase === k && this.caseT > 0.001)) {
        p.lerp(new Vector3(0, EYE_Y, WALL_Z + FINAL_D - caseDist), caseE)
        sw = lerp(sw, halfH * 2 * this.camera.aspect + 0.1, caseE)
        sh = lerp(sh, halfH * 2 + 0.1, caseE)
        m.renderOrder = 5
        uu.uFade.value = 0
      } else {
        m.renderOrder = 1
        uu.uFade.value = caseE
        p.y -= caseE * 4
      }
      m.matrix.compose(p, new Quaternion(), new Vector3(sw, sh, Math.min(sw, sh)))
      m.matrixWorldNeedsUpdate = true
      uu.uTime.value = time
      uu.uReveal.value = this.reveal
      uu.uAspect.value = sw / sh
      this.hover[k] += (this.hoverTarget[k] - this.hover[k]) * (1 - Math.exp(-dt * 6))
      uu.uHover.value = this.hover[k]
      uu.uPtr.value.lerp(this.ptr[k], 1 - Math.exp(-dt * 10))
    }
    if (this.caseIndex >= 0) this.lastCase = this.caseIndex
  }

  get debug() {
    return { flight4: this.flight4 }
  }
}
