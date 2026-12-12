// Starry Night sky: one full-screen fragment shader (§8.5).
// Kept dark enough for --text-1 to hold > 12:1 over every pixel.

export const VERT = `
attribute vec2 aPos;
void main() {
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

export const FRAG = `
precision highp float;

uniform vec2 uRes;
uniform float uTime;
uniform float uScroll;
uniform vec2 uPointer;
uniform float uIntensity;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p = rot * p * 2.03 + 11.7;
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;

  float t = uTime * 0.022;
  vec2 drift = vec2(t * 0.55, uScroll * 0.55 + t * 0.22);
  vec2 q = p * 1.35 + drift;
  q += uPointer * 0.05;

  // domain-warped swirl, the Van Gogh band structure
  vec2 w = vec2(
    fbm(q * 0.85 + vec2(1.7, 9.2) + t),
    fbm(q * 0.85 + vec2(8.3, 2.8) - t)
  );
  float n = fbm(q * 1.15 + w * 1.6);

  // polar ribbon around an off-centre vortex
  vec2 sp = p + vec2(0.42, 0.18);
  float ang = atan(sp.y, sp.x);
  float rad = length(sp);
  float ribbon = fbm(vec2(ang * 1.9 + rad * 2.4, rad * 7.5 - uScroll * 2.2 - t * 1.4));
  float body = mix(n, ribbon, 0.55);

  float glow = smoothstep(0.34, 0.92, body);
  float core = pow(glow, 2.4);

  vec3 deep = vec3(0.059, 0.059, 0.149);
  vec3 base = vec3(0.098, 0.098, 0.224);
  vec3 blue = vec3(0.106, 0.227, 0.408);
  vec3 sky = vec3(0.435, 0.722, 0.902);
  vec3 star = vec3(0.949, 0.882, 0.600);

  vec3 col = mix(deep, base, clamp(uv.y * 0.62 + 0.18, 0.0, 1.0));
  col = mix(col, blue, glow * 0.62);
  col += sky * core * 0.085;

  // faint starlight in the ribbon crests, never a second primary
  float crest = smoothstep(0.72, 0.98, ribbon) * (1.0 - smoothstep(0.0, 0.4, length(p - vec2(-0.2, 0.25))));
  col += star * crest * 0.05;

  // top-right cool pool, echoes the hero disc
  float pool = 1.0 - smoothstep(0.0, 1.15, length(p - vec2(0.72, 0.42)));
  col += blue * pool * 0.16;

  // vignette keeps edges near --night-950
  float vig = 1.0 - smoothstep(0.25, 1.55, length(p * vec2(0.62, 0.95)));
  col *= mix(0.62, 1.0, vig);

  col *= uIntensity;

  // dither so the gradient never bands
  col += (hash(gl_FragCoord.xy + fract(uTime)) - 0.5) / 255.0;

  // floor: the sky never paints darker than --night-950, so no black bands
  col = max(col, deep);

  gl_FragColor = vec4(col, 1.0);
}
`;
