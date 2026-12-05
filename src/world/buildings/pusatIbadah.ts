import * as THREE from "three";
import type { Place } from "@/types/world";
import type { TownContext } from "@/world/townContext";

export type LandmarkBuilder = (ctx: TownContext, p: Place) => void;

export function buildAlun(ctx: TownContext, p: Place): void {
  const {
    mats,
    root,
    texMat,
    glossMat,
    box,
    cyl,
    leafCrownGeo,
    sign,
    addCol,
    addSurface,
    reserve,
    winMat,
    nightLights,
    makeNeonMat,
    lamp,
  } = ctx;

  p._wx = p.w;
  p._wz = p.d;
  const gp = new THREE.Group();
  gp.position.set(p.x, 0, p.z);
  root.add(gp);

  const curbMat = texMat("#d6d1c4", "stone", 8, 8, 0.9);
  const lawnMat = texMat("#7cb84c", "grass", 8, 8, 0.92);
  const paveMain = texMat("#dfd7c4", "paving", 12, 12, 0.86);
  const paveWarm = texMat("#c89c72", "paving", 6, 6, 0.86);
  const paveDark = texMat("#666a74", "paving", 6, 6, 0.86);
  const whitePavMat = texMat("#f2f1ec", "stucco", 2, 1, 0.85);
  const darkWoodMat = texMat("#4d3626", "wood", 2, 2, 0.82);
  const leafSteelMat = glossMat("#62dc1c", 0.28, 0.36);
  const leafRibMat = glossMat("#4cb814", 0.32, 0.38);
  const darkMetalMat = glossMat("#2a303c", 0.38, 0.55);
  const domeGlassMat = new THREE.MeshStandardMaterial({
    color: "#9ac4d8",
    transparent: true,
    opacity: 0.44,
    roughness: 0.14,
    metalness: 0.32,
    side: THREE.DoubleSide,
  });

  // 1. Grand raised square plinth, manicured lawns & promenade entrances
  box(p.w + 1.0, 0.22, p.d + 1.0, curbMat, 0, 0.11, 0, gp, 0, false);
  box(p.w, 0.24, p.d, lawnMat, 0, 0.12, 0, gp, 0, false);
  box(p.w - 1.2, 0.26, 3.2, paveMain, 0, 0.13, 0, gp, 0, false);
  box(3.2, 0.26, p.d - 1.2, paveMain, 0, 0.13, 0, gp, 0, false);
  box(5.6, 0.08, 12.2, paveMain, p.x, 0.04, -11.1, root, 0, false);
  addSurface(p.x, -11.1, 5.6, 12.2, 0.08);
  box(6.7, 0.08, 4.4, paveMain, 9.65, 0.04, p.z, root, 0, false);
  addSurface(9.65, p.z, 6.7, 4.4, 0.08);

  const stepMat = texMat("#e4dcc8", "stone", 2, 1);
  box(5.4, 0.16, 1.0, stepMat, 0, 0.08, p.d / 2 + 0.85, gp, 0, false);
  box(4.0, 0.16, 0.9, stepMat, 0, 0.08, -p.d / 2 - 0.8, gp, 0, false);
  box(0.9, 0.16, 4.2, stepMat, -p.w / 2 - 0.8, 0.08, 0, gp, 0, false);
  box(0.9, 0.16, 4.2, stepMat, p.w / 2 + 0.8, 0.08, 0, gp, 0, false);
  addSurface(p.x, p.z + p.d / 2 + 0.85, 5.4, 1.0, 0.16);
  addSurface(p.x, p.z - p.d / 2 - 0.8, 4.0, 0.9, 0.16);
  addSurface(p.x - p.w / 2 - 0.8, p.z, 0.9, 4.2, 0.16);
  addSurface(p.x + p.w / 2 + 0.8, p.z, 0.9, 4.2, 0.16);
  addSurface(p.x, p.z, p.w + 1.0, p.d + 1.0, 0.25);

  // 2. Central sunburst fountain plaza + giant neon-lime sculpted leaf canopy
  const fcZ = -2.0;
  cyl(10.6, 10.8, 0.28, "#2e323c", 0, 0.14, fcZ, 32, gp, false);
  cyl(10.1, 10.2, 0.3, paveWarm, 0, 0.15, fcZ, 32, gp, false);
  for (let i = 0; i < 12; i++) {
    const a = i * ((Math.PI * 2) / 12);
    const wdg = box(
      1.85,
      0.31,
      4.6,
      i % 2 ? "#e8dcc0" : "#9c6848",
      Math.sin(a) * 7.2,
      0.155,
      fcZ + Math.cos(a) * 7.2,
      gp,
      a,
      false,
    );
    wdg.receiveShadow = true;
  }
  cyl(5.2, 5.4, 0.32, "#dcd5c4", 0, 0.16, fcZ, 28, gp, false);
  cyl(4.55, 4.7, 0.72, "#d8d4ca", 0, 0.5, fcZ, 28, gp);
  cyl(
    4.22,
    4.22,
    0.62,
    mats ? mats.riverWaterMat : "#2ba6d8",
    0,
    0.56,
    fcZ,
    28,
    gp,
    false,
  );
  cyl(1.35, 1.65, 1.35, "#e8e4da", 0, 0.92, fcZ, 16, gp);
  cyl(0.65, 0.92, 0.95, "#f2efe8", 0, 1.85, fcZ, 14, gp);
  cyl(
    0.18,
    0.32,
    1.65,
    makeNeonMat("#aeeeff", 0.45, 1.15),
    0,
    2.85,
    fcZ,
    10,
    gp,
    false,
  );
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    addCol(
      p.x + Math.sin(a) * 4.62,
      p.z + fcZ + Math.cos(a) * 4.62,
      0.65,
      0.65,
      0.88,
    );
  }
  addCol(p.x, p.z + fcZ, 3.1, 3.1, 99);

  const crownY = 7.2;
  for (let i = 0; i < 8; i++) {
    const a = i * (Math.PI / 4);
    const pts: THREE.Vector3[] = [];
    for (let s = 0; s <= 12; s++) {
      const t = s / 12;
      const rad =
        4.65 * Math.cos(t * Math.PI * 0.5) + 0.95 * Math.sin(t * Math.PI);
      const py = 0.55 + (crownY - 0.55) * Math.sin(t * Math.PI * 0.5);
      pts.push(
        new THREE.Vector3(Math.sin(a) * rad, py, fcZ + Math.cos(a) * rad),
      );
    }
    const archTube = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 16, 0.14, 8, false),
      leafRibMat,
    );
    archTube.castShadow = true;
    gp.add(archTube);
  }

  const buildLeafWing = (
    yawAng: number,
    wingLen: number,
    wingW: number,
    liftTilt = 0.14,
  ) => {
    const wg = new THREE.Group();
    wg.position.set(0, crownY - 0.15, fcZ);
    wg.rotation.y = yawAng;
    gp.add(wg);
    const blade = new THREE.Group();
    blade.rotation.x = -liftTilt;
    wg.add(blade);
    box(0.34, 0.28, wingLen, leafSteelMat, 0, 0, wingLen / 2, blade);
    const veinCount = 7;
    for (let v = 1; v <= veinCount; v++) {
      const t = v / (veinCount + 0.6);
      const zBase = t * wingLen;
      const halfSpan = Math.sin(Math.pow(t, 0.78) * Math.PI) * (wingW / 2);
      if (halfSpan < 0.35) continue;
      for (const side of [-1, 1]) {
        const xEnd = side * halfSpan;
        const zEnd = zBase + halfSpan * 0.42;
        const vLen = Math.hypot(xEnd, zEnd - zBase);
        const vn = box(
          0.18,
          0.22,
          vLen,
          leafSteelMat,
          xEnd / 2,
          0,
          (zBase + zEnd) / 2,
          blade,
          Math.atan2(xEnd, zEnd - zBase),
        );
        vn.castShadow = true;
      }
      if (v < veinCount) {
        const t2 = (v + 1) / (veinCount + 0.6);
        const h1 = Math.sin(Math.pow(t, 0.78) * Math.PI) * (wingW / 2);
        const h2 = Math.sin(Math.pow(t2, 0.78) * Math.PI) * (wingW / 2);
        const z1 = t * wingLen + h1 * 0.42;
        const z2 = t2 * wingLen + h2 * 0.42;
        for (const side of [-1, 1]) {
          const ex1 = side * h1;
          const ex2 = side * h2;
          const eLen = Math.hypot(ex2 - ex1, z2 - z1);
          box(
            0.24,
            0.26,
            eLen + 0.08,
            leafRibMat,
            (ex1 + ex2) / 2,
            0,
            (z1 + z2) / 2,
            blade,
            Math.atan2(ex2 - ex1, z2 - z1),
          );
        }
      }
    }
    const colDist = wingLen * 0.62;
    const colY = crownY - 0.15 + Math.sin(liftTilt) * colDist;
    cyl(
      0.22,
      0.28,
      colY - 0.25,
      leafRibMat,
      Math.sin(yawAng) * colDist,
      (colY + 0.25) / 2,
      fcZ + Math.cos(yawAng) * colDist,
      8,
      gp,
    );
    addCol(
      p.x + Math.sin(yawAng) * colDist,
      p.z + fcZ + Math.cos(yawAng) * colDist,
      0.68,
      0.68,
      99,
    );
  };
  buildLeafWing(-Math.PI * 0.62, 13.5, 6.2, 0.12);
  buildLeafWing(Math.PI * 0.56, 13.5, 6.4, 0.1);
  buildLeafWing(Math.PI * 0.88, 12.2, 5.4, 0.15);
  buildLeafWing(-Math.PI * 0.92, 10.5, 4.8, 0.13);

  // 3. Geodesic glass & dark-steel dome conservatory
  const dmX = -14.2;
  const dmZ = 14.2;
  const dmR = 5.0;
  cyl(dmR + 0.35, dmR + 0.55, 0.55, curbMat, dmX, 0.48, dmZ, 24, gp);
  const domeGeo = new THREE.IcosahedronGeometry(dmR, 2);
  const dPos = domeGeo.attributes.position;
  for (let i = 0; i < dPos.count; i++) {
    if (dPos.getY(i) < 0) dPos.setY(i, 0);
  }
  domeGeo.computeVertexNormals();
  const domeGlass = new THREE.Mesh(domeGeo, domeGlassMat);
  domeGlass.position.set(dmX, 0.72, dmZ);
  gp.add(domeGlass);
  const domeWire = new THREE.Mesh(
    domeGeo,
    new THREE.MeshBasicMaterial({ color: "#1f2630", wireframe: true }),
  );
  domeWire.scale.setScalar(1.008);
  domeWire.position.set(dmX, 0.72, dmZ);
  gp.add(domeWire);
  cyl(0.16, 0.24, 2.6, "#6e4d2e", dmX, 2.0, dmZ, 8, gp, false);
  const dCrown = new THREE.Mesh(
    leafCrownGeo,
    texMat("#488c34", "foliage", 2, 2, 0.88),
  );
  dCrown.scale.set(1.85, 1.35, 1.85);
  dCrown.position.set(dmX, 3.65, dmZ);
  gp.add(dCrown);
  addCol(p.x + dmX, p.z + dmZ, dmR * 1.48, dmR * 1.48, 99);
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    addCol(
      p.x + dmX + Math.sin(a) * (dmR + 0.12),
      p.z + dmZ + Math.cos(a) * (dmR + 0.12),
      1.25,
      1.25,
      99,
    );
  }

  // 4. UMKM kiosks, wood pergola & curved garden benches
  box(11.5, 0.27, 16.5, paveMain, 16.2, 0.135, 3.2, gp, 0, false);
  for (const kz of [-1.8, 3.2, 8.2]) {
    const kx = 16.0;
    box(3.2, 2.65, 2.6, whitePavMat, kx, 1.56, kz, gp);
    box(3.45, 0.18, 2.85, darkMetalMat, kx, 2.95, kz, gp, 0, false);
    const kWin = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 1.55), winMat());
    kWin.rotation.y = -Math.PI / 2;
    kWin.position.set(kx - 1.62, 1.55, kz);
    gp.add(kWin);
    addCol(p.x + kx, p.z + kz, 3.3, 2.7, 99);
  }

  for (const [px, pz, pLen, pRot] of [
    [12.5, 16.2, 11.5, 0],
    [18.8, -9.8, 11.5, Math.PI / 2],
  ] as const) {
    const pg = new THREE.Group();
    pg.position.set(px, 0.25, pz);
    pg.rotation.y = pRot;
    gp.add(pg);
    box(pLen, 0.1, 2.4, darkWoodMat, 0, 2.85, 0, pg, 0, false);
    for (let b = -pLen / 2; b <= pLen / 2; b += 0.9) {
      box(0.1, 0.14, 2.55, darkWoodMat, b, 2.92, 0, pg, 0, false);
    }
    for (let c = -pLen / 2 + 0.6; c <= pLen / 2 - 0.5; c += 3.4) {
      for (const sz of [-1.05, 1.05])
        box(0.16, 2.85, 0.16, darkWoodMat, c, 1.42, sz, pg);
    }
  }

  for (const [bx, bz, flip] of [
    [5.2, 15.2, 1],
    [-4.8, 17.8, -1],
  ] as const) {
    for (let s = 0; s < 6; s++) {
      const t = (s / 5 - 0.5) * 4.4;
      const oz = Math.sin(t * 0.85) * 0.85 * flip;
      const ang = Math.cos(t * 0.85) * 0.55 * flip;
      box(0.95, 0.48, 0.62, "#d8d4ca", bx + t, 0.48, bz + oz, gp, -ang);
      box(0.96, 0.08, 0.64, "#7d5232", bx + t, 0.74, bz + oz, gp, -ang, false);
      addSurface(p.x + bx + t, p.z + bz + oz, 0.95, 0.65, 0.78);
    }
  }

  // 5. Climbing wall tower, stepped amphitheater & corner pavilions
  const cwX = -17.6;
  const cwZ = -7.8;
  box(3.4, 0.24, 4.2, "#d8563a", cwX, 0.36, cwZ, gp, 0, false);
  addSurface(p.x + cwX, p.z + cwZ, 3.4, 4.2, 0.48);
  box(
    1.15,
    6.2,
    3.0,
    texMat("#9a9894", "stucco", 1, 2, 0.9),
    cwX,
    3.35,
    cwZ,
    gp,
  );
  const holdCols = ["#e63946", "#ffd23f", "#2a9d8f", "#3a86ff", "#ff7b00"];
  for (let h = 0; h < 22; h++) {
    const hy = 0.95 + h * 0.24;
    const hz = cwZ - 1.15 + ((h * 37) % 10) * 0.24;
    box(
      0.14,
      0.14,
      0.16,
      holdCols[h % holdCols.length],
      cwX + 0.62,
      hy,
      hz,
      gp,
      0,
      false,
    );
  }
  addCol(p.x + cwX, p.z + cwZ, 1.55, 3.25, 99);

  for (let st = 0; st < 3; st++) {
    const sy = 0.25 + (st + 1) * 0.3;
    const sx = -12.8 - st * 0.78;
    box(0.76, sy, 8.5, paveDark, sx, sy / 2, fcZ, gp, 0, false);
    addSurface(p.x + sx, p.z + fcZ, 0.8, 8.5, sy);
  }

  for (const [px, pz, pw, pd] of [
    [-19.2, 19.6, 5.0, 3.8],
    [19.4, -19.2, 4.6, 4.0],
  ] as const) {
    box(pw, 2.85, pd, whitePavMat, px, 1.65, pz, gp);
    box(pw + 0.24, 0.18, pd + 0.24, darkMetalMat, px, 3.12, pz, gp, 0, false);
    addCol(p.x + px, p.z + pz, pw + 0.2, pd + 0.2, 99);
  }

  // 6. Perimeter Beringin trees, Gerobak Bakso & night lights
  const bLeaf1 = texMat("#468234", "foliage", 3, 3, 0.88);
  const bLeaf2 = texMat("#5b9a42", "foliage", 3, 3, 0.88);
  const bLeaf3 = texMat("#376c2a", "foliage", 2, 2, 0.9);
  const bBark = texMat("#68482a", "wood", 2, 3, 0.94);
  const treeRing: Array<[number, number, number]> = [
    [-19.8, -18.5, 1.15],
    [-10.2, -20.0, 1.05],
    [0, -20.2, 1.1],
    [10.2, -20.0, 1.15],
    [-20.2, -1.0, 0.95],
    [-20.2, 8.0, 0.95],
    [20.4, -4.5, 1.0],
    [20.4, 13.5, 1.0],
    [-8.2, 20.4, 0.95],
    [16.5, 20.2, 1.0],
  ];
  for (const [tx, tz, ts] of treeRing) {
    cyl(1.45 * ts, 1.55 * ts, 0.36, curbMat, tx, 0.38, tz, 14, gp, false);
    cyl(0.45 * ts, 0.72 * ts, 3.6 * ts, bBark, tx, 1.8 * ts + 0.2, tz, 8, gp);
    addCol(p.x + tx, p.z + tz, 1.4 * ts, 1.4 * ts, 99);
    const puffs: Array<
      [
        number,
        number,
        number,
        number,
        number,
        number,
        THREE.MeshStandardMaterial | THREE.MeshToonMaterial,
      ]
    > = [
      [0, 4.6, 0, 2.8, 2.0, 2.8, bLeaf1],
      [1.4, 5.1, 0.9, 1.9, 1.5, 1.9, bLeaf2],
      [-1.3, 4.3, -1.0, 1.8, 1.4, 1.8, bLeaf3],
      [0.3, 5.8, -0.4, 1.7, 1.3, 1.7, bLeaf2],
    ];
    puffs.forEach(([ox, oy, oz, sx, sy, sz, mat], idx) => {
      const m = new THREE.Mesh(leafCrownGeo, mat);
      m.position.set(tx + ox * ts, oy * ts + 0.2, tz + oz * ts);
      m.scale.set(sx * ts, sy * ts, sz * ts);
      m.rotation.set(idx * 0.6, idx * 1.1, idx * 0.4);
      m.castShadow = true;
      m.receiveShadow = true;
      gp.add(m);
    });
  }

  const gb = new THREE.Group();
  gb.position.set(9.8, 0.24, 19.6);
  gp.add(gb);
  box(1.8, 0.95, 0.85, "#d8453a", 0, 0.95, 0, gb);
  box(1.5, 0.55, 0.65, "#bfe6f5", -0.05, 1.65, 0, gb);
  box(2.0, 0.08, 1.1, "#f3efe4", 0, 2.35, 0, gb);
  for (const [px, pz] of [
    [-0.85, -0.35],
    [0.85, -0.35],
    [-0.85, 0.35],
    [0.85, 0.35],
  ] as const) {
    cyl(0.035, 0.035, 1.4, "#5b5f6b", px, 1.65, pz, 6, gb);
  }
  for (const wx of [-0.65, 0.65]) {
    for (const wz of [-0.44, 0.44]) {
      const wh = cyl(0.32, 0.32, 0.1, "#22202a", wx, 0.32, wz, 12, gb);
      wh.rotation.x = Math.PI / 2;
    }
  }
  sign("BAKSO", "#ffffff", "#d8453a", 1.5, 0.42, 0, 1.0, 0.45, 0, gb);
  addCol(p.x + 9.8, p.z + 19.6, 2.0, 1.05, 99);

  for (const [lx, lz, lry] of [
    [-21.2, -21.2, -Math.PI / 4],
    [15.5, -21.6, (-3 * Math.PI) / 4],
    [-15.5, 21.6, Math.PI / 4],
    [21.2, 21.2, (3 * Math.PI) / 4],
    [-3.8, 21.6, Math.PI],
    [3.8, 21.6, Math.PI],
  ] as const) {
    lamp(p.x + lx, p.z + lz, lry);
  }
  const fntLight = new THREE.PointLight("#68ff96", 0, 26, 1.45);
  fntLight.position.set(0, 4.8, fcZ);
  gp.add(fntLight);
  nightLights.push({ light: fntLight, maxI: 5.5 });
  const dmLight = new THREE.PointLight("#ffdf9e", 0, 14, 1.6);
  dmLight.position.set(dmX, 2.6, dmZ);
  gp.add(dmLight);
  nightLights.push({ light: dmLight, maxI: 3.6 });

  reserve(p.x - p.w / 2 - 2, p.z - p.d / 2 - 2, p.x + p.w / 2 + 2, -16.2);
  p._view = { x: p.x, z: -11.5, lookX: p.x, lookZ: p.z, pitch: 0.04 };
}

