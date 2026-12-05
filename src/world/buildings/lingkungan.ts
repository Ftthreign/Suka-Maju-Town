import * as THREE from "three";
import type { Place } from "@/types/world";
import type { TownContext } from "@/world/townContext";

export function buildRonda(ctx: TownContext, p: Place): void {
  const {
    root,
    texMat,
    porchBulbMat,
    registerPorchBulb,
    box,
    cyl,
    hipRoof,
    sign,
    addCol,
    addSurface,
    reserve,
  } = ctx;

  p._wx = p.w;
  p._wz = p.d;
  const gp = new THREE.Group();
  gp.position.set(p.x, 0, p.z);
  root.add(gp);

  const rWood = texMat("#8a5a3a", "wood", 3, 2, 0.88);
  const rWoodDark = texMat("#6b4a2a", "wood", 1, 2, 0.9);
  box(p.w, 0.2, p.d, rWood, 0, 0.65, 0, gp);
  box(2.0, 0.14, 0.62, rWoodDark, 0, 0.3, p.d / 2 + 0.3, gp);
  for (const [sx, sz] of [
    [-1, -1],
    [1, -1],
    [-1, 1],
    [1, 1],
  ] as const) {
    box(
      0.32,
      0.38,
      0.32,
      texMat("#9e9a8e", "stone", 1, 1, 0.94),
      sx * (p.w / 2 - 0.2),
      0.19,
      sz * (p.d / 2 - 0.2),
      gp,
    );
    cyl(
      0.09,
      0.09,
      2.7,
      rWoodDark,
      sx * (p.w / 2 - 0.2),
      1.35,
      sz * (p.d / 2 - 0.2),
      6,
      gp,
    );
  }
  box(p.w - 0.3, 0.55, 0.12, rWoodDark, 0, 1.05, -p.d / 2 + 0.2, gp);
  cyl(0.015, 0.015, 0.35, "#2c3038", 0, 2.48, 0, 5, gp, false);
  const rBulb = new THREE.Mesh(
    new THREE.SphereGeometry(0.085, 8, 6),
    porchBulbMat,
  );
  rBulb.position.set(0, 2.28, 0);
  gp.add(rBulb);
  registerPorchBulb(rBulb);
  hipRoof(p.w, p.d, 1.3, "#c0573f", 2.65, gp, 1.0);
  cyl(
    0.14,
    0.14,
    0.85,
    "#b6834e",
    p.w / 2 - 0.25,
    1.95,
    p.d / 2 - 0.15,
    8,
    gp,
  );
  sign(
    "POS RONDA",
    "#7a3f2b",
    "#ffe9b0",
    2.4,
    0.44,
    0,
    2.34,
    p.d / 2 + 0.06,
    0,
    gp,
  );
  addSurface(p.x, p.z, p.w, p.d, 0.75);
  addSurface(p.x, p.z + p.d / 2 + 0.3, 2.0, 0.68, 0.37);
  addCol(p.x, p.z - p.d / 2 + 0.2, p.w, 0.35);
  reserve(p.x - p.w / 2 - 1.5, p.z - p.d / 2 - 1.5, p.x + p.w / 2 + 1.5, 38);
  p._view = { x: p.x, z: 40, lookX: p.x, lookZ: p.z };
}

