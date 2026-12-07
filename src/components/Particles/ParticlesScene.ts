import * as THREE from "three";
import vertexShader from "./shaders/particle.vert?raw";
import fragmentShader from "./shaders/particle.frag?raw";

export type DeviceTier = "desktop" | "tablet" | "mobile";

export const SCULPTURE_SHAPE_COUNT = 5;

export interface ParticleSceneOptions {
  container: HTMLElement;
  initialShapeIndex?: number;
  onWebGLError?: () => void;
}

function getDeviceTier(width: number): DeviceTier {
  if (width <= 767) return "mobile";
  if (width <= 1024) return "tablet";
  return "desktop";
}

function getParticleCountForTier(tier: DeviceTier): number {
  if (tier === "mobile") return 2000;
  if (tier === "tablet") return 5000;
  const cores =
    typeof navigator !== "undefined" ? navigator.hardwareConcurrency || 8 : 8;
  return cores <= 4 ? 10500 : 13200;
}

/** Deterministic seeded PRNG (Mulberry32) for repeatable 3D geometry. */
function createSeededRandom(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function parseColorString(cssColor: string, fallbackHex: string): THREE.Color {
  const trimmed = cssColor.trim();
  try {
    if (trimmed) return new THREE.Color(trimmed);
  } catch {
    // Fall through to default
  }
  return new THREE.Color(fallbackHex);
}

/** Rotate 3D point around X/Y/Z axes for sculpted framing. */
function rotatePoint(
  x: number,
  y: number,
  z: number,
  rx: number,
  ry: number,
  rz: number
): [number, number, number] {
  const cy = Math.cos(ry);
  const sy = Math.sin(ry);
  const x1 = x * cy - z * sy;
  const z1 = x * sy + z * cy;

  const cx = Math.cos(rx);
  const sx = Math.sin(rx);
  const y2 = y * cx - z1 * sx;
  const z2 = y * sx + z1 * cx;

  const cz = Math.cos(rz);
  const sz = Math.sin(rz);
  return [x1 * cz - y2 * sz, x1 * sz + y2 * cz, z2];
}

/**
 * Generates the exact 5 signature 3D sculptures stored in GPU BufferAttributes:
 * 0: Connectome Brain (side profile, cortical folds, glowing internal thalamocortical core & brainstem)
 * 1: Deep Artificial Neural Network (5-layer MLP [6,8,8,8,4] angled in 3D with crisp edges)
 * 2: Minimal AI Bot (rounded stadium bezel, recessed visor, twin vertical pill eyes, ear pods, top antenna)
 * 3: AI Processor Chip & Circuit Board (angled die pin matrix + 45-deg dog-leg PCB traces & via pads)
 * 4: Twisted Figure-8 Möbius Strip Ribbon
 */
function buildSculptureGeometry(count: number): THREE.BufferGeometry {
  const rand = createSeededRandom(90731);
  const pos0 = new Float32Array(count * 3);
  const pos1 = new Float32Array(count * 3);
  const pos2 = new Float32Array(count * 3);
  const pos3 = new Float32Array(count * 3);
  const pos4 = new Float32Array(count * 3);
  const startPositions = new Float32Array(count * 3);
  const randoms = new Float32Array(count * 4);
  const sizes = new Float32Array(count);
  const densityZones = new Float32Array(count);

  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  const brainPitch = 0.05;
  const brainYaw = 0.16;
  const brainRoll = 0.02;

  // Precompute Crisp Well-Spaced 3D Polyhedral Neural Network Node Balls (Shape 1)
  interface PolyNode {
    pos: [number, number, number];
    radius: number;
  }
  const polyNodes: PolyNode[] = [];
  const goldenRatio = (1 + Math.sqrt(5)) / 2;

  // 18 well-separated outer cage node balls
  for (let n = 0; n < 18; n++) {
    const theta = (2 * Math.PI * n) / goldenRatio;
    const phi = Math.acos(1 - (2 * (n + 0.5)) / 18);
    const r = 1.46 + (rand() - 0.5) * 0.22;
    polyNodes.push({
      pos: [
        Math.sin(phi) * Math.cos(theta) * r * 1.15,
        Math.cos(phi) * r * 0.96,
        Math.sin(phi) * Math.sin(theta) * r * 0.95,
      ],
      radius: 0.15 + (rand() - 0.5) * 0.025,
    });
  }
  // 5 spacious inner core balls + 1 center hero node ball = 24 crisp distinct balls
  for (let n = 0; n < 5; n++) {
    const theta = (2 * Math.PI * n) / goldenRatio + 0.55;
    const phi = Math.acos(1 - (2 * (n + 0.5)) / 5);
    const r = 0.72 + (rand() - 0.5) * 0.14;
    polyNodes.push({
      pos: [
        Math.sin(phi) * Math.cos(theta) * r * 1.12,
        Math.cos(phi) * r * 0.92,
        Math.sin(phi) * Math.sin(theta) * r,
      ],
      radius: 0.145 + (rand() - 0.5) * 0.02,
    });
  }
  polyNodes.push({ pos: [0.05, 0.04, 0.16], radius: 0.155 });

  // Strong pairwise separation pass so zero node balls touch or blur into smudges
  const minSep = 0.9;
  for (let iter = 0; iter < 10; iter++) {
    for (let a = 0; a < polyNodes.length; a++) {
      for (let b = a + 1; b < polyNodes.length; b++) {
        const dx = polyNodes[b].pos[0] - polyNodes[a].pos[0];
        const dy = polyNodes[b].pos[1] - polyNodes[a].pos[1];
        const dz = polyNodes[b].pos[2] - polyNodes[a].pos[2];
        const d = Math.hypot(dx, dy, dz) || 0.001;
        if (d < minSep) {
          const push = ((minSep - d) / d) * 0.4;
          polyNodes[a].pos[0] -= dx * push;
          polyNodes[a].pos[1] -= dy * push;
          polyNodes[a].pos[2] -= dz * push;
          polyNodes[b].pos[0] += dx * push;
          polyNodes[b].pos[1] += dy * push;
          polyNodes[b].pos[2] += dz * push;
        }
      }
    }
  }

  // Keep connections architectural and airy (~48 crisp edges total, zero cluttered spiderweb)
  const polyEdges: Array<[[number, number, number], [number, number, number]]> = [];
  const edgeKeys = new Set<string>();
  for (let a = 0; a < polyNodes.length; a++) {
    const neighbors: Array<{ idx: number; dist: number }> = [];
    for (let b = 0; b < polyNodes.length; b++) {
      if (a === b) continue;
      const dist = Math.hypot(
        polyNodes[a].pos[0] - polyNodes[b].pos[0],
        polyNodes[a].pos[1] - polyNodes[b].pos[1],
        polyNodes[a].pos[2] - polyNodes[b].pos[2]
      );
      neighbors.push({ idx: b, dist });
    }
    neighbors.sort((u, v) => u.dist - v.dist);
    const targetDegree = a < 18 ? 3 : 4;
    for (let k = 0; k < Math.min(targetDegree, neighbors.length); k++) {
      const b = neighbors[k].idx;
      const lo = Math.min(a, b);
      const hi = Math.max(a, b);
      const key = `${lo}-${hi}`;
      if (!edgeKeys.has(key)) {
        edgeKeys.add(key);
        polyEdges.push([polyNodes[a].pos, polyNodes[b].pos]);
      }
    }
  }

  // Precompute PCB Circuit Traces around central CPU chip (Shape 3)
  interface CircuitTrace {
    pts: Array<[number, number, number]>;
    pad: [number, number, number];
  }
  const pcbTraces: CircuitTrace[] = [];
  const tracesPerSide = 8;
  for (let side = 0; side < 4; side++) {
    for (let k = 0; k < tracesPerSide; k++) {
      const u = (k - (tracesPerSide - 1) / 2) * 0.125;
      const fanOut = u * 2.15;
      const len1 = 0.56;
      const len2 = 0.94 + (k % 2) * 0.08;
      const len3 = 1.44 + ((k + side) % 3) * 0.18;
      const depthZ = ((k % 3) - 1) * 0.035;

      const rawPts: Array<[number, number, number]> = [
        [len1, u, depthZ],
        [len2, u, depthZ],
        [len2 + Math.abs(fanOut - u) * 0.85, fanOut, depthZ],
        [len3, fanOut, depthZ],
      ];

      // Rotate trace by 90 deg increments per chip edge
      const angle = (side * Math.PI) / 2;
      const ca = Math.cos(angle);
      const sa = Math.sin(angle);
      const rotPts: Array<[number, number, number]> = rawPts.map(([px, py, pz]) => [
        px * ca - py * sa,
        px * sa + py * ca,
        pz,
      ]);
      pcbTraces.push({
        pts: rotPts,
        pad: rotPts[rotPts.length - 1],
      });
    }
  }

  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    const i4 = i * 4;
    const selector = rand();

    let size = 1.0;
    let densityZone = 0.25;
    let stratum = rand();
    let tone = rand();

    // ── 0. Anatomical Digital Brain (Orbital Frontal Arch, Sylvian Fissure, Serpentine Gyri, Cerebellum & Brainstem) ──
    let x0 = 0;
    let y0 = 0;
    let z0 = 0;
    if (selector > 0.93) {
      // Sparse dendritic axon sparks around the cortex halo (~7%)
      const u = rand() * Math.PI * 2;
      const v = Math.acos(2 * rand() - 1);
      const rad = 1.72 + rand() * 0.95;
      x0 = Math.sin(v) * Math.cos(u) * rad * 1.12;
      y0 = Math.cos(v) * rad * 0.88 + 0.06;
      z0 = Math.sin(v) * Math.sin(u) * rad * 0.92;
      size = 0.42 + rand() * 0.65;
      densityZone = 0.9 + rand() * 0.1;
      tone = 0.25 + rand() * 0.45;
    } else if (selector > 0.85) {
      // Translucent internal thalamocortical & corpus callosum glow pathways (~8%)
      const t = rand() * Math.PI * 1.15 - 0.15;
      const archR = 0.62 + (rand() - 0.5) * 0.14;
      const spread = (rand() - 0.5) * 0.22;
      const cx = -Math.cos(t) * archR * 1.15 - 0.06;
      const cy = Math.sin(t) * archR * 0.72 + 0.08 + spread;
      const cz = (rand() - 0.5) * 0.42;
      [x0, y0, z0] = rotatePoint(cx, cy, cz, brainPitch, brainYaw, brainRoll);
      stratum = 0.68 + rand() * 0.32;
      size = 0.48 + rand() * 0.95;
      densityZone = 0.32 + rand() * 0.3;
      tone = 0.55 + rand() * 0.45;
    } else if (selector > 0.72) {
      // Cerebellum (horizontally striated sub-occipital dome) + Pons & Brainstem stalk (~13%)
      if (rand() < 0.68) {
        const u = rand() * Math.PI * 2;
        const v = Math.acos(2 * rand() - 1);
        const shell = rand() > 0.18 ? 0.9 + rand() * 0.1 : 0.45 + rand() * 0.45;
        const bx = Math.sin(v) * Math.cos(u);
        const by = Math.cos(v);
        const bz = Math.sin(v) * Math.sin(u);
        const foliaWave = Math.sin(by * 34 + bx * 4.5);
        const folia = foliaWave * 0.042;
        const cbX = 0.64 + bx * (0.44 + folia) * shell;
        const cbY = -0.44 + by * (0.28 + folia) * shell;
        const cbZ = bz * (0.5 + folia) * shell;
        [x0, y0, z0] = rotatePoint(cbX, cbY, cbZ, brainPitch, brainYaw, brainRoll);
        stratum = foliaWave > 0.1 ? 0.58 + rand() * 0.42 : 0.08 + rand() * 0.28;
      } else {
        // Curved anterior Pons belly tapering smoothly into spinal Brainstem
        const t = rand();
        const a = rand() * Math.PI * 2;
        const ponsBelly = Math.exp(-Math.pow((t - 0.18) / 0.16, 2)) * 0.085;
        const rStem = (0.145 - t * 0.055 + ponsBelly) * (rand() > 0.22 ? 0.92 : rand());
        const stX = 0.08 + t * 0.24 - ponsBelly * 0.55 + Math.cos(a) * rStem;
        const stY = -0.42 - t * 0.78;
        const stZ = Math.sin(a) * rStem;
        [x0, y0, z0] = rotatePoint(stX, stY, stZ, brainPitch, brainYaw, brainRoll);
        stratum = rand() > 0.45 ? 0.42 + rand() * 0.48 : 0.14 + rand() * 0.3;
      }
      size = 0.56 + Math.pow(rand(), 1.65) * 1.18;
      densityZone = 0.44 + rand() * 0.3;
      tone = 0.58 + rand() * 0.42;
    } else {
      // Main Cerebral Hemispheres (~72%): sharp outer skin with serpentine sulci crevices & anatomical lobes
      const side = rand() > 0.5 ? 1 : -1;
      const phi = (i + rand() * 0.5) * goldenAngle;
      const cosTheta = 1 - 2 * ((i % 2560) / 2560 + rand() * (1 / 2560));
      const sinTheta = Math.sqrt(Math.max(0, 1 - cosTheta * cosTheta));

      const nx = sinTheta * Math.cos(phi);
      const ny = cosTheta;
      let nz = sinTheta * Math.sin(phi);

      // Sharp sagittal longitudinal fissure separating left and right hemispheres
      if (nz * side < 0) nz *= 0.14;

      // Concentrate 86% tightly on outer cortical surface so folds & outline stay crystal sharp
      const shell = rand() > 0.14 ? 0.93 + rand() * 0.07 : 0.62 + rand() * 0.3;

      let cx = nx * 1.46 * shell;
      let cy = ny * 0.98 * shell + 0.18;
      let cz = nz * 0.88 * shell + side * 0.055;

      // 1. Tapered Frontal Pole + Characteristic Orbital Arch Notch under Frontal Lobe
      if (nx < -0.1) {
        const frontRatio = Math.min(1, (-nx - 0.1) / 0.9);
        cz *= 1.0 - frontRatio * 0.24;
        if (ny < 0.08) {
          // Upward concave orbital surface under frontal brow
          const orbitalScoop = Math.exp(-Math.pow((nx + 0.52) / 0.44, 2)) * 0.28;
          cy += orbitalScoop;
        }
      }

      // 2. Occipital Pole taper & upward posterior notch above cerebellum
      if (nx > 0.45) {
        const backRatio = Math.min(1, (nx - 0.45) / 0.55);
        cz *= 1.0 - backRatio * 0.28;
        if (ny < -0.08) {
          cy += backRatio * 0.22; // Vacates crisp sub-occipital notch for cerebellum
        }
      }

      // 3. Prominent Lateral Temporal Lobe bulging slightly forward-down
      const tempDist = Math.hypot(nx + 0.08, ny + 0.34);
      if (tempDist < 0.62 && Math.abs(nz) > 0.24) {
        const bulge = Math.pow(1 - tempDist / 0.62, 1.4) * 0.24;
        cy -= bulge * 0.82;
        cz += Math.sign(cz) * bulge * 0.65;
      }

      // 4. Diagonal Sylvian Fissure (deep dark crease separating temporal lobe from frontal/parietal)
      const sylvianLineY = -0.02 + (cx + 0.28) * 0.27;
      const distSylvian = Math.abs(cy - sylvianLineY);
      const inSylvianSpan = cx > -0.78 && cx < 0.52 && Math.abs(cz) > 0.34;

      if (inSylvianSpan && distSylvian < 0.115) {
        const creaseDepth = (1 - distSylvian / 0.115) * 0.135;
        cz -= Math.sign(cz) * creaseDepth;
        cy -= creaseDepth * 0.25;
        stratum = 0.04 + rand() * 0.18;
      } else {
        // 5. Domain-warped serpentine Gyri & Sulci network
        const wx = cx + Math.sin(cy * 3.5 + cz * 2.9) * 0.24;
        const wy = cy + Math.cos(cx * 3.3 - cz * 2.6) * 0.22;
        const wz = cz + Math.sin(cx * 3.0 + cy * 3.2) * 0.2;

        const grooveA = Math.abs(Math.sin(wx * 5.6 + wy * 4.2));
        const grooveB = Math.abs(Math.cos(wy * 5.9 - wz * 4.5));
        const foldSignal = Math.min(grooveA, grooveB);

        if (foldSignal < 0.24) {
          // Dark narrow sulcus trench curling across brain surface
          const trench = ((0.24 - foldSignal) / 0.24) * 0.08;
          cx -= nx * trench;
          cy -= ny * trench;
          cz -= nz * trench;
          stratum = 0.04 + rand() * 0.22;
        } else {
          // Pillowy rounded gyrus ridge
          const crown = Math.sqrt(Math.max(0, foldSignal - 0.24)) * 0.055;
          cx += nx * crown;
          cy += ny * crown;
          cz += nz * crown;
          stratum = foldSignal > 0.58 ? 0.64 + rand() * 0.36 : 0.36 + rand() * 0.42;
        }
      }

      [x0, y0, z0] = rotatePoint(cx, cy, cz, brainPitch, brainYaw, brainRoll);
      size = 0.44 + Math.pow(rand(), 1.85) * 1.32;
      densityZone = Math.min(0.84, 0.18 + rand() * 0.42);
      tone = Math.min(1, Math.max(0.28, 0.6 + (rand() - 0.5) * 0.38));
    }
    pos0[i3] = x0;
    pos0[i3 + 1] = y0;
    pos0[i3 + 2] = z0;

    // ── 1. 3D Geodesic / Polyhedral Neural Network Constellation ──
    let x1 = 0;
    let y1 = 0;
    let z1 = 0;
    {
      let nx1 = 0;
      let ny1 = 0;
      let nz1 = 0;
      if (selector > 0.93) {
        const u = rand() * Math.PI * 2;
        const v = Math.acos(2 * rand() - 1);
        const rad = 1.6 + rand() * 0.95;
        nx1 = Math.sin(v) * Math.cos(u) * rad * 1.12;
        ny1 = Math.cos(v) * rad * 0.96;
        nz1 = Math.sin(v) * Math.sin(u) * rad;
      } else if (selector < 0.61) {
        // Dense perfectly round spherical stipple node balls (crisp shell rim + full bright core)
        const node = polyNodes[Math.floor(rand() * polyNodes.length)];
        const a = rand() * Math.PI * 2;
        const b = Math.acos(2 * rand() - 1);
        const isRim = rand() < 0.68;
        const radialFill = isRim ? 0.66 + rand() * 0.34 : Math.pow(rand(), 0.45) * 0.66;
        const rHub = node.radius * radialFill;
        nx1 = node.pos[0] + Math.sin(b) * Math.cos(a) * rHub;
        ny1 = node.pos[1] + Math.cos(b) * rHub;
        nz1 = node.pos[2] + Math.sin(b) * Math.sin(a) * rHub;
      } else {
        // Clean taut dotted synaptic lines cleanly spanning gaps between node balls
        const edge = polyEdges[Math.floor(rand() * polyEdges.length)];
        const nA = edge[0];
        const nB = edge[1];
        const t = 0.08 + rand() * 0.84;
        const jitter = 0.0045;
        nx1 = nA[0] + (nB[0] - nA[0]) * t + (rand() - 0.5) * jitter;
        ny1 = nA[1] + (nB[1] - nA[1]) * t + (rand() - 0.5) * jitter;
        nz1 = nA[2] + (nB[2] - nA[2]) * t + (rand() - 0.5) * jitter;
      }
      [x1, y1, z1] = rotatePoint(nx1, ny1, nz1, 0.08, 0.16, 0.02);
    }
    pos1[i3] = x1;
    pos1[i3 + 1] = y1;
    pos1[i3 + 2] = z1;

    // ── 2. Minimal AI Bot Head (Superellipse Frame, Recessed Visor, Vertical Pill Eyes, Ear Pods, Top Antenna) ──
    let x2 = 0;
    let y2 = 0;
    let z2 = 0;
    {
      let bx = 0;
      let by = 0;
      let bz = 0;
      if (selector > 0.92) {
        const u = rand() * Math.PI * 2;
        const v = Math.acos(2 * rand() - 1);
        const rad = 1.65 + rand() * 1.1;
        bx = Math.sin(v) * Math.cos(u) * rad;
        by = Math.cos(v) * rad;
        bz = Math.sin(v) * Math.sin(u) * rad;
      } else if (selector < 0.22) {
        // Twin prominent vertical pill capsule Eyes
        const eyeSide = rand() > 0.5 ? 1 : -1;
        const u = rand() * Math.PI * 2;
        const v = Math.acos(2 * rand() - 1);
        const shell = rand() > 0.35 ? 0.72 + rand() * 0.28 : rand() * 0.72;
        bx = eyeSide * 0.32 + Math.sin(v) * Math.cos(u) * 0.1 * shell;
        by = -0.02 + Math.cos(v) * 0.21 * shell;
        bz = 0.36 + Math.sin(v) * Math.sin(u) * 0.08 * shell;
      } else if (selector < 0.32) {
        // Single centered vertical top Antenna stalk + glowing circular Orb
        if (rand() < 0.62) {
          const u = rand() * Math.PI * 2;
          const v = Math.acos(2 * rand() - 1);
          const rOrb = Math.pow(rand(), 0.45) * 0.14;
          bx = Math.sin(v) * Math.cos(u) * rOrb;
          by = 1.24 + Math.cos(v) * rOrb;
          bz = Math.sin(v) * Math.sin(u) * rOrb;
        } else {
          const t = rand();
          const a = rand() * Math.PI * 2;
          const rStalk = (0.045 - t * 0.015) * rand();
          bx = Math.cos(a) * rStalk;
          by = 0.72 + t * 0.42;
          bz = Math.sin(a) * rStalk;
        }
      } else if (selector < 0.44) {
        // Symmetrical Left & Right Rounded Side Ear Domes
        const side = rand() > 0.5 ? 1 : -1;
        const u = rand() * Math.PI * 2;
        const v = Math.acos(2 * rand() - 1);
        const shell = rand() > 0.3 ? 0.75 + rand() * 0.25 : rand() * 0.75;
        bx = side * (1.02 + Math.abs(Math.sin(v) * Math.cos(u)) * 0.16 * shell);
        by = -0.02 + Math.cos(v) * 0.31 * shell;
        bz = Math.sin(v) * Math.sin(u) * 0.22 * shell;
      } else if (selector < 0.54) {
        // Delicate inner visor recessed backing perimeter
        const t = rand() * Math.PI * 2;
        const ct = Math.cos(t);
        const st = Math.sin(t);
        const nPow = 3.2;
        const normR = Math.pow(Math.pow(Math.abs(ct), nPow) + Math.pow(Math.abs(st), nPow), -1 / nPow);
        bx = ct * normR * 0.74;
        by = st * normR * 0.5 - 0.02;
        bz = 0.31 + (rand() - 0.5) * 0.04;
      } else {
        // Rounded Wide Superellipse Head Bezel (thick clean rounded silhouette!)
        const t = rand() * Math.PI * 2;
        const ct = Math.cos(t);
        const st = Math.sin(t);
        const nPow = 3.2;
        const normR = Math.pow(Math.pow(Math.abs(ct), nPow) + Math.pow(Math.abs(st), nPow), -1 / nPow);
        // Thickness ring between inner visor (0.76) and outer bezel (1.0)
        const radialBand = 0.76 + rand() * 0.24;
        const zProfile = (rand() * 2 - 1) * 0.38 * Math.sqrt(Math.max(0.1, 1 - Math.pow((radialBand - 0.88) / 0.18, 2)));
        bx = ct * normR * 1.02 * radialBand;
        by = st * normR * 0.74 * radialBand - 0.02;
        bz = zProfile;
      }
      const botScale = 1.25;
      [x2, y2, z2] = rotatePoint(
        bx * botScale,
        (by - 0.08) * botScale,
        bz * botScale,
        0.06,
        0.16,
        -0.02
      );
    }
    pos2[i3] = x2;
    pos2[i3 + 1] = y2;
    pos2[i3 + 2] = z2;

    // ── 3. AI Silicon Processor Chip & Radiating PCB Circuit Traces ──
    let x3 = 0;
    let y3 = 0;
    let z3 = 0;
    {
      let cx3 = 0;
      let cy3 = 0;
      let cz3 = 0;
      if (selector > 0.92) {
        const u = rand() * Math.PI * 2;
        const rad = 1.65 + rand() * 1.25;
        cx3 = Math.cos(u) * rad;
        cy3 = Math.sin(u) * rad;
        cz3 = (rand() - 0.5) * 0.65;
      } else if (selector < 0.38) {
        // Central Square Silicon Die: Perimeter Bezel + 10x10 Pin Dot Matrix + Inner Die Core
        const part = rand();
        if (part < 0.34) {
          // Crisp Square Chip Package Frame
          const edge = Math.floor(rand() * 4);
          const s = (rand() * 2 - 1) * 0.56;
          const border = 0.54 + (rand() - 0.5) * 0.035;
          cx3 = edge === 0 ? border : edge === 1 ? -border : s;
          cy3 = edge === 2 ? border : edge === 3 ? -border : s;
          cz3 = (rand() - 0.5) * 0.06;
        } else if (part < 0.82) {
          // Dense 10x10 Pin Array Dot Grid inside Processor Die
          const gx = Math.floor(rand() * 10);
          const gy = Math.floor(rand() * 10);
          const rDot = rand() * 0.018;
          const a = rand() * Math.PI * 2;
          cx3 = -0.405 + gx * 0.09 + Math.cos(a) * rDot;
          cy3 = -0.405 + gy * 0.09 + Math.sin(a) * rDot;
          cz3 = 0.02 + (rand() - 0.5) * 0.02;
        } else {
          // Dense Inner Core Logic Square
          cx3 = (rand() * 2 - 1) * 0.16;
          cy3 = (rand() * 2 - 1) * 0.16;
          cz3 = 0.045 + (rand() - 0.5) * 0.02;
        }
      } else {
        // Radiating Orthogonal + 45-Degree PCB Traces + Hollow Circular Via Pads
        const trace = pcbTraces[Math.floor(rand() * pcbTraces.length)];
        if (rand() < 0.22) {
          // Circular SMD Via Ring Pad at trace terminal
          const a = rand() * Math.PI * 2;
          const rVia = 0.042 + (rand() - 0.5) * 0.014;
          cx3 = trace.pad[0] + Math.cos(a) * rVia;
          cy3 = trace.pad[1] + Math.sin(a) * rVia;
          cz3 = trace.pad[2] + (rand() - 0.5) * 0.015;
        } else {
          // Sample cleanly along multi-segment PCB bus trace
          const segIdx = Math.floor(rand() * (trace.pts.length - 1));
          const pA = trace.pts[segIdx];
          const pB = trace.pts[segIdx + 1];
          const t = rand();
          const thick = 0.008;
          cx3 = pA[0] + (pB[0] - pA[0]) * t + (rand() - 0.5) * thick;
          cy3 = pA[1] + (pB[1] - pA[1]) * t + (rand() - 0.5) * thick;
          cz3 = pA[2] + (pB[2] - pA[2]) * t + (rand() - 0.5) * thick;
        }
      }
      // Tilted 3D perspective angle showing PCB plane depth cleanly
      [x3, y3, z3] = rotatePoint(cx3, cy3, cz3, -0.58, 0.26, -0.22);
    }
    pos3[i3] = x3;
    pos3[i3 + 1] = y3;
    pos3[i3 + 2] = z3;

    // ── 4. Twisted Figure-8 Möbius Strip Ribbon ──
    let x4 = 0;
    let y4 = 0;
    let z4 = 0;
    if (selector > 0.91) {
      const u = rand() * Math.PI * 2;
      const v = Math.acos(2 * rand() - 1);
      const rad = 1.65 + rand() * 1.15;
      x4 = Math.sin(v) * Math.cos(u) * rad;
      y4 = Math.cos(v) * rad * 0.85;
      z4 = Math.sin(v) * Math.sin(u) * rad;
    } else {
      const u = rand() * Math.PI * 2;
      // Bias density smoothly toward edges to define twisted ribbon contours crisply
      const rawV = rand() * 2 - 1;
      const vEdgeBias = Math.sign(rawV) * Math.pow(Math.abs(rawV), 0.76);
      const halfW = 0.34;
      const v = vEdgeBias * halfW;

      // Figure-8 infinity sweep with continuous single-sided half-twist
      const scaleX = 1.56;
      const scaleY = 0.58;
      const scaleZ = 0.68;

      const cx = scaleX * Math.cos(u);
      const cy = scaleY * Math.sin(2.0 * u);
      const cz = scaleZ * Math.sin(u);

      // Smooth tangent frame & twisting normal/binormal
      const tx = -scaleX * Math.sin(u);
      const ty = 2.0 * scaleY * Math.cos(2.0 * u);
      const tz = scaleZ * Math.cos(u);
      const tLen = Math.hypot(tx, ty, tz) || 1;
      const tnx = tx / tLen;
      const tny = ty / tLen;
      const tnz = tz / tLen;

      // Basis vector + cross products for ribbon frame
      let n1x = -tnz;
      const n1y = 0;
      let n1z = tnx;
      const n1Len = Math.hypot(n1x, n1y, n1z) || 1;
      n1x /= n1Len;
      n1z /= n1Len;
      const n2x = tny * n1z - tnz * n1y;
      const n2y = tnz * n1x - tnx * n1z;
      const n2z = tnx * n1y - tny * n1x;

      const twist = u * 0.5 + 0.4;
      const offsetVecX = Math.cos(twist) * n1x + Math.sin(twist) * n2x;
      const offsetVecY = Math.cos(twist) * n1y + Math.sin(twist) * n2y;
      const offsetVecZ = Math.cos(twist) * n1z + Math.sin(twist) * n2z;

      const mx = cx + v * offsetVecX + (rand() - 0.5) * 0.02;
      const my = cy + v * offsetVecY + (rand() - 0.5) * 0.02;
      const mz = cz + v * offsetVecZ + (rand() - 0.5) * 0.02;
      [x4, y4, z4] = rotatePoint(mx, my, mz, 0.26, 0.18, 0.12);
    }
    pos4[i3] = x4;
    pos4[i3 + 1] = y4;
    pos4[i3 + 2] = z4;

    // Initial wide volumetric scatter
    const scatterAngle = rand() * Math.PI * 2;
    const scatterPhi = Math.acos(2 * rand() - 1);
    const scatterRadius = 3.6 + rand() * 4.2;
    startPositions[i3] = Math.sin(scatterPhi) * Math.cos(scatterAngle) * scatterRadius;
    startPositions[i3 + 1] = Math.cos(scatterPhi) * scatterRadius * 0.78;
    startPositions[i3 + 2] = Math.sin(scatterPhi) * Math.sin(scatterAngle) * scatterRadius;

    randoms[i4] = rand() * Math.PI * 2;
    randoms[i4 + 1] = 0.55 + rand() * 1.05;
    randoms[i4 + 2] = stratum;
    randoms[i4 + 3] = tone;

    sizes[i] = size;
    densityZones[i] = densityZone;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(pos0, 3));
  geometry.setAttribute("aShape1", new THREE.BufferAttribute(pos1, 3));
  geometry.setAttribute("aShape2", new THREE.BufferAttribute(pos2, 3));
  geometry.setAttribute("aShape3", new THREE.BufferAttribute(pos3, 3));
  geometry.setAttribute("aShape4", new THREE.BufferAttribute(pos4, 3));
  geometry.setAttribute("aStartPosition", new THREE.BufferAttribute(startPositions, 3));
  geometry.setAttribute("aRandom", new THREE.BufferAttribute(randoms, 4));
  geometry.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
  geometry.setAttribute("aDensityZone", new THREE.BufferAttribute(densityZones, 1));
  geometry.computeBoundingSphere();

  return geometry;
}

