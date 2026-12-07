uniform float uTime;
uniform float uFormation;
uniform float uShapeA;
uniform float uShapeB;
uniform float uMorphT;
uniform float uPixelRatio;
uniform float uBaseScale;
uniform float uMouseStrength;
uniform float uReducedMotion;
uniform float uMobileFactor;
uniform float uIsLightTheme;
uniform vec3 uMouseWorld;
uniform vec3 uCenterOffset;

attribute vec3 aShape1;
attribute vec3 aShape2;
attribute vec3 aShape3;
attribute vec3 aShape4;
attribute vec3 aStartPosition;
attribute vec4 aRandom;
attribute float aSize;
attribute float aDensityZone;

varying vec4 vRandom;
varying float vDepth;
varying float vDensityZone;
varying float vFormationAlpha;
varying float vLeftFade;
varying float vHoverGlow;

vec3 selectShape(float indexVal) {
  if (indexVal < 0.5) return position;
  if (indexVal < 1.5) return aShape1;
  if (indexVal < 2.5) return aShape2;
  if (indexVal < 3.5) return aShape3;
  return aShape4;
}

// Smooth Euler rotation helper
vec3 rotateEuler(vec3 p, float rx, float ry, float rz) {
  float cy = cos(ry);
  float sy = sin(ry);
  p = vec3(p.x * cy - p.z * sy, p.y, p.x * sy + p.z * cy);

  float cx = cos(rx);
  float sx = sin(rx);
  p = vec3(p.x, p.y * cx - p.z * sx, p.y * sx + p.z * cx);

  float cz = cos(rz);
  float sz = sin(rz);
  return vec3(p.x * cz - p.y * sz, p.x * sz + p.y * cz, p.z);
}

void main() {
  float animFactor = 1.0 - uReducedMotion;
  float phase = aRandom.x;
  float freq = aRandom.y;
  float driftAmount = step(0.85, aDensityZone);

  // Staggered GPU morphing between current shape A and next shape B
  vec3 posA = selectShape(uShapeA);
  vec3 posB = selectShape(uShapeB);

  float morphDelay = clamp(aRandom.z * 0.3 + driftAmount * 0.12, 0.0, 0.42);
  float localMorph = clamp((uMorphT - morphDelay) / max(0.01, 1.0 - morphDelay), 0.0, 1.0);
  float easedMorph = localMorph * localMorph * (3.0 - 2.0 * localMorph);

  // Liquid swirl & gentle outward dispersion at mid-transition
  float morphBurst = sin(easedMorph * 3.14159265) * animFactor;
  vec3 morphedPos = mix(posA, posB, easedMorph);
  morphedPos = rotateEuler(
    morphedPos,
    morphBurst * (0.14 * sin(phase)),
    morphBurst * (0.36 + aRandom.w * 0.2),
    morphBurst * (0.12 * cos(phase))
  );
  morphedPos += normalize(morphedPos + vec3(0.0001)) * morphBurst * 0.16;

  // Staggered cubic ease-out for initial dispersed -> assembled formation
  float formDelay = clamp(aRandom.z * 0.28 + driftAmount * 0.12, 0.0, 0.4);
  float localForm = clamp((uFormation - formDelay) / max(0.01, 1.0 - formDelay), 0.0, 1.0);
  float easedForm = 1.0 - pow(1.0 - localForm, 3.0);

  float swirlAngle = (1.0 - easedForm) * (0.85 + aRandom.z * 0.7);
  vec3 startSwirled = rotateEuler(aStartPosition, 0.0, swirlAngle, swirlAngle * 0.35);

  // Gentle volumetric breathing
  float breathScale = 1.0 + sin(uTime * 0.42) * 0.032 * animFactor;
  vec3 targetPos = morphedPos * breathScale;

  // Tight organic floating around anchors so spherical node balls stay razor sharp
  float t = uTime * animFactor;
  float amp = (0.009 + aDensityZone * 0.018 + driftAmount * 0.06) * animFactor;
  vec3 floatOffset = vec3(
    sin(t * (0.45 * freq) + phase) * 0.65 + cos(t * (0.95 * freq) + phase * 1.7) * 0.35,
    cos(t * (0.52 * freq) + phase * 1.3) * 0.65 + sin(t * (0.88 * freq) + phase * 0.6) * 0.35,
    sin(t * (0.39 * freq) + phase * 2.1) * 0.65 + cos(t * (0.76 * freq) + phase * 1.1) * 0.35
  ) * amp;

  // Subtle autonomous ambient orbit for outer sparse particles
  float ambientSpin = t * 0.075 * driftAmount;
  targetPos = rotateEuler(targetPos, 0.0, ambientSpin, ambientSpin * 0.3) + floatOffset;

  vec3 pos = mix(startSwirled, targetPos, easedForm);

  // Subtle inward gaze compensation on desktop + gentle balanced sway (keeps figures facing viewer, never away right)
  float desktopInwardYaw = 0.1 * (1.0 - uMobileFactor);
  pos = rotateEuler(
    pos,
    sin(t * 0.19) * 0.075,
    desktopInwardYaw + sin(t * 0.22) * 0.11,
    cos(t * 0.15) * 0.035
  );

  // Shift sculpture toward right visual zone on desktop, balanced on mobile
  pos += uCenterOffset;

  // Smooth GPU proximity repulsion around damped mouse point
  vec3 toParticle = pos - uMouseWorld;
  vec3 weightedDelta = vec3(toParticle.x, toParticle.y, toParticle.z * 0.55);
  float dist = length(weightedDelta);
  float radius = mix(1.42, 0.95, uMobileFactor);
  float proximity = smoothstep(radius, 0.0, dist) * uMouseStrength * animFactor;
  vec3 repulseDir = dist > 0.0001 ? normalize(weightedDelta) : vec3(0.0, 1.0, 0.0);
  vec3 tangent = vec3(-repulseDir.y, repulseDir.x, repulseDir.z * 0.4) * 0.28;
  pos += (repulseDir + tangent) * proximity * 0.38;

  vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
  gl_Position = projectionMatrix * mvPosition;

  // Perspective projection depth attenuation & varied particle size
  float viewDist = max(1.8, -mvPosition.z);
  float perspectiveSize = aSize * uPixelRatio * uBaseScale * (4.85 / viewDist);
  gl_PointSize = clamp(perspectiveSize, 1.0, 11.5 * uPixelRatio);

  // Attenuate density softly behind left hero copy on desktop, keep evenly balanced behind centered portrait/mobile
  float ndcX = gl_Position.x / max(0.0001, gl_Position.w);
  float desktopFade = smoothstep(-0.88, -0.05, ndcX);
  float portraitFade = uIsLightTheme > 0.5 ? 0.94 : 0.82;
  vLeftFade = mix(desktopFade, portraitFade, uMobileFactor);

  vDepth = clamp((viewDist - 3.6) / 3.2, 0.0, 1.0);
  vRandom = aRandom;
  vDensityZone = aDensityZone;
  vFormationAlpha = smoothstep(0.0, 0.35, easedForm);
  vHoverGlow = proximity;
}