export function buildMasjid(ctx: TownContext, p: Place): void {
  const {
    root,
    texMat,
    glossMat,
    box,
    cyl,
    sph,
    cone,
    sign,
    addCol,
    addSurface,
    reserve,
    winMat,
    addFramedWindow,
  } = ctx;

  p._wx = p.w;
  p._wz = p.d;
  const gp = new THREE.Group();
  gp.position.set(p.x, 0, p.z);
  root.add(gp);

  box(16, 0.06, 16.0, "#dcd5c4", p.x, 0.03, -13.0, root, 0, false);
  addSurface(p.x, -13.0, 16, 16.0, 0.06);
  box(p.w, 0.6, p.d, "#f6f3ea", 0, 0.3, 0, gp);
  box(12.2, 0.4, 0.95, "#ece6d6", 0, 0.2, p.d / 2 + 0.47, gp);
  box(12.6, 0.2, 0.95, "#e2dccb", 0, 0.1, p.d / 2 + 1.42, gp);
  addSurface(p.x, p.z, p.w, p.d, 0.6);
  addSurface(p.x, p.z + p.d / 2 + 0.47, 12.2, 0.95, 0.4);
  addSurface(p.x, p.z + p.d / 2 + 1.42, 12.6, 0.95, 0.2);

  const mw = p.w - 2.4;
  const md = p.d - 4.4;
  box(
    mw + 0.36,
    0.55,
    md + 0.36,
    texMat("#b8b4a6", "stone", 5, 1, 0.9),
    0,
    0.88,
    -1.2,
    gp,
  );
  box(mw, 7.4, md, texMat("#f3ecd8", "stucco", 3, 1, 0.86), 0, 4.3, -1.2, gp);
  box(mw + 0.32, 0.24, md + 0.32, "#e6dec6", 0, 7.88, -1.2, gp, 0, false);
  for (const [cx, cz] of [
    [-1, -1],
    [1, -1],
    [-1, 1],
    [1, 1],
  ] as const) {
    box(
      0.42,
      7.4,
      0.42,
      "#f6f3ea",
      cx * (mw / 2 - 0.04),
      4.3,
      -1.2 + cz * (md / 2 - 0.04),
      gp,
      0,
      false,
    );
    box(
      0.5,
      0.24,
      0.5,
      "#2f8f5b",
      cx * (mw / 2 - 0.04),
      7.75,
      -1.2 + cz * (md / 2 - 0.04),
      gp,
      0,
      false,
    );
  }
  for (const sSide of [-1, 1] as const) {
    for (const wz of [-4.6, -1.2, 2.2]) {
      addFramedWindow(
        sSide * (mw / 2),
        3.7,
        wz,
        sSide > 0 ? Math.PI / 2 : -Math.PI / 2,
        gp,
        1.55,
        2.15,
      );
    }
  }

  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(5.2, 24, 14, 0, Math.PI * 2, 0, Math.PI / 2),
    glossMat("#2f8f5b", 0.22, 0.26),
  );
  dome.position.set(0, 8.0, -1.2);
  dome.castShadow = true;
  gp.add(dome);
  cyl(5.38, 5.38, 0.58, "#e8e0c8", 0, 8.05, -1.2, 24, gp);
  cyl(
    5.46,
    5.46,
    0.16,
    glossMat("#f2c14e", 0.22, 0.72),
    0,
    8.34,
    -1.2,
    24,
    gp,
  );
  cyl(0.12, 0.15, 1.6, glossMat("#f2c14e", 0.18, 0.82), 0, 13.85, -1.2, 8, gp);
  sph(0.34, glossMat("#f2c14e", 0.18, 0.82), 0, 14.45, -1.2, gp);
  sph(0.2, glossMat("#f2c14e", 0.18, 0.82), 0, 14.95, -1.2, gp);

  const mx = p.w / 2 - 1.4;
  const mz = -p.d / 2 + 2.2;
  addCol(p.x + mx, p.z + mz, 2.3, 2.3, 99);
  cyl(0.98, 1.22, 18.8, "#f6f3ea", mx, 9.4, mz, 12, gp);
  cyl(1.46, 1.36, 0.44, glossMat("#2f8f5b", 0.26, 0.24), mx, 16.6, mz, 12, gp);
  cyl(1.42, 1.42, 0.58, "#f6f3ea", mx, 17.08, mz, 12, gp);
  cone(1.36, 2.8, glossMat("#2f8f5b", 0.22, 0.26), mx, 20.1, mz, 12, 0, gp);
  cyl(0.06, 0.08, 1.3, glossMat("#f2c14e", 0.18, 0.82), mx, 21.9, mz, 6, gp);
  for (let h = 0; h < 4; h++) {
    const ha = (h * Math.PI) / 2;
    const horn = cone(
      0.22,
      0.44,
      glossMat("#dfe5ee", 0.22, 0.78),
      mx + Math.cos(ha) * 1.25,
      18.25,
      mz + Math.sin(ha) * 1.25,
      8,
      0,
      gp,
    );
    horn.rotation.z = -Math.cos(ha) * 1.25;
    horn.rotation.x = Math.sin(ha) * 1.25;
  }

  for (let i = -3; i <= 3; i++) {
    cyl(0.28, 0.34, 6.4, "#f6f3ea", i * 2.8, 3.8, p.d / 2 - 1.6, 10, gp);
    box(0.78, 0.3, 0.78, "#2f8f5b", i * 2.8, 6.9, p.d / 2 - 1.6, gp);
    addCol(p.x + i * 2.8, p.z + p.d / 2 - 1.6, 0.65, 0.65, 99);
  }
  box(p.w - 1.4, 0.88, 2.2, "#f3ecd8", 0, 7.35, p.d / 2 - 2.2, gp);
  box(
    2.8,
    3.6,
    0.14,
    texMat("#4a321c", "wood", 1, 2),
    0,
    2.4,
    p.d / 2 - 3.35,
    gp,
  );
  box(
    2.4,
    3.2,
    0.16,
    texMat("#75502e", "wood", 1, 2, 0.75),
    0,
    2.25,
    p.d / 2 - 3.32,
    gp,
  );
  for (const wx of [-4.6, 4.6]) {
    box(2.1, 2.4, 0.12, "#2f8f5b", wx, 3.4, p.d / 2 - 3.35, gp);
    const wm = new THREE.Mesh(new THREE.PlaneGeometry(1.75, 2.05), winMat());
    wm.position.set(wx, 3.4, p.d / 2 - 3.26);
    gp.add(wm);
  }
  sign(
    "MASJID AGUNG AL-IKHLAS",
    "#2f8f5b",
    "#ffffff",
    12.5,
    1.15,
    0,
    7.38,
    p.d / 2 - 1.06,
    0,
    gp,
  );

  const sCols = ["#d8453a", "#3d8fd1", "#f4b942", "#5fa84a", "#3a3346"];
  for (let i = 0; i < 24; i++) {
    const sx = -5.2 + (i % 12) * 0.95;
    const row2 = Math.floor(i / 12);
    const sz = p.d / 2 + 0.45 + row2 * 0.92;
    const sy = row2 === 0 ? 0.42 : 0.22;
    box(
      0.12,
      0.04,
      0.28,
      sCols[i % 5],
      sx,
      sy,
      sz,
      gp,
      ((i % 3) - 1) * 0.25,
    );
    box(
      0.12,
      0.04,
      0.28,
      sCols[i % 5],
      sx + 0.18,
      sy,
      sz + 0.04,
      gp,
      ((i % 3) - 1) * 0.2,
    );
  }
  addCol(p.x, p.z - 1.2, p.w - 2.2, p.d - 4.2);
  reserve(p.x - p.w / 2 - 2, p.z - p.d / 2 - 2, p.x + p.w / 2 + 2, -6.5);
  p._view = { x: p.x, z: -10.5, lookX: p.x, lookZ: p.z };
}

