import { STUDIO } from '../gl/chunks'

export const PANEL_VERT = /* glsl */ `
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

export const PANEL_FRAG = /* glsl */ `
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

// MERIDIAN: one hair-thin line of light raking across a fluted concrete wall
vec3 meridianArt(vec2 uv, vec2 ptr, float t){
  vec2 q = vec2(uv.x * uAspect, uv.y);
  float horizon = 0.16;
  float sweep = 0.12 * uAspect + fract(t * 0.03) * uAspect * 0.76 + (ptr.x - 0.5) * 0.12;
  float wy = max(q.y, horizon);
  float rib = q.x * 30.0;
  float f = fract(rib) - 0.5;
  float profile = sqrt(max(0.0, 1.0 - 4.0 * f * f));
  float d = q.x - sweep;
  float band = exp(-d * d * 140.0) * (0.55 + 0.45 * smoothstep(horizon, 1.0, wy));
  float rake = clamp(0.5 - f * 1.8 * sign(d + 1e-4), 0.0, 1.0);
  vec3 base = vec3(0.032, 0.031, 0.03) * (0.8 + 0.4 * profile);
  vec3 warm = vec3(0.98, 0.9, 0.78);
  vec3 col = base + warm * band * (0.18 + 0.82 * profile * rake);
  float line = exp(-abs(d) * 1400.0) * smoothstep(horizon, horizon + 0.02, q.y);
  col += vec3(2.4, 2.3, 2.1) * line;
  col += warm * 0.035 * exp(-abs(d) * 9.0);
  if (q.y < horizon) {
    float k = q.y / horizon;
    vec3 refl = warm * exp(-d * d * 60.0) * 0.32 * k + vec3(1.4) * exp(-abs(d) * 700.0) * k * 0.6;
    col = vec3(0.02) + refl;
    col += vec3(0.25) * exp(-abs(q.y - horizon) * 900.0) * exp(-abs(d) * 4.0);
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
  vec3 art = uProject < 0.5 ? parallaxArt(uv, ptr, uTime) : (uProject < 1.5 ? meridianArt(uv, ptr, uTime) : formArt(uv, ptr, uTime));
  vec3 dark = vec3(0.028, 0.029, 0.032) * (0.7 + 0.6 * vUv.y);
  vec3 col = mix(dark, art, uReveal);
  vec2 d = vUv - uPtr;
  col += vec3(0.12) * exp(-dot(d, d) * 9.0) * uHover * uReveal;
  float edge = smoothstep(0.0, 0.003, min(min(vUv.x, 1.0 - vUv.x), min(vUv.y, 1.0 - vUv.y)));
  col *= mix(0.92, 1.0, edge);
  gl_FragColor = vec4(col * (1.0 - uFade), 1.0 - uFade);
}
`
