import { useEffect, useRef } from "react";

interface Waypoint {
  x: number; // Store width (-0.06..1.06 offscreen doorway portals)
  depth: number; // 0 = rear wall racks, 1 = front promenade
  dwellSec: number;
  browseYaw?: number; // Natural 3/4 gaze while paused (0=front, PI=back racks, +PI/2=right)
  reach?: boolean;
}

interface VisitRoute {
  crossCam: boolean;
  waypoints: Waypoint[];
}

interface PersonArchetype {
  gender: "male" | "female";
  heightScale: number; // Natural human height variation (~0.94..1.05)
  pace: number; // Relaxed retail stroll speed (~0.033..0.041 units/sec)
  coatStyle: "jacket" | "blazer" | "trench";
  coatColor: string;
  coatShade: string;
  coatHighlight: string;
  shirtColor: string;
  pantColor: string;
  pantShade: string;
  shoeColor: string;
  soleColor: string;
  skinColor: string;
  skinShade: string;
  hairColor: string;
  hairStyle: "short" | "sidepart" | "bob" | "wavy" | "updo" | "ponytail";
  bagColor: string | null;
  bagRibbon: string | null;
  bagSide: -1 | 1;
}

interface TimedSegment {
  p0: Waypoint;
  p1: Waypoint;
  prevAnchor: Waypoint;
  nextAnchor: Waypoint;
  tWalkStart: number;
  tWalkEnd: number;
  tDwellEnd: number;
  walkDur: number;
}

interface ActiveShopper {
  gidLabel: string;
  crossCam: boolean;
  tagTone: "hero" | "sky" | "emerald" | "indigo" | "slate" | "amber";
  conf: string;
  person: PersonArchetype;
  segments: TimedSegment[];
  visitDuration: number;
  tLocal: number;
  cooldownSec: number;
  x: number;
  depth: number;
  yaw: number;
  stridePhase: number;
  gaitAmp: number;
  browseBlend: number;
  weightShift: number;
}

interface DetectionTagDraw {
  cx: number;
  boxTop: number;
  boxW: number;
  boxH: number;
  left: number;
  pillW: number;
  pillH: number;
  pillX: number;
  pillY: number;
  tagText: string;
  color: string;
  textColor: string;
  isHero: boolean;
  doorAlpha: number;
  depth: number;
}

/** 14 distinct boutique customers (varied garments, heights, hair, skin tones & shopping bags). */
const PERSON_ARCHETYPES: PersonArchetype[] = [
  {
    gender: "male",
    heightScale: 1.03,
    pace: 0.039,
    coatStyle: "trench",
    coatColor: "#b89b79",
    coatShade: "#8f7455",
    coatHighlight: "#cdb598",
    shirtColor: "#ede8e0",
    pantColor: "#2b3443",
    pantShade: "#1c222e",
    shoeColor: "#1b1e25",
    soleColor: "#ded8ce",
    skinColor: "#e3bc9d",
    skinShade: "#c49675",
    hairColor: "#26211e",
    hairStyle: "short",
    bagColor: "#f3ece1",
    bagRibbon: "#7c6550",
    bagSide: 1,
  },
  {
    gender: "female",
    heightScale: 0.96,
    pace: 0.036,
    coatStyle: "blazer",
    coatColor: "#4f647a",
    coatShade: "#37495c",
    coatHighlight: "#677e96",
    shirtColor: "#f0eee9",
    pantColor: "#2c313b",
    pantShade: "#1c2028",
    shoeColor: "#171a20",
    soleColor: "#333842",
    skinColor: "#dcb090",
    skinShade: "#bc8b69",
    hairColor: "#2c221d",
    hairStyle: "wavy",
    bagColor: "#313640",
    bagRibbon: "#c9bba8",
    bagSide: -1,
  },
  {
    gender: "male",
    heightScale: 1.01,
    pace: 0.037,
    coatStyle: "jacket",
    coatColor: "#546c61",
    coatShade: "#3c5047",
    coatHighlight: "#6d887b",
    shirtColor: "#e6e2da",
    pantColor: "#524c44",
    pantShade: "#3b3630",
    shoeColor: "#201d19",
    soleColor: "#e3ddd4",
    skinColor: "#e7c3a6",
    skinShade: "#c79a79",
    hairColor: "#312925",
    hairStyle: "sidepart",
    bagColor: "#d9ccb9",
    bagRibbon: "#524a42",
    bagSide: 1,
  },
  {
    gender: "female",
    heightScale: 0.95,
    pace: 0.034,
    coatStyle: "trench",
    coatColor: "#d2c5b2",
    coatShade: "#b0a08b",
    coatHighlight: "#e3d9c9",
    shirtColor: "#2b2f38",
    pantColor: "#3b4250",
    pantShade: "#262b36",
    shoeColor: "#1b1d24",
    soleColor: "#363b45",
    skinColor: "#c89572",
    skinShade: "#a57352",
    hairColor: "#221e21",
    hairStyle: "bob",
    bagColor: "#8c6b53",
    bagRibbon: "#e2d6c5",
    bagSide: 1,
  },
  {
    gender: "male",
    heightScale: 1.04,
    pace: 0.040,
    coatStyle: "blazer",
    coatColor: "#3d4654",
    coatShade: "#29303b",
    coatHighlight: "#546072",
    shirtColor: "#f2efe9",
    pantColor: "#635c54",
    pantShade: "#48423c",
    shoeColor: "#2a221d",
    soleColor: "#dfd8ce",
    skinColor: "#e9c5a9",
    skinShade: "#cca080",
    hairColor: "#40312a",
    hairStyle: "short",
    bagColor: null,
    bagRibbon: null,
    bagSide: -1,
  },
  {
    gender: "female",
    heightScale: 0.97,
    pace: 0.035,
    coatStyle: "jacket",
    coatColor: "#856267",
    coatShade: "#63464b",
    coatHighlight: "#9f7a80",
    shirtColor: "#f3ece9",
    pantColor: "#2b313d",
    pantShade: "#1c2029",
    shoeColor: "#181a20",
    soleColor: "#343942",
    skinColor: "#dfb393",
    skinShade: "#be8f6e",
    hairColor: "#222530",
    hairStyle: "updo",
    bagColor: "#ece4d8",
    bagRibbon: "#75595e",
    bagSide: 1,
  },
  {
    gender: "male",
    heightScale: 0.99,
    pace: 0.035,
    coatStyle: "jacket",
    coatColor: "#6d665f",
    coatShade: "#4f4943",
    coatHighlight: "#867f77",
    shirtColor: "#e8e4dd",
    pantColor: "#29303b",
    pantShade: "#1a1f28",
    shoeColor: "#1b1e24",
    soleColor: "#d9d4cb",
    skinColor: "#d5a380",
    skinShade: "#b5815f",
    hairColor: "#23252c",
    hairStyle: "short",
    bagColor: "#ccbca8",
    bagRibbon: "#45403b",
    bagSide: -1,
  },
  {
    gender: "female",
    heightScale: 0.94,
    pace: 0.037,
    coatStyle: "trench",
    coatColor: "#5e6f68",
    coatShade: "#44534d",
    coatHighlight: "#778a82",
    shirtColor: "#f4f1ea",
    pantColor: "#464a54",
    pantShade: "#2f333b",
    shoeColor: "#1e2026",
    soleColor: "#e3ddd4",
    skinColor: "#e8c4aa",
    skinShade: "#c79c7e",
    hairColor: "#523c2f",
    hairStyle: "ponytail",
    bagColor: "#f0e7da",
    bagRibbon: "#5e6f68",
    bagSide: 1,
  },
  {
    gender: "male",
    heightScale: 1.02,
    pace: 0.038,
    coatStyle: "blazer",
    coatColor: "#756a5e",
    coatShade: "#564d44",
    coatHighlight: "#8f8376",
    shirtColor: "#dce2e8",
    pantColor: "#222731",
    pantShade: "#161a21",
    shoeColor: "#161920",
    soleColor: "#d9d4cb",
    skinColor: "#b88360",
    skinShade: "#946140",
    hairColor: "#1e1f24",
    hairStyle: "short",
    bagColor: "#e8dfd2",
    bagRibbon: "#3b3630",
    bagSide: -1,
  },
  {
    gender: "female",
    heightScale: 0.98,
    pace: 0.034,
    coatStyle: "blazer",
    coatColor: "#39404d",
    coatShade: "#262b35",
    coatHighlight: "#515a6b",
    shirtColor: "#ebe2d5",
    pantColor: "#7c7063",
    pantShade: "#5e5449",
    shoeColor: "#24201c",
    soleColor: "#ded7cc",
    skinColor: "#e2b898",
    skinShade: "#c29371",
    hairColor: "#332722",
    hairStyle: "wavy",
    bagColor: null,
    bagRibbon: null,
    bagSide: 1,
  },
  {
    gender: "male",
    heightScale: 1.00,
    pace: 0.036,
    coatStyle: "trench",
    coatColor: "#8b7a68",
    coatShade: "#6b5d4e",
    coatHighlight: "#a3917e",
    shirtColor: "#f3efe8",
    pantColor: "#343b47",
    pantShade: "#222730",
    shoeColor: "#1a1816",
    soleColor: "#ded7cc",
    skinColor: "#deb496",
    skinShade: "#bd9070",
    hairColor: "#2f2826",
    hairStyle: "sidepart",
    bagColor: "#383d47",
    bagRibbon: "#d6cab8",
    bagSide: 1,
  },
  {
    gender: "female",
    heightScale: 0.95,
    pace: 0.038,
    coatStyle: "jacket",
    coatColor: "#a68c74",
    coatShade: "#826b56",
    coatHighlight: "#bda38b",
    shirtColor: "#f5f2ed",
    pantColor: "#282e38",
    pantShade: "#181d25",
    shoeColor: "#1a1c22",
    soleColor: "#ded7cc",
    skinColor: "#ecd0ba",
    skinShade: "#cca589",
    hairColor: "#3d2e27",
    hairStyle: "updo",
    bagColor: "#ede6dc",
    bagRibbon: "#826b56",
    bagSide: -1,
  },
  {
    gender: "male",
    heightScale: 1.03,
    pace: 0.037,
    coatStyle: "jacket",
    coatColor: "#48596b",
    coatShade: "#334150",
    coatHighlight: "#5f7388",
    shirtColor: "#eae5dc",
    pantColor: "#3f3c38",
    pantShade: "#2b2926",
    shoeColor: "#17181c",
    soleColor: "#dad5cc",
    skinColor: "#d3a17f",
    skinShade: "#b07e5c",
    hairColor: "#212228",
    hairStyle: "short",
    bagColor: null,
    bagRibbon: null,
    bagSide: 1,
  },
  {
    gender: "female",
    heightScale: 0.97,
    pace: 0.035,
    coatStyle: "trench",
    coatColor: "#75656b",
    coatShade: "#584a4f",
    coatHighlight: "#8f7d84",
    shirtColor: "#f2ece6",
    pantColor: "#262b34",
    pantShade: "#171a21",
    shoeColor: "#16171c",
    soleColor: "#363b45",
    skinColor: "#c5916f",
    skinShade: "#a26f4f",
    hairColor: "#1d1d24",
    hairStyle: "bob",
    bagColor: "#e8dfd2",
    bagRibbon: "#584a4f",
    bagSide: 1,
  },
];