export class ParticlesScene {
  private container: HTMLElement;
  private onWebGLError?: () => void;

  private renderer: THREE.WebGLRenderer | null = null;
  private scene: THREE.Scene | null = null;
  private camera: THREE.PerspectiveCamera | null = null;
  private geometry: THREE.BufferGeometry | null = null;
  private material: THREE.ShaderMaterial | null = null;
  private points: THREE.Points | null = null;

  private tier: DeviceTier;
  private rafId = 0;
  private isInViewport = true;
  private isDestroyed = false;
  private isContextLost = false;
  private prefersReducedMotion = false;

  private startTime = performance.now();
  private lastTime = performance.now();
  private formationProgress = 0;

  private shapeA = 0;
  private shapeB = 0;
  private morphT = 1;

  private targetPointerNdc = new THREE.Vector2(0, 0);
  private smoothPointerNdc = new THREE.Vector2(0, 0);
  private pointerStrengthTarget = 0;
  private pointerStrengthSmooth = 0;
  private mouseWorldSmooth = new THREE.Vector3(1.5, 0, 0);

  private resizeObserver: ResizeObserver | null = null;
  private intersectionObserver: IntersectionObserver | null = null;
  private themeObserver: MutationObserver | null = null;
  private motionQuery: MediaQueryList | null = null;

