import {
  ACESFilmicToneMapping,
  Camera,
  HalfFloatType,
  Scene,
  SRGBColorSpace,
  Vector2,
  WebGLRenderer,
  WebGLRenderTarget,
} from 'three'
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js'
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js'
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js'
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js'

export const Blend = { None: 0, Flatten: 1, Refract: 2, Invert: 3 } as const

const CompositeShader = {
  uniforms: {
    tA: { value: null },
    tB: { value: null },
    uMix: { value: 0 },
    uType: { value: 0 },
    uAperture: { value: 0 },
    uSlit: { value: 0 },
    uSlitLen: { value: 0 },
    uAspect: { value: 1 },
    uTime: { value: 0 },
    uPtr: { value: new Vector2(0.5, 0.5) },
    uRipple: { value: 0 },
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
  `,
  fragmentShader: /* glsl */ `
    uniform sampler2D tA;
    uniform sampler2D tB;
    uniform float uMix, uAperture, uSlit, uSlitLen, uAspect, uTime, uRipple;
    uniform int uType;
    uniform vec2 uPtr;
    varying vec2 vUv;

    vec2 toP(vec2 uv){ vec2 d = uv - 0.5; d.x *= uAspect; return d; }
    vec2 toUv(vec2 d){ d.x /= uAspect; return d + 0.5; }

    // refraction-driven warp: a lens whose power ramps up then hands over
    vec2 lensWarp(vec2 uv, float k){
      vec2 d = toP(uv);
      float r = length(d);
      float a = k * 2.4 * exp(-r * 1.6);
      mat2 R = mat2(cos(a), -sin(a), sin(a), cos(a));
      d = R * d * (1.0 - 0.55 * k * exp(-r * r * 3.0));
      return toUv(d);
    }
    vec3 sampleDisp(sampler2D t, vec2 uv, vec2 off){
      return vec3(texture(t, uv + off).r, texture(t, uv).g, texture(t, uv - off).b);
    }

    void main(){
      vec2 uv = vUv;
      if (uRipple > 0.001) {
        vec2 dp = toP(uv) - toP(uPtr);
        float rr = length(dp);
        vec2 dir = dp / max(rr, 1e-4);
        float w = sin(rr * 38.0 - uTime * 5.0) * exp(-rr * 2.6) * uRipple * 0.006;
        uv += vec2(dir.x / uAspect, dir.y) * w;
      }
      vec3 col;
      if (uType == 1) {
        col = mix(texture(tA, uv).rgb, texture(tB, uv).rgb, uMix);
      } else if (uType == 2) {
        float k = sin(uMix * 3.14159);
        vec2 ua = lensWarp(uv, uMix * 1.4);
        vec2 ub = lensWarp(uv, -(1.0 - uMix) * 1.4);
        vec2 off = toUv(toP(uv) * 0.012 * k) - 0.5;
        vec3 a = sampleDisp(tA, ua, off);
        vec3 b = sampleDisp(tB, ub, off);
        col = mix(a, b, smoothstep(0.3, 0.7, uMix));
      } else if (uType == 3) {
        vec2 d = toP(uv);
        float r = length(d);
        float R = uMix * 1.25;
        float inside = 1.0 - smoothstep(R - 0.004, R + 0.004, r);
        vec2 inv = d * (R * R) / max(r * r, 1e-4);
        vec2 db = mix(inv, d, smoothstep(0.15, 1.0, uMix));
        vec3 b = texture(tB, clamp(toUv(db), 0.0, 1.0)).rgb;
        vec3 a = texture(tA, uv).rgb;
        float band = smoothstep(R + 0.35, R, r) * (1.0 - inside);
        a = mix(a, max(vec3(0.0), vec3(0.85) - a) * 0.6, band);
        float ring = exp(-pow((r - R) * 220.0, 2.0)) * step(0.001, uMix);
        col = mix(a, b, inside) + ring * vec3(4.0) * (1.0 - uMix);
      } else {
        col = texture(tA, uv).rgb;
      }

      // optical aperture
      float ay = abs(vUv.y - 0.5);
      float hw = uAperture * 0.5;
      float m = 1.0 - smoothstep(hw - 0.0012, hw + 0.0012, ay);
      col *= m;
      float ax = abs(vUv.x - 0.5) * uAspect;
      float lenMask = 1.0 - smoothstep(uSlitLen * uAspect * 0.5 - 0.02, uSlitLen * uAspect * 0.5, ax);
      float edge = exp(-abs(ay - hw) * 1400.0);
      col += vec3(6.0) * edge * uSlit * lenMask;
      gl_FragColor = vec4(col, 1.0);
    }
  `,
}

const FinalShader = {
  uniforms: {
    tDiffuse: { value: null },
    uTime: { value: 0 },
    uGrain: { value: 0.045 },
    uVignette: { value: 0.35 },
    uAspect: { value: 1 },
  },
  vertexShader: CompositeShader.vertexShader,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse;
    uniform float uTime, uGrain, uVignette, uAspect;
    varying vec2 vUv;
    float hash(vec2 p){ p = fract(p * vec2(443.897, 441.423)); p += dot(p, p.yx + 19.19); return fract((p.x + p.y) * p.x); }
    void main(){
      vec2 d = vUv - 0.5;
      float r2 = dot(d * vec2(uAspect, 1.0), d * vec2(uAspect, 1.0));
      vec2 off = d * r2 * 0.006;
      vec3 c = vec3(texture2D(tDiffuse, vUv + off).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv - off).b);
      c *= 1.0 - uVignette * smoothstep(0.15, 0.9, r2);
      float g = hash(vUv * 1024.0 + fract(uTime * 7.13) * 91.7) - 0.5;
      c += g * uGrain;
      gl_FragColor = vec4(c, 1.0);
    }
  `,
}

export class Pipeline {
  renderer: WebGLRenderer
  rtA: WebGLRenderTarget
  rtB: WebGLRenderTarget
  composer: EffectComposer
  composite: ShaderPass
  bloom: UnrealBloomPass
  final: ShaderPass
  pr = 1
  maxPr: number
  w = 1
  h = 1

  constructor(canvas: HTMLCanvasElement, mobile: boolean) {
    const r = new WebGLRenderer({ canvas, antialias: false, alpha: false, stencil: false, powerPreference: 'high-performance' })
    r.toneMapping = ACESFilmicToneMapping
    r.toneMappingExposure = 1
    r.outputColorSpace = SRGBColorSpace
    r.autoClear = false
    this.renderer = r
    this.maxPr = Math.min(window.devicePixelRatio || 1, mobile ? 1.5 : 1.75)
    this.pr = this.maxPr
    const opts = { type: HalfFloatType, samples: mobile ? 2 : 4 }
    this.rtA = new WebGLRenderTarget(1, 1, opts)
    this.rtB = new WebGLRenderTarget(1, 1, opts)
    this.composer = new EffectComposer(r, new WebGLRenderTarget(1, 1, { type: HalfFloatType }))
    this.composite = new ShaderPass(CompositeShader)
    this.composite.uniforms.tA.value = this.rtA.texture
    this.composite.uniforms.tB.value = this.rtB.texture
    this.bloom = new UnrealBloomPass(new Vector2(1, 1), 0.25, 0.35, 1.6)
    this.final = new ShaderPass(FinalShader)
    this.composer.addPass(this.composite)
    this.composer.addPass(this.bloom)
    this.composer.addPass(new OutputPass())
    this.composer.addPass(this.final)
  }

  get u() {
    return this.composite.uniforms
  }

  resize(w: number, h: number) {
    this.w = w
    this.h = h
    const r = this.renderer
    r.setPixelRatio(this.pr)
    r.setSize(w, h, false)
    const pw = Math.floor(w * this.pr)
    const ph = Math.floor(h * this.pr)
    this.rtA.setSize(pw, ph)
    this.rtB.setSize(pw, ph)
    this.composer.setPixelRatio(this.pr)
    this.composer.setSize(w, h)
    this.u.uAspect.value = w / h
    this.final.uniforms.uAspect.value = w / h
  }

  setPixelRatio(pr: number) {
    pr = Math.max(0.6, Math.min(this.maxPr, pr))
    if (Math.abs(pr - this.pr) < 0.05) return
    this.pr = pr
    this.resize(this.w, this.h)
  }

  draw(scene: Scene, camera: Camera, target: WebGLRenderTarget) {
    const r = this.renderer
    r.setRenderTarget(target)
    r.clear()
    r.render(scene, camera)
  }

  present(time: number) {
    this.u.uTime.value = time
    this.final.uniforms.uTime.value = time
    this.composer.render()
  }
}