/** 8 well-distributed boutique paths spanning storefront, display tables, mirror, racks & checkout. */
const VISIT_ROUTES: VisitRoute[] = [
  {
    crossCam: true,
    waypoints: [
      { x: -0.06, depth: 0.72, dwellSec: 0 },
      { x: 0.16, depth: 0.35, dwellSec: 3.6, browseYaw: 2.65, reach: true },
      { x: 0.36, depth: 0.67, dwellSec: 2.4, browseYaw: -2.25, reach: true },
      { x: 0.61, depth: 0.64, dwellSec: 0 },
      { x: 0.76, depth: 0.34, dwellSec: 3.5, browseYaw: 2.55, reach: true },
      { x: 0.87, depth: 0.62, dwellSec: 3.8, browseYaw: 1.9 },
      { x: 1.06, depth: 0.73, dwellSec: 0 },
    ],
  },
  {
    crossCam: true,
    waypoints: [
      { x: 1.06, depth: 0.70, dwellSec: 0 },
      { x: 0.85, depth: 0.62, dwellSec: 3.2, browseYaw: 1.2 },
      { x: 0.65, depth: 0.29, dwellSec: 3.4, browseYaw: 2.7, reach: true },
      { x: 0.39, depth: 0.28, dwellSec: 3.8, browseYaw: 2.85 },
      { x: 0.15, depth: 0.38, dwellSec: 2.6, browseYaw: -2.65, reach: true },
      { x: -0.06, depth: 0.68, dwellSec: 0 },
    ],
  },
  {
    crossCam: true,
    waypoints: [
      { x: -0.06, depth: 0.58, dwellSec: 0 },
      { x: 0.24, depth: 0.69, dwellSec: 3.6, browseYaw: 2.6, reach: true },
      { x: 0.42, depth: 0.42, dwellSec: 0 },
      { x: 0.64, depth: 0.64, dwellSec: 3.2, browseYaw: -2.6, reach: true },
      { x: 0.81, depth: 0.33, dwellSec: 3.2, browseYaw: 2.6 },
      { x: 1.06, depth: 0.76, dwellSec: 0 },
    ],
  },
  {
    crossCam: true,
    waypoints: [
      { x: 1.06, depth: 0.80, dwellSec: 0 },
      { x: 0.74, depth: 0.78, dwellSec: 2.4, browseYaw: -2.4 },
      { x: 0.52, depth: 0.74, dwellSec: 0 },
      { x: 0.28, depth: 0.72, dwellSec: 3.6, browseYaw: -2.75, reach: true },
      { x: 0.13, depth: 0.43, dwellSec: 3.2, browseYaw: -2.55, reach: true },
      { x: -0.06, depth: 0.65, dwellSec: 0 },
    ],
  },
  {
    crossCam: false,
    waypoints: [
      { x: -0.06, depth: 0.66, dwellSec: 0 },
      { x: 0.14, depth: 0.31, dwellSec: 4.0, browseYaw: -2.7, reach: true },
      { x: 0.38, depth: 0.27, dwellSec: 3.8, browseYaw: 2.85 },
      { x: 0.26, depth: 0.69, dwellSec: 3.2, browseYaw: -2.75, reach: true },
      { x: -0.06, depth: 0.76, dwellSec: 0 },
    ],
  },
  {
    crossCam: false,
    waypoints: [
      { x: 1.06, depth: 0.75, dwellSec: 0 },
      { x: 0.84, depth: 0.59, dwellSec: 3.6, browseYaw: 2.0 },
      { x: 0.78, depth: 0.31, dwellSec: 3.6, browseYaw: 2.65 },
      { x: 0.60, depth: 0.27, dwellSec: 3.4, browseYaw: -2.75, reach: true },
      { x: 0.72, depth: 0.75, dwellSec: 0 },
      { x: 1.06, depth: 0.72, dwellSec: 0 },
    ],
  },
  {
    crossCam: true,
    waypoints: [
      { x: -0.06, depth: 0.82, dwellSec: 0 },
      { x: 0.32, depth: 0.82, dwellSec: 0 },
      { x: 0.60, depth: 0.76, dwellSec: 0 },
      { x: 0.69, depth: 0.63, dwellSec: 3.2, browseYaw: -2.55, reach: true },
      { x: 0.88, depth: 0.61, dwellSec: 3.4, browseYaw: 2.1 },
      { x: 1.06, depth: 0.69, dwellSec: 0 },
    ],
  },
  {
    crossCam: true,
    waypoints: [
      { x: 1.06, depth: 0.64, dwellSec: 0 },
      { x: 0.73, depth: 0.28, dwellSec: 3.4, browseYaw: 2.6 },
      { x: 0.50, depth: 0.32, dwellSec: 0 },
      { x: 0.22, depth: 0.31, dwellSec: 3.4, browseYaw: -2.7, reach: true },
      { x: -0.06, depth: 0.62, dwellSec: 0 },
    ],
  },
];

const TAG_TONES: ActiveShopper["tagTone"][] = [
  "hero",
  "sky",
  "emerald",
  "indigo",
  "slate",
  "amber",
];

function buildOneWayItinerary(waypoints: Waypoint[], pace: number): {
  segments: TimedSegment[];
  visitDuration: number;
} {
  const n = waypoints.length;
  const segments: TimedSegment[] = [];
  let cursor = 0;

  for (let i = 0; i < n - 1; i++) {
    const p0 = waypoints[i];
    const p1 = waypoints[i + 1];
    const prevAnchor = i > 0 ? waypoints[i - 1] : waypoints[0];
    const nextAnchor = i + 2 < n ? waypoints[i + 2] : waypoints[n - 1];

    const dist = Math.hypot(p1.x - p0.x, (p1.depth - p0.depth) * 0.45);
    const minDur = p0.dwellSec === 0 && p1.dwellSec === 0 ? 1.8 : 2.6;
    const walkDur = Math.max(minDur, dist / pace);

    const tWalkStart = cursor;
    const tWalkEnd = tWalkStart + walkDur;
    const tDwellEnd = tWalkEnd + p1.dwellSec;

    segments.push({
      p0,
      p1,
      prevAnchor,
      nextAnchor,
      tWalkStart,
      tWalkEnd,
      tDwellEnd,
      walkDur,
    });

    cursor = tDwellEnd;
  }

  return { segments, visitDuration: cursor };
}

function catmullRom(pPrev: number, p0: number, p1: number, pNext: number, t: number): number {
  const t2 = t * t;
  const t3 = t2 * t;
  return (
    0.5 *
    (2 * p0 +
      (-pPrev + p1) * t +
      (2 * pPrev - 5 * p0 + 4 * p1 - pNext) * t2 +
      (-pPrev + 3 * p0 - 3 * p1 + pNext) * t3)
  );
}

function smoothStopRamp(u: number, easeStart: boolean, easeEnd: boolean): { s: number; ds: number } {
  if (easeStart && easeEnd) {
    const s = u * u * u * (10 + u * (-15 + 6 * u));
    const ds = 30 * u * u * (1 - u) * (1 - u);
    return { s, ds };
  }
  if (easeStart && !easeEnd) {
    if (u < 0.4) return { s: 1.5625 * u * u, ds: 3.125 * u };
    return { s: 0.25 + 1.25 * (u - 0.4), ds: 1.25 };
  }
  if (!easeStart && easeEnd) {
    const r = 1 - u;
    if (r < 0.4) return { s: 1 - 1.5625 * r * r, ds: 3.125 * r };
    return { s: 1 - (0.25 + 1.25 * (r - 0.4)), ds: 1.25 };
  }
  return { s: u, ds: 1 };
}

function sampleOneWayVisit(segments: TimedSegment[], visitDuration: number, tLocal: number) {
  const clamped = Math.max(0, Math.min(visitDuration - 0.0001, tLocal));
  const seg = segments.find((s) => clamped < s.tDwellEnd) || segments[segments.length - 1];

  if (clamped >= seg.tWalkEnd) {
    const dwellElapsed = clamped - seg.tWalkEnd;
    const dwellDur = Math.max(0.1, seg.tDwellEnd - seg.tWalkEnd);
    const dwellFrac = dwellElapsed / dwellDur;
    const browseReach = seg.p1.reach
      ? Math.sin(Math.min(1, dwellFrac * 1.15) * Math.PI)
      : 0;
    return {
      x: seg.p1.x,
      depth: seg.p1.depth,
      vx: 0,
      vDepth: 0,
      speedNorm: 0,
      targetYaw: seg.p1.browseYaw ?? 2.6,
      isDwelling: true,
      browseReach,
    };
  }

  const u = Math.max(0, Math.min(1, (clamped - seg.tWalkStart) / seg.walkDur));
  const easeStart = seg.p0.dwellSec > 0;
  const easeEnd = seg.p1.dwellSec > 0;
  const { s, ds } = smoothStopRamp(u, easeStart, easeEnd);

  const pPrevX = seg.p0.dwellSec > 0 ? seg.p0.x : seg.prevAnchor.x;
  const pNextX = seg.p1.dwellSec > 0 ? seg.p1.x : seg.nextAnchor.x;
  const pPrevD = seg.p0.dwellSec > 0 ? seg.p0.depth : seg.prevAnchor.depth;
  const pNextD = seg.p1.dwellSec > 0 ? seg.p1.depth : seg.nextAnchor.depth;

  const eps = 0.004;
  const sNext = Math.min(1, s + eps);
  const sPrev = Math.max(0, s - eps);

  const x = catmullRom(pPrevX, seg.p0.x, seg.p1.x, pNextX, s);
  const depth = Math.max(0.14, Math.min(0.92, catmullRom(pPrevD, seg.p0.depth, seg.p1.depth, pNextD, s)));

  const xA = catmullRom(pPrevX, seg.p0.x, seg.p1.x, pNextX, sPrev);
  const xB = catmullRom(pPrevX, seg.p0.x, seg.p1.x, pNextX, sNext);
  const dA = catmullRom(pPrevD, seg.p0.depth, seg.p1.depth, pNextD, sPrev);
  const dB = catmullRom(pPrevD, seg.p0.depth, seg.p1.depth, pNextD, sNext);

  const denom = Math.max(0.001, sNext - sPrev);
  const vx = ((xB - xA) / denom / seg.walkDur) * ds;
  const vDepth = ((dB - dA) / denom / seg.walkDur) * ds;

  const speedUnits = Math.hypot(vx, vDepth * 0.45);
  const targetYaw = Math.atan2(vx, vDepth * 0.45);

  return {
    x,
    depth,
    vx,
    vDepth,
    speedNorm: speedUnits,
    targetYaw,
    isDwelling: false,
    browseReach: 0,
  };
}

function wrapAngleDelta(current: number, target: number): number {
  let diff = (target - current) % (Math.PI * 2);
  if (diff > Math.PI) diff -= Math.PI * 2;
  if (diff < -Math.PI) diff += Math.PI * 2;
  return diff;
}

function toRgba(color: string, alpha: number): string {
  const c = color.trim();
  if (c.startsWith("#")) {
    let hex = c.slice(1);
    if (hex.length === 3) {
      hex = hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2];
    }
    if (hex.length === 6) {
      const r = parseInt(hex.slice(0, 2), 16);
      const g = parseInt(hex.slice(2, 4), 16);
      const b = parseInt(hex.slice(4, 6), 16);
      if (!Number.isNaN(r) && !Number.isNaN(g) && !Number.isNaN(b)) {
        return `rgba(${r}, ${g}, ${b}, ${alpha})`;
      }
    }
  }
  const rgbMatch = c.match(/^rgba?\(\s*(\d+)\s*[,\s]\s*(\d+)\s*[,\s]\s*(\d+)/i);
  if (rgbMatch) {
    return `rgba(${rgbMatch[1]}, ${rgbMatch[2]}, ${rgbMatch[3]}, ${alpha})`;
  }
  return `rgba(249, 115, 22, ${alpha})`;
}

function withAlpha(
  ctx: CanvasRenderingContext2D,
  color: string,
  alpha: number,
  draw: () => void
) {
  ctx.save();
  ctx.globalAlpha *= alpha;
  ctx.fillStyle = color;
  ctx.strokeStyle = color;
  draw();
  ctx.restore();
}