export function buildLapangan(ctx: TownContext, p: Place): void {
  const { root, basic, box, cyl, addSurface, reserve } = ctx;

  p._wx = p.w;
  p._wz = p.d;
  const gp = new THREE.Group();
  gp.position.set(p.x, 0, p.z);
  root.add(gp);

  box(p.w, 0.06, p.d, "#6fb04e", 0, 0.03, 0, gp, 0, false);
  addSurface(p.x, p.z, p.w, p.d, 0.065);
  for (let i = -4; i <= 4; i += 2) {
    box(
      p.w / 9,
      0.065,
      p.d - 0.4,
      "#79ba58",
      i * (p.w / 9),
      0.033,
      0,
      gp,
      0,
      false,
    );
  }
  const pw = p.w - 3;
  const pd = p.d - 3;
  const ly = 0.072;
  box(pw, 0.02, 0.18, "#ffffff", 0, ly, -pd / 2, gp, 0, false);
  box(pw, 0.02, 0.18, "#ffffff", 0, ly, pd / 2, gp, 0, false);
  box(0.18, 0.02, pd, "#ffffff", -pw / 2, ly, 0, gp, 0, false);
  box(0.18, 0.02, pd, "#ffffff", pw / 2, ly, 0, gp, 0, false);
  box(0.18, 0.02, pd, "#ffffff", 0, ly, 0, gp, 0, false);
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(3.8, 4.0, 28),
    basic("#ffffff"),
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.set(0, ly + 0.01, 0);
  gp.add(ring);

  for (const s of [-1, 1]) {
    const gx = s * (pw / 2);
    box(0.16, 0.02, 11, "#ffffff", gx - s * 5.5, ly, 0, gp, 0, false);
    box(5.5, 0.02, 0.16, "#ffffff", gx - s * 2.75, ly, -5.5, gp, 0, false);
    box(5.5, 0.02, 0.16, "#ffffff", gx - s * 2.75, ly, 5.5, gp, 0, false);
    for (const gz of [-3.0, 3.0]) {
      cyl(0.08, 0.08, 2.4, "#ffffff", gx, 1.2, gz, 6, gp);
      cyl(0.06, 0.06, 2.4, "#e0e0e0", gx + s * 1.1, 1.2, gz, 6, gp);
      box(1.1, 0.08, 0.08, "#e0e0e0", gx + s * 0.55, 2.4, gz, gp);
    }
    const bar = cyl(0.08, 0.08, 6.08, "#ffffff", gx, 2.4, 0, 6, gp);
    bar.rotation.x = Math.PI / 2;
    const backBar = cyl(
      0.06,
      0.06,
      6.08,
      "#e0e0e0",
      gx + s * 1.1,
      2.4,
      0,
      6,
      gp,
    );
    backBar.rotation.x = Math.PI / 2;
  }
  reserve(
    p.x - p.w / 2 - 4,
    p.z - p.d / 2 - 4,
    p.x + p.w / 2 + 4,
    p.z + p.d / 2 + 4,
  );
  p._view = { x: p.x, z: 73, lookX: p.x, lookZ: p.z };
}