  constructor(options: ParticleSceneOptions) {
    this.container = options.container;
    this.onWebGLError = options.onWebGLError;
    const startIdx =
      ((options.initialShapeIndex ?? 0) % SCULPTURE_SHAPE_COUNT +
        SCULPTURE_SHAPE_COUNT) %
      SCULPTURE_SHAPE_COUNT;
    this.shapeA = startIdx;
    this.shapeB = startIdx;
    this.morphT = 1;
    this.tier = getDeviceTier(
      typeof window !== "undefined" ? window.innerWidth : 1440
    );

    this.init();
  }

  public setActiveShapeIndex(nextIndex: number): void {
    const normalized =
      ((nextIndex % SCULPTURE_SHAPE_COUNT) + SCULPTURE_SHAPE_COUNT) %
      SCULPTURE_SHAPE_COUNT;
    if (normalized === this.shapeB) return;

    if (this.prefersReducedMotion) {
      this.shapeA = normalized;
      this.shapeB = normalized;
      this.morphT = 1;
      if (this.material) {
        this.material.uniforms.uShapeA.value = normalized;
        this.material.uniforms.uShapeB.value = normalized;
        this.material.uniforms.uMorphT.value = 1;
        this.renderOnce();
      }
      return;
    }

    this.shapeA = this.shapeB;
    this.shapeB = normalized;
    this.morphT = 0;
    if (this.material) {
      this.material.uniforms.uShapeA.value = this.shapeA;
      this.material.uniforms.uShapeB.value = this.shapeB;
      this.material.uniforms.uMorphT.value = 0;
    }
  }

