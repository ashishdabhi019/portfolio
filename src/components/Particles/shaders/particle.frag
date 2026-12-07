uniform vec3 uColorPrimary;
uniform vec3 uColorRust;
uniform vec3 uColorBrown;
uniform vec3 uColorGrey;
uniform vec3 uColorPeach;
uniform float uIsLightTheme;
uniform float uTime;

varying vec4 vRandom;
varying float vDepth;
varying float vDensityZone;
varying float vFormationAlpha;
varying float vLeftFade;
varying float vHoverGlow;

void main() {
  // Distance from point center for crisp circular anti-aliased physical grain
  vec2 centered = gl_PointCoord - vec2(0.5);
  float dist = length(centered);
  if (dist > 0.5) discard;

  // Tight sharp inner dot with luminous core pinpoint
  float shapeMask = smoothstep(0.5, uIsLightTheme > 0.5 ? 0.12 : 0.18, dist);
  float coreIntensity = smoothstep(0.32, 0.0, dist);

  float stratum = vRandom.z;
  float toneWeight = vRandom.w;

  // Multi-stratum warm color palette blending deep structural tones with bright highlights
  vec3 color;
  if (stratum < 0.22) {
    color = mix(uColorBrown, uColorGrey, toneWeight * 0.58);
  } else if (stratum < 0.48) {
    color = mix(uColorRust, uColorBrown, toneWeight * 0.35);
  } else if (stratum < 0.82) {
    color = mix(uColorPrimary, uColorRust, toneWeight * 0.32);
  } else {
    color = mix(uColorPrimary, uColorPeach, 0.48 + toneWeight * 0.52);
  }

  // Theme-aware luminance & depth atmospheric curve
  if (uIsLightTheme > 0.5) {
    // Rich dark-ink & saturated terracotta-accent contrast on warm #F5F1EE canvas (no cream wash-out)
    color = mix(color * 0.98, color * 0.72, vDepth * 0.32);
  } else {
    // Crisp high-energy bright accent dots across foreground and deep strata on Dark (#07080B)
    color = mix(color * 1.38, color * 0.78, vDepth * 0.45);
    color += uColorPrimary * coreIntensity * 0.38;
    color = mix(color, uColorPeach, coreIntensity * 0.28 * stratum);
  }

  // Warm luminous pulse when cursor deflects particles
  color = mix(color, uColorPeach, vHoverGlow * (uIsLightTheme > 0.5 ? 0.26 : 0.42));

  // Crisp bright alpha distribution without dull muted haze
  float baseAlpha = uIsLightTheme > 0.5
    ? mix(0.76, 1.0, toneWeight * (1.0 - vDepth * 0.16))
    : mix(0.68, 1.0, toneWeight * (1.0 - vDepth * 0.28));

  if (vDensityZone > 0.84) {
    baseAlpha *= uIsLightTheme > 0.5 ? 0.72 : 0.62;
  }

  float alpha = shapeMask * baseAlpha * vFormationAlpha * mix(uIsLightTheme > 0.5 ? 0.32 : 0.24, 1.0, vLeftFade);
  alpha += coreIntensity * 0.18 * vFormationAlpha * vLeftFade;
  alpha = clamp(alpha, 0.0, 1.0);

  if (alpha < 0.01) discard;

  gl_FragColor = vec4(color, alpha);
}
