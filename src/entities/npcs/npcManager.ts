import * as THREE from "three";
import { createCompanionController } from "@/entities/npcs/companion";
import {
  DYNAMIC_DODGE_LINES,
  DYNAMIC_RAIN_LINES,
  DYNAMIC_SOCIAL_LINES,
  FLEE_LINES,
  PEEK_LINES,
  RESIDENTS,
  RETURN_LINES,
  WALKERS,
  pickReaction,
} from "@/entities/npcs/npcData";
import {
  MOOD_META,
  drawBubbleCanvas,
  getIdleExpression,
  getTimePhase,
  inSchedule,
  makeBubbleSprite,
  pickIdleLine,
  renderNpcCanvas,
} from "@/entities/npcs/schedule";
import type {
  NpcConfig,
  NpcManager,
  NpcRecord,
  NpcUpdateContext,
  NpcUpdateResult,
  SubtitlePayload,
  TimePhase,
} from "@/types/npc";
import type { ColliderTuple, TownInstance } from "@/types/world";

export { getTimePhase };

function pickRand<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function buildNPCs(
  scene: THREE.Scene,
  town: Pick<TownInstance, "colliders" | "getSurfaceY"> | null = null,
  onReaction: ((exprKey: string, name: string) => void) | null = null,
): NpcManager {
  let lastReactSfxAt = 0;
  const group = new THREE.Group();
  scene.add(group);
  const groundAt = (x: number, z: number): number =>
    town?.getSurfaceY ? town.getSurfaceY(x, z, 2.5) : 0.08;

  const shadowGeo = new THREE.CircleGeometry(0.36, 12);
  shadowGeo.rotateX(-Math.PI / 2);
  const shadowMat = new THREE.MeshBasicMaterial({
    color: "#1b2418",
    transparent: true,
    opacity: 0.28,
    depthWrite: false,
  });

  const makeCardGeo = (scale = 1): THREE.PlaneGeometry => {
    const w = 1.01 * scale;
    const h = 1.68 * scale;
    const g = new THREE.PlaneGeometry(w, h);
    g.translate(0, (h * (1000 - 975)) / 1000 * -1 + h / 2, 0);
    return g;
  };

  const npcs: NpcRecord[] = [];
  let lastPhase: TimePhase = "siang";

  function createNpcRecord(
    kind: "resident" | "walker",
    cfg: NpcConfig,
    i: number,
  ): NpcRecord {
    const sc = cfg.scale || 1;
    const canvas = document.createElement("canvas");
    canvas.width = 300;
    canvas.height = 500;
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    renderNpcCanvas(canvas, tex, cfg.who, "idle", 0);

    const startX = (kind === "walker" ? cfg.ax : cfg.x) ?? 0;
    const startZ = (kind === "walker" ? cfg.az : cfg.z) ?? 0;
    const startY = groundAt(startX, startZ);

    const mat = new THREE.MeshBasicMaterial({
      map: tex,
      transparent: true,
      alphaTest: 0.05,
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(makeCardGeo(sc), mat);
    mesh.position.set(startX, startY, startZ);
    group.add(mesh);

    const sh = new THREE.Mesh(shadowGeo, shadowMat);
    sh.scale.setScalar(sc);
    sh.position.set(startX, startY + 0.015, startZ);
    group.add(sh);

    const idleLine = pickIdleLine(cfg, lastPhase);
    const bub = makeBubbleSprite(cfg.name, idleLine);
    bub.sp.position.set(startX, startY + 1.88 * sc + 0.32, startZ);
    group.add(bub.sp);

    const ax = cfg.ax ?? startX;
    const az = cfg.az ?? startZ;
    const bx = cfg.bx ?? ax;
    const bz = cfg.bz ?? az;

    const rec: NpcRecord = {
      kind,
      cfg,
      mesh,
      mat,
      sh,
      canvas,
      tex,
      bubble: bub.sp,
      bubCanvas: bub.canvas,
      bubTex: bub.tex,
      sc,
      baseY: startY,
      homeX: startX,
      homeZ: startZ,
      phase: i * (kind === "walker" ? 1.7 : 1.13),
      activeByTime: true,
      lastDrawKey: "idle:0",
      currentExpr: "idle",
      aiState: "normal",
      hideX: startX,
      hideZ: startZ,
      peekX: startX,
      peekZ: startZ,
      path: null,
      pathIdx: 0,
      goalX: startX,
      goalZ: startZ,
      stuckTimer: 0,
      fleeCd: 0,
      peekToggleTimer: 0,
      peekingOut: true,
      lastHideCol: null,
      stateTimer: 0,
      reactTimer: 0,
      reactExpr: null,
      reactLine: "",
      greetCount: 0,
      jumpCount: 0,
      jumpResetTimer: 0,
      crowdTimer: 0,
      bumpCooldown: 0,
      greetedRecently: 0,
      u: kind === "walker" ? (i * 0.23) % 1 : 0,
      dir: kind === "walker" ? (i % 2 === 0 ? 1 : -1) : 1,
      pathLen: kind === "walker" ? Math.hypot(bx - ax, bz - az) || 1 : 1,
    };
    return rec;
  }

  for (let i = 0; i < RESIDENTS.length; i++) {
    npcs.push(createNpcRecord("resident", RESIDENTS[i], i));
  }
  for (let i = 0; i < WALKERS.length; i++) {
    npcs.push(createNpcRecord("walker", WALKERS[i], i));
  }

  function setExpr(n: NpcRecord, exprKey: string, stride = 0): void {
    const key = `${exprKey}:${stride}`;
    if (key === n.lastDrawKey) return;
    n.lastDrawKey = key;
    n.currentExpr = exprKey;
    renderNpcCanvas(n.canvas, n.tex, n.cfg.who, exprKey, stride);
  }

  function applyReaction(
    n: NpcRecord,
    exprKey: string,
    line: string,
    duration = 5.0,
  ): void {
    n.reactExpr = exprKey;
    n.reactLine = line;
    n.reactTimer = duration;
    setExpr(n, exprKey, 0);
    drawBubbleCanvas(n.bubCanvas, n.cfg.name, line, exprKey, true);
    n.bubTex.needsUpdate = true;
    if (onReaction) {
      const nowMs = performance.now();
      if (nowMs - lastReactSfxAt > 550) {
        lastReactSfxAt = nowMs;
        onReaction(exprKey, n.cfg.name);
      }
    }
  }

  function clearReaction(n: NpcRecord): void {
    n.reactExpr = null;
    n.reactLine = "";
    n.reactTimer = 0;
    const idleLine = pickIdleLine(n.cfg, lastPhase);
    drawBubbleCanvas(n.bubCanvas, n.cfg.name, idleLine, "idle", false);
    n.bubTex.needsUpdate = true;
  }

  function isNpcBlocked(x: number, z: number, pad = 0.58): boolean {
    if (x < -174 || x > 154 || z < -146 || z > 146) return true;
    if (
      x > -107.5 &&
      x < -92.5 &&
      Math.abs(z) > 4.6 &&
      Math.abs(z + 46) > 3.2
    ) {
      return true;
    }
    if (!town || !town.colliders) return false;
    return town.colliders.some(([a, b, c, d, maxY]) => {
      const top = maxY === undefined ? 99 : maxY;
      if (top < 0.65) return false;
      return x > a - pad && x < c + pad && z > b - pad && z < d + pad;
    });
  }

  const NAV_MIN_X = -174;
  const NAV_MIN_Z = -146;
  const NAV_CELL = 2.0;
  const NAV_W = Math.ceil((154 - NAV_MIN_X) / NAV_CELL);
  const NAV_H = Math.ceil((146 - NAV_MIN_Z) / NAV_CELL);
  const navGrid = new Uint8Array(NAV_W * NAV_H);
  for (let gz = 0; gz < NAV_H; gz++) {
    const wz = NAV_MIN_Z + (gz + 0.5) * NAV_CELL;
    for (let gx = 0; gx < NAV_W; gx++) {
      const wx = NAV_MIN_X + (gx + 0.5) * NAV_CELL;
      if (isNpcBlocked(wx, wz, 0.72)) navGrid[gz * NAV_W + gx] = 1;
    }
  }
  const toGridX = (x: number): number =>
    Math.max(0, Math.min(NAV_W - 1, Math.floor((x - NAV_MIN_X) / NAV_CELL)));
  const toGridZ = (z: number): number =>
    Math.max(0, Math.min(NAV_H - 1, Math.floor((z - NAV_MIN_Z) / NAV_CELL)));
  const toWorldX = (gx: number): number =>
    NAV_MIN_X + (gx + 0.5) * NAV_CELL;
  const toWorldZ = (gz: number): number =>
    NAV_MIN_Z + (gz + 0.5) * NAV_CELL;

  function nearestFreeCell(x: number, z: number): [number, number] {
    const sx = toGridX(x);
    const sz = toGridZ(z);
    if (!navGrid[sz * NAV_W + sx]) return [sx, sz];
    for (let r = 1; r <= 6; r++) {
      for (let dz = -r; dz <= r; dz++) {
        for (let dx = -r; dx <= r; dx++) {
          if (Math.abs(dx) !== r && Math.abs(dz) !== r) continue;
          const nx = sx + dx;
          const nz = sz + dz;
          if (
            nx >= 0 &&
            nx < NAV_W &&
            nz >= 0 &&
            nz < NAV_H &&
            !navGrid[nz * NAV_W + nx]
          ) {
            return [nx, nz];
          }
        }
      }
    }
    return [sx, sz];
  }

  function lineWalkable(
    x1: number,
    z1: number,
    x2: number,
    z2: number,
  ): boolean {
    const dist = Math.hypot(x2 - x1, z2 - z1);
    const steps = Math.max(2, Math.ceil(dist / 0.8));
    for (let i = 1; i < steps; i++) {
      const u = i / steps;
      if (isNpcBlocked(x1 + (x2 - x1) * u, z1 + (z2 - z1) * u, 0.62)) {
        return false;
      }
    }
    return true;
  }

  function pickWanderSpot(
    px: number,
    pz: number,
    minR: number,
    maxR: number,
    camPos: THREE.Vector3 | null = null,
  ): [number, number] | null {
    const camDx = camPos ? camPos.x - px : 0;
    const camDz = camPos ? camPos.z - pz : 1;
    const camAng = Math.atan2(camDz, camDx);
    for (let tries = 0; tries < 10; tries++) {
      const ang = Math.random() * Math.PI * 2;
      const diff = Math.abs(
        Math.atan2(Math.sin(ang - camAng), Math.cos(ang - camAng)),
      );
      if (diff < 0.65 && tries < 6) continue;
      const r = minR + Math.random() * (maxR - minR);
      const wx = px + Math.cos(ang) * r;
      const wz = pz + Math.sin(ang) * r;
      if (!isNpcBlocked(wx, wz, 0.52) && lineWalkable(px, pz, wx, wz)) {
        return [wx, wz];
      }
    }
    return null;
  }

  const navG = new Float32Array(NAV_W * NAV_H);
  const navParent = new Int32Array(NAV_W * NAV_H);
  const navStamp = new Uint32Array(NAV_W * NAV_H);
  let curStamp = 0;

  function findNavPath(
    sx: number,
    sz: number,
    gx: number,
    gz: number,
    threatPos: { x: number; z: number } | null = null,
  ): Array<[number, number]> {
    if (lineWalkable(sx, sz, gx, gz)) {
      let runsNearThreat = false;
      if (threatPos) {
        const mx = (sx + gx) * 0.5;
        const mz = (sz + gz) * 0.5;
        if (Math.hypot(mx - threatPos.x, mz - threatPos.z) < 4.5) {
          runsNearThreat = true;
        }
      }
      if (!runsNearThreat) return [[gx, gz]];
    }

    const [cSx, cSz] = nearestFreeCell(sx, sz);
    const [cGx, cGz] = nearestFreeCell(gx, gz);
    const startIdx = cSz * NAV_W + cSx;
    const goalIdx = cGz * NAV_W + cGx;
    if (startIdx === goalIdx) return [[gx, gz]];

    curStamp++;
    if (curStamp > 0xffffff00) {
      navStamp.fill(0);
      curStamp = 1;
    }
    const stamp = curStamp;

    const heapF: number[] = [];
    const heapI: number[] = [];
    const push = (f: number, idx: number) => {
      heapF.push(f);
      heapI.push(idx);
      let i = heapF.length - 1;
      while (i > 0) {
        const p = (i - 1) >> 1;
        if (heapF[p] <= heapF[i]) break;
        [heapF[p], heapF[i]] = [heapF[i], heapF[p]];
        [heapI[p], heapI[i]] = [heapI[i], heapI[p]];
        i = p;
      }
    };
    const pop = (): number => {
      const top = heapI[0];
      const lf = heapF.pop();
      const li = heapI.pop();
      if (heapF.length && lf !== undefined && li !== undefined) {
        heapF[0] = lf;
        heapI[0] = li;
        let i = 0;
        const n = heapF.length;
        while (true) {
          let s = i;
          const l = 2 * i + 1;
          const r = 2 * i + 2;
          if (l < n && heapF[l] < heapF[s]) s = l;
          if (r < n && heapF[r] < heapF[s]) s = r;
          if (s === i) break;
          [heapF[s], heapF[i]] = [heapF[i], heapF[s]];
          [heapI[s], heapI[i]] = [heapI[i], heapI[s]];
          i = s;
        }
      }
      return top;
    };

    navStamp[startIdx] = stamp;
    navG[startIdx] = 0;
    navParent[startIdx] = -1;
    push(Math.hypot(cGx - cSx, cGz - cSz), startIdx);

    const DIRS: Array<[number, number, number]> = [
      [1, 0, 1],
      [-1, 0, 1],
      [0, 1, 1],
      [0, -1, 1],
      [1, 1, 1.414],
      [-1, 1, 1.414],
      [1, -1, 1.414],
      [-1, -1, 1.414],
    ];
    let found = -1;
    let bestClosest = startIdx;
    let bestDist = Math.hypot(cGx - cSx, cGz - cSz);
    let iters = 0;
    const tGx = threatPos ? toGridX(threatPos.x) : -999;
    const tGz = threatPos ? toGridZ(threatPos.z) : -999;

    while (heapF.length && iters++ < 1500) {
      const cur = pop();
      if (cur === goalIdx) {
        found = cur;
        break;
      }
      const cx = cur % NAV_W;
      const cz = (cur / NAV_W) | 0;
      const gCur = navG[cur];

      for (let d = 0; d < 8; d++) {
        const dx = DIRS[d][0];
        const dz = DIRS[d][1];
        const nx = cx + dx;
        const nz = cz + dz;
        if (nx < 0 || nx >= NAV_W || nz < 0 || nz >= NAV_H) continue;
        const nIdx = nz * NAV_W + nx;
        if (navGrid[nIdx]) continue;
        if (
          dx !== 0 &&
          dz !== 0 &&
          (navGrid[cz * NAV_W + nx] || navGrid[nz * NAV_W + cx])
        ) {
          continue;
        }

        let stepCost = DIRS[d][2];
        if (threatPos) {
          const td = Math.hypot(nx - tGx, nz - tGz);
          if (td < 3.5) stepCost += (3.5 - td) * 3.8;
        }
        const ng = gCur + stepCost;
        if (navStamp[nIdx] !== stamp || ng < navG[nIdx]) {
          navStamp[nIdx] = stamp;
          navG[nIdx] = ng;
          navParent[nIdx] = cur;
          const h = Math.hypot(cGx - nx, cGz - nz);
          if (h < bestDist) {
            bestDist = h;
            bestClosest = nIdx;
          }
          push(ng + h * 1.15, nIdx);
        }
      }
    }

    const endNode = found >= 0 ? found : bestClosest;
    const raw: Array<[number, number]> = [];
    let p = endNode;
    while (p !== -1 && p !== startIdx) {
      raw.push([toWorldX(p % NAV_W), toWorldZ((p / NAV_W) | 0)]);
      p = navParent[p];
    }
    raw.reverse();
    if (found >= 0 && !isNpcBlocked(gx, gz, 0.5)) raw.push([gx, gz]);
    if (!raw.length) return [[gx, gz]];

    const smooth: Array<[number, number]> = [];
    let ax = sx;
    let az = sz;
    let idx = 0;
    while (idx < raw.length) {
      let far = idx;
      for (let k = Math.min(raw.length - 1, idx + 8); k > idx; k--) {
        if (lineWalkable(ax, az, raw[k][0], raw[k][1])) {
          far = k;
          break;
        }
      }
      smooth.push(raw[far]);
      ax = raw[far][0];
      az = raw[far][1];
      idx = far + 1;
    }
    return smooth;
  }

  function assignPath(
    n: NpcRecord,
    gx: number,
    gz: number,
    threatPos: { x: number; z: number } | null = null,
  ): void {
    n.goalX = gx;
    n.goalZ = gz;
    n.path = findNavPath(
      n.mesh.position.x,
      n.mesh.position.z,
      gx,
      gz,
      threatPos,
    );
    n.pathIdx = 0;
    n.stuckTimer = 0;
  }

  function segHitsBox(
    x1: number,
    z1: number,
    x2: number,
    z2: number,
    a: number,
    b: number,
    c: number,
    d: number,
  ): boolean {
    let t0 = 0;
    let t1 = 1;
    const dx = x2 - x1;
    const dz = z2 - z1;
    const clip = (p: number, q: number): boolean => {
      if (Math.abs(p) < 1e-6) return q >= 0;
      const r = q / p;
      if (p < 0) {
        if (r > t1) return false;
        if (r > t0) t0 = r;
      } else {
        if (r < t0) return false;
        if (r < t1) t1 = r;
      }
      return true;
    };
    return (
      clip(-dx, x1 - a) &&
      clip(dx, c - x1) &&
      clip(-dz, z1 - b) &&
      clip(dz, d - z1) &&
      t0 <= t1
    );
  }

  interface HideSpot {
    cornerX: number;
    cornerZ: number;
    coverX: number;
    coverZ: number;
    col: ColliderTuple | null;
  }

  function pickWallHideSpot(
    nx: number,
    nz: number,
    threatX: number,
    threatZ: number,
    avoidCol: ColliderTuple | null = null,
  ): HideSpot {
    let best: HideSpot | null = null;
    let bestScore = 1e9;
    const cols = town?.colliders ? town.colliders : [];
    const pad = 1.05;

    for (const col of cols) {
      if (col === avoidCol) continue;
      const [a, b, c, d, maxY] = col;
      const top = maxY === undefined ? 99 : maxY;
      const w = c - a;
      const dep = d - b;
      if (top < 2.0 || w < 2.4 || dep < 2.4) continue;
      const cx = (a + c) * 0.5;
      const cz = (b + d) * 0.5;
      const distNpc = Math.hypot(cx - nx, cz - nz);
      if (distNpc < 4.5 || distNpc > 42) continue;

      const candidates = [
        {
          coverX: a + Math.min(1.5, w * 0.3),
          coverZ: b - pad,
          cornerX: a - pad,
          cornerZ: b - pad * 0.45,
        },
        {
          coverX: c - Math.min(1.5, w * 0.3),
          coverZ: b - pad,
          cornerX: c + pad,
          cornerZ: b - pad * 0.45,
        },
        {
          coverX: a + Math.min(1.5, w * 0.3),
          coverZ: d + pad,
          cornerX: a - pad,
          cornerZ: d + pad * 0.45,
        },
        {
          coverX: c - Math.min(1.5, w * 0.3),
          coverZ: d + pad,
          cornerX: c + pad,
          cornerZ: d + pad * 0.45,
        },
        {
          coverX: a - pad,
          coverZ: b + Math.min(1.5, dep * 0.3),
          cornerX: a - pad * 0.45,
          cornerZ: b - pad,
        },
        {
          coverX: a - pad,
          coverZ: d - Math.min(1.5, dep * 0.3),
          cornerX: a - pad * 0.45,
          cornerZ: d + pad,
        },
        {
          coverX: c + pad,
          coverZ: b + Math.min(1.5, dep * 0.3),
          cornerX: c + pad * 0.45,
          cornerZ: b - pad,
        },
        {
          coverX: c + pad,
          coverZ: d - Math.min(1.5, dep * 0.3),
          cornerX: c + pad * 0.45,
          cornerZ: d + pad,
        },
      ];

      for (const cand of candidates) {
        if (
          isNpcBlocked(cand.coverX, cand.coverZ, 0.72) ||
          isNpcBlocked(cand.cornerX, cand.cornerZ, 0.72)
        ) {
          continue;
        }
        if (!lineWalkable(cand.cornerX, cand.cornerZ, cand.coverX, cand.coverZ)) {
          continue;
        }
        if (
          !segHitsBox(threatX, threatZ, cand.coverX, cand.coverZ, a, b, c, d)
        ) {
          continue;
        }
        const dThreat = Math.hypot(
          cand.coverX - threatX,
          cand.coverZ - threatZ,
        );
        if (dThreat < 10.5) continue;
        const dRun = Math.hypot(cand.cornerX - nx, cand.cornerZ - nz);
        const score = dRun - Math.min(dThreat, 24) * 0.32;
        if (score < bestScore) {
          bestScore = score;
          best = { ...cand, col };
        }
      }
    }

    if (best) return best;

    const baseAng = Math.atan2(nz - threatZ, nx - threatX);
    for (const off of [0, 0.5, -0.5, 1.0, -1.0, 1.6, -1.6]) {
      const cx = nx + Math.cos(baseAng + off) * 18;
      const cz = nz + Math.sin(baseAng + off) * 18;
      if (!isNpcBlocked(cx, cz, 0.72)) {
        return {
          cornerX: cx,
          cornerZ: cz,
          coverX: cx,
          coverZ: cz,
          col: null,
        };
      }
    }
    const [fx, fz] = nearestFreeCell(
      nx + Math.cos(baseAng) * 14,
      nz + Math.sin(baseAng) * 14,
    );
    const wx = toWorldX(fx);
    const wz = toWorldZ(fz);
    return { cornerX: wx, cornerZ: wz, coverX: wx, coverZ: wz, col: null };
  }

  function startFlee(
    n: NpcRecord,
    threatX: number,
    threatZ: number,
    customLine: string | null = null,
  ): void {
    const spot = pickWallHideSpot(
      n.mesh.position.x,
      n.mesh.position.z,
      threatX,
      threatZ,
      (n.lastHideCol as ColliderTuple | null) ?? null,
    );
    n.aiState = "flee";
    n.peekX = spot.cornerX;
    n.peekZ = spot.cornerZ;
    n.hideX = spot.coverX;
    n.hideZ = spot.coverZ;
    n.lastHideCol = spot.col;
    n.fleeCd = 1.4;
    n.stateTimer = 9.0;
    n.jumpCount = 0;
    assignPath(n, spot.cornerX, spot.cornerZ, { x: threatX, z: threatZ });
    if (
      n.path &&
      Math.hypot(spot.coverX - spot.cornerX, spot.coverZ - spot.cornerZ) > 0.35
    ) {
      n.path.push([spot.coverX, spot.coverZ]);
    }
    const line = customLine || FLEE_LINES[n.cfg.trait] || FLEE_LINES.default;
    applyReaction(n, "fear2", line, 6.0);
  }

  function getNearestNPC(
    px: number,
    pz: number,
    maxDist = 5.8,
  ): NpcRecord | null {
    let best: NpcRecord | null = null;
    let bestD = maxDist;
    for (const n of npcs) {
      if (!n.activeByTime || !n.mesh.visible) continue;
      const d = Math.hypot(n.mesh.position.x - px, n.mesh.position.z - pz);
      if (d < bestD) {
        bestD = d;
        best = n;
      }
    }
    return best;
  }

  let schedTimer = 0;
  let lastHourCheck = -99;

  function stepToward(
    n: NpcRecord,
    tx: number,
    tz: number,
    speed: number,
    dt: number,
    t: number,
    exprKey: string,
  ): { arrived: boolean; moved: number } {
    const x = n.mesh.position.x;
    const z = n.mesh.position.z;
    const dx = tx - x;
    const dz = tz - z;
    const dist = Math.hypot(dx, dz);
    if (dist < 0.25) return { arrived: true, moved: 0 };
    const step = Math.min(dist, speed * dt);
    const nx = x + (dx / dist) * step;
    const nz = z + (dz / dist) * step;
    let fx = x;
    let fz = z;
    if (!isNpcBlocked(nx, nz, 0.5)) {
      fx = nx;
      fz = nz;
    } else if (!isNpcBlocked(nx, z, 0.5)) {
      fx = nx;
      fz = z;
    } else if (!isNpcBlocked(x, nz, 0.5)) {
      fx = x;
      fz = nz;
    }
    const moved = Math.hypot(fx - x, fz - z);
    const gy = groundAt(fx, fz);
    const runFreq = speed > 3.5 ? 14 : 7.5;
    const bob =
      moved > 0.002
        ? Math.abs(Math.sin(t * runFreq + n.phase)) *
          (speed > 3.5 ? 0.08 : 0.045)
        : 0;
    n.mesh.position.set(fx, gy + bob, fz);
    n.sh.position.set(fx, gy + 0.015, fz);
    n.bubble.position.set(fx, gy + 1.85 * n.sc + 0.32 + bob, fz);
    const stride =
      moved > 0.002 ? (Math.sin(t * runFreq + n.phase) >= 0 ? 1 : 2) : 0;
    setExpr(n, exprKey, stride);
    return { arrived: Math.hypot(tx - fx, tz - fz) < 0.45, moved };
  }

  function followPath(
    n: NpcRecord,
    speed: number,
    dt: number,
    t: number,
    exprKey: string,
    threatPos: { x: number; z: number } | null = null,
  ): boolean {
    if (!n.path || n.pathIdx >= n.path.length) return true;
    const wp = n.path[n.pathIdx];
    const res = stepToward(n, wp[0], wp[1], speed, dt, t, exprKey);
    if (res.arrived) {
      n.pathIdx++;
      n.stuckTimer = 0;
      return n.pathIdx >= n.path.length;
    }
    if (res.moved < speed * dt * 0.15) {
      n.stuckTimer += dt;
      if (n.stuckTimer > 0.45) {
        const [cx, cz] = nearestFreeCell(n.mesh.position.x, n.mesh.position.z);
        const wx = toWorldX(cx);
        const wz = toWorldZ(cz);
        const gx = n.mesh.position.x + (wx - n.mesh.position.x) * 0.35;
        const gz = n.mesh.position.z + (wz - n.mesh.position.z) * 0.35;
        if (!isNpcBlocked(gx, gz, 0.45)) {
          n.mesh.position.set(gx, groundAt(gx, gz), gz);
        }
        assignPath(n, n.goalX, n.goalZ, threatPos);
      }
    } else {
      n.stuckTimer = Math.max(0, n.stuckTimer - dt);
    }
    return false;
  }

  function refreshScheduleAndDialogues(hour: number): void {
    const phase = getTimePhase(hour);
    const phaseChanged = phase !== lastPhase;
    lastPhase = phase;
    const h = ((hour % 24) + 24) % 24;
    for (const n of npcs) {
      const wasActive = n.activeByTime;
      n.activeByTime = inSchedule(hour, n.cfg.hours);
      if (
        n.cfg.commute &&
        n.activeByTime &&
        n.aiState !== "flee" &&
        n.aiState !== "peek" &&
        n.aiState !== "return"
      ) {
        const cm = n.cfg.commute;
        const goingHome = h >= cm.toHome[0] && h < cm.toHome[1];
        const goingWork = h >= cm.toWork[0] && h < cm.toWork[1];
        if (goingHome && n.aiState !== "commute_home") {
          n.aiState = "commute_home";
          if (!wasActive) {
            n.mesh.position.set(n.homeX, groundAt(n.homeX, n.homeZ), n.homeZ);
          }
          assignPath(n, cm.homeX, cm.homeZ);
          drawBubbleCanvas(
            n.bubCanvas,
            n.cfg.name,
            cm.toHomeLine,
            "tired",
            true,
          );
          n.bubTex.needsUpdate = true;
        } else if (goingWork && n.aiState !== "commute_work") {
          n.aiState = "commute_work";
          if (!wasActive) {
            n.mesh.position.set(
              cm.homeX,
              groundAt(cm.homeX, cm.homeZ),
              cm.homeZ,
            );
          }
          assignPath(n, n.homeX, n.homeZ);
          drawBubbleCanvas(
            n.bubCanvas,
            n.cfg.name,
            cm.toWorkLine,
            "smile",
            true,
          );
          n.bubTex.needsUpdate = true;
        } else if (
          !goingHome &&
          !goingWork &&
          (n.aiState === "commute_home" || n.aiState === "commute_work")
        ) {
          n.aiState = "normal";
          const gy = groundAt(n.homeX, n.homeZ);
          n.mesh.position.set(n.homeX, gy, n.homeZ);
          n.sh.position.set(n.homeX, gy + 0.015, n.homeZ);
          n.bubble.position.set(n.homeX, gy + 1.85 * n.sc + 0.32, n.homeZ);
          drawBubbleCanvas(
            n.bubCanvas,
            n.cfg.name,
            pickIdleLine(n.cfg, phase),
            "idle",
            false,
          );
          n.bubTex.needsUpdate = true;
        }
      }
      if (phaseChanged && n.reactTimer <= 0 && n.aiState === "normal") {
        drawBubbleCanvas(
          n.bubCanvas,
          n.cfg.name,
          pickIdleLine(n.cfg, phase),
          "idle",
          false,
        );
        n.bubTex.needsUpdate = true;
      }
    }
  }

  const compCtrl = createCompanionController({
    groundAt,
    isNpcBlocked,
    lineWalkable,
    pickWanderSpot,
    assignPath,
    stepToward,
    followPath,
    setExpr,
    applyReaction,
    clearReaction,
  });

  function triggerEvent(
    type: string,
    payload: {
      x?: number;
      z?: number;
      radius?: number;
      targetName?: string;
    } = {},
  ): unknown {
    const px = payload.x ?? 0;
    const pz = payload.z ?? 0;
    const radii: Record<string, number> = {
      greet: 5.8,
      horn: 12.0,
      drift: 11.5,
      speeding: 9.5,
      slow_car: 5.8,
      jump: 6.5,
      bump: 1.55,
      crowding: 1.35,
      steal_vehicle: 13.5,
      mount_parked: 8.0,
      walk_away: 9.0,
    };
    const maxR = payload.radius || radii[type] || 7.5;
    let affected = 0;

    if (type === "greet") {
      const target = getNearestNPC(px, pz, maxR);
      if (!target) return null;
      if (target.aiState === "flee" || target.aiState === "peek") {
        startFlee(
          target,
          px,
          pz,
          "JANGAN DEKET-DEKET!! SAYA MASIH TAKUT!!",
        );
        return {
          npc: target.cfg.name,
          expr: "fear2",
          line: target.reactLine,
        };
      }
      const rx = pickReaction(target, "greet", target.greetCount);
      if (rx) {
        applyReaction(target, rx.expr, rx.line, 5.2);
        target.greetCount = (target.greetCount + 1) % 3;
        target.greetedRecently = 7.5;
        affected++;
        if (target.cfg.name === "Nisa" && target.greetCount >= 2) {
          const raka = npcs.find(
            (o) => o.cfg.name === "Raka" && o.activeByTime,
          );
          if (raka) {
            applyReaction(
              raka,
              "suspicious",
              "Hmm... kok nyapa Nisa melulu nih Mas Dimas?",
              5.0,
            );
          }
        }
        return { npc: target.cfg.name, expr: rx.expr, line: rx.line };
      }
      return null;
    }

    const activeCompanion = compCtrl.getCompanion();
    for (const n of npcs) {
      if (!n.activeByTime || !n.mesh.visible) continue;
      if (payload.targetName && n.cfg.name !== payload.targetName) continue;
      const d = Math.hypot(n.mesh.position.x - px, n.mesh.position.z - pz);
      if (d > maxR) continue;

      let eventKey = type;
      const stepIdx = 0;
      if (type === "jump") {
        if (n === activeCompanion) {
          const isScared = (n.scareLevel || 0) > 0.35;
          applyReaction(
            n,
            isScared ? "fear" : "happy",
            isScared
              ? "Jangan ngagetin loncat-loncat gitu dong, Dim!"
              : "Haha semangat amat loncat-loncat, Dim!",
            3.8,
          );
          affected++;
          continue;
        }
        n.jumpCount = n.jumpResetTimer > 0 ? n.jumpCount + 1 : 1;
        n.jumpResetTimer = 7.5;
        if (
          n.jumpCount > 3 &&
          n.cfg.trait !== "kid" &&
          n.aiState !== "flee"
        ) {
          startFlee(n, px, pz);
          affected++;
          continue;
        }
        eventKey = n.jumpCount >= 2 ? "jumpSpam" : "jump1";
      }

      if (
        n.aiState === "flee" ||
        n.aiState === "peek" ||
        n === activeCompanion
      ) {
        continue;
      }

      if (type === "slow_car" && n.reactTimer > 1.2) continue;
      if (type === "speeding" && n.reactTimer > 2.5) continue;

      const rx = pickReaction(n, eventKey, stepIdx);
      if (rx) {
        applyReaction(
          n,
          rx.expr,
          rx.line,
          type === "steal_vehicle" ? 6.0 : 4.8,
        );
        affected++;
      }
    }
    return { type, affected };
  }

  let socialScanTimer = 2.0;

  function update(
    dt: number,
    t: number,
    playerPos: { x: number; y: number; z: number; yaw?: number },
    cameraPos: THREE.Vector3,
    isNight: boolean,
    hideBubbles = false,
    hour = 10.5,
    playerState: NpcUpdateContext = {},
  ): NpcUpdateResult {
    schedTimer -= dt;
    if (schedTimer <= 0 || Math.abs(hour - lastHourCheck) > 0.12) {
      schedTimer = 1.0;
      lastHourCheck = hour;
      refreshScheduleAndDialogues(hour);
    }

    let closestNpc: NpcRecord | null = null;
    let closestDist = 7.4;
    let priorityReactNpc: NpcRecord | null = null;
    let priorityReactDist = 24.0;
    let companionBoardedNow = false;
    const CULL_DIST = 82;
    const onFoot = !playerState.driving;
    const weatherMode = playerState.weatherMode || 0;

    const activeCompanion = compCtrl.getCompanion();
    const idleCheckIn = compCtrl.updateCompanionPerFrame(
      dt,
      playerPos,
      isNight,
      hour,
      playerState,
    );

    socialScanTimer -= dt;
    if (socialScanTimer <= 0 && weatherMode < 2) {
      socialScanTimer = 2.4;
      for (let i = 0; i < npcs.length; i++) {
        const a = npcs[i];
        if (
          a === activeCompanion ||
          !a.mesh.visible ||
          a.aiState !== "normal" ||
          a.cfg.trait === "animal"
        ) {
          continue;
        }
        if ((a.socialTimer || 0) > 0 || (a.socialCd || 0) > 0 || a.reactTimer > 0) {
          continue;
        }
        for (let j = i + 1; j < npcs.length; j++) {
          const b = npcs[j];
          if (
            b === activeCompanion ||
            !b.mesh.visible ||
            b.aiState !== "normal" ||
            b.cfg.trait === "animal"
          ) {
            continue;
          }
          if (
            (b.socialTimer || 0) > 0 ||
            (b.socialCd || 0) > 0 ||
            b.reactTimer > 0
          ) {
            continue;
          }
          const distAB = Math.hypot(
            a.mesh.position.x - b.mesh.position.x,
            a.mesh.position.z - b.mesh.position.z,
          );
          if (distAB >= 1.4 && distAB <= 4.3 && Math.random() < 0.45) {
            const line = pickRand(DYNAMIC_SOCIAL_LINES);
            a.socialTimer = 5.2;
            b.socialTimer = 5.2;
            a.socialCd = 26 + Math.random() * 14;
            b.socialCd = 26 + Math.random() * 14;
            a.roamActive = false;
            b.roamActive = false;
            applyReaction(a, Math.random() < 0.5 ? "happy" : "smile2", line, 5.0);
            applyReaction(
              b,
              "happy2",
              pickRand([
                "Iya bener banget tuh!",
                "Wah masa sih? Baru tau aku!",
                "Setuju banget, mantap!",
                "Haha iya, keren banget sekarang!",
              ]),
              4.8,
            );
            break;
          }
        }
      }
    }

    for (const n of npcs) {
      const isComp = n === activeCompanion;
      let x = n.mesh.position.x;
      let z = n.mesh.position.z;
      const dPlayer = Math.hypot(playerPos.x - x, playerPos.z - z);

      if (compCtrl.stepRidingBeforeCull(n, dt, playerPos)) {
        continue;
      }

      const visibleNow =
        (isComp || n.activeByTime) && (isComp || dPlayer < CULL_DIST);

      n.mesh.visible = visibleNow;
      n.sh.visible = visibleNow;
      if (!visibleNow) {
        n.bubble.visible = false;
        continue;
      }

      if (n.jumpResetTimer > 0) n.jumpResetTimer -= dt;
      if (n.bumpCooldown > 0) n.bumpCooldown -= dt;
      if (n.fleeCd > 0) n.fleeCd -= dt;
      if (n.greetedRecently > 0) {
        n.greetedRecently -= dt;
        if (
          onFoot &&
          n.aiState === "normal" &&
          dPlayer > 6.5 &&
          dPlayer < 10.5 &&
          n.reactTimer <= 2.6
        ) {
          n.greetedRecently = 0;
          const rx = pickReaction(n, "walk_away", 0);
          if (rx) applyReaction(n, rx.expr, rx.line, 4.2);
        }
      }
      if (n.reactTimer > 0 && n.aiState !== "flee" && n.aiState !== "peek") {
        n.reactTimer -= dt;
        if (n.reactTimer <= 0) clearReaction(n);
      }

      const compStep = compCtrl.stepCompanionMovement(
        n,
        dt,
        t,
        dPlayer,
        playerPos,
        cameraPos,
        isNight,
        playerState,
      );
      if (compStep.boardedNow) companionBoardedNow = true;

      if (compStep.handled) {
        // Handled by companion controller
      } else if (n.aiState === "flee") {
        n.stateTimer -= dt;
        const arrived = followPath(n, 5.2, dt, t, "fear2", playerPos);
        if (arrived || n.stateTimer <= 0) {
          if (dPlayer < 6.0 && n.fleeCd <= 0) {
            startFlee(
              n,
              playerPos.x,
              playerPos.z,
              "WAAAH JANGAN NGEJAR TERUS!! KABUR LAGI!!",
            );
          } else {
            n.aiState = "peek";
            n.stateTimer = 8.5;
            n.fleeCd = 1.1;
            n.peekingOut = true;
            n.peekToggleTimer = 2.4;
            const peekLine = PEEK_LINES[n.cfg.trait] || PEEK_LINES.default;
            applyReaction(n, "fear", peekLine, 9.0);
          }
        }
      } else if (n.aiState === "peek") {
        if (dPlayer < 5.2 && n.fleeCd <= 0) {
          startFlee(
            n,
            playerPos.x,
            playerPos.z,
            "WAAAH KETAHUAN!! KABUR KE TEMBOK LAIN!!",
          );
        } else {
          n.peekToggleTimer -= dt;
          if (n.peekToggleTimer <= 0) {
            n.peekingOut = !n.peekingOut;
            n.peekToggleTimer = n.peekingOut ? 2.6 : 1.7;
          }
          const tx = n.peekingOut ? n.peekX : n.hideX;
          const tz = n.peekingOut ? n.peekZ : n.hideZ;
          const exprNow = dPlayer < 11 ? "fear" : "suspicious";
          const res = stepToward(n, tx, tz, 1.5, dt, t, exprNow);
          if (res.arrived) setExpr(n, exprNow, 0);

          n.stateTimer -= dt;
          if (n.stateTimer <= 0) {
            n.aiState = "return";
            const ax = n.cfg.ax ?? n.homeX;
            const az = n.cfg.az ?? n.homeZ;
            const bx = n.cfg.bx ?? ax;
            const bz = n.cfg.bz ?? az;
            const homeX =
              n.kind === "walker" ? ax + (bx - ax) * n.u : n.homeX;
            const homeZ =
              n.kind === "walker" ? az + (bz - az) * n.u : n.homeZ;
            assignPath(n, homeX, homeZ);
            const retLine = RETURN_LINES[n.cfg.trait] || RETURN_LINES.default;
            applyReaction(n, "suspicious", retLine, 5.0);
          }
        }
      } else if (n.aiState === "return") {
        const ax = n.cfg.ax ?? n.homeX;
        const az = n.cfg.az ?? n.homeZ;
        const bx = n.cfg.bx ?? ax;
        const bz = n.cfg.bz ?? az;
        const homeX = n.kind === "walker" ? ax + (bx - ax) * n.u : n.homeX;
        const homeZ = n.kind === "walker" ? az + (bz - az) * n.u : n.homeZ;
        const arrived = followPath(n, 2.35, dt, t, "tired");
        if (arrived) {
          n.aiState = "normal";
          n.lastHideCol = null;
          n.path = null;
          n.baseY = groundAt(homeX, homeZ);
          n.mesh.position.set(homeX, n.baseY, homeZ);
          n.sh.position.set(homeX, n.baseY + 0.015, homeZ);
          n.bubble.position.set(homeX, n.baseY + 1.85 * n.sc + 0.32, homeZ);
          clearReaction(n);
        }
      } else if (n.aiState === "commute_home" && n.cfg.commute) {
        if (!n.path) {
          assignPath(n, n.cfg.commute.homeX, n.cfg.commute.homeZ);
        }
        const arrived = followPath(n, 1.55, dt, t, "tired");
        if (arrived) setExpr(n, "tired", 0);
      } else if (n.aiState === "commute_work" && n.cfg.commute) {
        if (!n.path) assignPath(n, n.homeX, n.homeZ);
        const arrived = followPath(n, 1.65, dt, t, "smile");
        if (arrived) {
          n.aiState = "normal";
          n.path = null;
          n.baseY = groundAt(n.homeX, n.homeZ);
          clearReaction(n);
        }
      } else {
        if ((n.socialTimer || 0) > 0) n.socialTimer = (n.socialTimer || 0) - dt;
        if ((n.socialCd || 0) > 0) n.socialCd = (n.socialCd || 0) - dt;
        if ((n.dodgeTimer || 0) > 0) n.dodgeTimer = (n.dodgeTimer || 0) - dt;
        if ((n.dodgeCd || 0) > 0) n.dodgeCd = (n.dodgeCd || 0) - dt;
        if ((n.rainCd || 0) > 0) n.rainCd = (n.rainCd || 0) - dt;
        if ((n.autoGreetCd || 0) > 0) n.autoGreetCd = (n.autoGreetCd || 0) - dt;

        const fastVehNear =
          playerState.driving &&
          Math.abs(playerState.vehSpd || 0) > 3.2 &&
          dPlayer < 6.2;
        if (
          fastVehNear &&
          (n.dodgeCd || 0) <= 0 &&
          (n.dodgeTimer || 0) <= 0
        ) {
          const awayX = (x - playerPos.x) / (dPlayer || 1);
          const awayZ = (z - playerPos.z) / (dPlayer || 1);
          const sideSign = (n.phase * 10) % 2 > 1 ? 1 : -1;
          const dxTarget = x + (awayX * 1.4 - awayZ * 1.6 * sideSign);
          const dzTarget = z + (awayZ * 1.4 + awayX * 1.6 * sideSign);
          if (!isNpcBlocked(dxTarget, dzTarget, 0.55)) {
            n.dodgeX = dxTarget;
            n.dodgeZ = dzTarget;
            n.dodgeTimer = 1.35;
            n.dodgeCd = 9.0;
            n.roamActive = false;
            n.socialTimer = 0;
            if (n.cfg.trait !== "animal") {
              applyReaction(
                n,
                Math.random() < 0.5 ? "surprised" : "angry",
                pickRand(DYNAMIC_DODGE_LINES),
                3.6,
              );
            } else {
              applyReaction(
                n,
                "fear",
                n.cfg.who === "kucing"
                  ? "MEONG!! (lompat minggir!)"
                  : "MBEEK!! (lari minggir!)",
                3.2,
              );
            }
          }
        }

        if (onFoot) {
          if (playerState.sprinting && dPlayer < 1.38 && n.bumpCooldown <= 0) {
            n.bumpCooldown = 4.5;
            const rx = pickReaction(n, "bump", 0);
            if (rx) applyReaction(n, rx.expr, rx.line, 4.4);
          } else if (dPlayer < 1.25 && !playerState.walking) {
            n.crowdTimer += dt;
            if (n.crowdTimer > 2.0) {
              n.crowdTimer = -3.5;
              const rx = pickReaction(n, "crowding", 0);
              if (rx) applyReaction(n, rx.expr, rx.line, 4.8);
            }
          } else {
            n.crowdTimer = Math.max(0, n.crowdTimer - dt * 1.5);
            if (
              dPlayer < 3.6 &&
              dPlayer > 1.6 &&
              (n.autoGreetCd || 0) <= 0 &&
              n.reactTimer <= 0 &&
              (n.cfg.trait === "friendly" ||
                n.cfg.trait === "elder" ||
                n.cfg.trait === "merchant")
            ) {
              n.autoGreetCd = 34 + Math.random() * 16;
              setExpr(n, "smile2", 0);
            }
          }
        } else {
          n.crowdTimer = 0;
        }

        const reactExpr =
          n.reactTimer > 0 && n.reactExpr ? n.reactExpr : null;
        const heavyRain = weatherMode === 2;

        if ((n.dodgeTimer || 0) > 0) {
          const res = stepToward(
            n,
            n.dodgeX ?? x,
            n.dodgeZ ?? z,
            3.8,
            dt,
            t,
            reactExpr || "surprised",
          );
          if (res.arrived || res.moved < 0.002) n.dodgeTimer = 0;
        } else if ((n.socialTimer || 0) > 0) {
          const gy = groundAt(x, z);
          const chatBob = Math.abs(Math.sin(t * 5.2 + n.phase)) * 0.025;
          n.mesh.position.set(x, gy + chatBob, z);
          n.sh.position.set(x, gy + 0.015, z);
          n.bubble.position.set(x, gy + 1.85 * n.sc + 0.32 + chatBob, z);
          setExpr(n, reactExpr || "happy", 0);
        } else if (n.kind === "walker") {
          if ((n.walkPause || 0) > 0 && !heavyRain) {
            n.walkPause = (n.walkPause || 0) - dt;
            const gy = groundAt(x, z);
            n.mesh.position.set(
              x,
              gy + Math.sin(t * 2.5 + n.phase) * 0.01,
              z,
            );
            setExpr(
              n,
              reactExpr || getIdleExpression(n, lastPhase, dPlayer),
              0,
            );
          } else if (dPlayer > 2.5 && (!reactExpr || heavyRain)) {
            const paceMult = heavyRain
              ? 1.62
              : lastPhase === "rush"
                ? 1.22
                : lastPhase === "sore"
                  ? 0.92
                  : 1.0;
            const walkerSpd = n.cfg.speed ?? 1.2;
            n.u += ((walkerSpd * paceMult * dt) / n.pathLen) * n.dir;
            if (n.u >= 1) {
              n.u = 1;
              n.dir = -1;
              n.walkPause = heavyRain ? 0 : 1.5 + Math.random() * 2.5;
            } else if (n.u <= 0) {
              n.u = 0;
              n.dir = 1;
              n.walkPause = heavyRain ? 0 : 1.5 + Math.random() * 2.5;
            }
            const ax = n.cfg.ax ?? n.homeX;
            const az = n.cfg.az ?? n.homeZ;
            const bx = n.cfg.bx ?? ax;
            const bz = n.cfg.bz ?? az;
            x = ax + (bx - ax) * n.u;
            z = az + (bz - az) * n.u;
            const gy = groundAt(x, z);
            const bobFreq = heavyRain ? 11.5 : 7.5;
            const bob =
              Math.abs(Math.sin(t * bobFreq + n.phase)) *
              (heavyRain ? 0.075 : 0.05);
            n.mesh.position.set(x, gy + bob, z);
            n.sh.position.set(x, gy + 0.015, z);
            n.bubble.position.set(x, gy + 1.85 * n.sc + 0.32 + bob, z);
            const stride = Math.sin(t * bobFreq + n.phase) >= 0 ? 1 : 2;
            if (
              heavyRain &&
              (n.rainCd || 0) <= 0 &&
              dPlayer < 16 &&
              n.reactTimer <= 0
            ) {
              n.rainCd = 28 + Math.random() * 18;
              applyReaction(
                n,
                "surprised",
                pickRand(DYNAMIC_RAIN_LINES),
                3.8,
              );
            }
            setExpr(
              n,
              reactExpr ||
                (heavyRain
                  ? "surprised"
                  : getIdleExpression(n, lastPhase, dPlayer)),
              stride,
            );
          } else {
            const expr =
              reactExpr || getIdleExpression(n, lastPhase, dPlayer);
            setExpr(n, expr, 0);
          }
        } else {
          const roamR =
            n.cfg.trait === "animal"
              ? 4.8
              : n.cfg.trait === "couple"
                ? 5.2
                : 3.6;
          if (heavyRain) {
            const distHome = Math.hypot(x - n.homeX, z - n.homeZ);
            if (distHome > 0.65) {
              n.roamActive = false;
              stepToward(
                n,
                n.homeX,
                n.homeZ,
                2.5,
                dt,
                t,
                reactExpr || "surprised",
              );
            } else {
              const gy = groundAt(x, z);
              n.mesh.position.set(
                x,
                gy + Math.sin(t * 2.8 + n.phase) * 0.01,
                z,
              );
              setExpr(n, reactExpr || "surprised", 0);
            }
            if (
              (n.rainCd || 0) <= 0 &&
              dPlayer < 14 &&
              n.reactTimer <= 0 &&
              n.cfg.trait !== "animal"
            ) {
              n.rainCd = 32 + Math.random() * 20;
              applyReaction(
                n,
                "surprised",
                pickRand(DYNAMIC_RAIN_LINES),
                4.0,
              );
            }
          } else if (
            n.roamActive &&
            n.roamX !== undefined &&
            n.roamZ !== undefined &&
            dPlayer > 2.4 &&
            !reactExpr
          ) {
            const spd = n.cfg.trait === "animal" ? 1.45 : 1.38;
            const res = stepToward(
              n,
              n.roamX,
              n.roamZ,
              spd,
              dt,
              t,
              getIdleExpression(n, lastPhase, dPlayer),
            );
            if (res.arrived || res.moved < 0.002) {
              n.roamActive = false;
              n.roamWait = 3.8 + Math.random() * 5.2;
              n.baseY = groundAt(n.mesh.position.x, n.mesh.position.z);
            }
          } else {
            if (n.roamWait === undefined) {
              n.roamWait = 2.0 + Math.random() * 6.0;
            }
            if (!reactExpr && dPlayer > 2.8) {
              n.roamWait -= dt;
              if (n.roamWait <= 0) {
                const spot = pickWanderSpot(n.homeX, n.homeZ, 1.1, roamR);
                if (spot && lineWalkable(x, z, spot[0], spot[1])) {
                  n.roamX = spot[0];
                  n.roamZ = spot[1];
                  n.roamActive = true;
                } else {
                  n.roamWait = 3.5 + Math.random() * 3.0;
                }
              }
            }
            const reactHop =
              reactExpr &&
              (reactExpr === "angry2" ||
                reactExpr === "happy" ||
                reactExpr === "fear2")
                ? Math.abs(Math.sin(t * 14 + n.phase)) * 0.055
                : 0;
            const gy = groundAt(x, z);
            const baseY =
              gy + Math.sin(t * 2.6 + n.phase) * 0.01 + reactHop;
            n.mesh.position.y = baseY;
            n.sh.position.set(x, gy + 0.015, z);
            n.bubble.position.set(x, baseY + 1.85 * n.sc + 0.32, z);
            const expr =
              reactExpr || getIdleExpression(n, lastPhase, dPlayer);
            setExpr(n, expr, 0);
          }
        }
      }

      n.mesh.lookAt(cameraPos.x, n.mesh.position.y, cameraPos.z);

      const isUrgent =
        isComp ||
        n.aiState === "flee" ||
        n.aiState === "peek" ||
        n.aiState === "return" ||
        (n.reactTimer > 0 && dPlayer < 12.0);
      if (isUrgent && dPlayer < priorityReactDist) {
        priorityReactDist = dPlayer;
        priorityReactNpc = n;
      }
      if (dPlayer < closestDist) {
        closestDist = dPlayer;
        closestNpc = n;
      }
      n.bubble.visible = false;
    }

    let activeSubtitle: SubtitlePayload | null =
      compCtrl.buildCompanionSubtitle(hideBubbles);

    const showBubbleNpc = priorityReactNpc || closestNpc;
    if (showBubbleNpc && !hideBubbles) {
      if (showBubbleNpc === activeCompanion) {
        showBubbleNpc.bubble.visible = false;
      } else {
        const dCam = Math.hypot(
          showBubbleNpc.mesh.position.x - cameraPos.x,
          showBubbleNpc.mesh.position.z - cameraPos.z,
        );
        if (dCam < 3.6 && !activeSubtitle) {
          const exprK =
            showBubbleNpc.reactTimer > 0 && showBubbleNpc.reactExpr
              ? showBubbleNpc.reactExpr
              : "idle";
          const m = MOOD_META[exprK] || MOOD_META.idle;
          const txt =
            showBubbleNpc.reactTimer > 0
              ? showBubbleNpc.reactLine
              : pickIdleLine(showBubbleNpc.cfg, lastPhase);
          activeSubtitle = {
            name: showBubbleNpc.cfg.name,
            emoji: m.emoji || "",
            text: txt,
            scared: exprK === "fear" || exprK === "fear2",
          };
          showBubbleNpc.bubble.visible = false;
        } else if (dCam >= 3.6) {
          showBubbleNpc.bubble.visible = true;
        }
      }
    }
    return { idleCheckIn, companionBoardedNow, activeSubtitle };
  }

  function previewExpression(
    name: string,
    exprKey: string,
    customLine?: string,
  ): boolean {
    const n = npcs.find((o) => o.cfg.name === name);
    if (!n) return false;
    applyReaction(n, exprKey, customLine || `Ekspresi: ${exprKey}`, 10.0);
    return true;
  }

  return {
    group,
    npcs,
    update,
    triggerEvent,
    getNearestNPC,
    previewExpression,
    inviteCompanion: compCtrl.inviteCompanion,
    dismissCompanion: compCtrl.dismissCompanion,
    companionStay: compCtrl.companionStay,
    companionWaitHere: compCtrl.companionWaitHere,
    onPlayerBoardVehicle: compCtrl.onPlayerBoardVehicle,
    onPlayerExitVehicle: compCtrl.onPlayerExitVehicle,
    notifyCompanionAudioEvent: compCtrl.notifyCompanionAudioEvent,
    getCompanion: compCtrl.getCompanion,
    getCompanionShirtColor: compCtrl.getCompanionShirtColor,
    getCompanionWho: compCtrl.getCompanionWho,
  };
}