  private init(): void {
    try {
      const rect = this.container.getBoundingClientRect();
      const width = Math.max(1, rect.width || window.innerWidth);
      const height = Math.max(1, rect.height || window.innerHeight);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      this.prefersReducedMotion =
        typeof window !== "undefined" &&
        window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
      if (this.prefersReducedMotion) {
        this.formationProgress = 1;
      }

      const renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
        stencil: false,
        depth: false,
      });
      renderer.setPixelRatio(dpr);
      renderer.setSize(width, height, false);
      renderer.setClearColor(0x000000, 0);
      renderer.domElement.className = "particle-bg-canvas";
      renderer.domElement.setAttribute("aria-hidden", "true");
      this.container.appendChild(renderer.domElement);
      this.renderer = renderer;

      const scene = new THREE.Scene();
      this.scene = scene;

      const aspect = width / height;
      const camera = new THREE.PerspectiveCamera(42, aspect, 0.1, 40);
      camera.position.set(0, 0, this.getCameraDistance(this.tier, aspect));
      this.camera = camera;

      const particleCount = getParticleCountForTier(this.tier);
      const geometry = buildSculptureGeometry(particleCount);
      this.geometry = geometry;

      const palette = this.computeThemePalette();
      const centerOffset = this.getCenterOffset(this.tier, aspect);

