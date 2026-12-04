// Kota Sukamaju Smart Turning Traffic & Commuter Train
// Uses shared sculpted vehicle builders from vehicles.js so ALL traffic motors, cars, pickups & angkots
// smoothly steer around real intersections with player-grade physics (motor inward lean, car Ackermann wheel steer & roll,
// corner braking, intersection yielding) AND realistic WIB schedules (no midnight campus traffic!).
import { createVehicleKit } from './vehicles.js';

function normAng(a) {
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
}

// Build a smooth C1-continuous closed road loop with rounded quadratic-Bezier corners at every intersection!
function buildRoundedLoop(corners, filletR = 5.4, stepsPerCorner = 8) {
  const n = corners.length;
  const pts = [];
  for (let i = 0; i < n; i++) {
    const prev = corners[(i - 1 + n) % n];
    const curr = corners[i];
    const next = corners[(i + 1) % n];
    const v1x = prev[0] - curr[0], v1z = prev[1] - curr[1];
    const v2x = next[0] - curr[0], v2z = next[1] - curr[1];
    const l1 = Math.hypot(v1x, v1z) || 1, l2 = Math.hypot(v2x, v2z) || 1;
    const r = Math.min(filletR, l1 * 0.42, l2 * 0.42);
    const pStart = [curr[0] + (v1x / l1) * r, curr[1] + (v1z / l1) * r];
    const pEnd = [curr[0] + (v2x / l2) * r, curr[1] + (v2z / l2) * r];
    for (let k = 0; k <= stepsPerCorner; k++) {
      const t = k / stepsPerCorner, it = 1 - t;
      const x = it * it * pStart[0] + 2 * it * t * curr[0] + t * t * pEnd[0];
      const z = it * it * pStart[1] + 2 * it * t * curr[1] + t * t * pEnd[1];
      pts.push([x, z]);
    }
  }
  const segs = [];
  let totalLen = 0;
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length];
    const dx = b[0] - a[0], dz = b[1] - a[1];
    const len = Math.hypot(dx, dz);
    if (len < 0.01) continue;
    segs.push({ ax: a[0], az: a[1], bx: b[0], bz: b[1], dx: dx / len, dz: dz / len, len, startS: totalLen, yaw: Math.atan2(dx, dz) });
    totalLen += len;
  }
  return { closed: true, segs, totalLen };
}

// Build an open straight through-route (e.g. Jl. Raya crossing Kali Sukamaju bridge & railway crossing)
function buildStraightRoute(ax, az, bx, bz) {
  const dx = bx - ax, dz = bz - az;
  const len = Math.hypot(dx, dz) || 1;
  return {
    closed: false,
    segs: [{ ax, az, bx, bz, dx: dx / len, dz: dz / len, len, startS: 0, yaw: Math.atan2(dx, dz) }],
    totalLen: len,
  };
}

function sampleRoute(route, sRaw) {
  let s = sRaw;
  if (route.closed) {
    s = ((s % route.totalLen) + route.totalLen) % route.totalLen;
  } else {
    s = Math.max(0, Math.min(route.totalLen - 0.001, s));
  }
  // Binary search segment
  const segs = route.segs;
  let lo = 0, hi = segs.length - 1;
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    if (segs[mid].startS <= s) lo = mid;
    else hi = mid - 1;
  }
  const seg = segs[lo];
  const u = (s - seg.startS) / seg.len;
  return {
    x: seg.ax + (seg.bx - seg.ax) * u,
    z: seg.az + (seg.bz - seg.az) * u,
    dx: seg.dx,
    dz: seg.dz,
    yaw: seg.yaw,
  };
}