export function buildGereja(ctx: TownContext, p: Place): void {
  const {
    mats,
    root,
    texMat,
    glossMat,
    porchBulbMat,
    registerPorchBulb,
    box,
    cyl,
    cone,
    sign,
    addCol,
    addSurface,
    reserve,
    windowsMats,
    winMat,
    nightLights,
  } = ctx;

  p._wx = p.w;
  p._wz = p.d;
  const gp = new THREE.Group();
  gp.position.set(p.x, 0, p.z);
  root.add(gp);

  const pureWhite = texMat("#f6f7f9", "stucco", 3, 2, 0.84, 0.02);
  const slatePlaza = texMat("#363b45", "paving", 12, 12, 0.8, 0.08);
  const stepMarble = texMat("#e4e6eb", "paving", 4, 2, 0.82, 0.04);
  const roofSlate = texMat("#495566", "zinc", 6, 8, 0.44, 0.36);
  const darkBronze = glossMat("#2a282c", 0.36, 0.52);
  const bronzeBell = glossMat("#c89844", 0.24, 0.82);
  const woodDoor = texMat("#683d20", "wood", 1, 2, 0.72, 0.05);

  const churchGlass = mats ? mats.glass("#3a342e", "#ffcb6e") : winMat();
  if (mats) windowsMats.push(churchGlass);

  box(26.0, 0.08, 22.5, slatePlaza, 1.0, 0.04, 1.2, gp, 0, false);
  box(13.9, 0.07, 4.0, slatePlaza, 0, 0.035, 14.45, gp, 0, false);
  addSurface(p.x + 1.0, p.z + 1.2, 26.0, 22.5, 0.08);
  addSurface(p.x, p.z + 14.45, 13.9, 4.0, 0.07);
  box(14.8, 0.34, 18.6, stepMarble, -2.0, 0.17, -1.0, gp, 0, false);
  addSurface(p.x - 2.0, p.z - 1.0, 14.8, 18.6, 0.34);

  const naveX = -0.8;
  const naveZ = -1.2;
  const naveW = 9.4;
  const naveD = 16.4;
  const wallH = 4.2;
  const ridgeH = 12.6;
  const gableShape = new THREE.Shape();
  gableShape.moveTo(-naveW / 2, 0);
  gableShape.lineTo(naveW / 2, 0);
  gableShape.lineTo(naveW / 2, wallH);
  gableShape.lineTo(0, ridgeH);
  gableShape.lineTo(-naveW / 2, wallH);
  gableShape.closePath();
  const gableGeo = new THREE.ExtrudeGeometry(gableShape, {
    depth: naveD,
    bevelEnabled: false,
  });
  gableGeo.translate(0, 0, -naveD / 2);
  const naveMesh = new THREE.Mesh(gableGeo, pureWhite);
  naveMesh.position.set(naveX, 0.34, naveZ);
  naveMesh.castShadow = true;
  naveMesh.receiveShadow = true;
  gp.add(naveMesh);

  const aSlopeRun = naveW / 2 + 1.35;
  const aSlopeRise = ridgeH - wallH + 2.45;
  const aSlopeLen = Math.hypot(aSlopeRun, aSlopeRise);
  const aSlopeAng = Math.atan2(aSlopeRise, aSlopeRun);
  for (const s of [-1, 1]) {
    const rx = naveX + s * (aSlopeRun / 2 - 0.1);
    const ry = 0.34 + ridgeH - aSlopeRise / 2 + 0.12;
    const rPanel = box(
      aSlopeLen,
      0.24,
      naveD + 2.6,
      roofSlate,
      rx,
      ry,
      naveZ + 0.25,
      gp,
    );
    rPanel.rotation.z = -s * aSlopeAng;
    const trim = box(
      aSlopeLen + 0.1,
      0.32,
      0.24,
      darkBronze,
      rx,
      ry,
      naveZ + naveD / 2 + 1.48,
      gp,
      0,
      false,
    );
    trim.rotation.z = -s * aSlopeAng;
  }
  box(
    0.45,
    0.32,
    naveD + 2.7,
    darkBronze,
    naveX,
    0.34 + ridgeH + 0.14,
    naveZ + 0.25,
    gp,
    0,
    false,
  );

  const apexShape = new THREE.Shape();
  apexShape.moveTo(-1.85, 0);
  apexShape.lineTo(1.85, 0);
  apexShape.lineTo(0, 3.1);
  apexShape.closePath();
  const apexGlass = new THREE.Mesh(
    new THREE.ShapeGeometry(apexShape),
    churchGlass,
  );
  apexGlass.position.set(naveX, 8.95, naveZ + naveD / 2 + 0.05);
  gp.add(apexGlass);
  box(
    0.1,
    3.05,
    0.08,
    darkBronze,
    naveX,
    10.45,
    naveZ + naveD / 2 + 0.08,
    gp,
    0,
    false,
  );
  box(
    2.1,
    0.1,
    0.08,
    darkBronze,
    naveX,
    10.1,
    naveZ + naveD / 2 + 0.08,
    gp,
    0,
    false,
  );
  box(0.22, 2.35, 0.18, darkBronze, naveX, 6.85, naveZ + naveD / 2 + 0.12, gp);
  box(1.38, 0.22, 0.18, darkBronze, naveX, 7.38, naveZ + naveD / 2 + 0.12, gp);

  const wingX = naveX - naveW / 2 - 2.1;
  const wingW = 4.2;
  const wingD = 14.8;
  const wingH = 3.55;
  box(wingW, wingH, wingD, pureWhite, wingX, 0.34 + wingH / 2, naveZ - 0.2, gp);
  const lSlope = box(
    wingW + 1.5,
    0.2,
    wingD + 0.9,
    roofSlate,
    wingX + 0.25,
    0.34 + wingH + 1.45,
    naveZ - 0.2,
    gp,
  );
  lSlope.rotation.z = 0.56;
  for (let i = 0; i < 6; i++) {
    const wz = naveZ - 6.0 + i * 2.35;
    box(
      0.14,
      2.55,
      1.85,
      darkBronze,
      wingX - wingW / 2 - 0.02,
      1.85,
      wz,
      gp,
      0,
      false,
    );
    const wPane = new THREE.Mesh(
      new THREE.PlaneGeometry(1.68, 2.35),
      churchGlass,
    );
    wPane.rotation.y = -Math.PI / 2;
    wPane.position.set(wingX - wingW / 2 - 0.1, 1.85, wz);
    gp.add(wPane);
    box(
      0.32,
      wingH + 0.1,
      0.26,
      pureWhite,
      wingX - wingW / 2 - 0.12,
      0.34 + wingH / 2,
      wz + 1.18,
      gp,
      0,
      false,
    );
  }
  for (let i = 0; i < 5; i++) {
    const wz = naveZ - 5.2 + i * 2.55;
    const ePane = new THREE.Mesh(
      new THREE.PlaneGeometry(1.65, 2.35),
      churchGlass,
    );
    ePane.rotation.y = Math.PI / 2;
    ePane.position.set(naveX + naveW / 2 + 0.06, 1.85, wz);
    gp.add(ePane);
  }
  const roseOuter = cyl(
    0.72,
    0.72,
    0.14,
    darkBronze,
    wingX,
    2.55,
    naveZ - 0.2 + wingD / 2 + 0.04,
    18,
    gp,
    false,
  );
  roseOuter.rotation.x = Math.PI / 2;
  const roseGlass = cyl(
    0.58,
    0.58,
    0.16,
    churchGlass,
    wingX,
    2.55,
    naveZ - 0.2 + wingD / 2 + 0.06,
    16,
    gp,
    false,
  );
  roseGlass.rotation.x = Math.PI / 2;

  const porZ = naveZ + naveD / 2 + 2.2;
  box(7.4, 0.22, 5.2, stepMarble, naveX, 0.11, porZ + 0.35, gp, 0, false);
  box(6.4, 0.38, 4.4, "#f0f1f4", naveX, 0.19, porZ + 0.15, gp, 0, false);
  addSurface(p.x + naveX, p.z + porZ + 0.35, 7.4, 5.2, 0.22);
  addSurface(p.x + naveX, p.z + porZ + 0.15, 6.4, 4.4, 0.38);
  for (const [px, pz] of [
    [-2.7, 1.7],
    [2.7, 1.7],
    [-2.7, -1.4],
    [2.7, -1.4],
  ] as const) {
    box(0.42, 3.65, 0.42, pureWhite, naveX + px, 2.15, porZ + pz, gp);
    addCol(p.x + naveX + px, p.z + porZ + pz, 0.48, 0.48, 99);
  }
  box(6.6, 0.62, 4.4, pureWhite, naveX, 4.18, porZ + 0.15, gp);
  box(6.2, 0.18, 4.0, roofSlate, naveX, 4.56, porZ + 0.15, gp, 0, false);
  sign(
    "GEREJA KASIH SUKAMAJU",
    "#363b45",
    "#ffffff",
    5.8,
    0.48,
    naveX,
    4.18,
    porZ + 2.37,
    0,
    gp,
  );
  box(
    2.8,
    3.25,
    0.16,
    darkBronze,
    naveX,
    1.98,
    naveZ + naveD / 2 + 0.04,
    gp,
    0,
    false,
  );
  box(
    2.45,
    3.05,
    0.18,
    woodDoor,
    naveX,
    1.88,
    naveZ + naveD / 2 + 0.08,
    gp,
    0,
    false,
  );
  box(
    0.08,
    3.05,
    0.2,
    "#382012",
    naveX,
    1.88,
    naveZ + naveD / 2 + 0.1,
    gp,
    0,
    false,
  );
  const pLantern = new THREE.Mesh(
    new THREE.SphereGeometry(0.14, 8, 6),
    porchBulbMat,
  );
  pLantern.position.set(naveX, 3.78, porZ + 0.15);
  gp.add(pLantern);
  registerPorchBulb(pLantern);

  const twX = 8.8;
  const twZ = 5.6;
  const twH = 14.2;
  box(2.6, 0.28, 2.6, stepMarble, twX, 0.14, twZ, gp, 0, false);
  box(2.15, twH, 0.36, pureWhite, twX, twH / 2 + 0.2, twZ - 0.85, gp);
  for (const s of [-1, 1]) {
    box(0.36, twH, 2.05, pureWhite, twX + s * 0.9, twH / 2 + 0.2, twZ, gp);
  }
  for (let tier = 0; tier <= 4; tier++) {
    const ty = 0.25 + tier * (twH / 4);
    box(2.22, 0.32, 2.12, pureWhite, twX, ty, twZ, gp, 0, false);
    if (tier >= 1 && tier <= 3) {
      const bY = ty + (twH / 4) * 0.56;
      cone(0.36, 0.56, bronzeBell, twX, bY, twZ, 12, 0, gp);
      cyl(0.04, 0.04, 0.55, darkBronze, twX, bY + 0.45, twZ, 6, gp, false);
      const nBulb = new THREE.Mesh(
        new THREE.SphereGeometry(0.1, 8, 6),
        porchBulbMat,
      );
      nBulb.position.set(twX, ty + twH / 4 - 0.28, twZ + 0.25);
      gp.add(nBulb);
      registerPorchBulb(nBulb);
    }
  }
  box(0.16, 2.55, 0.16, darkBronze, twX, twH + 1.55, twZ, gp);
  box(1.35, 0.16, 0.16, darkBronze, twX, twH + 2.05, twZ, gp);
  addCol(p.x + twX, p.z + twZ, 2.4, 2.4, 99);

  const gLight1 = new THREE.PointLight("#ffdf9c", 0, 22, 1.5);
  gLight1.position.set(naveX, 3.6, porZ + 1.0);
  gp.add(gLight1);
  nightLights.push({ light: gLight1, maxI: 4.8 });
  const gLight2 = new THREE.PointLight("#ffd688", 0, 18, 1.5);
  gLight2.position.set(twX, 8.5, twZ + 1.4);
  gp.add(gLight2);
  nightLights.push({ light: gLight2, maxI: 4.5 });

  addCol(p.x + naveX, p.z + naveZ, naveW + 0.2, naveD + 0.2, 99);
  addCol(p.x + wingX, p.z + naveZ - 0.2, wingW + 0.2, wingD + 0.2, 99);
  reserve(p.x - 13.5, p.z - 12.5, p.x + 14.5, -85.5);
  p._view = { x: p.x + 1.5, z: -86.2, lookX: p.x + 1.0, lookZ: p.z, pitch: 0.06 };
}