export function buildSungai(ctx: TownContext, p: Place): void {
  const {
    mats,
    root,
    grad,
    texMat,
    glossMat,
    box,
    addCol,
    addSurface,
    addRamp,
    waterStreaks,
  } = ctx;

  p._wx = p.w;
  p._wz = p.d;
  box(
    p.w + 2,
    0.2,
    380,
    texMat("#665e4c", "dirt", 3, 40, 0.95),
    p.x,
    -1.15,
    0,
    root,
    0,
    false,
  );
  const water = new THREE.Mesh(
    new THREE.BoxGeometry(p.w, 0.12, 380),
    mats
      ? mats.riverWaterMat
      : new THREE.MeshToonMaterial({ color: "#3b9cc8", gradientMap: grad }),
  );
  water.position.set(p.x, -0.35, 0);
  water.receiveShadow = true;
  root.add(water);
  for (let i = 0; i < 26; i++) {
    const z = -170 + i * 13.5;
    const ox = ((i % 3) - 1) * 3.1 + Math.sin(i * 2.1) * 0.8;
    const len = 3.8 + (i % 3) * 1.6;
    const st = box(
      0.95 + (i % 2) * 0.45,
      0.02,
      len,
      glossMat("#a2e2fa", 0.12, 0.15),
      p.x + ox,
      -0.28,
      z,
      root,
      0,
      false,
    );
    waterStreaks.push({
      mesh: st,
      baseX: p.x + ox,
      speed: 2.2 + (i % 3) * 0.5,
      phase: i * 0.9,
    });
  }
  const bankMat = texMat("#c6c4b6", "stone", 1, 75, 0.88, 0.04);
  for (const s of [-1, 1]) {
    box(1.4, 1.45, 380, bankMat, p.x + s * (p.w / 2 + 0.6), -0.45, 0, root);
  }

  box(
    p.w + 3.2,
    0.36,
    11.4,
    texMat("#ffffff", "asphalt", 2, 1, 0.78, 0.06),
    p.x,
    0.06,
    0,
    root,
  );
  const railRed = glossMat("#c83830", 0.3, 0.42);
  const bridgePierMat = texMat("#b8b4a8", "stone", 2, 2, 0.9);
  for (const s of [-1, 1]) {
    box(
      p.w + 3.2,
      0.44,
      1.4,
      texMat("#ffffff", "paving", 6, 1),
      p.x,
      0.14,
      s * 5.0,
      root,
    );
    box(1.4, 1.6, 1.6, bridgePierMat, p.x - 8.2, 0.65, s * 5.65, root);
    box(1.4, 1.6, 1.6, bridgePierMat, p.x + 8.2, 0.65, s * 5.65, root);
    addCol(p.x - 8.2, s * 5.65, 1.48, 1.68, 99);
    addCol(p.x + 8.2, s * 5.65, 1.48, 1.68, 99);
    box(p.w + 3.6, 0.16, 0.22, railRed, p.x, 1.25, s * 5.65, root);
    box(p.w + 3.6, 0.12, 0.18, railRed, p.x, 0.72, s * 5.65, root);
    const archPts: Array<[number, number]> = [
      [-8.2, 0.9],
      [-5.5, 2.9],
      [-2.5, 4.15],
      [0, 4.55],
      [2.5, 4.15],
      [5.5, 2.9],
      [8.2, 0.9],
    ];
    for (let k = 0; k < archPts.length - 1; k++) {
      const [x0, y0] = archPts[k];
      const [x1, y1] = archPts[k + 1];
      const segLen = Math.hypot(x1 - x0, y1 - y0);
      const beam = box(
        segLen + 0.12,
        0.28,
        0.28,
        railRed,
        p.x + (x0 + x1) / 2,
        (y0 + y1) / 2,
        s * 5.65,
        root,
      );
      beam.rotation.z = Math.atan2(y1 - y0, x1 - x0);
    }
    for (const [ax, ay] of archPts) {
      box(0.16, ay - 0.1, 0.18, railRed, p.x + ax, (ay + 0.1) / 2, s * 5.65, root);
    }
    const ramp = box(
      3.2,
      0.16,
      10.0,
      texMat("#ffffff", "asphalt", 1, 1, 0.78, 0.06),
      p.x + s * (p.w / 2 + 2.8),
      0.1,
      0,
      root,
    );
    ramp.rotation.z = -s * 0.055;
  }
  for (const ox of [-2.5, 0, 2.5]) {
    const oy = ox === 0 ? 4.55 : 4.15;
    box(0.24, 0.24, 11.4, railRed, p.x + ox, oy, 0, root);
  }
  addSurface(p.x, 0, p.w + 3.2, 8.6, 0.24);
  addSurface(p.x, -5.0, p.w + 3.2, 1.4, 0.36);
  addSurface(p.x, 5.0, p.w + 3.2, 1.4, 0.36);
  addCol(p.x, -5.72, p.w + 3.6, 0.35, 99);
  addCol(p.x, 5.72, p.w + 3.6, 0.35, 99);
  addRamp(
    p.x - p.w / 2 - 4.4,
    -5.5,
    p.x - p.w / 2 - 1.5,
    5.5,
    0.074,
    0.24,
    "x",
  );
  addRamp(
    p.x + p.w / 2 + 4.4,
    -5.5,
    p.x + p.w / 2 + 1.5,
    5.5,
    0.074,
    0.24,
    "x",
  );

  box(p.w + 2.8, 0.32, 4.8, "#9e8462", p.x, 0.06, -46, root);
  addSurface(p.x, -46, p.w + 2.8, 4.8, 0.22);
  addCol(p.x, -46 - 2.3, p.w + 2.8, 0.28, 99);
  addCol(p.x, -46 + 2.3, p.w + 2.8, 0.28, 99);
  addRamp(
    p.x - p.w / 2 - 3.4,
    -48.4,
    p.x - p.w / 2 - 1.3,
    -43.6,
    0.035,
    0.22,
    "x",
  );
  addRamp(
    p.x + p.w / 2 + 3.4,
    -48.4,
    p.x + p.w / 2 + 1.3,
    -43.6,
    0.035,
    0.22,
    "x",
  );
  for (const s of [-1, 1]) {
    box(p.w + 2.8, 0.12, 0.16, "#7a5232", p.x, 0.95, -46 + s * 2.25, root);
    for (let bx = -7; bx <= 7; bx += 3.5) {
      box(0.16, 0.9, 0.16, "#7a5232", p.x + bx, 0.55, -46 + s * 2.25, root);
    }
  }

  addCol(p.x, -116, p.w + 1.5, 130);
  addCol(p.x, -23, p.w + 1.5, 34);
  addCol(p.x, 96, p.w + 1.5, 178);
  p._view = { x: -86, z: 0, lookX: -102, lookZ: 0 };
}