function readAccentAndTheme() {
  const docEl = document.documentElement;
  const isLight = docEl.getAttribute("data-theme") === "light";
  const accent =
    getComputedStyle(docEl).getPropertyValue("--accentColor").trim() || "#f97316";
  return { isLight, accent };
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

/** Draw tailored garment on wooden hanger with shoulder curve & center drape fold. */
function drawHungGarment(
  ctx: CanvasRenderingContext2D,
  gx: number,
  railY: number,
  gw: number,
  gh: number,
  tone: string,
  shade: string,
  isLight: boolean
) {
  ctx.strokeStyle = isLight ? "rgba(30, 41, 59, 0.36)" : "rgba(255, 255, 255, 0.32)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(gx, railY);
  ctx.lineTo(gx, railY + 4.5);
  ctx.stroke();

  // Warm wooden hanger shoulder arch
  ctx.strokeStyle = isLight ? "#9a7b5c" : "#8c7258";
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(gx - gw * 0.45, railY + 9);
  ctx.quadraticCurveTo(gx, railY + 3.5, gx + gw * 0.45, railY + 9);
  ctx.stroke();

  // Soft cast drop shadow
  ctx.fillStyle = isLight ? "rgba(15, 23, 42, 0.08)" : "rgba(0, 0, 0, 0.25)";
  drawRoundedRect(ctx, gx - gw * 0.46 + 2, railY + 9, gw * 0.92, gh - 2, 2);
  ctx.fill();

  // Tailored shouldered silhouette
  ctx.fillStyle = tone;
  ctx.beginPath();
  ctx.moveTo(gx - gw * 0.18, railY + 6.5);
  ctx.lineTo(gx + gw * 0.18, railY + 6.5);
  ctx.quadraticCurveTo(gx + gw * 0.56, railY + 8, gx + gw * 0.58, railY + 13);
  ctx.lineTo(gx + gw * 0.49, railY + 6 + gh);
  ctx.lineTo(gx - gw * 0.49, railY + 6 + gh);
  ctx.lineTo(gx - gw * 0.58, railY + 13);
  ctx.quadraticCurveTo(gx - gw * 0.56, railY + 8, gx - gw * 0.18, railY + 6.5);
  ctx.closePath();
  ctx.fill();

  // Center lapel / pleat shading line for tailored depth
  ctx.strokeStyle = shade;
  ctx.lineWidth = 0.9;
  ctx.beginPath();
  ctx.moveTo(gx, railY + 10);
  ctx.lineTo(gx, railY + 4 + gh);
  ctx.stroke();
}

/** Organic tapered limb silhouette between two joints. */
function drawTaperedSegment(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  r1: number,
  r2: number,
  fill: string,
  bendOffset = 0
) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;

  const mx = (x1 + x2) * 0.5 + nx * bendOffset;
  const my = (y1 + y2) * 0.5 + ny * bendOffset;
  const rMid = (r1 + r2) * 0.53;

  const p1Ax = x1 + nx * r1;
  const p1Ay = y1 + ny * r1;
  const p2Ax = x2 + nx * r2;
  const p2Ay = y2 + ny * r2;
  const p2Bx = x2 - nx * r2;
  const p2By = y2 - ny * r2;
  const p1Bx = x1 - nx * r1;
  const p1By = y1 - ny * r1;

  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.moveTo(p1Ax, p1Ay);
  ctx.quadraticCurveTo(mx + nx * rMid, my + ny * rMid, p2Ax, p2Ay);
  ctx.quadraticCurveTo(x2 + (dx / len) * r2 * 0.85, y2 + (dy / len) * r2 * 0.85, p2Bx, p2By);
  ctx.quadraticCurveTo(mx - nx * rMid, my - ny * rMid, p1Bx, p1By);
  ctx.quadraticCurveTo(x1 - (dx / len) * r1 * 0.85, y1 - (dy / len) * r1 * 0.85, p1Ax, p1Ay);
  ctx.closePath();
  ctx.fill();
}