export function buildKampus(ctx: TownContext, p: Place): void {
  const {
    root,
    texMat,
    glossMat,
    box,
    cyl,
    leafCrownGeo,
    sign,
    addCol,
    addSurface,
    reserve,
    winMat,
    neonMats,
    nightLights,
    makeNeonSignTex,
    lamp,
  } = ctx;

  p._wx = p.w;
  p._wz = p.d + 25;
  const gp = new THREE.Group();
  gp.position.set(p.x, 0, p.z);
  root.add(gp);

  const pureWhite = texMat("#f6f7f9", "stucco", 6, 2, 0.8, 0.04);
  const warmWhite = texMat("#ebeae6", "stucco", 4, 2, 0.84, 0.03);
  const smokedGlass = glossMat("#3c393a", 0.14, 0.42);
  const louverDark = glossMat("#2b292c", 0.38, 0.45);
  const goldMetal = glossMat("#f2c029", 0.22, 0.72);
  const goldDeep = glossMat("#d8a018", 0.28, 0.68);
  const campusWin = winMat();

  box(
    68,
    0.08,
    25,
    texMat("#d4d2cc", "paving", 18, 7, 0.86),
    0,
    0.04,
    15.5,
    gp,
    0,
    false,
  );
  box(
    66,
    0.09,
    6.2,
    texMat("#464a54", "asphaltPlain", 12, 2, 0.82),
    0,
    0.05,
    19.5,
    gp,
    0,
    false,
  );
  addSurface(p.x, p.z + 15.5, 68, 25, 0.09);

  const lwX = -13.0;
  const lwW = 32.0;
  const lwH = 19.0;
  box(lwW, lwH, p.d - 2.0, smokedGlass, lwX, lwH / 2, -0.8, gp);
  for (let fl = 0; fl < 5; fl++) {
    const fy = 2.0 + fl * 3.55;
    const glStrip = new THREE.Mesh(
      new THREE.PlaneGeometry(lwW - 2.0, 1.85),
      campusWin,
    );
    glStrip.position.set(lwX, fy, p.d / 2 - 1.72);
    gp.add(glStrip);
  }

  const slantL = box(
    1.35,
    19.6,
    4.2,
    pureWhite,
    -28.6,
    9.6,
    p.d / 2 - 1.2,
    gp,
  );
  slantL.rotation.z = 0.145;
  const slantR = box(1.35, 19.6, 4.2, pureWhite, 3.0, 9.6, p.d / 2 - 1.2, gp);
  slantR.rotation.z = -0.145;
  box(35.0, 1.35, 3.6, pureWhite, -12.8, 19.0, p.d / 2 - 1.2, gp);

  const ribbons: Array<[number, number, number, number]> = [
    [-30.0, -4.5, 16.2, 1.15],
    [-29.3, -9.2, 12.6, 1.15],
    [-28.6, -13.8, 9.0, 1.15],
    [-27.9, -18.5, 5.4, 1.15],
    [-27.2, -23.0, 1.8, 1.15],
    [-4.5, 3.6, 13.0, 1.15],
    [-9.2, 2.9, 9.4, 1.15],
    [-13.8, 2.2, 5.8, 1.15],
    [-18.5, 1.5, 2.2, 1.15],
  ];
  for (const [x1, x2, ry, rh] of ribbons) {
    box(x2 - x1, rh, 1.85, pureWhite, (x1 + x2) / 2, ry, p.d / 2 - 0.55, gp);
  }
  for (const [cx, yTop, yBot] of [
    [-4.5, 16.2, 13.0],
    [-9.2, 12.6, 9.4],
    [-13.8, 9.0, 5.8],
    [-18.5, 5.4, 2.2],
  ] as const) {
    const ch = yTop - yBot + 1.1;
    const diag = box(
      1.15,
      ch,
      1.85,
      pureWhite,
      cx + 0.35,
      (yTop + yBot) / 2,
      p.d / 2 - 0.55,
      gp,
    );
    diag.rotation.z = 0.24;
  }
  box(7.8, 0.85, 1.6, pureWhite, -0.2, 15.8, p.d / 2 - 0.65, gp, 0, false);
  for (let fl = 0; fl < 4; fl++) {
    const ly = 3.5 + fl * 3.6;
    const lx1 = -27.5 - fl * 0.55;
    const lx2 = -15.5 + fl * 3.5;
    for (let k = 0; k < 3; k++) {
      box(
        lx2 - lx1,
        0.14,
        0.55,
        louverDark,
        (lx1 + lx2) / 2,
        ly + k * 0.32,
        p.d / 2 - 0.25,
        gp,
        0,
        false,
      );
    }
  }

  box(9.6, 17.6, p.d - 4.2, smokedGlass, 7.4, 8.8, -1.8, gp);
  for (let fl = 0; fl < 5; fl++) {
    const fy = 2.6 + fl * 3.35;
    box(9.8, 0.95, 1.5, pureWhite, 7.4, fy, p.d / 2 - 3.2, gp);
    const aw = new THREE.Mesh(new THREE.PlaneGeometry(8.6, 1.85), campusWin);
    aw.position.set(7.4, fy - 1.45, p.d / 2 - 3.85);
    gp.add(aw);
  }

  const rwX = 21.1;
  const rwW = 19.0;
  const rwH = 19.8;
  box(rwW, rwH, p.d - 1.6, smokedGlass, rwX, rwH / 2, -0.6, gp);
  for (let fl = 0; fl < 5; fl++) {
    const fy = 1.9 + fl * 3.65;
    box(
      rwW + 0.1,
      0.85,
      0.4,
      warmWhite,
      rwX,
      fy + 1.7,
      p.d / 2 - 1.35,
      gp,
      0,
      false,
    );
    const rwWin = new THREE.Mesh(
      new THREE.PlaneGeometry(rwW - 0.8, 2.2),
      campusWin,
    );
    rwWin.position.set(rwX, fy, p.d / 2 - 1.32);
    gp.add(rwWin);
  }
  const finCount = 8;
  for (let i = 0; i < finCount; i++) {
    const fx = 12.0 + i * (18.2 / (finCount - 1));
    box(
      0.68,
      rwH + 0.6,
      1.85,
      pureWhite,
      fx,
      rwH / 2 + 0.2,
      p.d / 2 - 0.65,
      gp,
    );
  }
  for (let s = -2; s <= 2; s++) {
    box(0.55, rwH, 0.72, pureWhite, 30.7, rwH / 2, s * 4.2, gp, 0, false);
  }

  const usmLogoTex = (() => {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 512;
    const ctxCanvas = c.getContext("2d");
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    const drawFrame = (img: HTMLImageElement | null) => {
      if (!ctxCanvas) return;
      ctxCanvas.clearRect(0, 0, 512, 512);
      ctxCanvas.save();
      ctxCanvas.beginPath();
      ctxCanvas.arc(256, 256, 246, 0, Math.PI * 2);
      ctxCanvas.fillStyle = "#181a22";
      ctxCanvas.fill();
      ctxCanvas.lineWidth = 14;
      ctxCanvas.strokeStyle = "#f2c029";
      ctxCanvas.stroke();
      ctxCanvas.beginPath();
      ctxCanvas.arc(256, 256, 224, 0, Math.PI * 2);
      ctxCanvas.clip();
      if (img) {
        const side = Math.min(img.width, img.height);
        const sx = (img.width - side) / 2;
        const sy = (img.height - side) / 2;
        ctxCanvas.drawImage(img, sx, sy, side, side, 28, 28, 456, 456);
      } else {
        ctxCanvas.fillStyle = "#f2c029";
        ctxCanvas.font = "bold 56px Segoe UI";
        ctxCanvas.textAlign = "center";
        ctxCanvas.textBaseline = "middle";
        ctxCanvas.fillText("USM", 256, 256);
      }
      ctxCanvas.restore();
      tex.needsUpdate = true;
    };
    drawFrame(null);
    const img = new Image();
    img.onload = () => drawFrame(img);
    img.src = "/assets/logo_usm.jpg";
    return tex;
  })();
  const usmMat = new THREE.MeshBasicMaterial({
    map: usmLogoTex,
    transparent: true,
  });
  const facadeCrest = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 4.2), usmMat);
  facadeCrest.position.set(rwX, 16.6, p.d / 2 + 0.42);
  gp.add(facadeCrest);

  const titleTex = makeNeonSignTex((ctxCanvas, W, H) => {
    ctxCanvas.clearRect(0, 0, W, H);
    ctxCanvas.shadowColor = "rgba(0,0,0,0.85)";
    ctxCanvas.shadowBlur = 12;
    ctxCanvas.shadowOffsetY = 6;
    ctxCanvas.fillStyle = "#f7ca3e";
    ctxCanvas.font = "900 62px Georgia";
    ctxCanvas.textAlign = "center";
    ctxCanvas.textBaseline = "middle";
    ctxCanvas.fillText("UNIVERSITAS SUKA MAJU", W / 2, H / 2);
    ctxCanvas.lineWidth = 2.5;
    ctxCanvas.strokeStyle = "#9c6e0e";
    ctxCanvas.strokeText("UNIVERSITAS SUKA MAJU", W / 2, H / 2);
  }, 1024, 140);
  const titleMat = new THREE.MeshStandardMaterial({
    map: titleTex,
    emissiveMap: titleTex,
    emissive: new THREE.Color("#ffd452"),
    emissiveIntensity: 0.35,
    transparent: true,
    roughness: 0.25,
    metalness: 0.65,
  });
  neonMats.push({ mat: titleMat, dayI: 0.25, nightI: 1.25 });
  const titleMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(18.2, 2.3),
    titleMat,
  );
  titleMesh.position.set(rwX, 13.0, p.d / 2 + 0.48);
  gp.add(titleMesh);

  const ringCenter = new THREE.Vector3(4.5, 0.0, p.d / 2 + 4.8);
  const makeGoldRingArch = (
    rx: number,
    ry: number,
    zOff: number,
    tiltY: number,
    tiltX: number,
    tubeR: number,
    mat: THREE.Material,
  ) => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 24; i++) {
      const a = -0.14 * Math.PI + (i / 24) * 1.28 * Math.PI;
      const lx = Math.cos(a) * rx;
      const ly = Math.max(0, Math.sin(a) * ry + ry * 0.34);
      pts.push(new THREE.Vector3(lx, ly, 0));
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    const mesh = new THREE.Mesh(
      new THREE.TubeGeometry(curve, 32, tubeR, 10, false),
      mat,
    );
    mesh.position.set(ringCenter.x, ringCenter.y, ringCenter.z + zOff);
    mesh.rotation.set(tiltX, tiltY, 0);
    mesh.castShadow = true;
    gp.add(mesh);
  };
  makeGoldRingArch(7.4, 4.6, 0.0, 0.16, 0.14, 0.48, goldMetal);
  makeGoldRingArch(6.9, 4.9, 0.8, -0.22, -0.1, 0.38, goldDeep);
  makeGoldRingArch(7.8, 4.3, -0.7, 0.32, -0.16, 0.32, goldMetal);
  addCol(p.x + ringCenter.x - 6.8, p.z + ringCenter.z, 1.8, 2.2, 99);
  addCol(p.x + ringCenter.x + 6.8, p.z + ringCenter.z, 1.8, 2.2, 99);

  const psX = 24.5;
  const psZ = 21.5;
  box(3.8, 2.9, 2.8, pureWhite, psX, 1.45, psZ, gp);
  box(4.2, 0.24, 3.2, goldMetal, psX, 2.95, psZ, gp);
  const psW = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.3), campusWin);
  psW.position.set(psX, 1.65, psZ + 1.42);
  gp.add(psW);
  sign(
    "POS SATPAM USM",
    "#1e2432",
    "#f7ca3e",
    3.4,
    0.48,
    psX,
    2.55,
    psZ + 1.45,
    0,
    gp,
  );
  addCol(p.x + psX, p.z + psZ, 3.9, 2.9, 99);

  const campusTrees: Array<[number, number, number, string]> = [
    [-24.5, 17.2, 1.15, "#c85a24"],
    [-15.5, 17.5, 1.25, "#468434"],
    [-6.5, 17.2, 1.1, "#c45820"],
    [15.0, 17.5, 1.4, "#3e7c2e"],
    [21.5, 17.2, 1.1, "#c85a24"],
    [28.5, 17.2, 1.15, "#c85a24"],
  ];
  for (const [tx, tz, ts, tCol] of campusTrees) {
    cyl(0.18 * ts, 0.26 * ts, 2.8 * ts, "#5c4430", tx, 1.4 * ts, tz, 7, gp);
    const cMat = texMat(tCol, "foliage", 2, 2, 0.88);
    const cr = new THREE.Mesh(leafCrownGeo, cMat);
    cr.scale.set(1.85 * ts, 2.35 * ts, 1.85 * ts);
    cr.position.set(tx, 3.8 * ts, tz);
    cr.castShadow = true;
    gp.add(cr);
    addCol(p.x + tx, p.z + tz, 0.65 * ts, 0.65 * ts, 99);
  }

  for (const lx of [-26, -12, 14, 28]) {
    lamp(p.x + lx, p.z + 23.0, Math.PI);
  }
  const ringGlow = new THREE.PointLight("#ffd254", 0, 22, 1.5);
  ringGlow.position.set(ringCenter.x, 4.8, ringCenter.z + 1.5);
  gp.add(ringGlow);
  nightLights.push({ light: ringGlow, maxI: 5.5 });
  const towerGlow = new THREE.PointLight("#fff0d2", 0, 26, 1.4);
  towerGlow.position.set(rwX, 13.0, p.d / 2 + 4.5);
  gp.add(towerGlow);
  nightLights.push({ light: towerGlow, maxI: 4.5 });

  addCol(p.x - 13.0, p.z - 0.8, 32.0, p.d - 1.6, 99);
  addCol(p.x + 7.4, p.z - 1.8, 9.6, p.d - 3.8, 99);
  addCol(p.x + 21.1, p.z - 0.6, 19.0, p.d - 1.4, 99);
  reserve(p.x - p.w / 2 - 2, p.z - p.d / 2 - 2, p.x + p.w / 2 + 2, p.z + 26);
  p._view = { x: p.x + 2, z: -86, lookX: p.x, lookZ: p.z, pitch: 0.08 };
}