export function buildSawah(ctx: TownContext, p: Place): void {
  const {
    mats,
    root,
    texMat,
    box,
    cyl,
    sph,
    cone,
    hipRoof,
    addCol,
    addSurface,
    reserve,
  } = ctx;

  p._wx = p.w;
  p._wz = p.d;
  const gp = new THREE.Group();
  gp.position.set(p.x, 0, p.z);
  root.add(gp);

  box(
    p.w,
    0.08,
    p.d,
    texMat("#9c8056", "dirt", 8, 9, 0.94),
    0,
    0.04,
    0,
    gp,
    0,
    false,
  );
  addSurface(p.x, p.z, p.w, p.d, 0.14);
  const riceA = texMat("#7ec958", "rice", 4, 2, 0.88);
  const riceB = texMat("#68b546", "rice", 4, 2, 0.88);
  for (let i = 0; i < 8; i++) {
    const pz = -p.d / 2 + (i + 0.5) * (p.d / 8);
    const pw2 = p.w / 2 - 1.2;
    for (const sx of [-1, 1]) {
      box(
        pw2,
        0.14,
        p.d / 8 - 0.9,
        (i + (sx > 0 ? 1 : 0)) % 2 ? riceA : riceB,
        sx * (p.w / 4),
        0.07,
        pz,
        gp,
        0,
        false,
      );
    }
  }
  box(
    1.0,
    0.09,
    p.d,
    mats ? mats.riverWaterMat : "#4ca6cf",
    p.w / 2 + 0.5,
    0.045,
    0,
    gp,
    0,
    false,
  );

  const gb = new THREE.Group();
  gb.position.set(14, 0, -8);
  gp.add(gb);
  const bambooWood = texMat("#a97c4c", "wood", 2, 1, 0.88);
  const bambooDark = texMat("#7e5a32", "wood", 1, 2, 0.9);
  box(4.4, 0.22, 3.4, bambooWood, 0, 0.95, 0, gb);
  for (const [sx, sz] of [
    [-1, -1],
    [1, -1],
    [-1, 1],
    [1, 1],
  ] as const) {
    cyl(0.085, 0.095, 2.75, bambooDark, sx * 1.92, 1.38, sz * 1.42, 6, gb);
  }
  box(3.9, 0.65, 0.12, bambooWood, 0, 1.42, -1.42, gb);
  for (const sx of [-1.92, 1.92])
    box(0.12, 0.55, 2.8, bambooWood, sx, 1.38, 0, gb);
  for (let st = 0; st < 3; st++) {
    const sy = 0.28 + st * 0.28;
    const sz = 2.02 - st * 0.24;
    box(1.3, 0.09, 0.34, bambooDark, 0, sy, sz, gb);
    addSurface(p.x + 14, p.z - 8 + sz, 1.35, 0.44, sy + 0.05);
  }
  hipRoof(
    4.4,
    3.4,
    1.5,
    texMat("#cfb074", "wood", 4, 2, 0.94),
    2.68,
    gb,
    1.15,
  );
  addSurface(p.x + 14, p.z - 8, 4.4, 3.4, 1.06);
  addCol(p.x + 14, p.z - 8 - 1.45, 4.2, 0.3);

  const sc = new THREE.Group();
  sc.position.set(10, 0, 8);
  gp.add(sc);
  addCol(p.x + 10, p.z + 8, 0.55, 0.55, 99);
  cyl(0.055, 0.065, 2.35, "#7a5232", 0, 1.18, 0, 6, sc);
  box(1.9, 0.08, 0.08, "#7a5232", 0, 1.78, 0, sc);
  box(0.88, 0.92, 0.34, "#c04838", 0, 1.62, 0, sc);
  for (const sx of [-0.72, 0.72])
    box(0.56, 0.24, 0.22, "#c04838", sx, 1.78, 0, sc);
  for (const sx of [-1.05, 1.05])
    cone(0.12, 0.24, "#e6c878", sx, 1.78, 0, 5, 0, sc);
  sph(0.28, "#e6c47a", 0, 2.34, 0, sc);
  cone(
    0.76,
    0.44,
    texMat("#d8b468", "wood", 3, 1, 0.92),
    0,
    2.66,
    0,
    14,
    0,
    sc,
  );
  reserve(
    p.x - p.w / 2 - 2,
    p.z - p.d / 2 - 2,
    p.x + p.w / 2 + 2,
    p.z + p.d / 2 + 2,
  );
  p._view = { x: -114, z: p.z, lookX: p.x + 10, lookZ: p.z };
}

