import {
  fibDir,
  finalizeFrame,
  makeProj,
  radiusScale,
  type Dot,
  type ModeFrame,
} from "thinking-orbs";

/**
 * Adds a tilted 3D orbital ring with crisp guide points and glowing
 * tracer beads that leave a short motion tail as they orbit.
 */
function appendOrbitalRing(
  dots: Dot[],
  proj: (x: number, y: number, z: number) => [number, number, number],
  ringR: number,
  tiltX: number,
  rollZ: number,
  guideCount: number,
  nodeCount: number,
  spinAngle: number,
  orbitDir: 1 | -1,
  rs: number,
  guideScale: number,
  baseOpacity: number,
) {
  const sinX = Math.sin(tiltX);
  const cosX = Math.cos(tiltX);
  const sinZ = Math.sin(rollZ);
  const cosZ = Math.cos(rollZ);

  const projectRingPoint = (angle: number): [number, number, number] => {
    const x0 = Math.cos(angle) * ringR;
    const z0 = Math.sin(angle) * ringR;
    const y1 = -z0 * sinX;
    const z1 = z0 * cosX;
    const x2 = x0 * cosZ - y1 * sinZ;
    const y2 = x0 * sinZ + y1 * cosZ;
    return proj(x2, y2, z1);
  };

  for (let i = 0; i < guideCount; i++) {
    const a = (i / guideCount) * Math.PI * 2;
    const [px, py, z] = projectRingPoint(a);
    const depth = Math.max(0, Math.min(1, (z / ringR + 1) / 2));
    dots.push({
      x: px,
      y: py,
      z,
      r: (0.64 + 0.64 * depth) * guideScale * rs,
      white: 0.52 - 0.36 * depth,
      a: baseOpacity + 0.44 * depth,
    });
  }

  for (let n = 0; n < nodeCount; n++) {
    const headAngle = spinAngle + (n / nodeCount) * Math.PI * 2;
    // Lead bead plus two trailing wake dots to convey smooth orbital velocity
    for (let step = 0; step < 3; step++) {
      const trailOffset = step * 0.14 * orbitDir;
      const [px, py, z] = projectRingPoint(headAngle - trailOffset);
      const depth = Math.max(0, Math.min(1, (z / ringR + 1) / 2));
      const fade = step === 0 ? 1 : step === 1 ? 0.68 : 0.4;
      dots.push({
        x: px,
        y: py,
        z,
        r: (1.58 + 1.32 * depth) * fade * rs,
        white: 0.02 + step * 0.14,
        a: (0.76 + 0.24 * depth) * fade,
      });
    }
  }
}

/**
 * Custom center orb animation for Greo's empty hero state:
 * a calm breathing harmonic Fibonacci sphere orbited by two tilted gyroscope rings.
 */
export const greoHeroOrbFrame: ModeFrame = (size, t) => {
  const cx = size / 2;
  const cy = size / 2;
  const rs = radiusScale(size, 0.6);
  const breathe = 1 + 0.032 * Math.sin(t * 1.15);
  const coreRadius = size * 0.25 * breathe;

  const proj = makeProj(
    t * 0.28,
    0.34 + 0.09 * Math.sin(t * 0.42),
    cx,
    cy,
    1,
  );

  const dots: Dot[] = [];

  // 1. Harmonic breathing spherical lattice core
  const coreCount = 108;
  const normSpan = size * 0.28;
  for (let i = 0; i < coreCount; i++) {
    const d = fibDir(i, coreCount);
    const azimuth = Math.atan2(d[2], d[0]);
    const harmonic =
      1 +
      0.068 * Math.sin(d[1] * 4.2 - t * 1.6) +
      0.042 * Math.cos(azimuth * 2.0 + t * 1.05);
    const rr = coreRadius * harmonic;
    const [px, py, z] = proj(d[0] * rr, d[1] * rr, d[2] * rr);
    const depth = Math.max(0, Math.min(1, (z / normSpan + 1) / 2));

    dots.push({
      x: px,
      y: py,
      z,
      r: (1.02 + 1.82 * depth) * rs,
      white: 0.64 - 0.56 * depth,
      a: 0.26 + 0.74 * depth,
    });
  }

  // 2. Outer primary gyroscope ring
  appendOrbitalRing(
    dots,
    proj,
    size * 0.42,
    0.92 + 0.12 * Math.sin(t * 0.31),
    0.42 + t * 0.14,
    48,
    2,
    t * 0.92,
    1,
    rs,
    1.0,
    0.26,
  );

  // 3. Secondary counter-tilted gyroscope ring
  appendOrbitalRing(
    dots,
    proj,
    size * 0.345,
    1.18 - 0.08 * Math.cos(t * 0.27),
    -0.58 - t * 0.11,
    40,
    2,
    -t * 1.12 + 0.9,
    -1,
    rs,
    0.92,
    0.22,
  );

  return finalizeFrame(dots, [], 0.3);
};