      const material = new THREE.ShaderMaterial({
        vertexShader,
        fragmentShader,
        transparent: true,
        depthWrite: false,
        blending: THREE.NormalBlending,
        uniforms: {
          uTime: { value: 0 },
          uFormation: { value: this.formationProgress },
          uShapeA: { value: this.shapeA },
          uShapeB: { value: this.shapeB },
          uMorphT: { value: this.morphT },
          uPixelRatio: { value: dpr },
          uBaseScale: { value: this.getBasePointScale(this.tier, height) },
          uMouseWorld: { value: this.mouseWorldSmooth.clone() },
          uMouseStrength: { value: 0 },
          uReducedMotion: { value: this.prefersReducedMotion ? 1 : 0 },
          uMobileFactor: { value: this.tier === "mobile" || aspect < 1.02 ? 1 : 0 },
          uCenterOffset: { value: centerOffset },
          uColorPrimary: { value: palette.primary },
          uColorRust: { value: palette.rust },
          uColorBrown: { value: palette.brown },
          uColorGrey: { value: palette.grey },
          uColorPeach: { value: palette.peach },
          uIsLightTheme: { value: palette.isLight ? 1 : 0 },
        },
      });
      this.material = material;

      const points = new THREE.Points(geometry, material);
      points.frustumCulled = false;
      scene.add(points);
      this.points = points;