export function buildTpu(ctx: TownContext, p: Place): void {
  const {
    root,
    texMat,
    box,
    cyl,
    sph,
    leafCrownGeo,
    sign,
    addCol,
    addSurface,
    reserve,
    lamp,
    addVinePatch,
  } = ctx;

  p._wx = p.w;
  p._wz = p.d;
  const gp = new THREE.Group();
  gp.position.set(p.x, 0, p.z);
  root.add(gp);

  box(p.w, 0.08, p.d, "#739456", 0, 0.04, 0, gp, 0, false);
  addSurface(p.x, p.z, p.w, p.d, 0.08);
  const tpuWallMat = texMat("#b4b4a6", "stone", 8, 1, 0.92);
  box(p.w, 1.2, 0.35, tpuWallMat, 0, 0.6, -p.d / 2, gp);
  addCol(p.x, p.z - p.d / 2, p.w, 0.45, 99);
  for (const s of [-1, 1]) {
    box(0.35, 1.2, p.d, tpuWallMat, (s * p.w) / 2, 0.6, 0, gp);
    box(
      p.w / 2 - 3.0,
      1.2,
      0.35,
      tpuWallMat,
      s * (p.w / 4 + 1.5),
      0.6,
      p.d / 2,
      gp,
    );
    addCol(p.x + (s * p.w) / 2, p.z, 0.45, p.d, 99);
    addCol(p.x + s * (p.w / 4 + 1.5), p.z + p.d / 2, p.w / 2 - 3.0, 0.45, 99);
  }

  const tpuAgedMat = texMat("#828174", "stuccoAged", 1, 2, 0.94);
  const gt = new THREE.Group();
  gt.position.set(0, 0, p.d / 2 + 0.2);
  gp.add(gt);
  for (const s of [-1, 1]) {
    box(
      0.95,
      0.65,
      0.95,
      texMat("#7e8072", "stone", 1, 1, 0.96),
      s * 2.8,
      0.32,
      0,
      gt,
    );
    box(0.75, 3.4, 0.75, tpuAgedMat, s * 2.8, 1.7, 0, gt);
    box(0.92, 0.18, 0.92, "#78786c", s * 2.8, 3.42, 0, gt, 0, false);
    addVinePatch(s * 2.8, 1.85, 0.38, 2.3, 0.7, 0, gt, s > 0 ? 5 : 2);
    addCol(p.x + s * 2.8, p.z + p.d / 2 + 0.2, 0.8, 0.8, 99);
  }
  box(6.4, 0.9, 0.75, tpuAgedMat, 0, 3.6, 0, gt);
  box(6.65, 0.14, 0.92, "#6d6d62", 0, 4.1, 0, gt, 0, false);
  sign("TPU SUKAMAJU", "#3a3346", "#e8e4d4", 5.4, 0.72, 0, 3.6, 0.4, 0, gt);
  addVinePatch(-p.w / 2 + 3.2, 0.65, p.d / 2 + 0.18, 1.1, 2.2, 0, gp, 11);
  addVinePatch(p.w / 2 - 3.6, 0.65, p.d / 2 + 0.18, 1.1, 2.2, 0, gp, 17);

  const tombMat = texMat("#d2cebe", "stuccoAged", 1, 1, 0.94);
  const tombBaseMat = texMat("#b4b09e", "stone", 1, 1, 0.95);
  for (let r = 0; r < 4; r++) {
    for (let i = 0; i < 7; i++) {
      const x = -p.w / 2 + 3.5 + i * 4.8;
      if (Math.abs(x) < 2.2) continue;
      const z = -p.d / 2 + 3.5 + r * 5.2;
      const nisan = box(0.48, 0.92, 0.14, tombMat, x, 0.46, z, gp);
      nisan.rotation.z = (((r * 7 + i) % 5) - 2) * 0.03;
      box(0.9, 0.22, 1.85, tombBaseMat, x, 0.11, z + 1.0, gp);
      addCol(p.x + x, p.z + z + 0.8, 0.9, 2.0, 0.85);
    }
  }

  const kambojaLeaf = texMat("#669244", "foliage", 2, 2, 0.88);
  for (const [tx, tz] of [
    [-13, -8],
    [13, 5],
    [-11, 8],
    [14, -9],
  ] as const) {
    cyl(0.18, 0.3, 2.2, "#826446", tx, 1.1, tz, 8, gp);
    addCol(p.x + tx, p.z + tz, 0.55, 0.55, 99);
    const km = new THREE.Mesh(leafCrownGeo, kambojaLeaf);
    km.scale.set(1.65, 1.25, 1.6);
    km.position.set(tx, 2.75, tz);
    km.castShadow = true;
    gp.add(km);
    for (let k = 0; k < 6; k++)
      sph(
        0.15,
        "#fff6ea",
        tx + Math.cos(k * 1.05) * 1.2,
        3.05 + Math.sin(k * 2) * 0.35,
        tz + Math.sin(k * 1.05) * 1.2,
        gp,
      );
  }
  lamp(p.x + 4.8, p.z + p.d / 2 + 1.5, Math.PI, true);
  reserve(p.x - p.w / 2 - 2, p.z - p.d / 2 - 2, p.x + p.w / 2 + 2, -44);
  p._view = { x: p.x, z: -45, lookX: p.x, lookZ: p.z };
}

