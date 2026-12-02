export const NOISE = /* glsl */ `
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+10.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0);
  const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy));
  vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz);
  vec3 l=1.0-g;
  vec3 i1=min(g.xyz,l.zxy);
  vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx;
  vec3 x2=x0-i2+C.yyy;
  vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857;
  vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z);
  vec4 x_=floor(j*ns.z);
  vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy;
  vec4 y=y_*ns.x+ns.yyyy;
  vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy);
  vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0;
  vec4 s1=floor(b1)*2.0+1.0;
  vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;
  vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x);
  vec3 p1=vec3(a0.zw,h.y);
  vec3 p2=vec3(a1.xy,h.z);
  vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0);
  m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}
`

// Analytic studio: rectangular softboxes evaluated per reflection direction.
// Roughness widens the softbox falloff, standing in for prefiltered blur.
export const STUDIO = /* glsl */ `
float softbox(vec3 d, vec3 L, vec2 hs, float s){
  float c = dot(d, L);
  if (c <= 0.0) return 0.0;
  vec3 up = abs(L.y) > 0.98 ? vec3(0.0, 0.0, 1.0) : vec3(0.0, 1.0, 0.0);
  vec3 T = normalize(cross(up, L));
  vec3 B = cross(L, T);
  vec2 q = abs(vec2(dot(d, T), dot(d, B)) / c);
  vec2 m = 1.0 - smoothstep(hs - s, hs + s, q);
  return m.x * m.y;
}
vec3 studioEnv(vec3 d, float rough){
  d = normalize(d);
  float s = 0.012 + rough * 0.45;
  vec3 c = vec3(0.004, 0.004, 0.006) + vec3(0.016, 0.017, 0.022) * smoothstep(-0.3, 1.0, d.y);
  c += vec3(3.4, 3.35, 3.3) * softbox(d, normalize(vec3(-0.72, 0.18, 0.67)), vec2(0.11, 0.95), s);
  c += vec3(3.6, 4.6, 5.0) * softbox(d, normalize(vec3(0.86, 0.08, -0.5)), vec2(0.045, 1.3), s);
  c += vec3(1.5, 1.35, 2.0) * softbox(d, normalize(vec3(0.62, 0.35, 0.7)), vec2(0.34, 0.22), s * 1.5);
  c += vec3(1.4, 1.4, 1.5) * softbox(d, vec3(0.0, 1.0, 0.0), vec2(0.55, 0.55), s);
  c += vec3(6.0, 6.0, 6.0) * softbox(d, normalize(vec3(0.0, -0.05, 1.0)), vec2(1.6, 0.010 + rough * 0.05), s * 0.25);
  return c;
}
vec3 thinFilm(float cosT, float thick){
  float n = 1.42;
  float cosR = sqrt(max(0.0, 1.0 - (1.0 - cosT * cosT) / (n * n)));
  float opd = 2.0 * n * thick * cosR;
  vec3 ph = 6.28318 * opd / vec3(650.0, 532.0, 450.0);
  return 0.5 + 0.5 * cos(ph);
}
vec3 chromeShade(vec3 N, vec3 V, vec3 T, float rough, float aniso, float filmAmt, float filmThick){
  float NdV = clamp(dot(N, V), 0.0, 1.0);
  vec3 R = reflect(-V, N);
  R = normalize(R - T * dot(R, T) * aniso);
  vec3 env = studioEnv(R, rough);
  vec3 F0 = vec3(0.90, 0.91, 0.94);
  vec3 F = F0 + (1.0 - F0) * pow(1.0 - NdV, 5.0);
  vec3 film = thinFilm(NdV, filmThick);
  F *= mix(vec3(1.0), film * 1.3, filmAmt);
  return env * F;
}
`

export const FULLSCREEN_VERT = /* glsl */ `
varying vec2 vUv;
void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`