      this.bindEvents();

      if (this.prefersReducedMotion) {
        this.renderOnce();
      } else {
        this.startLoop();
      }
    } catch {
      this.cleanupGpu();
      this.onWebGLError?.();
    }
  }

  private getCameraDistance(tier: DeviceTier, aspect: number): number {
    if (tier === "mobile" || aspect < 0.72) return 6.75;
    if (tier === "tablet" || aspect < 1.05) return 5.65;
    return 5.2;
  }

  private getCenterOffset(tier: DeviceTier, aspect: number): THREE.Vector3 {
    if (tier === "mobile" || aspect < 0.72) return new THREE.Vector3(0.02, -0.02, 0);
    if (tier === "tablet" || aspect < 1.05) return new THREE.Vector3(0.08, -0.02, 0);
    return new THREE.Vector3(1.46, -0.1, 0);
  }

  private getBasePointScale(tier: DeviceTier, height: number): number {
    const heightScale = Math.min(1.25, Math.max(0.75, height / 900));
    if (tier === "mobile") return 3.45 * heightScale;
    if (tier === "tablet") return 3.35 * heightScale;
    return 3.45 * heightScale;
  }

  private computeThemePalette() {
    const root = document.documentElement;
    const isLight = root.getAttribute("data-theme") !== "dark";
    const accentCss =
      getComputedStyle(root).getPropertyValue("--accentColor").trim() || "#F97316";

    const isDefaultOrange =
      accentCss.toLowerCase() === "#f97316" ||
      accentCss.toLowerCase() === "#ff713d";

    const baseAccent = parseColorString(accentCss, "#FF713D");

    if (isLight) {
      // Ink-rich obsidian charcoal & deep terracotta-accent strata for crisp clarity on #F5F1EE
      const primary = isDefaultOrange
        ? new THREE.Color("#EA580C")
        : baseAccent.clone().multiplyScalar(0.86);
      const rust = isDefaultOrange
        ? new THREE.Color("#9A3412")
        : primary.clone().lerp(new THREE.Color("#291712"), 0.45);
      const brown = new THREE.Color("#1E1816");
      const grey = new THREE.Color("#443C39");
      const peach = isDefaultOrange
        ? new THREE.Color("#FB7138")
        : primary.clone().lerp(new THREE.Color("#FED7AA"), 0.2);

      return { isLight, primary, rust, brown, grey, peach };
    }

    // Dark Mode: keep every stratum bright & vibrant inside the active --accentColor spectrum
    const primary = isDefaultOrange ? new THREE.Color("#FF732E") : baseAccent.clone();
    const rust = primary.clone().multiplyScalar(0.84);
    const brown = primary.clone().multiplyScalar(0.62);
    const grey = primary.clone().lerp(new THREE.Color("#FFB27D"), isDefaultOrange ? 0.38 : 0.22);
    const peach = isDefaultOrange
      ? new THREE.Color("#FFBD78")
      : primary.clone().lerp(new THREE.Color("#FFFFFF"), 0.34);

    return { isLight, primary, rust, brown, grey, peach };
  }

  private syncThemeUniforms = (): void => {
    if (!this.material) return;
    const palette = this.computeThemePalette();
    this.material.uniforms.uColorPrimary.value.copy(palette.primary);
    this.material.uniforms.uColorRust.value.copy(palette.rust);
    this.material.uniforms.uColorBrown.value.copy(palette.brown);
    this.material.uniforms.uColorGrey.value.copy(palette.grey);
    this.material.uniforms.uColorPeach.value.copy(palette.peach);
    this.material.uniforms.uIsLightTheme.value = palette.isLight ? 1 : 0;

    if (this.prefersReducedMotion) {
      this.renderOnce();
    }
  };

  private handleResize = (): void => {
    if (!this.renderer || !this.camera || !this.material || this.isDestroyed) {
      return;
    }

    const rect = this.container.getBoundingClientRect();
    const width = Math.max(1, rect.width || window.innerWidth);
    const height = Math.max(1, rect.height || window.innerHeight);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const nextTier = getDeviceTier(window.innerWidth);
    const aspect = width / height;
    if (nextTier !== this.tier && this.points) {
      this.tier = nextTier;
      const nextGeo = buildSculptureGeometry(getParticleCountForTier(nextTier));
      this.geometry?.dispose();
      this.geometry = nextGeo;
      this.points.geometry = nextGeo;
    }

    this.material.uniforms.uMobileFactor.value =
      this.tier === "mobile" || aspect < 1.02 ? 1 : 0;

    this.material.uniforms.uCenterOffset.value.copy(
      this.getCenterOffset(this.tier, aspect)
    );
    this.camera.position.z = this.getCameraDistance(this.tier, aspect);
    this.camera.aspect = aspect;
    this.camera.updateProjectionMatrix();
    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(width, height, false);
    this.material.uniforms.uPixelRatio.value = dpr;
    this.material.uniforms.uBaseScale.value = this.getBasePointScale(
      this.tier,
      height
    );

    if (this.prefersReducedMotion) {
      this.renderOnce();
    }
  };

  private handlePointerMove = (e: PointerEvent): void => {
    const rect = this.container.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = -((e.clientY - rect.top) / rect.height) * 2 + 1;

    this.targetPointerNdc.set(
      Math.max(-1.2, Math.min(1.2, nx)),
      Math.max(-1.2, Math.min(1.2, ny))
    );

    const isInside =
      e.clientX >= rect.left &&
      e.clientX <= rect.right &&
      e.clientY >= rect.top &&
      e.clientY <= rect.bottom;
    this.pointerStrengthTarget = isInside ? 1 : 0;
  };

  private handlePointerLeave = (): void => {
    this.pointerStrengthTarget = 0;
  };

  private handleContextLost = (e: Event): void => {
    e.preventDefault();
    this.isContextLost = true;
    this.stopLoop();
  };

  private handleContextRestored = (): void => {
    this.isContextLost = false;
    this.syncThemeUniforms();
    this.handleResize();
    if (!this.prefersReducedMotion) {
      this.startLoop();
    } else {
      this.renderOnce();
    }
  };

  private handleVisibilityChange = (): void => {
    if (document.hidden) {
      this.stopLoop();
    } else if (this.isInViewport && !this.prefersReducedMotion && !this.isContextLost) {
      this.lastTime = performance.now();
      this.startLoop();
    }
  };

  private bindEvents(): void {
    this.resizeObserver = new ResizeObserver(this.handleResize);
    this.resizeObserver.observe(this.container);

    this.intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        this.isInViewport = entry.isIntersecting;
        if (!this.isInViewport) {
          this.stopLoop();
        } else if (!this.prefersReducedMotion && !document.hidden && !this.isContextLost) {
          this.lastTime = performance.now();
          this.startLoop();
        }
      },
      { threshold: 0.02 }
    );
    this.intersectionObserver.observe(this.container);

    this.themeObserver = new MutationObserver(this.syncThemeUniforms);
    this.themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme", "style", "class"],
    });
    window.addEventListener("accentColorChange", this.syncThemeUniforms);
    window.addEventListener("pointermove", this.handlePointerMove, {
      passive: true,
    });
    window.addEventListener("pointerleave", this.handlePointerLeave);
    document.addEventListener("visibilitychange", this.handleVisibilityChange);

    if (this.renderer) {
      this.renderer.domElement.addEventListener(
        "webglcontextlost",
        this.handleContextLost,
        false
      );
      this.renderer.domElement.addEventListener(
        "webglcontextrestored",
        this.handleContextRestored,
        false
      );
    }

    this.motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    this.motionQuery.addEventListener("change", this.handleMotionPreferenceChange);
  }

  private handleMotionPreferenceChange = (e: MediaQueryListEvent): void => {
    this.prefersReducedMotion = e.matches;
    if (!this.material) return;
    this.material.uniforms.uReducedMotion.value = this.prefersReducedMotion ? 1 : 0;
    if (this.prefersReducedMotion) {
      this.formationProgress = 1;
      this.morphT = 1;
      this.shapeA = this.shapeB;
      this.material.uniforms.uFormation.value = 1;
      this.material.uniforms.uShapeA.value = this.shapeB;
      this.material.uniforms.uMorphT.value = 1;
      this.stopLoop();
      this.renderOnce();
    } else if (this.isInViewport && !document.hidden && !this.isContextLost) {
      this.lastTime = performance.now();
      this.startLoop();
    }
  };

  private renderOnce(): void {
    if (!this.renderer || !this.scene || !this.camera || this.isContextLost) return;
    this.renderer.render(this.scene, this.camera);
  }

  private startLoop(): void {
    if (this.rafId || this.isDestroyed) return;
    const tick = (now: number) => {
      if (this.isDestroyed || this.isContextLost) return;
      this.rafId = window.requestAnimationFrame(tick);

      if (!this.isInViewport || document.hidden || !this.material || !this.camera || !this.renderer || !this.scene) {
        return;
      }

      const dt = Math.min(0.05, Math.max(0.001, (now - this.lastTime) / 1000));
      this.lastTime = now;
      const elapsed = (now - this.startTime) / 1000;

      if (this.formationProgress < 1) {
        this.formationProgress = Math.min(1, this.formationProgress + dt / 2.1);
        this.material.uniforms.uFormation.value = this.formationProgress;
      }

      if (this.morphT < 1) {
        this.morphT = Math.min(1, this.morphT + dt / 1.9);
        this.material.uniforms.uMorphT.value = this.morphT;
        if (this.morphT >= 1) {
          this.shapeA = this.shapeB;
          this.material.uniforms.uShapeA.value = this.shapeB;
        }
      }

      const damp = 1 - Math.exp(-dt * 5.2);
      this.smoothPointerNdc.lerp(this.targetPointerNdc, damp);
      this.pointerStrengthSmooth +=
        (this.pointerStrengthTarget - this.pointerStrengthSmooth) * (1 - Math.exp(-dt * 4.2));

      const proj = new THREE.Vector3(
        this.smoothPointerNdc.x,
        this.smoothPointerNdc.y,
        0.5
      ).unproject(this.camera);
      const dir = proj.sub(this.camera.position).normalize();
      const distanceToPlane = -this.camera.position.z / (dir.z || -1);
      const targetWorld = this.camera.position
        .clone()
        .add(dir.multiplyScalar(distanceToPlane));
      this.mouseWorldSmooth.lerp(targetWorld, damp);

      const targetCamX = this.smoothPointerNdc.x * 0.22;
      const targetCamY = this.smoothPointerNdc.y * 0.14;
      this.camera.position.x += (targetCamX - this.camera.position.x) * damp;
      this.camera.position.y += (targetCamY - this.camera.position.y) * damp;
      this.camera.lookAt(0, 0, 0);

      this.material.uniforms.uTime.value = elapsed;
      this.material.uniforms.uMouseWorld.value.copy(this.mouseWorldSmooth);
      this.material.uniforms.uMouseStrength.value = this.pointerStrengthSmooth;

      this.renderer.render(this.scene, this.camera);
    };

    this.rafId = window.requestAnimationFrame(tick);
  }

  private stopLoop(): void {
    if (this.rafId) {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = 0;
    }
  }

  private cleanupGpu(): void {
    this.stopLoop();
    this.geometry?.dispose();
    this.material?.dispose();
    if (this.renderer) {
      this.renderer.domElement.removeEventListener(
        "webglcontextlost",
        this.handleContextLost
      );
      this.renderer.domElement.removeEventListener(
        "webglcontextrestored",
        this.handleContextRestored
      );
      this.renderer.dispose();
      this.renderer.domElement.remove();
    }
    this.geometry = null;
    this.material = null;
    this.points = null;
    this.renderer = null;
    this.scene = null;
    this.camera = null;
  }

  public destroy(): void {
    if (this.isDestroyed) return;
    this.isDestroyed = true;

    this.resizeObserver?.disconnect();
    this.intersectionObserver?.disconnect();
    this.themeObserver?.disconnect();
    this.motionQuery?.removeEventListener(
      "change",
      this.handleMotionPreferenceChange
    );
    window.removeEventListener("accentColorChange", this.syncThemeUniforms);
    window.removeEventListener("pointermove", this.handlePointerMove);
    window.removeEventListener("pointerleave", this.handlePointerLeave);
    document.removeEventListener("visibilitychange", this.handleVisibilityChange);

    this.cleanupGpu();
  }
}