export function buildRumahtua(ctx: TownContext, p: Place): void {
  const {
    root,
    texMat,
    box,
    cyl,
    cone,
    hipRoof,
    addCol,
    addContactAO,
    reserve,
    tree,
    addVinePatch,
  } = ctx;

  p._wx = p.w;
  p._wz = p.d;
  const gp = new THREE.Group();
  gp.position.set(p.x, 0, p.z);
  root.add(gp);

  box(
    6.2,
    0.04,
    3.2,
    texMat("#9a8466", "dirt", 2, 1, 0.96),
    9.0,
    0.02,
    -4.0,
    gp,
    0,
    false,
  );
  addContactAO(0, 0, p.w, p.d, gp, 0.04);

  const rtWall = texMat("#969082", "stuccoAged", 2, 1, 0.95);
  const rtStone = texMat("#7e7d6e", "stone", 3, 1, 0.96);
  const rtTrim = texMat("#a8a292", "stuccoAged", 2, 1, 0.94);
  const rtWood = texMat("#4a3a2d", "wood", 1, 2, 0.94);
  box(p.w + 0.46, 0.68, p.d + 0.46, rtStone, 0, 0.34, 0, gp);
  box(p.w + 0.54, 0.1, p.d + 0.54, rtTrim, 0, 0.72, 0, gp, 0, false);
  box(p.w, 5.2, p.d, rtWall, 0, 2.6, 0, gp);
  box(p.w + 0.34, 0.2, p.d + 0.34, rtTrim, 0, 5.05, 0, gp, 0, false);
  for (const [cx, cz] of [
    [-1, -1],
    [1, -1],
    [-1, 1],
    [1, 1],
  ] as const) {
    box(
      0.36,
      5.2,
      0.36,
      rtTrim,
      cx * (p.w / 2 - 0.02),
      2.6,
      cz * (p.d / 2 - 0.02),
      gp,
      0,
      false,
    );
  }
  const rf = hipRoof(p.w, p.d, 3.0, "#4a3a3a", 5.05, gp, 1.1);
  rf.rotation.z = 0.035;

  box(5.6, 0.24, 2.2, rtStone, 0, 0.12, p.d / 2 + 1.1, gp, 0, false);
  box(
    5.8,
    0.16,
    2.3,
    texMat("#5a4842", "zinc", 3, 1, 0.78, 0.22),
    0,
    3.35,
    p.d / 2 + 1.15,
    gp,
  ).rotation.z = -0.025;
  for (const sx of [-2.45, 2.45]) {
    box(0.34, 3.2, 0.34, rtTrim, sx, 1.72, p.d / 2 + 2.0, gp);
    addCol(p.x + sx, p.z + p.d / 2 + 2.0, 0.4, 0.4, 99);
  }

  const addBrokenWin = (
    wx: number,
    wy: number,
    wz: number,
    wry: number,
    tiltDir: number,
  ) => {
    const wg = new THREE.Group();
    wg.position.set(wx, wy, wz);
    wg.rotation.y = wry;
    gp.add(wg);
    box(1.56, 1.76, 0.08, "#130e16", 0, 0, 0.04, wg, 0, false);
    box(1.74, 0.12, 0.24, rtStone, 0, -0.92, 0.1, wg, 0, false);
    box(1.84, 0.14, 0.28, rtTrim, 0, 0.95, 0.12, wg, 0, false);
    box(0.06, 1.72, 0.06, rtWood, 0, 0, 0.07, wg, 0, false).rotation.z =
      0.05 * tiltDir;
    box(1.48, 0.06, 0.06, rtWood, 0, 0.22, 0.07, wg, 0, false).rotation.z =
      -0.09 * tiltDir;
    const shL = box(0.66, 1.68, 0.08, rtWood, -1.04, -0.04, 0.08, wg, 0, false);
    shL.rotation.z = 0.14 * tiltDir;
    const shR = box(0.66, 1.68, 0.08, rtWood, 1.04, -0.08, 0.08, wg, 0, false);
    shR.rotation.z = -0.18 * tiltDir;
  };
  addBrokenWin(-3.7, 3.0, p.d / 2, 0, 1);
  addBrokenWin(3.7, 3.0, p.d / 2, 0, -1);
  addBrokenWin(-p.w / 2, 3.0, -1.2, -Math.PI / 2, 1);
  addBrokenWin(-p.w / 2, 3.0, 2.2, -Math.PI / 2, -1);
  addBrokenWin(p.w / 2, 3.0, -1.2, Math.PI / 2, -1);
  addBrokenWin(p.w / 2, 3.0, 2.2, Math.PI / 2, 1);

  box(1.88, 2.86, 0.12, "#3a2c22", 0, 1.5, p.d / 2 + 0.04, gp, 0, false);
  box(1.62, 2.58, 0.14, "#241a15", 0, 1.4, p.d / 2 + 0.06, gp, 0, false);
  const sagPipe = cyl(
    0.055,
    0.055,
    4.6,
    "#6e5244",
    p.w / 2 - 0.18,
    2.5,
    p.d / 2 + 0.12,
    6,
    gp,
    false,
  );
  sagPipe.rotation.z = 0.08;

  addVinePatch(-p.w / 2 + 0.7, 2.6, p.d / 2 + 0.03, 4.4, 1.9, 0, gp, 1);
  addVinePatch(p.w / 2 - 1.1, 2.2, p.d / 2 + 0.03, 3.6, 1.6, 0, gp, 4);
  addVinePatch(0, 4.3, p.d / 2 + 0.04, 1.4, 3.8, 0, gp, 7);
  addVinePatch(-p.w / 2 - 0.03, 2.4, 0.4, 4.2, 2.6, -Math.PI / 2, gp, 9);
  addVinePatch(p.w / 2 + 0.03, 2.1, -0.8, 3.8, 2.4, Math.PI / 2, gp, 13);

  for (let i = 0; i < 36; i++) {
    const a = i * 2.399;
    const r = 6.2 + (i % 4) * 1.1;
    const gx = Math.cos(a) * r;
    const gz = Math.sin(a) * r * 0.8 + 1.5;
    if (Math.abs(gx) < 2.2 && gz > 5) continue;
    cone(0.28, 1.1 + (i % 3) * 0.35, "#647f42", gx, 0.55, gz, 5, i, gp);
  }
  tree(p.x - 8.5, p.z - 4, 1.3, "#4a6a3a");
  tree(p.x + 8.5, p.z - 5, 1.1, "#4a6a3a");
  addCol(p.x, p.z, p.w, p.d);
  reserve(p.x - 10, p.z - 8, p.x + 10, p.z + 10);
  p._view = { x: p.x, z: p.z + 13, lookX: p.x, lookZ: p.z };
}