/** 2.5D Perspective Clothing Boutique Architecture + Clean Frameless Camera HUD Overlays. */
function drawStoreBackdrop(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  isLight: boolean,
  accent: string
) {
  const floorTopY = h * 0.625;
  const uiS = Math.min(h / 335, w / 530);

  // 1. Back Wall Plaster Gradient
  const wallGrad = ctx.createLinearGradient(0, 0, 0, floorTopY);
  if (isLight) {
    wallGrad.addColorStop(0, "#f2ece3");
    wallGrad.addColorStop(0.68, "#eae1d4");
    wallGrad.addColorStop(1, "#dfd4c3");
  } else {
    wallGrad.addColorStop(0, "#0e121c");
    wallGrad.addColorStop(0.68, "#131927");
    wallGrad.addColorStop(1, "#182031");
  }
  ctx.fillStyle = wallGrad;
  ctx.fillRect(0, 0, w, floorTopY);

  // Architectural Ceiling Soffit Band (houses cameras & floating telemetry without nested box)
  const soffitH = h * 0.145;
  ctx.fillStyle = isLight ? "rgba(227, 217, 203, 0.55)" : "rgba(10, 14, 22, 0.55)";
  ctx.fillRect(0, 0, w, soffitH);
  ctx.strokeStyle = isLight ? "rgba(30, 41, 59, 0.08)" : "rgba(255, 255, 255, 0.06)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(0, soffitH);
  ctx.lineTo(w, soffitH);
  ctx.stroke();

  // 2. Generous 2.5D Perspective Limestone/Oak Showroom Floor
  const floorGrad = ctx.createLinearGradient(0, floorTopY, 0, h);
  if (isLight) {
    floorGrad.addColorStop(0, "#d5c8b5");
    floorGrad.addColorStop(0.55, "#ddd1c0");
    floorGrad.addColorStop(1, "#c8baa6");
  } else {
    floorGrad.addColorStop(0, "#192030");
    floorGrad.addColorStop(0.55, "#151b29");
    floorGrad.addColorStop(1, "#101521");
  }
  ctx.fillStyle = floorGrad;
  ctx.fillRect(0, floorTopY, w, h - floorTopY);

  ctx.strokeStyle = isLight ? "rgba(30, 41, 59, 0.16)" : "rgba(255, 255, 255, 0.12)";
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(0, floorTopY);
  ctx.lineTo(w, floorTopY);
  ctx.stroke();

  // Subtle Perspective Floor Tiles
  ctx.strokeStyle = isLight ? "rgba(15, 23, 42, 0.06)" : "rgba(255, 255, 255, 0.045)";
  ctx.lineWidth = 1;
  for (let i = 1; i <= 9; i++) {
    const t = i / 10;
    const xTop = w * t;
    const xBot = w * 0.5 + (xTop - w * 0.5) * 1.48;
    ctx.beginPath();
    ctx.moveTo(xTop, floorTopY);
    ctx.lineTo(xBot, h);
    ctx.stroke();
  }
  for (const rowFrac of [0.22, 0.52, 0.84]) {
    const ry = floorTopY + (h - floorTopY) * rowFrac;
    ctx.beginPath();
    ctx.moveTo(0, ry);
    ctx.lineTo(w, ry);
    ctx.stroke();
  }

  // Woven Wool Display Rugs beneath Central Fixtures
  ctx.fillStyle = isLight ? "rgba(158, 138, 114, 0.19)" : "rgba(148, 163, 184, 0.06)";
  drawRoundedRect(ctx, w * 0.175, floorTopY + (h - floorTopY) * 0.27, w * 0.215, (h - floorTopY) * 0.37, 4);
  ctx.fill();
  drawRoundedRect(ctx, w * 0.565, floorTopY + (h - floorTopY) * 0.24, w * 0.195, (h - floorTopY) * 0.35, 4);
  ctx.fill();

  // 3. Storefront Glass Entrance Portal (Left)
  const doorW = w * 0.072;
  const doorY = soffitH + h * 0.02;
  const doorH = floorTopY - doorY;
  const doorGlow = ctx.createLinearGradient(0, doorY, doorW, doorY);
  if (isLight) {
    doorGlow.addColorStop(0, "rgba(255, 252, 246, 0.92)");
    doorGlow.addColorStop(1, "rgba(235, 224, 206, 0.35)");
  } else {
    doorGlow.addColorStop(0, "rgba(186, 210, 235, 0.13)");
    doorGlow.addColorStop(1, "rgba(20, 28, 44, 0.03)");
  }
  ctx.fillStyle = doorGlow;
  ctx.fillRect(0, doorY, doorW, doorH);
  ctx.strokeStyle = isLight ? "rgba(30, 41, 59, 0.18)" : "rgba(255, 255, 255, 0.12)";
  ctx.strokeRect(0, doorY, doorW, doorH);

  // 4. Built-in Recessed Boutique Bays & Architectural Oak Slats
  const bays = [
    { x: 0.095, w: 0.22 },
    { x: 0.33, w: 0.135 },
    { x: 0.535, w: 0.215 },
    { x: 0.77, w: 0.175 },
  ];
  for (const bay of bays) {
    const bx = w * bay.x;
    const bw = w * bay.w;
    const by = soffitH + h * 0.02;
    const bh = floorTopY - by;
    ctx.fillStyle = isLight ? "rgba(255, 255, 255, 0.36)" : "rgba(255, 255, 255, 0.025)";
    ctx.strokeStyle = isLight ? "rgba(15, 23, 42, 0.08)" : "rgba(255, 255, 255, 0.075)";
    ctx.lineWidth = 1;
    drawRoundedRect(ctx, bx, by, bw, bh, 4);
    ctx.fill();
    ctx.stroke();

    const cx = bx + bw * 0.5;
    const spot = ctx.createRadialGradient(cx, by + 4, 2, cx, by + bh * 0.44, bw * 0.85);
    spot.addColorStop(0, isLight ? "rgba(232, 184, 130, 0.26)" : "rgba(238, 194, 140, 0.12)");
    spot.addColorStop(1, "rgba(238, 194, 140, 0)");
    ctx.fillStyle = spot;
    ctx.fillRect(bx, by, bw, bh);
  }

  // Architectural Oak Slat Feature Trim behind Mirror & CAM 02 Lookbook Frame
  ctx.strokeStyle = isLight ? "rgba(145, 118, 92, 0.18)" : "rgba(255, 255, 255, 0.05)";
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 6; i++) {
    const sx = w * (0.338 + i * 0.008);
    ctx.beginPath();
    ctx.moveTo(sx, soffitH + h * 0.04);
    ctx.lineTo(sx, floorTopY - 4);
    ctx.stroke();
  }

  // Flush Recessed Architectural Ceiling Track Downlights (clean overhead soffit line)
  for (const lxNorm of [0.205, 0.398, 0.642, 0.858]) {
    const lx = w * lxNorm;
    ctx.fillStyle = isLight ? "#4b5563" : "#64748b";
    drawRoundedRect(ctx, lx - 9 * uiS, soffitH - 2 * uiS, 18 * uiS, 3.6 * uiS, 1.8 * uiS);
    ctx.fill();
    withAlpha(ctx, isLight ? "#f59e0b" : "#fde68a", isLight ? 0.35 : 0.45, () => {
      drawRoundedRect(ctx, lx - 6 * uiS, soffitH + 1 * uiS, 12 * uiS, 1.4 * uiS, 0.7 * uiS);
      ctx.fill();
    });
  }

  // 5. CAM 01 Wall Wardrobe Rail & Tailored Coats on Wooden Hangers
  const rack1X1 = w * 0.11;
  const rack1X2 = w * 0.295;
  const rail1Y = h * 0.285;
  ctx.strokeStyle = isLight ? "rgba(30, 41, 59, 0.48)" : "rgba(226, 232, 240, 0.42)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(rack1X1, rail1Y);
  ctx.lineTo(rack1X2, rail1Y);
  ctx.stroke();

  const rack1Coats = [
    { tone: "#8c7a6b", shade: "#6e5e50" },
    { tone: "#b98e68", shade: "#946d4c" },
    { tone: "#586e82", shade: "#3f5263" },
    { tone: "#676f7d", shade: "#4d5461" },
    { tone: "#5f776c", shade: "#445950" },
    { tone: "#987c6e", shade: "#755d51" },
  ];
  rack1Coats.forEach((c, idx) => {
    const gx = rack1X1 + (rack1X2 - rack1X1) * (0.09 + idx * 0.164);
    const gw = (rack1X2 - rack1X1) * 0.12;
    const gh = h * (0.145 + (idx % 2) * 0.024);
    drawHungGarment(ctx, gx, rail1Y, gw, gh, c.tone, c.shade, isLight);
  });

  // Lower Walnut Merchandise Shelf & Folded Knits (Zone 1)
  const shelfY = h * 0.51;
  ctx.fillStyle = isLight ? "rgba(15, 23, 42, 0.08)" : "rgba(0, 0, 0, 0.28)";
  ctx.fillRect(rack1X1, shelfY + 2, rack1X2 - rack1X1, 3.5);
  ctx.strokeStyle = isLight ? "rgba(45, 38, 32, 0.45)" : "rgba(255, 255, 255, 0.28)";
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(rack1X1, shelfY);
  ctx.lineTo(rack1X2, shelfY);
  ctx.stroke();

  ["#8c7b6d", "#c4a688", "#5f7185", "#a78c73"].forEach((sc, idx) => {
    const sx = rack1X1 + (rack1X2 - rack1X1) * (0.06 + idx * 0.24);
    const sw = (rack1X2 - rack1X1) * 0.17;
    ctx.fillStyle = sc;
    drawRoundedRect(ctx, sx, shelfY - 8 * uiS, sw, 7 * uiS, 1.5 * uiS);
    ctx.fill();
    drawRoundedRect(ctx, sx + 1.5 * uiS, shelfY - 14.5 * uiS, sw - 3 * uiS, 5.8 * uiS, 1.5 * uiS);
    ctx.fill();
  });

  // 6. Arched Boutique Mirror & Potted Ceramic Olive Plant
  const mX = w * 0.365;
  const mW = w * 0.078;
  const mTop = h * 0.22;
  const mH = floorTopY - mTop - 2;
  ctx.fillStyle = isLight ? "rgba(255, 255, 255, 0.72)" : "rgba(148, 163, 184, 0.10)";
  ctx.strokeStyle = isLight ? "rgba(74, 62, 50, 0.34)" : "rgba(255, 255, 255, 0.22)";
  ctx.lineWidth = 1.8;
  drawRoundedRect(ctx, mX, mTop, mW, mH, mW * 0.5);
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = isLight ? "rgba(255, 255, 255, 0.9)" : "rgba(255, 255, 255, 0.15)";
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(mX + mW * 0.24, mTop + mH * 0.26);
  ctx.lineTo(mX + mW * 0.74, mTop + mH * 0.12);
  ctx.stroke();

  // Organic Boutique Ceramic Planter & Olive Leaves next to Mirror
  const plX = w * 0.456;
  const plBaseY = floorTopY + 3 * uiS;
  ctx.fillStyle = isLight ? "#c6b9a8" : "#3a4252";
  drawRoundedRect(ctx, plX - 7 * uiS, plBaseY - 18 * uiS, 14 * uiS, 18 * uiS, 2.5 * uiS);
  ctx.fill();
  ctx.strokeStyle = isLight ? "#4d5949" : "#647a63";
  ctx.lineWidth = 1.3 * uiS;
  ctx.beginPath();
  ctx.moveTo(plX, plBaseY - 18 * uiS);
  ctx.quadraticCurveTo(plX - 3 * uiS, plBaseY - 34 * uiS, plX + 2 * uiS, plBaseY - 46 * uiS);
  ctx.stroke();
  const leafFill = isLight ? "#5e7257" : "#4b634b";
  for (const [ox, oy, ang] of [
    [-5, -26, -0.5],
    [5, -30, 0.6],
    [-4, -38, -0.4],
    [4, -42, 0.5],
    [1, -48, 0.1],
  ] as const) {
    ctx.fillStyle = leafFill;
    ctx.beginPath();
    ctx.ellipse(plX + ox * uiS, plBaseY + oy * uiS, 5.2 * uiS, 2.4 * uiS, ang, 0, Math.PI * 2);
    ctx.fill();
  }

  // 7. CAM 02 Rear Boutique Wardrobe + Linen Dressmaker Mannequin
  const z2X1 = w * 0.555;
  const z2X2 = w * 0.728;
  const z2RailY = h * 0.295;
  ctx.strokeStyle = isLight ? "rgba(30, 41, 59, 0.44)" : "rgba(226, 232, 240, 0.36)";
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(z2X1, z2RailY);
  ctx.lineTo(z2X2, z2RailY);
  ctx.stroke();

  const rack2Coats = [
    { tone: "#6d7a8a", shade: "#4e5966" },
    { tone: "#be946f", shade: "#987150" },
    { tone: "#5d776c", shade: "#435950" },
    { tone: "#83696d", shade: "#634c50" },
    { tone: "#8d7c6c", shade: "#6b5c4e" },
  ];
  rack2Coats.forEach((c, idx) => {
    const gx = z2X1 + (z2X2 - z2X1) * (0.1 + idx * 0.2);
    const gw = (z2X2 - z2X1) * 0.145;
    const gh = h * 0.155;
    drawHungGarment(ctx, gx, z2RailY, gw, gh, c.tone, c.shade, isLight);
  });

  // Minimalist Tailor Mannequin Bust Form
  const manX = w * 0.778;
  const manBaseY = floorTopY + 3 * uiS;
  ctx.strokeStyle = isLight ? "#475569" : "#94a3b8";
  ctx.lineWidth = 2 * uiS;
  ctx.beginPath();
  ctx.moveTo(manX, manBaseY);
  ctx.lineTo(manX, h * 0.36);
  ctx.moveTo(manX - 8 * uiS, manBaseY);
  ctx.lineTo(manX + 8 * uiS, manBaseY);
  ctx.stroke();
  ctx.fillStyle = "#c9b8a3";
  ctx.beginPath();
  ctx.moveTo(manX - 7.5 * uiS, h * 0.37);
  ctx.lineTo(manX + 7.5 * uiS, h * 0.37);
  ctx.lineTo(manX + 5.5 * uiS, h * 0.47);
  ctx.lineTo(manX + 7 * uiS, h * 0.53);
  ctx.lineTo(manX - 7 * uiS, h * 0.53);
  ctx.lineTo(manX - 5.5 * uiS, h * 0.47);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#5a6b7d";
  ctx.beginPath();
  ctx.moveTo(manX - 8.5 * uiS, h * 0.37);
  ctx.lineTo(manX + 8.5 * uiS, h * 0.37);
  ctx.lineTo(manX + 9 * uiS, h * 0.55);
  ctx.lineTo(manX - 9 * uiS, h * 0.55);
  ctx.closePath();
  ctx.fill();

  // Right Corridor Exit Frame
  const exitX = w * 0.96;
  ctx.strokeStyle = isLight ? "rgba(30, 41, 59, 0.18)" : "rgba(255, 255, 255, 0.12)";
  ctx.strokeRect(exitX, doorY, w - exitX, doorH);

  // 8. Wall-Mounted Architectural Bullet CCTV Cameras + Full-Zone FOV Coverage Cones
  const drawBulletCamera = (wallX: number, dir: 1 | -1) => {
    const baseY = Math.max(46, soffitH + 16 * uiS);
    const pivotX = wallX + dir * 13 * uiS;
    const pivotY = baseY + 1 * uiS;

    // Clear half-store FOV surveillance coverage cone stopping crisply at center blind-gap partition
    const lensTipX = pivotX + dir * 16 * uiS;
    const lensTipY = pivotY + 6 * uiS;
    const farEdgeX = w * 0.5 - dir * 11;
    const farEdgeY = floorTopY + (h - floorTopY) * 0.64;
    const nearEdgeX = wallX + dir * w * 0.025;
    const nearEdgeY = h * 0.96;

    const beamGrad = ctx.createLinearGradient(lensTipX, lensTipY, farEdgeX, farEdgeY);
    beamGrad.addColorStop(0, toRgba(accent, isLight ? 0.19 : 0.22));
    beamGrad.addColorStop(0.55, toRgba(accent, isLight ? 0.08 : 0.10));
    beamGrad.addColorStop(1, toRgba(accent, isLight ? 0.02 : 0.03));
    ctx.fillStyle = beamGrad;
    ctx.beginPath();
    ctx.moveTo(lensTipX, lensTipY);
    ctx.lineTo(farEdgeX, farEdgeY);
    ctx.lineTo(nearEdgeX, nearEdgeY);
    ctx.closePath();
    ctx.fill();

    // Subtle dashed optical FOV sightline boundary rays so website visitors clearly see camera coverage area
    ctx.save();
    ctx.strokeStyle = toRgba(accent, isLight ? 0.22 : 0.24);
    ctx.lineWidth = 1;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(lensTipX, lensTipY);
    ctx.lineTo(farEdgeX, farEdgeY);
    ctx.moveTo(lensTipX, lensTipY);
    ctx.lineTo(nearEdgeX, nearEdgeY);
    ctx.stroke();
    ctx.restore();

    // Wall mount backplate with corner fastener dots
    const plateW = 5.2 * uiS;
    const plateH = 14.5 * uiS;
    const plateX = dir === 1 ? wallX - 2 * uiS : wallX - plateW + 2 * uiS;
    const plateY = baseY - 4 * uiS;
    ctx.fillStyle = isLight ? "#b8c0cc" : "#cbd5e1";
    ctx.strokeStyle = isLight ? "rgba(15, 23, 42, 0.24)" : "rgba(15, 23, 42, 0.45)";
    ctx.lineWidth = 0.85 * uiS;
    drawRoundedRect(ctx, plateX, plateY, plateW, plateH, 1.5 * uiS);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = isLight ? "#475569" : "#334155";
    ctx.beginPath();
    ctx.arc(plateX + plateW * 0.5, plateY + 2.5 * uiS, 0.9 * uiS, 0, Math.PI * 2);
    ctx.arc(plateX + plateW * 0.5, plateY + plateH - 2.5 * uiS, 0.9 * uiS, 0, Math.PI * 2);
    ctx.fill();

    // Articulated lower wall strut + camera gimbal knuckle
    ctx.strokeStyle = isLight ? "#94a3b8" : "#9ba6b7";
    ctx.lineWidth = 2.8 * uiS;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(wallX + dir * 2.5 * uiS, plateY + plateH * 0.62);
    ctx.lineTo(pivotX - dir * 3 * uiS, pivotY + 6.5 * uiS);
    ctx.lineTo(pivotX, pivotY + 2.5 * uiS);
    ctx.stroke();

    ctx.fillStyle = isLight ? "#7b8696" : "#64748b";
    drawRoundedRect(ctx, pivotX - 2.5 * uiS, pivotY + 0.5 * uiS, 5 * uiS, 3.2 * uiS, 1 * uiS);
    ctx.fill();

    // Angled Cylindrical Bullet Camera Housing (~21 deg downward aim)
    ctx.save();
    ctx.translate(pivotX, pivotY - 2 * uiS);
    ctx.rotate(dir * 0.36);

    const xBack = dir === 1 ? -7.5 * uiS : -14.5 * uiS;
    const bodyLen = 22 * uiS;
    const bodyH = 10.2 * uiS;
    const bodyTop = -bodyH * 0.5;

    // Cylindrical body shading gradient
    const bodyGrad = ctx.createLinearGradient(0, bodyTop, 0, bodyTop + bodyH);
    bodyGrad.addColorStop(0, "#f1f5f9");
    bodyGrad.addColorStop(0.55, "#d8dee8");
    bodyGrad.addColorStop(1, "#94a0b2");
    ctx.fillStyle = bodyGrad;
    ctx.strokeStyle = "rgba(15, 23, 42, 0.28)";
    ctx.lineWidth = 0.8 * uiS;
    drawRoundedRect(ctx, xBack, bodyTop, bodyLen, bodyH, 3.2 * uiS);
    ctx.fill();
    ctx.stroke();

    // Housing collar seam ring
    const seamX = dir === 1 ? xBack + bodyLen * 0.64 : xBack + bodyLen * 0.36;
    ctx.strokeStyle = "rgba(30, 41, 59, 0.22)";
    ctx.lineWidth = 0.9 * uiS;
    ctx.beginPath();
    ctx.moveTo(seamX, bodyTop + 0.8 * uiS);
    ctx.lineTo(seamX, bodyTop + bodyH - 0.8 * uiS);
    ctx.stroke();

    // Extended protective top sun-visor hood
    const frontX = dir === 1 ? xBack + bodyLen : xBack;
    ctx.fillStyle = "#e2e8f0";
    ctx.beginPath();
    ctx.moveTo(frontX - dir * 7 * uiS, bodyTop - 1.0 * uiS);
    ctx.lineTo(frontX + dir * 4.2 * uiS, bodyTop - 1.0 * uiS);
    ctx.lineTo(frontX + dir * 2.2 * uiS, bodyTop + 2.6 * uiS);
    ctx.lineTo(frontX - dir * 7 * uiS, bodyTop + 1.5 * uiS);
    ctx.closePath();
    ctx.fill();

    // Front Optical Glass Lens Assembly & Multi-Ring Barrel
    const bezelX = frontX - dir * 0.6 * uiS;
    ctx.fillStyle = "#111622";
    ctx.strokeStyle = "#f1f5f9";
    ctx.lineWidth = 1.0 * uiS;
    ctx.beginPath();
    ctx.ellipse(bezelX, 0.3 * uiS, 2.7 * uiS, 4.3 * uiS, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Inner optical lens element + soft glass specular glint
    ctx.fillStyle = "#060911";
    ctx.beginPath();
    ctx.ellipse(bezelX + dir * 0.4 * uiS, 0.3 * uiS, 1.5 * uiS, 2.4 * uiS, 0, 0, Math.PI * 2);
    ctx.fill();

    withAlpha(ctx, "#38bdf8", 0.55, () => {
      ctx.beginPath();
      ctx.ellipse(bezelX + dir * 0.2 * uiS, -1.0 * uiS, 0.7 * uiS, 1.1 * uiS, 0, 0, Math.PI * 2);
      ctx.fill();
    });

    // Active green status / recording indicator LED on bezel rim
    ctx.fillStyle = "#22c55e";
    ctx.beginPath();
    ctx.arc(bezelX - dir * 0.8 * uiS, 3.2 * uiS, 0.9 * uiS, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  };
  drawBulletCamera(w * 0.022, 1);
  drawBulletCamera(w * 0.978, -1);
}

/** Draw Crisp Minimal CAM 01 / CAM 02 Titles & Clear Cross-Camera Handoff Status ON TOP of Partition. */
function drawCameraHudOverlay(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  isLight: boolean,
  accent: string,
  crossingGid: string | null
) {
  const soffitH = h * 0.145;
  const uiS = Math.min(h / 335, w / 530);
  const hudY = Math.max(48, soffitH + 15.5 * uiS);
  const pillH = 17.5 * uiS;
  const pillBg = isLight ? "rgba(255, 255, 255, 0.90)" : "rgba(12, 16, 26, 0.86)";
  const pillBorder = isLight ? "rgba(15, 23, 42, 0.14)" : "rgba(255, 255, 255, 0.18)";
  const textInk = isLight ? "#0f172a" : "#f8fafc";

  ctx.save();
  ctx.textBaseline = "middle";

  const drawCamBadge = (anchorX: number, align: "left" | "right", label: string) => {
    ctx.font = `700 ${Math.max(8, Math.round(7.8 * uiS))}px "Geist Mono", monospace`;
    const labelW = ctx.measureText(label).width;
    const padX = 8.5 * uiS;
    const dotSpace = 8.5 * uiS;
    const totalW = padX * 2 + dotSpace + labelW;
    const xLeft = align === "right" ? anchorX - totalW : anchorX;

    ctx.fillStyle = pillBg;
    ctx.strokeStyle = pillBorder;
    ctx.lineWidth = 1;
    drawRoundedRect(ctx, xLeft, hudY - pillH * 0.5, totalW, pillH, pillH * 0.5);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#22c55e";
    ctx.beginPath();
    ctx.arc(xLeft + padX + 2.5 * uiS, hudY, 2.3 * uiS, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = textInk;
    ctx.fillText(label, xLeft + padX + dotSpace, hudY + 0.5);
  };

  // Minimal clear titles right beside bullet cameras
  const camClearX = Math.max(w * 0.095, w * 0.022 + 34 * uiS);
  drawCamBadge(camClearX, "left", "CAM 01");
  drawCamBadge(w - camClearX, "right", "CAM 02");

  // Clear Cross-Camera Re-ID Bridge Status directly above Center Blind-Gap Partition
  const isActive = crossingGid !== null;
  const cleanGid = crossingGid ? crossingGid.replace(" ✓", "") : "";
  const midLabel = isActive ? `SAME ID · ${cleanGid} ✓` : "CROSS-CAM RE-ID ✓";
  ctx.font = `700 ${Math.max(7.5, Math.round(7.2 * uiS))}px "Geist Mono", monospace`;
  const midTextW = ctx.measureText(midLabel).width;
  const midW = midTextW + 16 * uiS;
  const midX = w * 0.5 - midW * 0.5;

  ctx.fillStyle = isLight ? "rgba(255, 255, 255, 0.94)" : "rgba(12, 16, 26, 0.92)";
  drawRoundedRect(ctx, midX, hudY - pillH * 0.5, midW, pillH, pillH * 0.5);
  ctx.fill();

  withAlpha(ctx, accent, isActive ? 0.24 : 0.14, () => {
    drawRoundedRect(ctx, midX, hudY - pillH * 0.5, midW, pillH, pillH * 0.5);
    ctx.fill();
  });
  withAlpha(ctx, accent, isActive ? 0.72 : 0.42, () => {
    ctx.lineWidth = 1;
    drawRoundedRect(ctx, midX, hudY - pillH * 0.5, midW, pillH, pillH * 0.5);
    ctx.stroke();
  });

  ctx.fillStyle = accent;
  ctx.fillText(midLabel, midX + 8 * uiS, hudY + 0.5);
  ctx.restore();
}

/** Mid-ground Z-sorted boutique fixtures. */
function drawMidFloorTable(ctx: CanvasRenderingContext2D, w: number, h: number, isLight: boolean) {
  const floorTopY = h * 0.625;
  const footY = floorTopY + (h - floorTopY) * 0.50;
  const s = Math.min(h / 335, w / 530);
  const tx = w * 0.215;
  const tw = w * 0.13;
  const topY = footY - 34 * s;

  ctx.fillStyle = isLight ? "rgba(15, 23, 42, 0.14)" : "rgba(0, 0, 0, 0.34)";
  drawRoundedRect(ctx, tx - 3 * s, footY - 2 * s, tw + 6 * s, 5 * s, 2.5 * s);
  ctx.fill();

  ctx.strokeStyle = isLight ? "#4b4238" : "#475569";
  ctx.lineWidth = 2.6 * s;
  ctx.beginPath();
  ctx.moveTo(tx + 8 * s, topY + 6 * s);
  ctx.lineTo(tx + 8 * s, footY);
  ctx.moveTo(tx + tw - 8 * s, topY + 6 * s);
  ctx.lineTo(tx + tw - 8 * s, footY);
  ctx.stroke();

  const stacks = ["#6d7d8e", "#c29c76", "#8c696d"];
  stacks.forEach((sc, i) => {
    const sx = tx + tw * (0.1 + i * 0.29);
    const sw = tw * 0.23;
    ctx.fillStyle = sc;
    drawRoundedRect(ctx, sx, topY - 7 * s, sw, 7 * s, 1.5 * s);
    ctx.fill();
    drawRoundedRect(ctx, sx + 1.5 * s, topY - 13 * s, sw - 3 * s, 5.5 * s, 1.5 * s);
    ctx.fill();
  });

  ctx.fillStyle = isLight ? "#e6ddd0" : "#222938";
  ctx.strokeStyle = isLight ? "rgba(30, 41, 59, 0.22)" : "rgba(255, 255, 255, 0.15)";
  ctx.lineWidth = 1;
  drawRoundedRect(ctx, tx, topY, tw, 7.5 * s, 2 * s);
  ctx.fill();
  ctx.stroke();
}

function drawMidFloorRack(ctx: CanvasRenderingContext2D, w: number, h: number, isLight: boolean) {
  const floorTopY = h * 0.625;
  const footY = floorTopY + (h - floorTopY) * 0.45;
  const s = Math.min(h / 335, w / 530);
  const rx1 = w * 0.59;
  const rx2 = w * 0.705;
  const railY = footY - 52 * s;

  ctx.fillStyle = isLight ? "rgba(15, 23, 42, 0.12)" : "rgba(0, 0, 0, 0.30)";
  drawRoundedRect(ctx, rx1 - 2 * s, footY - 1.5 * s, rx2 - rx1 + 4 * s, 4 * s, 2 * s);
  ctx.fill();

  ctx.strokeStyle = isLight ? "#334155" : "#64748b";
  ctx.lineWidth = 2.2 * s;
  ctx.beginPath();
  ctx.moveTo(rx1, footY);
  ctx.lineTo(rx1, railY);
  ctx.lineTo(rx2, railY);
  ctx.lineTo(rx2, footY);
  ctx.moveTo(rx1 - 5 * s, footY);
  ctx.lineTo(rx1 + 7 * s, footY);
  ctx.moveTo(rx2 - 7 * s, footY);
  ctx.lineTo(rx2 + 5 * s, footY);
  ctx.stroke();

  const pieces = [
    { tone: "#9c7b60", shade: "#755a44" },
    { tone: "#556a7e", shade: "#3b4c5c" },
    { tone: "#697e73", shade: "#4c5e54" },
    { tone: "#84686d", shade: "#62494d" },
  ];
  pieces.forEach((p, idx) => {
    const gx = rx1 + (rx2 - rx1) * (0.17 + idx * 0.22);
    const gw = 11.5 * s;
    const gh = 31 * s;
    drawHungGarment(ctx, gx, railY, gw, gh, p.tone, p.shade, isLight);
  });
}

function drawCheckoutDesk(ctx: CanvasRenderingContext2D, w: number, h: number, isLight: boolean) {
  const floorTopY = h * 0.625;
  const footY = floorTopY + (h - floorTopY) * 0.51;
  const s = Math.min(h / 335, w / 530);
  const dx = w * 0.825;
  const dw = w * 0.12;
  const topY = footY - 42 * s;

  ctx.fillStyle = isLight ? "rgba(15, 23, 42, 0.15)" : "rgba(0, 0, 0, 0.36)";
  drawRoundedRect(ctx, dx - 3 * s, footY - 2 * s, dw + 6 * s, 5 * s, 2.5 * s);
  ctx.fill();

  ctx.fillStyle = isLight ? "#e5dccf" : "#1f2636";
  ctx.strokeStyle = isLight ? "rgba(30, 41, 59, 0.24)" : "rgba(255, 255, 255, 0.16)";
  ctx.lineWidth = 1.1;
  drawRoundedRect(ctx, dx, topY, dw, footY - topY, 3 * s);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = isLight ? "#d4c7b5" : "#2b3346";
  drawRoundedRect(ctx, dx - 2 * s, topY - 2 * s, dw + 4 * s, 4.5 * s, 1.5 * s);
  ctx.fill();

  const posX = dx + dw * 0.18;
  ctx.fillStyle = isLight ? "#334155" : "#475569";
  drawRoundedRect(ctx, posX, topY - 15 * s, dw * 0.28, 11.5 * s, 1.8 * s);
  ctx.fill();
  ctx.fillRect(posX + dw * 0.12, topY - 4 * s, 2.8 * s, 3 * s);

  const bagX = dx + dw * 0.62;
  const bagW = dw * 0.22;
  ctx.fillStyle = "#c9a27b";
  drawRoundedRect(ctx, bagX, topY - 16 * s, bagW, 14.5 * s, 1.8 * s);
  ctx.fill();
  ctx.strokeStyle = isLight ? "#4f4236" : "#dfd0be";
  ctx.lineWidth = 1.1 * s;
  ctx.beginPath();
  ctx.arc(bagX + bagW * 0.5, topY - 16 * s, bagW * 0.24, Math.PI, 0);
  ctx.stroke();
}

function getTagPalette(tone: ActiveShopper["tagTone"], accent: string) {
  switch (tone) {
    case "hero":
      return { color: accent, text: "#0b0c10" };
    case "sky":
      return { color: "#0ea5e9", text: "#ffffff" };
    case "emerald":
      return { color: "#10b981", text: "#ffffff" };
    case "indigo":
      return { color: "#6366f1", text: "#ffffff" };
    case "amber":
      return { color: "#d97706", text: "#ffffff" };
    case "slate":
    default:
      return { color: "#64748b", text: "#ffffff" };
  }
}

/** 3D-Projected Anatomical Human Renderer returning screen bbox & pill placement for collision-free HUD layout. */
function drawRealHumanShopper(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  walker: ActiveShopper,
  isLight: boolean,
  accent: string
): DetectionTagDraw | null {
  const { person, x, depth, yaw, stridePhase, gaitAmp, browseBlend, weightShift } = walker;

  let doorAlpha = 1;
  if (x < 0.04) doorAlpha = Math.max(0, (x + 0.03) / 0.07);
  else if (x > 0.96) doorAlpha = Math.max(0, (1.03 - x) / 0.07);
  if (doorAlpha <= 0.02) return null;

  const floorTopY = h * 0.625;
  const footY = floorTopY + (h - floorTopY) * depth;
  const baseSceneS = Math.min(h / 295, w / 480);
  const s = baseSceneS * (0.78 + depth * 0.28) * person.heightScale;
  const cx = w * x;

  const sinT = Math.sin(yaw);
  const cosT = Math.cos(yaw);

  const projX = (lat: number, dep: number) => cx + lat * cosT + dep * sinT;
  const projZ = (lat: number, dep: number) => -lat * sinT + dep * cosT;
  const projHalf = (rLat: number, rDep: number) => Math.hypot(rLat * cosT, rDep * sinT);

  const thighLen = 22.5 * s;
  const shinLen = 22.5 * s;
  const torsoLen = 30.5 * s;
  const headR = 5.2 * s;

  const strideCos = Math.cos(stridePhase);
  const bounceY = -Math.abs(strideCos) * 1.4 * gaitAmp * s;
  const swayLat = Math.sin(weightShift) * 1.1 * (1 - gaitAmp * 0.45) * s;
  const fwdLeanZ = (1.6 * gaitAmp + 0.9 * browseBlend) * s;
  const hipBaseY = footY - (thighLen + shinLen) + bounceY;
  const shBaseY = hipBaseY - torsoLen;
  const headY = shBaseY - 10.6 * s;

  const halfHip = (person.gender === "male" ? 5.2 : 5.4) * s;
  const halfSh = (person.gender === "male" ? 8.3 : 7.0) * s;

  ctx.save();
  ctx.globalAlpha *= doorAlpha;

  // Ambient floor contact ellipse
  ctx.fillStyle = isLight ? "rgba(15, 23, 42, 0.16)" : "rgba(0, 0, 0, 0.36)";
  ctx.beginPath();
  ctx.ellipse(cx, footY + 1.5 * s, (10.5 + 3.2 * gaitAmp) * s, 3.0 * s, 0, 0, Math.PI * 2);
  ctx.fill();

  const computeLeg = (side: -1 | 1, ph: number) => {
    const hipSwing = Math.sin(ph) * 0.34 * gaitAmp;
    // Natural contrapposto resting leg angle while standing
    const restFlex = side === 1 ? 0.08 * (1 - gaitAmp) : -0.04 * (1 - gaitAmp);
    const thighAng = hipSwing + restFlex;
    const kneeFlex = Math.max(0, Math.cos(ph)) * 0.52 * gaitAmp + (side === 1 ? 0.13 * (1 - gaitAmp) : 0);
    const shinAng = thighAng - kneeFlex;

    const latStanceWidening = side * (halfHip * (0.78 + 0.24 * (1 - gaitAmp))) + swayLat * 0.5;
    const kneeZ = Math.sin(thighAng) * thighLen;
    const kneeY = hipBaseY + Math.cos(thighAng) * thighLen;
    const ankleZ = kneeZ + Math.sin(shinAng) * shinLen;
    const ankleY = Math.min(footY - 2.2 * s, kneeY + Math.cos(shinAng) * shinLen);

    return {
      side,
      zOrder: projZ(latStanceWidening, (kneeZ + ankleZ) * 0.45),
      hipX: projX(latStanceWidening, 0),
      hipY: hipBaseY,
      kneeX: projX(latStanceWidening, kneeZ),
      kneeY,
      ankleX: projX(latStanceWidening, ankleZ),
      ankleY,
      shinAng,
      isBack: projZ(latStanceWidening, ankleZ * 0.5) < 0,
    };
  };

  const computeArm = (side: -1 | 1, ph: number) => {
    const hasBag = person.bagColor !== null && side === person.bagSide;
    const isReaching = !hasBag && browseBlend > 0.05;
    const armAmp = hasBag ? 0.12 : 0.24;
    let upperAng = Math.sin(ph) * armAmp * gaitAmp;
    let elbowFlex = hasBag ? 0.10 : 0.26;

    if (isReaching) {
      upperAng += browseBlend * 0.48;
      elbowFlex += browseBlend * 0.42;
    }

    // Distinct outward shoulder offset keeps sleeves cleanly separated from chest silhouette
    const lat = side * (halfSh + 1.85 * s) + swayLat * 0.7;
    const upperLen = 13.5 * s;
    const foreLen = 12.2 * s;

    const shZ = fwdLeanZ * 0.4;
    const elZ = shZ + Math.sin(upperAng) * upperLen;
    const elY = shBaseY + 2.5 * s + Math.cos(upperAng) * upperLen;
    const handZ = elZ + Math.sin(upperAng + elbowFlex) * foreLen;
    const handY = elY + Math.cos(upperAng + elbowFlex) * foreLen;

    return {
      side,
      hasBag,
      upperAng,
      zOrder: projZ(lat, (elZ + handZ) * 0.5),
      shX: projX(lat, shZ),
      shY: shBaseY + 2.5 * s,
      elX: projX(lat, elZ),
      elY,
      handX: projX(lat, handZ),
      handY,
      isBack: projZ(lat, 0) < 0,
    };
  };

  const legL = computeLeg(-1, stridePhase);
  const legR = computeLeg(1, stridePhase + Math.PI);
  const armL = computeArm(-1, stridePhase + Math.PI);
  const armR = computeArm(1, stridePhase);

  const drawLeg = (leg: ReturnType<typeof computeLeg>) => {
    const pantCol = leg.isBack ? person.pantShade : person.pantColor;
    ctx.fillStyle = isLight ? "rgba(15, 23, 42, 0.22)" : "rgba(0, 0, 0, 0.45)";
    ctx.beginPath();
    ctx.ellipse(leg.ankleX + sinT * 2.0 * s, footY + 0.4 * s, 4.4 * s, 1.4 * s, 0, 0, Math.PI * 2);
    ctx.fill();

    // Tailored trouser silhouette (relaxed thigh -> clean ankle cuff taper, never narrow pencil rods)
    drawTaperedSegment(ctx, leg.hipX, leg.hipY, leg.kneeX, leg.kneeY, 4.65 * s, 3.3 * s, pantCol, -sinT * 0.35 * s);
    drawTaperedSegment(ctx, leg.kneeX, leg.kneeY, leg.ankleX, leg.ankleY - 0.6 * s, 3.3 * s, 2.35 * s, pantCol, -sinT * 0.55 * s);

    // Tapered Realistic Shoe + Sole (compact foreshortening in front view, sculpted toe in profile)
    const sideAmount = Math.abs(sinT);
    const shoeDir = sideAmount > 0.14 ? Math.sign(sinT) : (leg.side === -1 ? -0.4 : 0.4);
    const reachLen = (2.8 + 5.0 * sideAmount) * s;
    const pitchTilt = Math.max(-0.2, Math.min(0.22, -leg.shinAng * 0.4 * sinT));

    ctx.save();
    ctx.translate(leg.ankleX, leg.ankleY + 0.2 * s);
    ctx.rotate(pitchTilt);

    const xBack = shoeDir >= 0 ? -2.2 * s : -reachLen - 0.8 * s;
    const xFront = shoeDir >= 0 ? reachLen + 0.8 * s : 2.2 * s;
    const wFoot = xFront - xBack;

    // Vamp upper curve
    ctx.fillStyle = person.shoeColor;
    ctx.beginPath();
    ctx.moveTo(xBack, 1.9 * s);
    ctx.lineTo(xBack, -0.8 * s);
    ctx.quadraticCurveTo(xBack + wFoot * 0.45, -1.7 * s, xFront, 0.5 * s);
    ctx.quadraticCurveTo(xFront + 0.5 * s, 1.8 * s, xFront - 0.6 * s, 2.1 * s);
    ctx.lineTo(xBack, 2.1 * s);
    ctx.closePath();
    ctx.fill();

    // Subtle crisp outsole trim
    ctx.fillStyle = person.soleColor;
    ctx.fillRect(xBack + 0.3 * s, 1.7 * s, wFoot - 0.6 * s, 0.75 * s);
    ctx.restore();
  };

  const drawArm = (arm: ReturnType<typeof computeArm>) => {
    const sleeveCol = arm.isBack ? person.coatShade : person.coatColor;
    drawTaperedSegment(ctx, arm.shX, arm.shY, arm.elX, arm.elY, 2.9 * s, 2.35 * s, sleeveCol);
    drawTaperedSegment(ctx, arm.elX, arm.elY, arm.handX, arm.handY, 2.3 * s, 1.7 * s, sleeveCol);

    // Subtle inner sleeve edge crease for depth separation over jacket front
    if (!arm.isBack) {
      ctx.strokeStyle = person.coatShade;
      ctx.lineWidth = 0.75 * s;
      ctx.beginPath();
      ctx.moveTo(arm.shX - Math.sign(sinT || 1) * 1.6 * s, arm.shY + 2 * s);
      ctx.lineTo(arm.elX - Math.sign(sinT || 1) * 1.2 * s, arm.elY);
      ctx.stroke();
    }

    ctx.fillStyle = arm.isBack ? person.skinShade : person.skinColor;
    ctx.beginPath();
    ctx.ellipse(arm.handX + sinT * 0.5 * s, arm.handY + 1.0 * s, 1.65 * s, 2.2 * s, sinT * 0.25, 0, Math.PI * 2);
    ctx.fill();

    if (arm.hasBag && person.bagColor) {
      const bagWidth = (5.2 + 6.4 * Math.abs(sinT)) * s;
      const bagHeight = 14.2 * s;
      ctx.save();
      ctx.translate(arm.handX, arm.handY + 1.5 * s);
      ctx.rotate(-arm.upperAng * sinT * 0.35);

      ctx.strokeStyle = person.bagRibbon || "#475569";
      ctx.lineWidth = 1.15 * s;
      ctx.beginPath();
      ctx.arc(0, 1.2 * s, Math.max(2.0 * s, bagWidth * 0.25), Math.PI, 0);
      ctx.stroke();

      ctx.fillStyle = person.bagColor;
      ctx.strokeStyle = "rgba(15, 23, 42, 0.22)";
      ctx.lineWidth = 0.8 * s;
      drawRoundedRect(ctx, -bagWidth * 0.5, 1.4 * s, bagWidth, bagHeight, 1.4 * s);
      ctx.fill();
      ctx.stroke();

      if (Math.abs(sinT) > 0.35) {
        ctx.fillStyle = "rgba(15, 23, 42, 0.1)";
        ctx.fillRect(-bagWidth * 0.5, 1.4 * s, bagWidth * 0.22, bagHeight);
      }

      ctx.fillStyle = person.bagRibbon || "#64748b";
      ctx.fillRect(-bagWidth * 0.3, 4.4 * s, bagWidth * 0.6, 1.4 * s);
      ctx.restore();
    }
  };

  const drawTorsoAndHead = () => {
    const shHalf = projHalf(halfSh + 0.7 * s, 5.4 * s);
    const waistHalf = projHalf(halfHip * 0.96, 4.9 * s);
    const coatExtraHem = person.coatStyle === "trench" ? 11.5 : person.coatStyle === "blazer" ? 4.8 : 1.5;
    const hemHalf = projHalf(
      halfHip * (person.coatStyle === "trench" ? 1.26 : 1.14),
      person.coatStyle === "trench" ? 6.2 * s : 5.5 * s
    );

    const shMidX = projX(0, fwdLeanZ * 0.25) + swayLat * 0.6;
    const waistMidX = projX(0, fwdLeanZ * 0.35) + swayLat * 0.4;
    const hemMidX = projX(0, fwdLeanZ * 0.2) + swayLat * 0.25;

    const minSh = shMidX - shHalf;
    const maxSh = shMidX + shHalf;
    const minWaist = waistMidX - waistHalf;
    const maxWaist = waistMidX + waistHalf;
    const minHem = hemMidX - hemHalf;
    const maxHem = hemMidX + hemHalf;
    const waistY = hipBaseY - torsoLen * 0.34;
    const hemY = hipBaseY + coatExtraHem * s;

    // Structured Upper Body / Coat Silhouette
    ctx.fillStyle = person.coatColor;
    ctx.beginPath();
    ctx.moveTo(minSh, shBaseY + 2.8 * s);
    ctx.quadraticCurveTo(shMidX, shBaseY - 2.3 * s, maxSh, shBaseY + 2.8 * s);
    ctx.bezierCurveTo(maxSh + 0.6 * s, waistY - 4 * s, maxWaist, waistY, maxHem, hemY);
    ctx.quadraticCurveTo(hemMidX, hemY + 1.5 * s, minHem, hemY);
    ctx.bezierCurveTo(minWaist, waistY, minSh - 0.6 * s, waistY - 4 * s, minSh, shBaseY + 2.8 * s);
    ctx.closePath();
    ctx.fill();

    // Rim lighting plane + side contour stroke
    withAlpha(ctx, person.coatHighlight, 0.28, () => {
      const litEdgeX = sinT >= 0 ? maxSh : minSh;
      const litWaistX = sinT >= 0 ? maxWaist : minWaist;
      const litHemX = sinT >= 0 ? maxHem : minHem;
      ctx.beginPath();
      ctx.moveTo(shMidX, shBaseY - 1.5 * s);
      ctx.lineTo(litEdgeX, shBaseY + 2.8 * s);
      ctx.quadraticCurveTo(litWaistX, waistY, litHemX, hemY);
      ctx.lineTo(hemMidX + sinT * 1.4 * s, hemY);
      ctx.closePath();
      ctx.fill();
    });

    // Front inner shirt strip & blazer lapel line when facing front/side (`cosT > -0.2`)
    if (cosT > -0.2) {
      const frontVis = Math.max(0.2, Math.min(1, (cosT + 0.25) / 1.1));
      const colX = shMidX + sinT * 4.0 * s;
      const openBottom = person.coatStyle === "jacket" ? waistY + 4 * s : shBaseY + 12.5 * s;
      ctx.fillStyle = person.shirtColor;
      ctx.beginPath();
      ctx.moveTo(colX - 2.4 * frontVis * s, shBaseY - 0.2 * s);
      ctx.lineTo(colX + 2.4 * frontVis * s, shBaseY - 0.2 * s);
      ctx.lineTo(colX + sinT * 0.8 * s, openBottom);
      ctx.closePath();
      ctx.fill();

      // Subtle folded lapel edges
      ctx.strokeStyle = person.coatShade;
      ctx.lineWidth = 0.85 * s;
      ctx.beginPath();
      ctx.moveTo(colX - 3.2 * frontVis * s, shBaseY + 1.4 * s);
      ctx.lineTo(colX + sinT * 0.8 * s, openBottom);
      ctx.lineTo(colX + 3.2 * frontVis * s, shBaseY + 1.4 * s);
      ctx.stroke();
    }

    // Neck with chin cast shadow
    const neckX = projX(0, fwdLeanZ * 0.68) + swayLat * 0.4;
    const neckHalf = projHalf(1.85 * s, 2.2 * s);
    ctx.fillStyle = person.skinShade;
    drawRoundedRect(ctx, neckX - neckHalf, headY + 2.8 * s, neckHalf * 2, 7.2 * s, 1.6 * s);
    ctx.fill();

    // Sculpted 3-Tone Cranium & Natural Hair
    const hx = projX(0, fwdLeanZ * 0.88 + 0.5 * s) + swayLat * 0.35;
    const headHalfW = projHalf(4.0 * s, 4.8 * s);
    const dirFace = sinT >= 0 ? 1 : -1;

    // Back / shoulder-draping hair layers behind head
    if (person.hairStyle === "wavy") {
      ctx.fillStyle = person.hairColor;
      ctx.beginPath();
      ctx.ellipse(hx - sinT * 2.4 * s, headY + 4.1 * s, headHalfW * 0.96, 7.8 * s, -sinT * 0.14, 0, Math.PI * 2);
      ctx.fill();
    } else if (person.hairStyle === "bob") {
      ctx.fillStyle = person.hairColor;
      ctx.beginPath();
      ctx.ellipse(hx - sinT * 1.9 * s, headY + 1.8 * s, headHalfW * 1.04, 5.9 * s, -sinT * 0.08, 0, Math.PI * 2);
      ctx.fill();
    } else if (person.hairStyle === "updo") {
      ctx.fillStyle = person.hairColor;
      ctx.beginPath();
      ctx.arc(hx - sinT * 4.5 * s, headY - 1.3 * s, 2.7 * s, 0, Math.PI * 2);
      ctx.fill();
    } else if (person.hairStyle === "ponytail") {
      ctx.fillStyle = person.hairColor;
      ctx.beginPath();
      ctx.ellipse(hx - sinT * 4.8 * s, headY + 1.6 * s, 2.2 * s, 5.1 * s, -sinT * 0.25, 0, Math.PI * 2);
      ctx.fill();
    }

    // Main Cranium with Cheek / Jaw Contours
    const profAmount = Math.abs(sinT) * Math.max(0, 1 + Math.min(0, cosT * 1.1));
    ctx.fillStyle = cosT < -0.55 ? person.hairColor : person.skinColor;
    ctx.beginPath();
    if (profAmount > 0.25 && cosT >= -0.55) {
      const fX = hx + dirFace * headHalfW;
      const bX = hx - dirFace * headHalfW;
      ctx.moveTo(hx, headY - headR * 1.06);
      ctx.quadraticCurveTo(fX + dirFace * 0.35 * profAmount * s, headY - headR * 0.85, fX, headY - 0.9 * s);
      ctx.quadraticCurveTo(fX + dirFace * 1.05 * profAmount * s, headY + 0.6 * s, fX - dirFace * 0.4 * s, headY + 2.4 * s);
      ctx.quadraticCurveTo(fX - dirFace * 0.35 * s, headY + headR * 0.95, hx, headY + headR * 1.02);
      ctx.quadraticCurveTo(bX, headY + headR * 0.92, bX, headY);
      ctx.quadraticCurveTo(bX, headY - headR * 1.06, hx, headY - headR * 1.06);
    } else {
      ctx.ellipse(hx + sinT * 0.25 * s, headY, headHalfW, headR * 1.04, 0, 0, Math.PI * 2);
    }
    ctx.fill();

    // Subtle Jaw/Temple Dimensional Shading (prevents flat white/tan oval stickers)
    if (cosT >= -0.55) {
      withAlpha(ctx, person.skinShade, 0.42, () => {
        ctx.beginPath();
        ctx.ellipse(
          hx - dirFace * headHalfW * 0.38,
          headY + 1.4 * s,
          headHalfW * 0.56,
          headR * 0.72,
          dirFace * 0.15,
          0,
          Math.PI * 2
        );
        ctx.fill();
      });
    }

    // Full Cranial Hair Coverage (covers top + occiput nape seamlessly — never floating dot cap)
    ctx.fillStyle = person.hairColor;
    ctx.beginPath();
    if (cosT < -0.35) {
      ctx.ellipse(hx, headY - 0.3 * s, headHalfW * 1.05, headR * 1.06, 0, 0, Math.PI * 2);
    } else {
      const crownLift = person.hairStyle === "sidepart" ? 1.4 * s : 1.05 * s;
      const bX = hx - dirFace * headHalfW * 1.02;
      const fX = hx + dirFace * headHalfW * 0.96;
      ctx.moveTo(bX, headY + 2.8 * s);
      ctx.quadraticCurveTo(bX, headY - headR * 1.15, hx, headY - crownLift - headR * 0.9);
      ctx.quadraticCurveTo(fX, headY - headR * 1.05, fX, headY - 1.3 * s);
      ctx.quadraticCurveTo(hx + dirFace * 0.8 * s, headY - 2.3 * s, hx - dirFace * headHalfW * 0.45, headY + 1.2 * s);
      ctx.quadraticCurveTo(hx - dirFace * headHalfW * 0.8, headY + 3.2 * s, bX, headY + 2.8 * s);
      ctx.closePath();
    }
    ctx.fill();

    // Subtle Hair Sheen Highlight (prevents pure-black bowl circles)
    withAlpha(ctx, "#ffffff", 0.12, () => {
      ctx.beginPath();
      ctx.ellipse(hx + dirFace * 0.8 * s, headY - headR * 0.65, headHalfW * 0.42, 1.35 * s, dirFace * -0.15, 0, Math.PI * 2);
      ctx.fill();
    });
  };

  const backArms = [armL, armR].filter((a) => a.isBack).sort((a, b) => a.zOrder - b.zOrder);
  const frontArms = [armL, armR].filter((a) => !a.isBack).sort((a, b) => a.zOrder - b.zOrder);
  const sortedLegs = [legL, legR].sort((a, b) => a.zOrder - b.zOrder);

  for (const arm of backArms) drawArm(arm);
  for (const leg of sortedLegs) drawLeg(leg);
  drawTorsoAndHead();
  for (const arm of frontArms) drawArm(arm);

  const uiS = Math.min(h / 335, w / 530);
  const inGlassMullion = depth < 0.47 && Math.abs(cx - w * 0.5) < 6;
  let tagData: DetectionTagDraw | null = null;

  if (!inGlassMullion) {
    const palette = getTagPalette(walker.tagTone, accent);
    const boxW = (24 + 9 * Math.abs(cosT) + 7 * gaitAmp) * s;
    const boxTop = headY - headR - 4 * s;
    const boxH = footY - boxTop + 3.5 * s;
    const left = cx - boxW * 0.5;
    const br = 6.2 * s;

    if (walker.tagTone === "hero") {
      withAlpha(ctx, accent, 0.06, () => {
        ctx.fillRect(left, boxTop, boxW, boxH);
      });
    }

    ctx.strokeStyle = palette.color;
    ctx.lineWidth = walker.tagTone === "hero" ? 1.55 : 1.25;
    ctx.beginPath();
    ctx.moveTo(left, boxTop + br);
    ctx.lineTo(left, boxTop);
    ctx.lineTo(left + br, boxTop);
    ctx.moveTo(left + boxW - br, boxTop);
    ctx.lineTo(left + boxW, boxTop);
    ctx.lineTo(left + boxW, boxTop + br);
    ctx.moveTo(left, boxTop + boxH - br);
    ctx.lineTo(left, boxTop + boxH);
    ctx.lineTo(left + br, boxTop + boxH);
    ctx.moveTo(left + boxW - br, boxTop + boxH);
    ctx.lineTo(left + boxW, boxTop + boxH);
    ctx.lineTo(left + boxW, boxTop + boxH - br);
    ctx.stroke();

    const tagText = walker.tagTone === "hero" ? `${walker.gidLabel} · ${walker.conf}` : walker.gidLabel;
    ctx.font = `700 ${Math.max(7.5, Math.round(7.0 * uiS))}px "Geist Mono", monospace`;
    const tw = ctx.measureText(tagText).width;
    const pillW = tw + 8;
    const pillH = 11;
    const pillX = Math.max(6, Math.min(w - pillW - 6, left));
    const pillY = Math.max(66, Math.round(h * 0.25), boxTop - pillH - 2.5);

    tagData = {
      cx,
      boxTop,
      boxW,
      boxH,
      left,
      pillW,
      pillH,
      pillX,
      pillY,
      tagText,
      color: palette.color,
      textColor: palette.text,
      isHero: walker.tagTone === "hero",
      doorAlpha,
      depth,
    };
  }

  ctx.restore();
  return tagData;
}

export default function OpticIdStoreCanvas() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrapEl = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrapEl || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let cssW = wrapEl.clientWidth || 600;
    let cssH = wrapEl.clientHeight || 380;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const syncCanvasSize = () => {
      cssW = Math.max(240, wrapEl.clientWidth || 600);
      cssH = Math.max(160, wrapEl.clientHeight || 380);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(cssW * dpr);
      canvas.height = Math.round(cssH * dpr);
    };
    syncCanvasSize();

    let themeState = readAccentAndTheme();
    const themeObserver = new MutationObserver(() => {
      themeState = readAccentAndTheme();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme", "style"],
    });

    const prefersReduced =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

    const initialSeeds = [
      { gidNum: 42, archIdx: 0, routeIdx: 0, tStart: 18.0 }, // Crossing CAM 01->02 center-left
      { gidNum: 19, archIdx: 1, routeIdx: 1, tStart: 14.5 }, // CAM 02 rack right-center
      { gidNum: 28, archIdx: 2, routeIdx: 2, tStart: 6.5 },  // CAM 01 display table left
      { gidNum: 64, archIdx: 3, routeIdx: 3, tStart: 7.5 },  // CAM 02 front promenade right
      { gidNum: 73, archIdx: 4, routeIdx: 4, tStart: 7.0 },  // CAM 01 wardrobe bay far left
      { gidNum: 88, archIdx: 5, routeIdx: 5, tStart: 11.5 }, // CAM 02 checkout right
    ];

    let nextGidNum = 95;
    let archCursor = initialSeeds.length;
    let routeCursor = initialSeeds.length;
    let toneCursor = initialSeeds.length;

    const createShopperVisit = (
      gidNum: number,
      archIdx: number,
      routeIdx: number,
      toneIdx: number,
      startTimeSec: number
    ): ActiveShopper => {
      const person = PERSON_ARCHETYPES[archIdx % PERSON_ARCHETYPES.length];
      const route = VISIT_ROUTES[routeIdx % VISIT_ROUTES.length];
      const { segments, visitDuration } = buildOneWayItinerary(route.waypoints, person.pace);
      const tLocal = Math.min(visitDuration - 0.5, startTimeSec);
      const init = sampleOneWayVisit(segments, visitDuration, tLocal);
      const paddedGid = String(gidNum).padStart(3, "0");

      return {
        gidLabel: route.crossCam ? `GID-${paddedGid} ✓` : `GID-${paddedGid}`,
        crossCam: route.crossCam,
        tagTone: TAG_TONES[toneIdx % TAG_TONES.length],
        conf: `${94 + (gidNum % 5)}%`,
        person,
        segments,
        visitDuration,
        tLocal,
        cooldownSec: 0,
        x: init.x,
        depth: init.depth,
        yaw: init.targetYaw,
        stridePhase: startTimeSec * 2.9,
        gaitAmp: init.isDwelling ? 0 : 1,
        browseBlend: init.browseReach,
        weightShift: startTimeSec,
      };
    };

    const shoppers: ActiveShopper[] = initialSeeds.map((seed, idx) =>
      createShopperVisit(seed.gidNum, seed.archIdx, seed.routeIdx, idx, seed.tStart)
    );

    let rafId = 0;
    let isVisible = true;
    let lastFrameMs = performance.now();
    let simElapsedSec = 0;

    const drawFrame = (nowMs: number) => {
      const dt = prefersReduced
        ? 0
        : Math.min(0.05, Math.max(0.001, (nowMs - lastFrameMs) / 1000));
      lastFrameMs = nowMs;
      simElapsedSec += dt;

      const w = cssW;
      const h = cssH;

      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      let crossingGid: string | null = null;
      let crossingBestDist = Infinity;
      let crossingDir = 1;
      for (let i = 0; i < shoppers.length; i++) {
        const s = shoppers[i];
        if (!prefersReduced) {
          if (s.cooldownSec > 0) {
            s.cooldownSec -= dt;
            if (s.cooldownSec <= 0) {
              nextGidNum = nextGidNum + 4 + ((archCursor * 3) % 7);
              if (nextGidNum > 994) nextGidNum = 104;
              // Pick next route entering from the currently less-crowded camera half
              const cam1Busy = shoppers.filter((o) => o !== s && o.cooldownSec <= 0 && o.x < 0.5).length;
              const cam2Busy = shoppers.filter((o) => o !== s && o.cooldownSec <= 0 && o.x >= 0.5).length;
              const preferLeftEntry = cam1Busy <= cam2Busy;
              let chosenRouteIdx = routeCursor++;
              for (let k = 0; k < VISIT_ROUTES.length; k++) {
                const candidate = VISIT_ROUTES[(routeCursor + k) % VISIT_ROUTES.length];
                const entersLeft = candidate.waypoints[0].x < 0.5;
                if (entersLeft === preferLeftEntry) {
                  chosenRouteIdx = routeCursor + k;
                  routeCursor += k + 1;
                  break;
                }
              }
              shoppers[i] = createShopperVisit(
                nextGidNum,
                archCursor++,
                chosenRouteIdx,
                toneCursor++,
                0
              );
            }
            continue;
          }

          s.tLocal += dt;
          if (s.tLocal >= s.visitDuration) {
            s.cooldownSec = 0.5 + (i % 3) * 0.4;
            continue;
          }
        }

        const motion = sampleOneWayVisit(s.segments, s.visitDuration, s.tLocal);
        s.x = motion.x;
        s.depth = motion.depth;

        const yawDiff = wrapAngleDelta(s.yaw, motion.targetYaw);
        s.yaw += yawDiff * Math.min(1, dt * 4.4);

        const targetGait = prefersReduced
          ? 0
          : Math.min(1, motion.speedNorm / (s.person.pace * 0.7));
        s.gaitAmp += (targetGait - s.gaitAmp) * Math.min(1, dt * 6.5);
        s.browseBlend += (motion.browseReach - s.browseBlend) * Math.min(1, dt * 4.5);

        if (!prefersReduced) {
          s.weightShift += dt * 1.4;
          if (motion.speedNorm > 0.002) {
            const pxVel = Math.hypot(motion.vx * w, motion.vDepth * h * 0.35);
            const strideDist = Math.max(24, h * 0.13);
            s.stridePhase += (pxVel / strideDist) * Math.PI * dt;
          }
        }

        const distGap = Math.abs(s.x - 0.5);
        if (s.crossCam && distGap < 0.145 && distGap < crossingBestDist) {
          crossingBestDist = distGap;
          crossingGid = s.gidLabel;
          crossingDir = motion.vx >= 0 ? 1 : -1;
        }
      }

      // 1. Static Boutique Architecture & Bullet Cameras (with full-zone FOV beams)
      drawStoreBackdrop(ctx, w, h, themeState.isLight, themeState.accent);

      // 2. Z-Sorted Fixtures & Human Shoppers
      const midX = w * 0.5;
      const floorTopY = h * 0.625;
      const collectedTags: DetectionTagDraw[] = [];

      type Renderable = { depth: number; draw: () => void };
      const queue: Renderable[] = [
        { depth: 0.50, draw: () => drawMidFloorTable(ctx, w, h, themeState.isLight) },
        { depth: 0.45, draw: () => drawMidFloorRack(ctx, w, h, themeState.isLight) },
        {
          // Clear Camera Zone Boundary Partition & Blind-Gap Pillar
          depth: 0.46,
          draw: () => {
            const pillarW = 16;
            const wallTop = h * 0.145;
            // Architectural dividing wall column between CAM 01 zone & CAM 02 zone
            ctx.fillStyle = themeState.isLight ? "#dcd1c1" : "#1c2333";
            ctx.strokeStyle = themeState.isLight
              ? "rgba(30, 41, 59, 0.22)"
              : "rgba(255, 255, 255, 0.14)";
            ctx.lineWidth = 1;
            ctx.fillRect(midX - pillarW * 0.5, wallTop, pillarW, floorTopY - wallTop);
            ctx.strokeRect(midX - pillarW * 0.5, wallTop, pillarW, floorTopY - wallTop);

            // Subtle rotated "BLIND GAP" architectural signage inside divider column
            ctx.save();
            ctx.translate(midX, (wallTop + floorTopY) * 0.56);
            ctx.rotate(-Math.PI * 0.5);
            ctx.font = `700 ${Math.max(6, Math.round(6.2 * Math.min(h / 335, w / 530)))}px "Geist Mono", monospace`;
            ctx.fillStyle = themeState.isLight
              ? "rgba(30, 41, 59, 0.45)"
              : "rgba(226, 232, 240, 0.36)";
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillText("BLIND GAP", 0, 0);
            ctx.restore();

            // Clean dashed optical zone threshold divider across the entire showroom floor
            ctx.strokeStyle = themeState.isLight
              ? "rgba(30, 41, 59, 0.24)"
              : "rgba(255, 255, 255, 0.18)";
            ctx.lineWidth = 1.2;
            ctx.setLineDash([4, 4]);
            ctx.beginPath();
            ctx.moveTo(midX, floorTopY);
            ctx.lineTo(midX, h);
            ctx.stroke();
            ctx.setLineDash([]);
          },
        },
        { depth: 0.51, draw: () => drawCheckoutDesk(ctx, w, h, themeState.isLight) },
        ...shoppers
          .filter((s) => s.cooldownSec <= 0)
          .map((s) => ({
            depth: s.depth,
            draw: () => {
              const tag = drawRealHumanShopper(ctx, w, h, s, themeState.isLight, themeState.accent);
              if (tag) collectedTags.push(tag);
            },
          })),
      ];
      queue.sort((a, b) => a.depth - b.depth);
      for (const item of queue) item.draw();

      // 3. Cross-Camera Re-ID Handoff Connection Bridge across Blind-Gap Divider
      const pulsePhase = (simElapsedSec * 0.52) % 1;
      const directedPhase = crossingDir >= 0 ? pulsePhase : 1 - pulsePhase;
      const arcY = h * 0.33;
      const spanHalf = 36;
      const pulseX = midX - spanHalf + directedPhase * (spanHalf * 2);
      const isCrossing = crossingGid !== null;

      withAlpha(ctx, themeState.accent, isCrossing ? 0.72 : 0.28, () => {
        ctx.lineWidth = isCrossing ? 1.8 : 1.3;
        ctx.beginPath();
        ctx.moveTo(midX - spanHalf, arcY);
        ctx.lineTo(midX + spanHalf, arcY);
        ctx.stroke();

        // Source & target camera boundary anchor dots
        ctx.beginPath();
        ctx.arc(midX - spanHalf, arcY, 2.2, 0, Math.PI * 2);
        ctx.arc(midX + spanHalf, arcY, 2.2, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.fillStyle = themeState.accent;
      ctx.beginPath();
      ctx.arc(pulseX, arcY, isCrossing ? 3.2 : 2.1, 0, Math.PI * 2);
      ctx.fill();

      // 4. Collision-Free GID Pill Tag Placement (prevents overlapping labels when shoppers cross paths)
      const tagsSorted = [...collectedTags].sort((a, b) => b.depth - a.depth);
      const placedRects: { x: number; y: number; w: number; h: number }[] = [];
      const minTopY = Math.max(66, Math.round(h * 0.25));

      for (const t of tagsSorted) {
        let py = t.pillY;
        for (let pass = 0; pass < 4; pass++) {
          const overlaps = placedRects.some(
            (r) =>
              t.pillX < r.x + r.w + 3 &&
              t.pillX + t.pillW + 3 > r.x &&
              py < r.y + r.h + 2 &&
              py + t.pillH + 2 > r.y
          );
          if (!overlaps) break;
          py = Math.max(minTopY, py - (t.pillH + 3));
        }
        placedRects.push({ x: t.pillX, y: py, w: t.pillW, h: t.pillH });

        ctx.save();
        ctx.globalAlpha *= t.doorAlpha;
        // Subtle connector hairline if nudged upward to avoid collision
        if (py < t.boxTop - t.pillH - 5) {
          withAlpha(ctx, t.color, 0.55, () => {
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(t.pillX + 6, py + t.pillH);
            ctx.lineTo(t.pillX + 6, t.boxTop);
            ctx.stroke();
          });
        }

        ctx.fillStyle = t.color;
        drawRoundedRect(ctx, t.pillX, py, t.pillW, t.pillH, 3.5);
        ctx.fill();

        ctx.font = `700 ${Math.max(7.5, Math.round(7.0 * Math.min(h / 335, w / 530)))}px "Geist Mono", monospace`;
        ctx.fillStyle = t.textColor;
        ctx.textBaseline = "middle";
        ctx.fillText(t.tagText, t.pillX + 4, py + t.pillH * 0.54);
        ctx.restore();
      }

      // 5. Top Camera Feed & Re-ID Sync Pills Drawn Last (always clean above divider pier & walkers)
      drawCameraHudOverlay(ctx, w, h, themeState.isLight, themeState.accent, crossingGid);

      ctx.restore();
    };

    const tick = (now: number) => {
      if (!isVisible) return;
      drawFrame(now);
      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const resizeObs = new ResizeObserver(() => {
      syncCanvasSize();
      drawFrame(performance.now());
    });
    resizeObs.observe(wrapEl);

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        window.cancelAnimationFrame(rafId);
        if (isVisible) {
          lastFrameMs = performance.now();
          if (prefersReduced) {
            drawFrame(lastFrameMs);
          } else {
            rafId = window.requestAnimationFrame(tick);
          }
        }
      },
      { threshold: 0.05 }
    );
    io.observe(wrapEl);

    if (prefersReduced) {
      drawFrame(performance.now());
    } else {
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObs.disconnect();
      io.disconnect();
      themeObserver.disconnect();
    };
  }, []);

  return (
    <div ref={wrapRef} className="wp-oc-scene">
      <canvas ref={canvasRef} className="wp-oc-canvas" />
    </div>
  );
}