export function buildTraffic(THREE, scene, town, mats = null, sharedKit = null) {
  const root = new THREE.Group();
  scene.add(root);

  const kit = sharedKit || createVehicleKit(THREE, mats);
  const matOf = kit.matOf;
  const trimMat = new THREE.MeshStandardMaterial({ color: '#262930', roughness: 0.65, metalness: 0.15 });
  const rimMat = matOf('#cfd5de', 0.2, 0.82);
  const chromeMat = matOf('#dfe5ee', 0.14, 0.9);
  const glassDark = mats ? mats.glass('#2a3b52') : new THREE.MeshStandardMaterial({ color: '#2a3b52', roughness: 0.1, metalness: 0.25 });

  const headMats = [];
  const tailMats = [];
  const trainWinMats = [];
  const trainHeadMats = [];
  const mkLightMat = (dayCol, list) => {
    const m = new THREE.MeshBasicMaterial({ color: dayCol });
    list.push(m);
    return m;
  };

  function makeDestMat(text, bg = '#151a24', fg = '#ffae30') {
    const c = document.createElement('canvas'); c.width = 180; c.height = 52;
    const ctx = c.getContext('2d');
    ctx.fillStyle = bg; ctx.fillRect(0, 0, 180, 52);
    ctx.strokeStyle = fg; ctx.lineWidth = 3; ctx.strokeRect(3, 3, 174, 46);
    ctx.fillStyle = fg; ctx.font = 'bold 24px Segoe UI, Arial, sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(text, 90, 27);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    return new THREE.MeshBasicMaterial({ map: t });
  }
  const trainDestMat = makeDestMat('KRL SUKAMAJU');

  const box = (w, h, d, m, x, y, z, par, rx = 0) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), typeof m === 'string' ? matOf(m) : m);
    mesh.position.set(x, y, z);
    if (rx) mesh.rotation.x = rx;
    mesh.castShadow = true; mesh.receiveShadow = true;
    par.add(mesh); return mesh;
  };
  const cyl = (rt, rb, h, m, x, y, z, seg, par, rx = 0, rz = 0) => {
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), typeof m === 'string' ? matOf(m) : m);
    mesh.position.set(x, y, z);
    if (rx) mesh.rotation.x = rx;
    if (rz) mesh.rotation.z = rz;
    mesh.castShadow = true;
    par.add(mesh); return mesh;
  };

  // Smooth road surface elevation (handles Kali Sukamaju arched bridge on Jl. Raya!)
  function roadSurfaceY(x, z) {
    if (Math.abs(z) < 5.5) {
      const ax = Math.abs(x + 100);
      if (ax <= 8.6) return 0.24;
      if (ax <= 12.2) return 0.074 + (0.24 - 0.074) * (1 - (ax - 8.6) / 3.6);
      return 0.074;
    }
    return 0.072;
  }

  // ---------------- Realistic Indonesian Left-Hand Turning Road Network Loops! ----------------
  // 1) South City Loop CW (Jl. Raya E -> Jl. Pasar S -> Jl. Sekolah W -> Jl. Merdeka N) — SAFE 24/7 (never enters Kampus!)
  const LOOP_SOUTH_CW = buildRoundedLoop([
    [-2.1, -2.4],
    [66.7, -2.4],
    [66.7, 71.45],
    [-2.1, 71.45],
  ], 5.6);

  // 2) South City Loop CCW (Jl. Merdeka S -> Jl. Sekolah E -> Jl. Pasar N -> Jl. Raya W) — SAFE 24/7!
  const LOOP_SOUTH_CCW = buildRoundedLoop([
    [2.1, 2.4],
    [2.1, 68.55],
    [63.3, 68.55],
    [63.3, 2.4],
  ], 5.6);

  // 3) North Campus & Gereja Loop CW (Jl. Merdeka N -> Jl. Kampus E -> Jl. Pasar S -> Jl. Raya W) — DAYTIME ONLY (05:30-18:45)!
  const LOOP_CAMPUS_CW = buildRoundedLoop([
    [-2.1, 2.4],
    [-2.1, -83.7],
    [66.7, -83.7],
    [66.7, 2.4],
  ], 5.8);

  // 4) North Campus & Gereja Loop CCW (Jl. Raya E -> Jl. Pasar N -> Jl. Kampus W -> Jl. Merdeka S) — DAYTIME ONLY (05:30-18:45)!
  const LOOP_CAMPUS_CCW = buildRoundedLoop([
    [2.1, -2.4],
    [63.3, -2.4],
    [63.3, -80.3],
    [2.1, -80.3],
  ], 5.8);

  // 5) Main Artery East-West across Kali Sukamaju Bridge & KAI Railway Crossing
  const RAYA_EAST = buildStraightRoute(-166, -2.4, 154, -2.4);
  const RAYA_WEST = buildStraightRoute(154, 2.4, -166, 2.4);

  // Vehicle pool with WIB density tiers + daytimeOnly flag for Kampus routes (NO midnight campus traffic!)
  const vehicleDefs = [
    // Tier 0: 24/7 sparse late-night traffic (ONLY Main Road & South City Loop — never Kampus!)
    { tier: 0, route: LOOP_SOUTH_CW,  startFrac: 0.12, maxSpd: 6.4, build: () => kit.makeAngkot() },
    { tier: 0, route: RAYA_WEST,      startFrac: 0.42, maxSpd: 8.2, build: () => kit.makeScooter('#d8453a', { npcJacket: '#2d3240', npcHelmet: '#1c1f26' }) },

    // Tier 1: Evening traffic until 22:45 (Main Road & South City Loop — avoids Kampus at night!)
    { tier: 1, route: LOOP_SOUTH_CCW, startFrac: 0.35, maxSpd: 7.4, build: () => kit.makeCar('#3d8fd1', false) },
    { tier: 1, route: RAYA_EAST,      startFrac: 0.25, maxSpd: 8.0, build: () => kit.makeScooter('#22242c', { npcJacket: '#2f8f5b', npcHelmet: '#d8453a' }) },

    // Tier 2: Normal Daytime traffic (05:30 - 18:45) — includes smooth Campus & Pasar loops!
    { tier: 2, daytimeOnly: true, route: LOOP_CAMPUS_CW,  startFrac: 0.18, maxSpd: 8.3, build: () => kit.makeScooter('#2f4fa8', { npcJacket: '#2f8f5b', npcHelmet: '#1d222b' }) },
    { tier: 2, daytimeOnly: true, route: LOOP_CAMPUS_CCW, startFrac: 0.55, maxSpd: 6.4, build: () => kit.makeAngkot() },
    { tier: 2, route: RAYA_WEST,      startFrac: 0.12, maxSpd: 7.0, build: () => kit.makeCar('#f3efe4', true) },
    { tier: 2, route: LOOP_SOUTH_CW,  startFrac: 0.62, maxSpd: 7.1, build: () => kit.makeCar('#f4b942', false) },
    { tier: 2, route: LOOP_SOUTH_CCW, startFrac: 0.80, maxSpd: 6.2, build: () => kit.makeAngkot() },

    // Tier 3: Rush Hour Surge (05:30 - 07:30 Morning Commute & 15:30 - 18:00 Evening Rush!)
    { tier: 3, daytimeOnly: true, route: LOOP_CAMPUS_CW,  startFrac: 0.66, maxSpd: 7.0, build: () => kit.makeCar('#e8e4d4', false) },
    { tier: 3, daytimeOnly: true, route: LOOP_CAMPUS_CCW, startFrac: 0.12, maxSpd: 8.2, build: () => kit.makeScooter('#f4b942', { npcJacket: '#2f4fa8', npcHelmet: '#1d222b' }) },
    { tier: 3, route: RAYA_EAST,      startFrac: 0.68, maxSpd: 8.4, build: () => kit.makeScooter('#2f9e5a', { npcJacket: '#2f8f5b', npcHelmet: '#262b38' }) },
    { tier: 3, route: LOOP_SOUTH_CW,  startFrac: 0.38, maxSpd: 8.0, build: () => kit.makeScooter('#d8453a', { npcJacket: '#3a3346', npcHelmet: '#1c1f26' }) },
    { tier: 3, route: RAYA_WEST,      startFrac: 0.76, maxSpd: 6.4, build: () => kit.makeAngkot() },
  ];

  const vehicles = vehicleDefs.map(def => {
    const built = def.build();
    if (built.kickstand) built.kickstand.visible = false;
    if (built.hlMat) headMats.push(built.hlMat);
    if (built.tlMat) tailMats.push(built.tlMat);
    const s0 = def.startFrac * def.route.totalLen;
    const p0 = sampleRoute(def.route, s0);
    built.g.position.set(p0.x, roadSurfaceY(p0.x, p0.z), p0.z);
    built.g.rotation.y = p0.yaw;
    root.add(built.g);
    return {
      ...def,
      built,
      g: built.g,
      wheels: built.wheels,
      len: built.len,
      kind: built.kind,
      s: s0,
      x: p0.x,
      z: p0.z,
      yaw: p0.yaw,
      dx: p0.dx,
      dz: p0.dz,
      spd: def.maxSpd * 0.6,
      steer: 0,
      roll: 0,
      pitch: 0,
      braking: false,
      taken: false,
      activeNow: true,
      stallTime: 0,
    };
  });

  // ---------------- Synchronized 2-Phase Traffic Lights (APILL) at Major Intersections ----------------
  // Eliminates intersection deadlocks at (0, 0) Jl. Merdeka x Jl. Raya & (65, 0) Jl. Pasar x Jl. Raya!
  const INTERSECTIONS = [
    { x: 0, z: 0, stopMin: 6.4, stopMax: 13.8, phaseOffset: 0 },
    { x: 65, z: 0, stopMin: 5.8, stopMax: 13.2, phaseOffset: 14 }, // staggered green wave!
  ];
  const tlPoleMat = matOf('#2a2e38', 0.45, 0.52);
  const tlYellowBand = matOf('#f2c430', 0.35, 0.20);
  const tlHousingMat = matOf('#161820', 0.55, 0.35);
  const trafficLightBulbs = []; // { ixIdx, axis: 'ew'|'ns', r, y, g }

  function addTrafficLightPole(ixIdx, x, z, yaw, axis) {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = yaw; root.add(g);
    // Vertical black-yellow striped steel pole + horizontal cantilever arm overhanging the road!
    cyl(0.11, 0.14, 5.4, tlPoleMat, 0, 2.7, 0, 8, g);
    cyl(0.145, 0.145, 0.45, tlYellowBand, 0, 1.35, 0, 8, g);
    cyl(0.145, 0.145, 0.45, tlYellowBand, 0, 2.25, 0, 8, g);
    box(2.6, 0.14, 0.14, tlPoleMat, 1.25, 5.25, 0, g);
    // Signal box housing facing incoming traffic (+Z in local group coords!)
    box(0.46, 1.18, 0.34, tlHousingMat, 2.15, 5.05, 0, g);
    // Sun visors over each lens
    for (const ly of [5.38, 5.05, 4.72]) box(0.42, 0.05, 0.24, tlHousingMat, 2.15, ly + 0.14, 0.22, g);
    const mkBulb = (ly, col) => {
      const m = new THREE.MeshBasicMaterial({ color: col });
      const sp = new THREE.Mesh(new THREE.SphereGeometry(0.115, 8, 6), m);
      sp.position.set(2.15, ly, 0.16); g.add(sp);
      return m;
    };
    const r = mkBulb(5.38, '#3a1414');
    const y = mkBulb(5.05, '#3a2e12');
    const gr = mkBulb(4.72, '#10341a');
    trafficLightBulbs.push({ ixIdx, axis, r, y, g: gr });
    if (town && town.addCol) town.addCol(x, z, 0.42, 0.42, 99);
  }

  // Place crisp 4-corner traffic lights at BOTH (0,0) and (65,0) facing all 4 incoming approaches!
  for (let idx = 0; idx < INTERSECTIONS.length; idx++) {
    const ix = INTERSECTIONS[idx];
    const ox = idx === 0 ? 6.6 : 5.6, oz = 6.8;
    // Facing Westbound traffic (coming from +X -> pole on NE corner facing +X!)
    addTrafficLightPole(idx, ix.x + ox, ix.z - oz, Math.PI / 2, 'ew');
    // Facing Eastbound traffic (coming from -X -> pole on SW corner facing -X!)
    addTrafficLightPole(idx, ix.x - ox, ix.z + oz, -Math.PI / 2, 'ew');
    // Facing Southbound traffic (coming from -Z -> pole on NW corner facing -Z!)
    addTrafficLightPole(idx, ix.x - ox, ix.z - oz, Math.PI, 'ns');
    // Facing Northbound traffic (coming from +Z -> pole on SE corner facing +Z!)
    addTrafficLightPole(idx, ix.x + ox, ix.z + oz, 0, 'ns');
  }

  function getIntersectionPhase(ix, t) {
    const cyc = (t + ix.phaseOffset) % 28;
    let ew = 'red', ns = 'red';
    if (cyc < 10.5) ew = 'green';
    else if (cyc < 12.5) ew = 'yellow';
    else if (cyc >= 14.0 && cyc < 24.5) ns = 'green';
    else if (cyc >= 24.5 && cyc < 26.5) ns = 'yellow';
    return { ew, ns };
  }

  // Pooled real dynamic SpotLights for the 4 closest active NPC vehicles (100% identical beam & reflection logic as player!)
  const NPC_SPOT_POOL = 4;
  const npcSpots = [];
  for (let i = 0; i < NPC_SPOT_POOL; i++) {
    const sp = new THREE.SpotLight('#fff0c4', 0, 28, Math.PI / 4.8, 0.70, 1.45);
    root.add(sp);
    root.add(sp.target);
    npcSpots.push(sp);
  }

  // Fast 2D wall-clipping ray for NPC volumetric headlight beams (matches vehicles.js identically!)
  function measureBeamClip(ox, oz, dx, dz, maxLen) {
    if (!town || !town.colliders) return maxLen;
    for (let d = 0.4; d <= maxLen; d += 0.35) {
      const px = ox + dx * d, pz = oz + dz * d;
      for (const [a, b, c, dd, maxY] of town.colliders) {
        if ((maxY === undefined ? 99 : maxY) < 0.8) continue;
        if (px > a && px < c && pz > b && pz < dd) return Math.max(0.25, d - 0.1);
      }
    }
    return maxLen;
  }

  // ---------------- Detailed KAI Commuter Train (x = 142) ----------------
  const RAIL_X = 142;
  const trainGroup = new THREE.Group();
  root.add(trainGroup);

  function buildTrain() {
    const carLen = 10.2, gap = 0.65;
    const offsets = [16.3, 5.45, -5.45, -16.3];
    const steelMat = matOf('#dfe3ea', 0.28, 0.45);
    const kaiOrange = matOf('#f07c24', 0.26, 0.22);
    const kaiBlue = matOf('#244d96', 0.26, 0.24);
    const acRoofMat = matOf('#c2c7d0', 0.42, 0.35);

    for (let i = 0; i < 4; i++) {
      const cz = offsets[i];
      const isEnd = i === 0 || i === 3;
      const cg = new THREE.Group();
      cg.position.set(0, 0.25, cz);
      trainGroup.add(cg);

      box(2.35, 0.52, carLen - 0.8, trimMat, 0, 0.42, 0, cg);
      for (const bz of [-3.3, 3.3]) {
        box(2.45, 0.28, 1.9, trimMat, 0, 0.38, bz, cg);
        for (const wz of [-0.62, 0.62]) {
          for (const wx of [-0.84, 0.84]) {
            cyl(0.36, 0.36, 0.14, rimMat, wx, 0.30, bz + wz, 10, cg, 0, Math.PI / 2);
          }
        }
      }

      box(2.74, 2.55, carLen, steelMat, 0, 1.94, 0, cg);
      box(2.79, 0.38, carLen + 0.04, kaiOrange, 0, 1.05, 0, cg);
      box(2.79, 0.24, carLen + 0.04, kaiBlue, 0, 1.40, 0, cg);
      box(2.54, 0.24, carLen - 0.1, acRoofMat, 0, 3.32, 0, cg);
      for (const az of [-2.4, 2.4]) box(1.75, 0.28, 2.4, acRoofMat, 0, 3.55, az, cg);

      if (i === 1 || i === 2) {
        box(1.1, 0.12, 1.2, trimMat, 0, 3.48, 0, cg);
        for (const s of [-0.4, 0.4]) {
          box(0.05, 0.85, 0.05, chromeMat, s, 3.85, -0.22, cg, 0.48);
          box(0.05, 0.85, 0.05, chromeMat, s, 3.85, 0.22, cg, -0.48);
        }
        box(1.45, 0.06, 0.18, chromeMat, 0, 4.24, 0, cg);
      }

      const wm = mats
        ? mats.glass('#243350', '#ffe499')
        : new THREE.MeshStandardMaterial({ color: '#2b3a55', roughness: 0.15, emissive: new THREE.Color('#ffe499'), emissiveIntensity: 0 });
      trainWinMats.push(wm);
      for (const dz of [-2.6, 2.6]) {
        box(2.78, 2.05, 1.32, acRoofMat, 0, 1.88, dz, cg);
        box(2.80, 2.05, 0.04, trimMat, 0, 1.88, dz, cg);
        box(2.81, 0.84, 0.96, wm, 0, 2.34, dz, cg);
      }
      for (const wz of [-4.1, -0.85, 0.85, 4.1]) {
        box(2.79, 0.96, 1.24, trimMat, 0, 2.35, wz, cg);
        box(2.81, 0.86, 1.14, wm, 0, 2.35, wz, cg);
      }

      if (isEnd) {
        const endSign = i === 0 ? 1 : -1;
        const ez = endSign * (carLen / 2);
        box(2.68, 1.45, 0.45, kaiOrange, 0, 1.38, ez + endSign * 0.18, cg);
        box(2.58, 0.42, 0.48, trimMat, 0, 0.48, ez + endSign * 0.22, cg);
        box(2.44, 1.05, 0.12, glassDark, 0, 2.46, ez + endSign * 0.16, cg, -endSign * 0.18);
        box(0.08, 1.05, 0.14, trimMat, 0, 2.46, ez + endSign * 0.18, cg, -endSign * 0.18);
        box(1.38, 0.28, 0.06, trainDestMat, 0, 3.04, ez + endSign * 0.12, cg);
        const hm = mkLightMat('#fff6c8', trainHeadMats);
        for (const hx of [-0.78, 0.78]) {
          box(0.36, 0.26, 0.10, trimMat, hx, 1.22, ez + endSign * 0.40, cg);
          box(0.28, 0.20, 0.12, hm, hx, 1.22, ez + endSign * 0.42, cg);
        }
        box(0.32, 0.20, 0.10, hm, 0, 3.30, ez + endSign * 0.06, cg);
      }
      if (i < 3) box(1.92, 2.15, gap + 0.25, trimMat, 0, 1.88, -carLen / 2 - gap / 2, cg);
    }
  }
  buildTrain();

  const TRAIN_INTERVAL = 180; // KRL Commuter only passes once every 3 minutes (180s) so town stays peaceful!
  const train = {
    z: -245, dir: 1, spd: 0, maxSpd: 24,
    stopTimer: 0, stoppedThisPass: false, departHornFired: false,
    cooldownTimer: TRAIN_INTERVAL, active: false, halfLen: 22,
  };
  trainGroup.position.set(RAIL_X, 0, train.z);
  trainGroup.visible = false;
  let gateProg = 0;

  function setTrainAt(z, dir = 1) {
    train.z = z; train.dir = dir; train.spd = 22; train.stopTimer = 0;
    train.stoppedThisPass = true; train.cooldownTimer = 0; train.active = true;
    trainGroup.visible = true;
    trainGroup.position.set(RAIL_X, 0, train.z);
  }

  function maxActiveTier(hour) {
    const h = ((hour % 24) + 24) % 24;
    if ((h >= 5.5 && h < 7.6) || (h >= 15.5 && h < 18.0)) return 3; // PADAT Rush Hour (14 vehicles!)
    if (h >= 7.6 && h < 18.75) return 2;                           // Normal daytime (9 vehicles)
    if (h >= 18.75 && h < 22.8) return 1;                          // Quiet evening (4 vehicles, NO Kampus!)
    return 0;                                                       // Late night / Subuh (2 vehicles, NO Kampus!)
  }

  function update(dt, t, playerPos, isNight, hour = 10.5, mistStrength = 0, onTrainDepartHorn = null) {
    // ---- 1. Train & Stasiun Sukamaju Stop (Passes once every 3 minutes / 180s!) ----
    const STATION_Z = -50;
    if (!train.active) {
      train.spd = 0;
      trainGroup.visible = false;
      train.cooldownTimer -= dt;
      if (train.cooldownTimer <= 0) {
        train.active = true;
        train.stoppedThisPass = false;
        train.departHornFired = false;
        train.z = train.dir > 0 ? -225 : 225;
        train.spd = train.maxSpd * 0.85;
        trainGroup.visible = true;
      }
    } else {
      trainGroup.visible = true;
      if (train.stopTimer > 0) {
        train.stopTimer -= dt; train.spd = 0;
        // Blow KRL departure horn right before rolling out of Stasiun Sukamaju!
        if (!train.departHornFired && train.stopTimer <= 1.35) {
          train.departHornFired = true;
          if (onTrainDepartHorn) onTrainDepartHorn(RAIL_X, train.z, train.dir);
        }
      } else {
        let targetSpd = train.maxSpd;
        if (!train.stoppedThisPass) {
          const distToSt = (STATION_Z - train.z) * train.dir;
          if (distToSt > 0 && distToSt < 38) targetSpd = Math.max(2.2, train.maxSpd * (distToSt / 38));
          else if (distToSt <= 0 && distToSt > -6) {
            train.z = STATION_Z; train.spd = 0; train.stopTimer = 4.2; train.stoppedThisPass = true; train.departHornFired = false; targetSpd = 0;
          }
        }
        train.spd += (targetSpd - train.spd) * Math.min(1, dt * 3.5);
        train.z += train.spd * train.dir * dt;
      }
      if (train.dir > 0 && train.z > 230) {
        train.dir = -1; train.active = false; train.spd = 0; train.cooldownTimer = TRAIN_INTERVAL; trainGroup.visible = false;
      } else if (train.dir < 0 && train.z < -230) {
        train.dir = 1; train.active = false; train.spd = 0; train.cooldownTimer = TRAIN_INTERVAL; trainGroup.visible = false;
      }
    }
    trainGroup.position.set(RAIL_X, 0, train.z);

    // ---- 2. Level-Crossing Gates ----
    const headZ = train.z + train.dir * train.halfLen, tailZ = train.z - train.dir * train.halfLen;
    const minZ = Math.min(headZ, tailZ), maxZ = Math.max(headZ, tailZ);
    const approaching = train.active && (train.dir > 0 ? (maxZ > -52 && minZ < 10) : (minZ < 52 && maxZ > -10));
    gateProg += ((approaching ? 1 : 0) - gateProg) * Math.min(1, dt * 4.0);
    if (town.crossingGates) {
      for (const cg of town.crossingGates) cg.arm.rotation.x = cg.side * (0.42 + gateProg * (1.54 - 0.42));
    }
    const flashOn = gateProg > 0.06;
    if (town.crossingLights) {
      const blinkPhase = Math.floor(t * 4.5) % 2;
      for (const cl of town.crossingLights) cl.mat.color.set(flashOn && cl.phase === blinkPhase ? '#ff2424' : '#4a1818');
    }

    // ---- 3. Road Vehicles with Smooth Cornering Kinematics, Leaning, Roll, & WIB Density ----
    const h = ((hour % 24) + 24) % 24;
    const isDaytimeCampus = h >= 5.5 && h < 18.75;
    const tierLimit = maxActiveTier(hour);

    for (const v of vehicles) {
      if (v.taken) continue;
      const activeByTier = v.tier <= tierLimit && (!v.daytimeOnly || isDaytimeCampus);
      v.activeNow = activeByTier;
      const dist = Math.hypot(playerPos.x - v.x, playerPos.z - v.z);
      v.g.visible = activeByTier && dist < 128;
    }

    // ---- 2b. Update Synchronized Traffic Light Phases & Glowing 3D LED Lenses! ----
    const ixPhases = INTERSECTIONS.map(ix => getIntersectionPhase(ix, t));
    for (const b of trafficLightBulbs) {
      const st = ixPhases[b.ixIdx][b.axis];
      b.r.color.set(st === 'red' ? '#ff2c2c' : '#3a1414');
      b.y.color.set(st === 'yellow' ? '#ffd428' : '#3a2e12');
      b.g.color.set(st === 'green' ? '#24f066' : '#10341a');
    }

    for (let vi = 0; vi < vehicles.length; vi++) {
      const v = vehicles[vi];
      if (v.taken || !v.activeNow) continue;

      const fx = Math.sin(v.yaw), fz = Math.cos(v.yaw);
      const rx = fz, rz = -fx; // right-hand perpendicular vector
      let mustStop = false;
      let stoppedByNpcOnly = false;

      // 3a) Smooth brake for Dimas (player or player's vehicle!) directly ahead
      const pdx = playerPos.x - v.x, pdz = playerPos.z - v.z;
      const pAlong = pdx * fx + pdz * fz;
      const pLat = Math.abs(pdx * rx + pdz * rz);
      if (pAlong > -0.6 && pAlong < v.len / 2 + 6.0 && pLat < 2.65) mustStop = true;

      // 3b) Smooth stop at KAI Railway Crossing Gate when train approaches
      if (!mustStop && gateProg > 0.08 && Math.abs(v.z) < 5.5 && Math.abs(fx) > 0.7) {
        const distToRail = (RAIL_X - v.x) * Math.sign(fx);
        if (distToRail > 4.5 && distToRail < 13.8) mustStop = true;
      }

      // 3b2) Obey Synchronized Traffic Lights (APILL) before entering major 4-way intersections!
      if (!mustStop) {
        for (let idx = 0; idx < INTERSECTIONS.length; idx++) {
          const ix = INTERSECTIONS[idx];
          const ph = ixPhases[idx];
          if (Math.abs(fx) > 0.72 && Math.abs(v.z - ix.z) < 5.2 && ph.ew !== 'green') {
            const dist = (ix.x - v.x) * Math.sign(fx);
            if (dist > ix.stopMin && dist < ix.stopMax) { mustStop = true; break; }
          } else if (Math.abs(fz) > 0.72 && Math.abs(v.x - ix.x) < 5.2 && ph.ns !== 'green') {
            const dist = (ix.z - v.z) * Math.sign(fz);
            if (dist > ix.stopMin && dist < ix.stopMax) { mustStop = true; break; }
          }
        }
      }

      // 3c) Smooth yield to any other traffic vehicle directly ahead (with anti-deadlock priority tie-breaker!)
      if (!mustStop) {
        for (let oi = 0; oi < vehicles.length; oi++) {
          const o = vehicles[oi];
          if (o === v || o.taken || !o.activeNow) continue;
          const odx = o.x - v.x, odz = o.z - v.z;
          const oAlong = odx * fx + odz * fz;
          const oLat = Math.abs(odx * rx + odz * rz);
          const safeGap = (v.len + o.len) * 0.5 + 4.4;
          if (oAlong > 0.5 && oAlong < safeGap && oLat < 2.1) {
            const sameDir = (fx * Math.sin(o.yaw) + fz * Math.cos(o.yaw));
            // Same-lane car ahead always stops; crossing car stops UNLESS deadlock breaker grants lower-index vehicle clearance!
            if (sameDir > 0.55) {
              mustStop = true; stoppedByNpcOnly = true; break;
            } else if (sameDir > -0.45) {
              const deadlockBreak = v.stallTime > 3.0 && (vi < oi || o.stallTime > 3.0 && vi < oi);
              if (!deadlockBreak) { mustStop = true; stoppedByNpcOnly = true; break; }
            }
          }
        }
      }
      if (stoppedByNpcOnly) v.stallTime = Math.min(10, (v.stallTime || 0) + dt);
      else v.stallTime = Math.max(0, (v.stallTime || 0) - dt * 2.5);

      // 3d) Look ahead along the rounded road loop to measure upcoming corner curvature!
      const ahead = sampleRoute(v.route, v.s + 4.2);
      const turnDelta = normAng(ahead.yaw - v.yaw);
      const cornerSlowdown = 1 - Math.min(0.42, Math.abs(turnDelta) * 0.55);

      const targetSpd = mustStop ? 0 : (v.maxSpd * cornerSlowdown);
      const prevSpd = v.spd;
      v.spd += (targetSpd - v.spd) * Math.min(1, dt * (mustStop ? 6.5 : 2.6));
      const accel = (v.spd - prevSpd) / Math.max(0.016, dt);
      v.braking = mustStop || v.spd < 1.2 || accel < -1.5;

      // Advance smoothly along route
      v.s += v.spd * dt;
      if (v.route.closed) {
        v.s = ((v.s % v.route.totalLen) + v.route.totalLen) % v.route.totalLen;
      } else if (v.s >= v.route.totalLen) {
        v.s = 0;
        const pReset = sampleRoute(v.route, 0);
        v.x = pReset.x; v.z = pReset.z; v.yaw = pReset.yaw;
      }

      const cur = sampleRoute(v.route, v.s);
      v.x = cur.x; v.z = cur.z; v.dx = cur.dx; v.dz = cur.dz;
      // Smoothly interpolate vehicle heading (eliminates jerky snaps at segment transitions!)
      const yawErr = normAng(cur.yaw - v.yaw);
      v.yaw = normAng(v.yaw + yawErr * Math.min(1, dt * 11.5));

      // Player-grade Steering, Motor Lean, Car Outward Roll, & Brake Nose-Dive!
      const targetSteer = Math.max(-0.52, Math.min(0.52, turnDelta * 1.15));
      v.steer += (targetSteer - v.steer) * Math.min(1, dt * 8.5);
      const spdNorm = Math.min(1, v.spd / Math.max(1, v.maxSpd));

      if (v.built.steerGroup) {
        // Motor handlebar turns smoothly into the corner
        v.built.steerGroup.rotation.y = v.steer * 0.68;
      }
      if (v.built.steerPivots && v.built.steerPivots.length) {
        // Car / Pickup / Angkot Ackermann front wheels turn smoothly!
        for (const pv of v.built.steerPivots) pv.rotation.y = v.steer;
      }

      if (v.built.tiltG) {
        let targetRoll = 0;
        if (v.kind === 'motor') {
          // Motorcycle leans gracefully INWARD into every corner!
          targetRoll = -v.steer * spdNorm * 0.65;
        } else if (v.kind === 'angkot') {
          // Angkot high-CG soft outward body roll + subtle road bounce!
          targetRoll = v.steer * spdNorm * 0.24;
        } else {
          // Car / Pickup crisp outward corner roll
          targetRoll = v.steer * spdNorm * 0.15;
        }
        v.roll += (targetRoll - v.roll) * Math.min(1, dt * 7.0);
        const targetPitch = Math.max(-0.06, Math.min(0.06, -accel * 0.008));
        v.pitch += (targetPitch - v.pitch) * Math.min(1, dt * 8.0);
        v.built.tiltG.rotation.z = v.roll;
        v.built.tiltG.rotation.x = v.pitch;
      }

      v.g.position.set(v.x, roadSurfaceY(v.x, v.z), v.z);
      v.g.rotation.y = v.yaw;
      for (const wh of v.wheels) wh.rotation.x += v.spd * dt * 2.6;
    }

    // ---- 4. Player-Identical Dynamic Headlights (Real SpotLights + Wall-Clipped Volumetric Beams + Brake/Turn Signals) ----
    const blinkOn = Math.floor(t * 5.2) % 2 === 0;
    const beamOpacity = isNight ? (0.14 + mistStrength * 0.14) : 0;
    const spotCandidates = [];

    for (const v of vehicles) {
      if (v.taken) continue;
      const fwdX = Math.sin(v.yaw), fwdZ = Math.cos(v.yaw);
      if (v.built.hlMat) {
        if (isNight) v.built.hlMat.color.setRGB(1.65, 1.52, 1.15);
        else v.built.hlMat.color.set('#e2ddc4');
      }
      if (v.built.drlMat) v.built.drlMat.color.set(isNight ? '#eefaff' : '#d2dde6');
      if (v.built.tlMat) {
        if (v.braking) v.built.tlMat.color.setRGB(1.85, 0.18, 0.16);
        else if (isNight) v.built.tlMat.color.setRGB(1.25, 0.16, 0.15);
        else v.built.tlMat.color.set('#7a2426');
      }
      if (v.built.hlBeam) {
        const showBeam = isNight && v.g.visible && v.activeNow;
        v.built.hlBeam.visible = showBeam;
        if (showBeam && v.built.beamMat && v.built.beamMat.uniforms) {
          v.built.beamMat.uniforms.uOpacity.value = beamOpacity;
          const [, , hlZ] = v.built.hlOrigin || [0, 0.80, v.built.halfL || 1.2];
          const maxLen = v.built.beamLen || 6.2;
          const clip = measureBeamClip(v.x + fwdX * hlZ, v.z + fwdZ * hlZ, fwdX, fwdZ, maxLen);
          v.built.hlBeam.scale.z = Math.max(0.06, clip / maxLen);
        }
      }
      if (v.built.blinkerLMat && v.built.blinkerRMat) {
        const leftTurn = v.steer > 0.08 && blinkOn;
        const rightTurn = v.steer < -0.08 && blinkOn;
        v.built.blinkerLMat.color.setRGB(leftTurn ? 1.9 : 0.35, leftTurn ? 1.15 : 0.22, leftTurn ? 0.08 : 0.06);
        v.built.blinkerRMat.color.setRGB(rightTurn ? 1.9 : 0.35, rightTurn ? 1.15 : 0.22, rightTurn ? 0.08 : 0.06);
      }

      if (isNight && v.g.visible && v.activeNow) {
        const dist = Math.hypot(playerPos.x - v.x, playerPos.z - v.z);
        if (dist < 56) spotCandidates.push({ v, dist, fwdX, fwdZ });
      }
    }

    // Assign pooled real dynamic SpotLights to the 4 closest active NPC vehicles (exact same lens origin & aim as player!)
    spotCandidates.sort((a, b) => a.dist - b.dist);
    for (let i = 0; i < NPC_SPOT_POOL; i++) {
      const sp = npcSpots[i];
      const cand = spotCandidates[i];
      if (!cand) {
        sp.intensity = 0;
        continue;
      }
      const { v, dist, fwdX, fwdZ } = cand;
      const [, hlY, hlZ] = v.built.hlOrigin || [0, 0.80, v.built.halfL || 1.2];
      const ox = v.x + fwdX * hlZ;
      const oy = v.g.position.y + hlY;
      const oz = v.z + fwdZ * hlZ;
      const beamDist = 11.0;
      const pitchDown = 0.08;
      const distFade = dist <= 44 ? 1.0 : Math.max(0, 1 - (dist - 44) / 12);
      sp.intensity = 12.5 * distFade;
      sp.position.set(ox, oy, oz);
      sp.target.position.set(ox + fwdX * beamDist, oy - beamDist * Math.sin(pitchDown), oz + fwdZ * beamDist);
    }

    for (const m of trainHeadMats) m.color.set(isNight ? '#ffffff' : '#f5ebc4');
    for (const m of trainWinMats) m.emissiveIntensity = isNight ? 0.95 : 0;
  }

  return { root, vehicles, train, npcSpots, update, setTrainAt, getGateProg: () => gateProg };
}