export function buildBambu(ctx: TownContext, p: Place): void {
  const { root, toon, texMat, box, cyl, leafCrownGeo, addCol, reserve } = ctx;

  p._wx = p.w;
  p._wz = p.d;
  const gp = new THREE.Group();
  gp.position.set(p.x, 0, p.z);
  root.add(gp);

  box(p.w + 10, 0.04, 2.4, "#a58962", 2, 0.02, 0, gp, 0, false);
  const bambooLeaf = texMat("#5a8636", "foliage", 2, 2, 0.88);
  const bambooNode = toon("#567432");
  for (let i = 0; i < 95; i++) {
    const a = i * 2.39996;
    const r = Math.sqrt(i) * 1.55;
    const x = Math.cos(a) * r;
    const z = Math.sin(a) * r * 0.82;
    if (Math.abs(z) < 2.1) continue;
    const hh = 7.5 + (i % 5) * 1.3;
    const b = cyl(
      0.1,
      0.135,
      hh,
      i % 3 ? "#769e48" : "#88ae56",
      x,
      hh / 2,
      z,
      6,
      gp,
    );
    b.rotation.z = Math.sin(i) * 0.06;
    if (i % 2 === 0) {
      for (const ny of [1.8, 3.8, 5.8]) {
        cyl(
          0.13,
          0.13,
          0.08,
          bambooNode,
          x - Math.sin(b.rotation.z) * (ny - hh / 2),
          ny,
          z,
          6,
          gp,
        );
      }
    }
    if (i % 2) {
      const lf = new THREE.Mesh(leafCrownGeo, bambooLeaf);
      lf.scale.set(1.05, 0.72, 1.05);
      lf.position.set(x, hh, z);
      lf.rotation.y = i;
      gp.add(lf);
    }
  }
  addCol(p.x, p.z - 6.5, p.w * 0.72, 7.5);
  addCol(p.x, p.z + 6.5, p.w * 0.72, 7.5);
  reserve(
    p.x - p.w / 2 - 2,
    p.z - p.d / 2 - 2,
    p.x + p.w / 2 + 2,
    p.z + p.d / 2 + 2,
  );
  p._view = { x: -114, z: p.z, lookX: p.x, lookZ: p.z };
}

export function buildMenara(ctx: TownContext, p: Place): void {
  const { root, box, cyl, addCol, reserve, lampBulbs } = ctx;

  p._wx = p.w;
  p._wz = p.d;
  const gp = new THREE.Group();
  gp.position.set(p.x, 0, p.z);
  root.add(gp);

  box(p.w, 0.16, p.d, "#bdb8a8", 0, 0.08, 0, gp);
  box(2.4, 2.2, 2.0, "#dfe4ec", -2.2, 1.1, 2.2, gp);

  const H = 30;
  const rBase = 2.1;
  const rTop = 0.65;
  const dx = rBase - rTop;
  const legLen = Math.hypot(H, dx * Math.SQRT2);
  const tilt = Math.atan2(dx, H);
  for (const [sx, sz] of [
    [-1, -1],
    [1, -1],
    [-1, 1],
    [1, 1],
  ] as const) {
    const mx = (sx * (rBase + rTop)) / 2;
    const mz = (sz * (rBase + rTop)) / 2;
    const l = cyl(0.11, 0.14, legLen, "#d8453a", mx, H / 2, mz, 6, gp);
    l.rotation.z = sx * tilt;
    l.rotation.x = -sz * tilt;
  }
  for (let y = 3; y <= 27; y += 4) {
    const span = 2 * (rBase + (rTop - rBase) * (y / H));
    const col = Math.floor(y / 4) % 2 === 0 ? "#ffffff" : "#d8453a";
    box(span, 0.14, 0.14, col, 0, y, -span / 2, gp);
    box(span, 0.14, 0.14, col, 0, y, span / 2, gp);
    box(0.14, 0.14, span, col, -span / 2, y, 0, gp);
    box(0.14, 0.14, span, col, span / 2, y, 0, gp);
  }
  box(1.8, 0.25, 1.8, "#c0c4cc", 0, H, 0, gp);
  for (const s of [-1, 1]) {
    box(0.25, 1.8, 0.45, "#f0f2f6", s * 1.0, H + 0.8, 0, gp);
    box(0.45, 1.8, 0.25, "#f0f2f6", 0, H + 0.8, s * 1.0, gp);
  }
  cyl(0.06, 0.08, 2.2, "#ffffff", 0, H + 1.1, 0, 6, gp);
  const top = new THREE.Mesh(
    new THREE.SphereGeometry(0.32, 10, 8),
    new THREE.MeshBasicMaterial({ color: "#ff3030" }),
  );
  top.position.set(0, H + 2.3, 0);
  gp.add(top);
  lampBulbs.push(top);
  addCol(p.x, p.z, p.w, p.d);
  reserve(
    p.x - p.w / 2 - 2,
    p.z - p.d / 2 - 2,
    p.x + p.w / 2 + 2,
    p.z + p.d / 2 + 2,
  );
  p._view = { x: p.x, z: -80, lookX: p.x, lookZ: p.z, pitch: 0.24 };
}
