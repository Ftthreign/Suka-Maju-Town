import * as THREE from "three";
import type { Place } from "@/types/world";
import type { TownContext } from "@/world/townContext";

export function buildWarnet(ctx: TownContext, p: Place): void {
  const {
    mats,
    root,
    texMat,
    glossMat,
    box,
    cyl,
    sph,
    cone,
    addLocalCol,
    addLocalSurface,
    addContactAO,
    reserve,
    windowsMats,
    winMat,
    neonMats,
    nightLights,
    makeNeonMat,
    makeNeonSignTex,
    addFramedWindow,
  } = ctx;

  const ry = p.face !== undefined ? p.face : Math.PI;
  p._ry = ry;
  p._wx = p.w;
  p._wz = p.d;
  const gp = new THREE.Group();
  gp.position.set(p.x, 0, p.z);
  gp.rotation.y = ry;
  root.add(gp);

  const plazaMat = texMat("#5a5e6b", "paving", 6, 5, 0.86);
  box(14.2, 0.07, 12.2, plazaMat, 0, 0.035, 1.9, gp, 0, false);
  addLocalSurface(p.x, p.z, ry, 0, 1.9, 14.2, 12.2, 0.07);
  addContactAO(0, 0, p.w, p.d, gp, 0.076);

  const darkWall = texMat("#2d2e3d", "stucco", 2, 1, 0.88, 0.05);
  const darkTrim = glossMat("#1c1e29", 0.45, 0.28);
  const darkStone = texMat("#585a60", "stone", 3, 1, 0.94, 0.02);
  const steelMat = glossMat("#3c4152", 0.36, 0.55);
  const warmWinMat = winMat();
  const purpleWinMat = mats ? mats.glass("#282548", "#8068ff") : winMat();
  if (mats) windowsMats.push(purpleWinMat);

  const warmRailMat = new THREE.MeshStandardMaterial({
    color: "#d8dce4",
    emissive: new THREE.Color("#ffe0a6"),
    emissiveIntensity: 0,
    roughness: 0.32,
    metalness: 0.45,
  });
  neonMats.push({ mat: warmRailMat, dayI: 0, nightI: 1.65 });
  const greenGlowMat = makeNeonMat("#6dff4e", 0.0, 1.8);

  box(5.55, 0.36, 7.65, darkStone, -3.0, 0.18, -0.1, gp);
  box(5.35, 3.12, 7.4, darkWall, -3.0, 1.56, -0.1, gp);
  box(1.52, 2.48, 0.14, darkTrim, -3.0, 1.28, 3.58, gp, 0, false);
  const doorGlow = new THREE.Mesh(
    new THREE.PlaneGeometry(1.32, 2.34),
    warmWinMat,
  );
  doorGlow.position.set(-3.0, 1.24, 3.66);
  gp.add(doorGlow);
  box(0.05, 2.34, 0.04, darkTrim, -3.0, 1.24, 3.67, gp, 0, false);
  for (const wx of [-4.62, -1.38]) {
    box(1.36, 2.1, 0.12, darkTrim, wx, 1.38, 3.58, gp, 0, false);
    const wPane = new THREE.Mesh(
      new THREE.PlaneGeometry(1.2, 1.92),
      warmWinMat,
    );
    wPane.position.set(wx, 1.38, 3.65);
    gp.add(wPane);
    for (const mx of [-0.3, 0.3])
      box(0.045, 1.92, 0.04, darkTrim, wx + mx, 1.38, 3.66, gp, 0, false);
    for (const my of [-0.46, 0, 0.46])
      box(1.2, 0.045, 0.04, darkTrim, wx, 1.38 + my, 3.66, gp, 0, false);
  }

  box(5.52, 0.56, 0.3, darkTrim, -3.0, 2.88, 3.68, gp);
  const studioTex = makeNeonSignTex((ctxCanvas, W, H) => {
    ctxCanvas.fillStyle = "#151622";
    ctxCanvas.fillRect(0, 0, W, H);
    ctxCanvas.shadowColor = "#ff5ca8";
    ctxCanvas.shadowBlur = 18;
    ctxCanvas.fillStyle = "#ffd6ea";
    ctxCanvas.font = "bold 68px Segoe UI";
    ctxCanvas.textAlign = "center";
    ctxCanvas.textBaseline = "middle";
    ctxCanvas.fillText("W  A  R  N  E  T", W / 2, H / 2 + 4);
  }, 640, 128);
  const studioSign = new THREE.Mesh(
    new THREE.PlaneGeometry(5.2, 0.48),
    makeNeonMat("#ff82bd", 0.0, 1.65, studioTex),
  );
  studioSign.position.set(-3.0, 2.88, 3.84);
  gp.add(studioSign);

  box(
    5.45,
    0.12,
    3.15,
    texMat("#464858", "paving", 2, 2, 0.88),
    -3.0,
    3.14,
    2.12,
    gp,
    0,
    false,
  );
  addLocalSurface(p.x, p.z, ry, -3.0, 2.12, 5.45, 3.15, 3.2);
  for (let r = 0; r < 5; r++) {
    const ryRail = 3.36 + r * 0.18;
    box(5.36, 0.045, 0.045, warmRailMat, -3.0, ryRail, 3.66, gp, 0, false);
    box(0.045, 0.045, 2.98, warmRailMat, -5.66, ryRail, 2.18, gp, 0, false);
    box(0.045, 0.045, 0.95, warmRailMat, -0.34, ryRail, 3.2, gp, 0, false);
  }
  for (const px of [-5.66, -4.3, -2.95, -1.6, -0.34]) {
    cyl(0.032, 0.032, 1.05, darkTrim, px, 3.68, 3.66, 6, gp, false);
  }
  for (const pz of [2.45, 1.25]) {
    cyl(0.032, 0.032, 1.05, darkTrim, -5.66, 3.68, pz, 6, gp, false);
  }

  box(5.35, 3.05, 4.48, darkWall, -3.0, 4.64, -1.56, gp);
  for (const [rx, rz, rw, rd] of [
    [-3.0, -3.72, 5.42, 0.18],
    [-3.0, 0.62, 5.42, 0.18],
    [-5.62, -1.56, 0.18, 4.48],
    [-0.38, -1.56, 0.18, 4.48],
  ] as const) {
    box(rw, 0.28, rd, darkTrim, rx, 6.28, rz, gp, 0, false);
  }
  box(0.95, 0.3, 0.72, steelMat, -1.6, 6.3, -2.8, gp, 0, false);
  box(0.82, 0.24, 0.62, steelMat, -4.2, 6.27, -2.1, gp, 0, false);
  box(3.85, 1.88, 0.12, darkTrim, -2.65, 4.68, 0.68, gp, 0, false);
  const upWin = new THREE.Mesh(
    new THREE.PlaneGeometry(3.68, 1.72),
    warmWinMat,
  );
  upWin.position.set(-2.65, 4.68, 0.75);
  gp.add(upWin);
  for (const mx of [-0.92, 0, 0.92])
    box(0.05, 1.72, 0.04, darkTrim, -2.65 + mx, 4.68, 0.76, gp, 0, false);
  box(3.68, 0.05, 0.04, darkTrim, -2.65, 4.78, 0.76, gp, 0, false);
  box(0.72, 0.56, 0.42, "#5a5c6c", -5.05, 3.68, 0.92, gp, 0, false);
  cyl(
    0.18,
    0.18,
    0.04,
    "#1b1d26",
    -5.05,
    3.68,
    1.14,
    10,
    gp,
    false,
  ).rotation.x = Math.PI / 2;

  box(0.28, 1.38, 1.48, darkTrim, -5.78, 5.05, 1.15, gp);
  const cyberTex = makeNeonSignTex((ctxCanvas, W, H) => {
    ctxCanvas.fillStyle = "#12131c";
    ctxCanvas.fillRect(0, 0, W, H);
    ctxCanvas.strokeStyle = "#383b4e";
    ctxCanvas.lineWidth = 6;
    ctxCanvas.strokeRect(8, 8, W - 16, H - 16);
    ctxCanvas.shadowColor = "#ffffff";
    ctxCanvas.shadowBlur = 14;
    ctxCanvas.fillStyle = "#ffffff";
    ctxCanvas.font = "bold 74px Segoe UI";
    ctxCanvas.textAlign = "center";
    ctxCanvas.textBaseline = "middle";
    ctxCanvas.fillText("CYBER", W / 2, H / 2 + 4);
  }, 320, 280);
  const cyberMat = makeNeonMat("#ffffff", 0.0, 1.45, cyberTex);
  const cSignL = new THREE.Mesh(
    new THREE.PlaneGeometry(1.36, 1.24),
    cyberMat,
  );
  cSignL.rotation.y = -Math.PI / 2;
  cSignL.position.set(-5.93, 5.05, 1.15);
  gp.add(cSignL);
  const cSignR = new THREE.Mesh(
    new THREE.PlaneGeometry(1.36, 1.24),
    cyberMat,
  );
  cSignR.rotation.y = Math.PI / 2;
  cSignR.position.set(-5.63, 5.05, 1.15);
  gp.add(cSignR);

  const stSteps = 10;
  for (let i = 0; i < stSteps; i++) {
    const sy = 0.31 * (i + 1);
    const sz = 3.68 - i * 0.22;
    box(0.96, sy, 0.26, "#272a36", 0.14, sy / 2, sz, gp, 0, false);
    box(0.98, 0.08, 0.28, steelMat, 0.14, sy - 0.04, sz, gp, 0, false);
    addLocalSurface(p.x, p.z, ry, 0.14, sz, 1.02, 0.32, sy);
  }
  box(1.38, 3.14, 1.3, "#272a36", 0.1, 1.57, 1.15, gp, 0, false);
  box(
    1.42,
    0.12,
    1.34,
    texMat("#464858", "paving", 1, 1, 0.88),
    0.1,
    3.14,
    1.15,
    gp,
    0,
    false,
  );
  addLocalSurface(p.x, p.z, ry, 0.1, 1.15, 1.5, 1.4, 3.2);
  const railBeam = box(0.06, 0.08, 3.8, darkTrim, 0.62, 2.15, 2.65, gp, 0, false);
  railBeam.rotation.x = 0.9;

  box(
    2.75,
    6.22,
    4.4,
    texMat("#252634", "stucco", 1, 1, 0.9),
    0.75,
    3.11,
    -1.75,
    gp,
  );
  box(0.65, 6.22, 1.25, "#252634", -0.42, 3.11, -0.35, gp, 0, false);
  const numTex = makeNeonSignTex((ctxCanvas, W, H) => {
    ctxCanvas.fillStyle = "#181a28";
    ctxCanvas.fillRect(0, 0, W, H);
    ctxCanvas.shadowColor = "#3cf2ff";
    ctxCanvas.shadowBlur = 22;
    ctxCanvas.fillStyle = "#a8fbff";
    ctxCanvas.font = "bold 110px Segoe UI";
    ctxCanvas.textAlign = "center";
    ctxCanvas.textBaseline = "middle";
    ctxCanvas.fillText("04", W / 2, H / 2 + 4);
  }, 220, 180);
  const numSign = new THREE.Mesh(
    new THREE.PlaneGeometry(0.92, 0.78),
    makeNeonMat("#52f4ff", 0.0, 1.85, numTex),
  );
  numSign.position.set(0.98, 4.68, 0.5);
  gp.add(numSign);

  for (let a = 0; a < 3; a++) {
    const ay = 2.65 + a * 0.86;
    box(0.46, 0.64, 0.84, "#444656", 1.62, ay, 1.95, gp, 0, false);
    cyl(0.22, 0.22, 0.04, "#1b1d26", 1.38, ay, 1.98, 10, gp, false).rotation.z =
      Math.PI / 2;
    box(0.48, 0.04, 0.06, darkTrim, 1.62, ay - 0.34, 1.65, gp, 0, false);
  }

  const arc = new THREE.Group();
  arc.position.set(1.38, 0.07, 2.62);
  arc.rotation.y = -0.35;
  gp.add(arc);
  box(0.86, 1.82, 0.76, "#1a2033", 0, 0.91, 0, arc);
  box(0.88, 0.14, 0.42, "#222840", 0, 0.98, 0.36, arc);
  const arcTex = makeNeonSignTex((ctxCanvas, W, H) => {
    ctxCanvas.fillStyle = "#0c1224";
    ctxCanvas.fillRect(0, 0, W, H);
    ctxCanvas.fillStyle = "#3cf2ff";
    ctxCanvas.fillRect(24, 24, W - 48, 28);
    ctxCanvas.fillStyle = "#ff4fa8";
    ctxCanvas.fillRect(36, 72, 90, 48);
    ctxCanvas.fillStyle = "#6dff4e";
    ctxCanvas.fillRect(142, 72, 102, 48);
    ctxCanvas.fillStyle = "#ffd23f";
    ctxCanvas.font = "bold 34px monospace";
    ctxCanvas.textAlign = "center";
    ctxCanvas.fillText("INSERT COIN", W / 2, H - 30);
  }, 280, 220);
  const arcScr = new THREE.Mesh(
    new THREE.PlaneGeometry(0.68, 0.56),
    makeNeonMat("#ffffff", 0.0, 1.55, arcTex),
  );
  arcScr.position.set(0, 1.34, 0.39);
  arcScr.rotation.x = -0.18;
  arc.add(arcScr);
  for (const sx of [-0.44, 0.44]) {
    box(0.04, 1.84, 0.04, greenGlowMat, sx, 0.92, 0.38, arc, 0, false);
    box(0.04, 0.04, 0.78, greenGlowMat, sx, 1.82, 0, arc, 0, false);
    box(0.04, 0.04, 0.78, greenGlowMat, sx, 0.04, 0, arc, 0, false);
  }
  box(0.9, 0.04, 0.04, greenGlowMat, 0, 1.82, 0.38, arc, 0, false);
  box(0.9, 0.04, 0.04, greenGlowMat, 0, 0.98, 0.56, arc, 0, false);
  sph(0.045, "#ff4058", -0.18, 1.12, 0.44, arc);
  sph(0.032, "#3cf2ff", 0.14, 1.08, 0.45, arc);
  addLocalCol(p.x, p.z, ry, 1.38, 2.62, 0.96, 0.92, 1.9);

  box(4.2, 0.38, 7.2, darkStone, 3.82, 0.19, -0.2, gp);
  box(3.96, 6.95, 6.95, darkWall, 3.82, 3.475, -0.2, gp);
  for (const [rx, rz, rw, rd] of [
    [3.82, -3.6, 4.04, 0.18],
    [3.82, 3.22, 4.04, 0.18],
    [1.9, -0.2, 0.18, 6.95],
    [5.74, -0.2, 0.18, 6.95],
  ] as const) {
    box(rw, 0.3, rd, darkTrim, rx, 7.1, rz, gp, 0, false);
  }
  box(2.75, 1.85, 0.14, darkTrim, 3.82, 1.48, 3.26, gp, 0, false);
  const rLowWin = new THREE.Mesh(
    new THREE.PlaneGeometry(2.55, 1.65),
    purpleWinMat,
  );
  rLowWin.position.set(3.82, 1.48, 3.34);
  gp.add(rLowWin);
  const awning = box(
    3.65,
    0.14,
    1.55,
    glossMat("#222638", 0.55, 0.18),
    3.82,
    2.75,
    3.88,
    gp,
  );
  awning.rotation.x = 0.36;
  const scriptTex = makeNeonSignTex((ctxCanvas, W, H) => {
    ctxCanvas.fillStyle = "#121524";
    ctxCanvas.fillRect(0, 0, W, H);
    ctxCanvas.shadowColor = "#3cf2ff";
    ctxCanvas.shadowBlur = 20;
    ctxCanvas.fillStyle = "#9efcff";
    ctxCanvas.font = "italic bold 66px Georgia";
    ctxCanvas.textAlign = "center";
    ctxCanvas.textBaseline = "middle";
    ctxCanvas.fillText("Warnet Cyber", W / 2, H / 2 + 4);
  }, 512, 120);
  const scriptSign = new THREE.Mesh(
    new THREE.PlaneGeometry(3.25, 0.54),
    makeNeonMat("#62f6ff", 0.0, 1.85, scriptTex),
  );
  scriptSign.position.set(3.82, 3.22, 3.38);
  gp.add(scriptSign);

  for (const wx of [2.92, 4.72]) {
    box(1.24, 2.08, 0.12, darkTrim, wx, 5.15, 3.26, gp, 0, false);
    const bv = new THREE.Mesh(new THREE.PlaneGeometry(1.06, 1.9), warmWinMat);
    bv.position.set(wx, 5.15, 3.33);
    gp.add(bv);
    for (let sl = 0; sl < 8; sl++) {
      box(
        1.06,
        0.04,
        0.03,
        "#3b3328",
        wx,
        4.34 + sl * 0.23,
        3.35,
        gp,
        0,
        false,
      );
    }
  }
  addFramedWindow(5.8, 5.15, -0.2, Math.PI / 2, gp, 1.25, 1.45);
  addFramedWindow(-5.68, 1.55, -1.2, -Math.PI / 2, gp, 1.35, 1.15);
  cyl(0.05, 0.05, 6.9, "#5e6574", 5.84, 3.45, 3.15, 6, gp, false);

  for (const sx of [3.05, 4.58])
    cyl(0.05, 0.05, 0.55, darkTrim, sx, 7.22, 2.35, 6, gp, false);
  box(2.35, 1.22, 0.28, darkTrim, 3.82, 7.98, 2.35, gp);
  const pinkIconTex = makeNeonSignTex((ctxCanvas, W, H) => {
    ctxCanvas.fillStyle = "#13131e";
    ctxCanvas.fillRect(0, 0, W, H);
    ctxCanvas.strokeStyle = "#ff4fa8";
    ctxCanvas.shadowColor = "#ff4fa8";
    ctxCanvas.shadowBlur = 24;
    ctxCanvas.lineWidth = 10;
    ctxCanvas.beginPath();
    ctxCanvas.roundRect(76, 48, 228, 118, 54);
    ctxCanvas.stroke();
    ctxCanvas.fillStyle = "#ff86c4";
    ctxCanvas.fillRect(118, 96, 42, 16);
    ctxCanvas.fillRect(131, 83, 16, 42);
    ctxCanvas.beginPath();
    ctxCanvas.arc(248, 92, 11, 0, 7);
    ctxCanvas.fill();
    ctxCanvas.beginPath();
    ctxCanvas.arc(270, 112, 11, 0, 7);
    ctxCanvas.fill();
    ctxCanvas.beginPath();
    ctxCanvas.arc(226, 112, 11, 0, 7);
    ctxCanvas.fill();
    ctxCanvas.beginPath();
    ctxCanvas.arc(248, 132, 11, 0, 7);
    ctxCanvas.fill();
  }, 380, 210);
  const pinkSign = new THREE.Mesh(
    new THREE.PlaneGeometry(2.18, 1.06),
    makeNeonMat("#ff68b6", 0.0, 1.95, pinkIconTex),
  );
  pinkSign.position.set(3.82, 7.98, 2.51);
  gp.add(pinkSign);

  cyl(0.035, 0.04, 2.35, darkTrim, 0.76, 1.18, 3.92, 6, gp, false);
  box(0.28, 0.44, 0.24, darkTrim, 0.76, 2.15, 3.92, gp, 0, false);
  const redPedMat = makeNeonMat("#ff3848", 0.0, 1.85);
  box(0.14, 0.26, 0.03, redPedMat, 0.76, 2.15, 4.05, gp, 0, false);
  addLocalCol(p.x, p.z, ry, 0.76, 3.92, 0.34, 0.34, 2.4);

  for (const sx of [-5.85, -4.75])
    cyl(0.04, 0.04, 1.85, steelMat, sx, 0.96, 4.65, 6, gp, false);
  box(1.22, 0.08, 0.08, steelMat, -5.3, 1.88, 4.65, gp, 0, false);
  box(0.56, 0.34, 0.14, darkTrim, -5.3, 1.88, 4.65, gp, 0, false);
  box(0.42, 0.22, 0.16, greenGlowMat, -5.3, 1.88, 4.66, gp, 0, false);

  for (const cx of [-4.6, -3.85, -3.1]) {
    box(0.32, 0.04, 0.32, "#22242e", cx, 0.09, 4.02, gp, 0, false);
    cone(0.14, 0.46, "#e04e32", cx, 0.32, 4.02, 8, 0, gp);
    cyl(0.078, 0.1, 0.1, "#f4f4f0", cx, 0.34, 4.02, 8, gp, false);
  }

  const balcLight = new THREE.PointLight("#ff9b48", 0, 13, 1.55);
  balcLight.position.set(-2.9, 4.45, 2.35);
  gp.add(balcLight);
  nightLights.push({ light: balcLight, maxI: 4.5 });
  const arcLight = new THREE.PointLight("#48ffd0", 0, 9.5, 1.7);
  arcLight.position.set(2.1, 2.3, 3.65);
  gp.add(arcLight);
  nightLights.push({ light: arcLight, maxI: 2.8 });

  addLocalCol(p.x, p.z, ry, -3.0, -0.1, 5.4, 7.5, 3.1);
  addLocalCol(p.x, p.z, ry, -3.0, -1.56, 5.4, 4.5, 99);
  addLocalCol(p.x, p.z, ry, 0.75, -1.75, 2.75, 4.4, 99);
  addLocalCol(p.x, p.z, ry, 3.82, -0.2, 4.1, 7.0, 99);
  addLocalCol(p.x, p.z, ry, -3.0, 3.66, 5.48, 0.22, 4.65, 2.95);
  addLocalCol(p.x, p.z, ry, -5.66, 2.18, 0.22, 3.06, 4.65, 2.95);
  addLocalCol(p.x, p.z, ry, -0.34, 3.24, 0.22, 0.88, 4.65, 2.95);
  addLocalCol(p.x, p.z, ry, 0.64, 2.65, 0.18, 2.3, 4.3, 0.85);
  reserve(
    p.x - p.w / 2 - 2.2,
    42.0,
    p.x + p.w / 2 + 2.2,
    p.z + p.d / 2 + 2.0,
  );
  p._view = { x: p.x + 1.5, z: 39.2, lookX: p.x, lookZ: p.z, pitch: -0.02 };
}

export function buildWarteg(ctx: TownContext, p: Place): void {
  const {
    root,
    texMat,
    glossMat,
    porchBulbMat,
    registerPorchBulb,
    box,
    cyl,
    hipRoof,
    addCol,
    addSurface,
    addContactAO,
    reserve,
    winMat,
    neonMats,
    nightLights,
    makeNeonSignTex,
  } = ctx;

  p._wx = p.w;
  p._wz = p.d;
  const gp = new THREE.Group();
  gp.position.set(p.x, 0, p.z);
  root.add(gp);

  const yellowWall = texMat("#f0e27c", "stucco", 2, 1, 0.86, 0.02);
  const greenTrim = glossMat("#269448", 0.42, 0.14);
  const greenDark = glossMat("#196e35", 0.48, 0.16);
  const roofBrown = "#8c5244";
  const porchTile = texMat("#b47566", "paving", 6, 2, 0.82, 0.04);
  const apronPave = texMat("#c8c4b8", "paving", 4, 2, 0.86, 0.02);
  const wartegWin = winMat();

  const frontZ = p.d / 2;
  box(p.w + 0.2, 0.14, 1.65, porchTile, 0, 0.07, frontZ + 0.82, gp, 0, false);
  box(p.w + 1.4, 0.06, 2.2, apronPave, 0, 0.03, frontZ + 2.55, gp, 0, false);
  addSurface(p.x, p.z + frontZ + 0.82, p.w + 0.2, 1.65, 0.14);
  addSurface(p.x, p.z + frontZ + 2.55, p.w + 1.4, 2.2, 0.06);
  addContactAO(0, 0, p.w, p.d, gp, 0.072);

  for (const s of [-1, 1]) {
    const wx = s * (p.w / 2 - 0.1);
    box(0.22, 1.68, 1.55, yellowWall, wx, 0.94, frontZ + 0.78, gp);
    box(
      0.26,
      0.08,
      1.6,
      "#d9cb6a",
      wx,
      1.8,
      frontZ + 0.78,
      gp,
      0,
      false,
    );
    addCol(p.x + wx, p.z + frontZ + 0.78, 0.34, 1.6, 1.9);
  }

  const H = 3.85;
  box(p.w, H, p.d, yellowWall, 0, H / 2, 0, gp);
  box(p.w + 1.2, 0.42, p.d + 2.2, greenTrim, 0, H + 0.16, 0.45, gp);
  box(p.w + 1.32, 0.14, p.d + 2.34, greenDark, 0, H + 0.4, 0.45, gp, 0, false);
  const wRoof = new THREE.Group();
  wRoof.position.set(0, 0, 0.45);
  gp.add(wRoof);
  hipRoof(p.w + 0.9, p.d + 2.0, 2.35, roofBrown, H + 0.42, wRoof, 0.55);

  const rosterTex = makeNeonSignTex((ctxCanvas, W, Hc) => {
    ctxCanvas.fillStyle = "#4e3528";
    ctxCanvas.fillRect(0, 0, W, Hc);
    ctxCanvas.strokeStyle = "#9c7858";
    ctxCanvas.lineWidth = 8;
    ctxCanvas.strokeRect(4, 4, W - 8, Hc - 8);
    ctxCanvas.fillStyle = "#c8aa86";
    for (const cx of [W * 0.25, W * 0.5, W * 0.75]) {
      ctxCanvas.beginPath();
      ctxCanvas.arc(cx, Hc / 2, 16, 0, 7);
      ctxCanvas.fill();
      ctxCanvas.fillStyle = "#2d1c14";
      ctxCanvas.beginPath();
      ctxCanvas.arc(cx, Hc / 2, 7, 0, 7);
      ctxCanvas.fill();
      ctxCanvas.fillStyle = "#c8aa86";
    }
  }, 128, 64);
  const rosterMat = new THREE.MeshStandardMaterial({
    map: rosterTex,
    roughness: 0.88,
  });
  for (let i = 0; i < 8; i++) {
    const rx = -4.2 + i * 1.2;
    const rm = new THREE.Mesh(new THREE.PlaneGeometry(0.76, 0.34), rosterMat);
    rm.position.set(rx, 3.42, frontZ + 0.03);
    gp.add(rm);
  }

  box(9.4, 0.18, 0.14, greenTrim, 0, 3.04, frontZ + 0.05, gp, 0, false);
  for (const jx of [-4.65, -3.55, 0.18, 1.52, 4.65]) {
    box(0.16, 2.95, 0.14, greenTrim, jx, 1.56, frontZ + 0.05, gp, 0, false);
  }
  box(0.95, 2.86, 0.18, "#363b42", -4.1, 1.54, frontZ - 0.02, gp, 0, false);
  const openDoor = box(
    0.72,
    2.72,
    0.07,
    greenTrim,
    -4.42,
    1.5,
    frontZ + 0.28,
    gp,
    0.65,
    false,
  );
  openDoor.castShadow = true;

  box(1.18, 2.86, 0.18, "#383d44", 0.85, 1.54, frontZ - 0.02, gp, 0, false);
  box(0.95, 0.14, 0.16, "#8a5a3a", 0.85, 1.05, frontZ + 0.03, gp, 0, false);

  box(3.75, 0.14, 0.14, greenTrim, -1.68, 1.18, frontZ + 0.05, gp, 0, false);
  const mainSignTex = makeNeonSignTex((ctxCanvas, W, Hc) => {
    ctxCanvas.fillStyle = "#4e7c7d";
    ctxCanvas.fillRect(0, 0, W, Hc);
    ctxCanvas.fillStyle = "rgba(255,255,255,0.14)";
    ctxCanvas.beginPath();
    ctxCanvas.moveTo(W * 0.62, 0);
    ctxCanvas.lineTo(W * 0.8, 0);
    ctxCanvas.lineTo(W * 0.52, Hc);
    ctxCanvas.lineTo(W * 0.34, Hc);
    ctxCanvas.fill();
    ctxCanvas.textAlign = "center";
    ctxCanvas.textBaseline = "middle";
    ctxCanvas.lineWidth = 10;
    ctxCanvas.strokeStyle = "#ffffff";
    ctxCanvas.fillStyle = "#c82828";
    ctxCanvas.font = "900 88px Segoe UI";
    ctxCanvas.strokeText("WARTEG", W / 2, Hc * 0.36);
    ctxCanvas.fillText("WARTEG", W / 2, Hc * 0.36);
    ctxCanvas.lineWidth = 7;
    ctxCanvas.font = "900 52px Segoe UI";
    ctxCanvas.strokeText("B A H A G I A", W / 2, Hc * 0.65);
    ctxCanvas.fillText("B A H A G I A", W / 2, Hc * 0.65);
    ctxCanvas.fillStyle = "#1f7d3c";
    ctxCanvas.fillRect(0, Hc * 0.82, W, Hc * 0.18);
    ctxCanvas.fillStyle = "#ffe552";
    ctxCanvas.font = "bold 26px Segoe UI";
    ctxCanvas.fillText("DIJAMIN HALAL & KENYANG", W / 2, Hc * 0.91);
  }, 512, 260);
  const mainWinMat = new THREE.MeshStandardMaterial({
    map: mainSignTex,
    emissiveMap: mainSignTex,
    emissive: new THREE.Color("#ffdf9e"),
    emissiveIntensity: 0,
    roughness: 0.18,
    metalness: 0.18,
  });
  neonMats.push({ mat: mainWinMat, dayI: 0, nightI: 0.85 });
  const leftGlass = new THREE.Mesh(
    new THREE.PlaneGeometry(3.56, 1.72),
    mainWinMat,
  );
  leftGlass.position.set(-1.68, 2.11, frontZ + 0.08);
  gp.add(leftGlass);
  cyl(0.15, 0.15, 0.34, "#f4e6b0", -3.05, 1.4, frontZ + 0.24, 10, gp, false);
  box(0.32, 0.04, 0.32, "#d8453a", -3.05, 1.59, frontZ + 0.24, gp, 0, false);

  box(3.15, 0.14, 0.14, greenTrim, 3.08, 1.18, frontZ + 0.05, gp, 0, false);
  box(3.05, 1.05, 0.08, greenTrim, 3.08, 0.62, frontZ + 0.04, gp, 0, false);
  const menuTex = makeNeonSignTex((ctxCanvas, W, Hc) => {
    ctxCanvas.fillStyle = "#4e7c7d";
    ctxCanvas.fillRect(0, 0, W, Hc);
    ctxCanvas.fillStyle = "rgba(255,255,255,0.12)";
    ctxCanvas.beginPath();
    ctxCanvas.moveTo(W * 0.55, 0);
    ctxCanvas.lineTo(W * 0.72, 0);
    ctxCanvas.lineTo(W * 0.44, Hc);
    ctxCanvas.lineTo(W * 0.28, Hc);
    ctxCanvas.fill();
    ctxCanvas.textAlign = "left";
    ctxCanvas.textBaseline = "middle";
    ctxCanvas.lineWidth = 6;
    ctxCanvas.strokeStyle = "#ffffff";
    ctxCanvas.fillStyle = "#c82828";
    ctxCanvas.font = "900 32px Segoe UI";
    const lines = [
      "• SOTO AYAM",
      "• SOTO BABAT",
      "• ANEKA MINUMAN",
      "  SEGAR & HANGAT",
    ];
    lines.forEach((ln, idx) => {
      const ly = Hc * (0.2 + idx * 0.17);
      ctxCanvas.strokeText(ln, 24, ly);
      ctxCanvas.fillText(ln, 24, ly);
    });
    ctxCanvas.fillStyle = "#1f7d3c";
    ctxCanvas.fillRect(0, Hc * 0.82, W, Hc * 0.18);
    ctxCanvas.fillStyle = "#ffe552";
    ctxCanvas.font = "bold 28px Segoe UI";
    ctxCanvas.textAlign = "center";
    ctxCanvas.fillText("S P E S I A L", W / 2, Hc * 0.91);
  }, 420, 260);
  const menuWinMat = new THREE.MeshStandardMaterial({
    map: menuTex,
    emissiveMap: menuTex,
    emissive: new THREE.Color("#ffdf9e"),
    emissiveIntensity: 0,
    roughness: 0.18,
    metalness: 0.18,
  });
  neonMats.push({ mat: menuWinMat, dayI: 0, nightI: 0.85 });
  const rightGlass = new THREE.Mesh(
    new THREE.PlaneGeometry(2.96, 1.72),
    menuWinMat,
  );
  rightGlass.position.set(3.08, 2.11, frontZ + 0.08);
  gp.add(rightGlass);

  for (const s of [-1, 1]) {
    const sw = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.15), wartegWin);
    sw.rotation.y = (s * Math.PI) / 2;
    sw.position.set(s * (p.w / 2 + 0.04), 2.15, -0.4);
    gp.add(sw);
    box(0.08, 1.28, 1.72, greenTrim, s * (p.w / 2 + 0.01), 2.15, -0.4, gp, 0, false);
  }

  const wBulb = new THREE.Mesh(
    new THREE.SphereGeometry(0.11, 8, 6),
    porchBulbMat,
  );
  wBulb.position.set(0.85, 3.55, frontZ + 0.55);
  gp.add(wBulb);
  registerPorchBulb(wBulb);
  const wLight = new THREE.PointLight("#ffd88a", 0, 14, 1.5);
  wLight.position.set(0, 3.1, frontZ + 1.2);
  gp.add(wLight);
  nightLights.push({ light: wLight, maxI: 3.8 });

  addCol(p.x, p.z, p.w + 0.15, p.d + 0.15, 99);
  reserve(
    p.x - p.w / 2 - 2.0,
    p.z - p.d / 2 - 2.0,
    p.x + p.w / 2 + 2.0,
    38.2,
  );
  p._view = { x: p.x, z: 41.2, lookX: p.x, lookZ: p.z, pitch: 0.0 };
}

export function buildMinimarket(ctx: TownContext, p: Place): void {
  const {
    root,
    texMat,
    glossMat,
    box,
    cyl,
    sign,
    addLocalCol,
    addLocalSurface,
    reserve,
    winMat,
    nightLights,
    makeNeonSignTex,
  } = ctx;

  const ry = p.face !== undefined ? p.face : Math.PI;
  p._ry = ry;
  p._wx = p.w;
  p._wz = p.d;
  const gp = new THREE.Group();
  gp.position.set(p.x, 0, p.z);
  gp.rotation.y = ry;
  root.add(gp);

  const whiteWall = texMat("#f6f7f9", "stucco", 2, 1, 0.84, 0.02);
  const graySide = texMat("#7e828a", "stucco", 2, 1, 0.88, 0.02);
  const redBrand = glossMat("#d61f26", 0.28, 0.18);
  const zincCorrug = texMat("#cfd4dc", "zinc", 6, 2, 0.42, 0.46);
  const patioTile = texMat("#3e424c", "paving", 4, 4, 0.82, 0.06);
  const apronPave = texMat("#c8c4b8", "paving", 6, 3, 0.86, 0.02);
  const miniWin = winMat();

  box(14.0, 0.06, 13.0, apronPave, 0, 0.03, 1.2, gp, 0, false);
  addLocalSurface(p.x, p.z, ry, 0, 1.2, 14.0, 13.0, 0.06);
  box(5.0, 0.22, 6.4, patioTile, -3.7, 0.11, 1.0, gp, 0, false);
  box(5.2, 0.16, 6.6, "#d8dadf", -3.7, 0.08, 1.0, gp, 0, false);
  addLocalSurface(p.x, p.z, ry, -3.7, 1.0, 5.0, 6.4, 0.22);

  const H = 4.25;
  box(7.6, H, 7.8, whiteWall, 2.6, H / 2, -0.3, gp);
  box(0.28, H + 0.15, 8.2, graySide, 6.45, (H + 0.15) / 2, -0.3, gp, 0, false);
  box(7.4, 0.86, 0.34, redBrand, 2.5, H + 0.46, 3.55, gp);
  sign(
    "MINIMARKET 24 JAM",
    "#d61f26",
    "#ffffff",
    6.8,
    0.72,
    2.5,
    H + 0.46,
    3.74,
    0,
    gp,
  );
  box(8.0, 0.78, 1.45, zincCorrug, 2.7, 3.42, 4.1, gp);
  box(7.9, 0.1, 1.4, "#e6e8ec", 2.7, 3.02, 4.1, gp, 0, false);

  box(1.95, 2.58, 0.18, redBrand, 0.55, 1.4, 3.6, gp, 0, false);
  const mDoor = new THREE.Mesh(new THREE.PlaneGeometry(1.48, 2.38), miniWin);
  mDoor.position.set(0.55, 1.32, 3.7);
  gp.add(mDoor);
  box(0.06, 2.38, 0.04, "#e6e8ec", 0.55, 1.32, 3.72, gp, 0, false);
  box(2.3, 0.14, 0.95, "#d6d4cc", 0.55, 0.07, 4.15, gp, 0, false);
  addLocalSurface(p.x, p.z, ry, 0.55, 4.15, 2.3, 0.95, 0.14);
  for (const wx of [2.95, 4.95]) {
    box(1.75, 2.52, 0.12, "#dfe3ea", wx, 1.56, 3.6, gp, 0, false);
    const pw = new THREE.Mesh(new THREE.PlaneGeometry(1.56, 2.32), miniWin);
    pw.position.set(wx, 1.56, 3.67);
    gp.add(pw);
  }
  const sideGlass = new THREE.Mesh(
    new THREE.PlaneGeometry(3.8, 2.45),
    miniWin,
  );
  sideGlass.rotation.y = -Math.PI / 2;
  sideGlass.position.set(-1.22, 1.65, 1.3);
  gp.add(sideGlass);

  box(3.3, 0.52, 3.2, whiteWall, -1.75, 3.92, 2.45, gp);
  box(3.36, 0.88, 3.26, redBrand, -1.75, 3.24, 2.45, gp);
  box(3.3, 0.46, 3.2, whiteWall, -1.75, 2.58, 2.45, gp);
  sign("24 JAM", "#d61f26", "#ffffff", 2.2, 0.62, -2.15, 3.24, 4.1, 0, gp);
  sign(
    "OPEN 24H",
    "#d61f26",
    "#ffffff",
    2.8,
    0.65,
    -3.45,
    3.24,
    2.45,
    -Math.PI / 2,
    gp,
  );

  const archSegs = 8;
  for (let i = 0; i < archSegs; i++) {
    const a0 = -Math.PI * 0.44 + (i / archSegs) * Math.PI * 0.88;
    const a1 = -Math.PI * 0.44 + ((i + 1) / archSegs) * Math.PI * 0.88;
    const r = 2.65;
    const z0 = 0.8 + Math.sin(a0) * r;
    const y0 = 2.15 + Math.cos(a0) * 1.45;
    const z1 = 0.8 + Math.sin(a1) * r;
    const y1 = 2.15 + Math.cos(a1) * 1.45;
    const slen = Math.hypot(z1 - z0, y1 - y0) + 0.06;
    const seg = box(
      4.9,
      0.1,
      slen,
      zincCorrug,
      -3.7,
      (y0 + y1) / 2,
      (z0 + z1) / 2,
      gp,
      0,
      false,
    );
    seg.rotation.x = -Math.atan2(y1 - y0, z1 - z0);
  }
  box(0.14, 0.18, 6.4, redBrand, -6.12, 2.75, 1.0, gp, 0, false);
  box(0.1, 0.08, 6.2, redBrand, -6.12, 1.15, 1.0, gp, 0, false);
  for (const pz of [-2.0, 0.0, 2.0, 4.0]) {
    box(0.12, 2.8, 0.12, redBrand, -6.12, 1.45, pz, gp);
    addLocalCol(p.x, p.z, ry, -6.12, pz, 0.25, 0.25, 2.9);
  }
  addLocalCol(p.x, p.z, ry, -6.12, 1.0, 0.22, 6.2, 1.25);

  const promoTex = makeNeonSignTex((ctxCanvas, W, Hc) => {
    ctxCanvas.fillStyle = "#ffe63b";
    ctxCanvas.fillRect(0, 0, W, Hc);
    ctxCanvas.strokeStyle = "#d61f26";
    ctxCanvas.lineWidth = 10;
    ctxCanvas.strokeRect(5, 5, W - 10, Hc - 10);
    ctxCanvas.fillStyle = "#d61f26";
    ctxCanvas.font = "900 42px Segoe UI";
    ctxCanvas.textAlign = "center";
    ctxCanvas.fillText("PROMO HEMAT • SUSU MURAH!!", W / 2, 46);
    const cols = ["#2563eb", "#16a34a", "#dc2626", "#f59e0b", "#0891b2"];
    for (let i = 0; i < 5; i++) {
      ctxCanvas.fillStyle = cols[i];
      ctxCanvas.fillRect(28 + i * 94, 62, 72, 68);
      ctxCanvas.fillStyle = "#dc2626";
      ctxCanvas.fillRect(24 + i * 94, 134, 80, 28);
      ctxCanvas.fillStyle = "#ffffff";
      ctxCanvas.font = "bold 18px Segoe UI";
      ctxCanvas.fillText("Rp19.900", 64 + i * 94, 154);
    }
  }, 512, 176);
  const promoMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(5.6, 0.92),
    new THREE.MeshStandardMaterial({
      map: promoTex,
      roughness: 0.55,
      side: THREE.DoubleSide,
    }),
  );
  promoMesh.rotation.y = -Math.PI / 2;
  promoMesh.position.set(-6.18, 2.15, 1.0);
  gp.add(promoMesh);

  for (const tz of [-0.4, 2.1]) {
    box(1.35, 0.08, 1.15, "#4c3424", -3.7, 0.96, tz, gp, 0, false);
    cyl(0.06, 0.08, 0.72, "#222630", -3.7, 0.58, tz, 6, gp, false);
    for (const sx of [-0.75, 0.75]) {
      box(0.45, 0.48, 0.45, "#6b472d", -3.7 + sx, 0.46, tz, gp, 0, false);
      box(
        0.08,
        0.52,
        0.45,
        "#593a24",
        -3.7 + sx * 1.25,
        0.84,
        tz,
        gp,
        0,
        false,
      );
    }
    addLocalCol(p.x, p.z, ry, -3.7, tz, 1.6, 1.2, 1.0);
  }
  box(3.4, 0.42, 0.85, "#cfd2d8", -3.6, 0.21, 4.35, gp, 0, false);
  for (let gx = -5.0; gx <= -2.2; gx += 0.35) {
    box(0.14, 0.65, 0.14, "#4d8c32", gx, 0.65, 4.35, gp, (gx * 2) % 1, false);
  }
  addLocalCol(p.x, p.z, ry, -3.6, 4.35, 3.5, 0.92, 0.8);

  const mLight = new THREE.PointLight("#fff6e0", 0, 16, 1.5);
  mLight.position.set(-2.0, 2.9, 2.2);
  gp.add(mLight);
  nightLights.push({ light: mLight, maxI: 4.0 });

  addLocalCol(p.x, p.z, ry, 2.6, -0.3, 7.8, 8.0, 99);
  reserve(
    p.x - p.w / 2 - 2.0,
    6.8,
    p.x + p.w / 2 + 2.0,
    p.z + p.d / 2 + 2.0,
  );
  p._view = { x: p.x + 2, z: 4.0, lookX: p.x, lookZ: p.z, pitch: 0.02 };
}

export function buildBank(ctx: TownContext, p: Place): void {
  const {
    root,
    texMat,
    glossMat,
    box,
    cyl,
    sign,
    addCol,
    addSurface,
    reserve,
    winMat,
    nightLights,
    makeNeonMat,
    makeNeonSignTex,
  } = ctx;

  p._wx = p.w;
  p._wz = p.d;
  const gp = new THREE.Group();
  gp.position.set(p.x, 0, p.z);
  root.add(gp);

  const marbleMat = texMat("#f3f4f6", "stucco", 2, 2, 0.78, 0.04);
  const marbleTrim = glossMat("#e4e7ec", 0.36, 0.08);
  const darkMullion = glossMat("#1c222e", 0.34, 0.45);
  const goldCoin = glossMat("#d8b25a", 0.24, 0.78);
  const woodDoor = texMat("#6a3a1e", "wood", 1, 2, 0.65, 0.06);
  const bankGlass = winMat();

  box(
    12.2,
    0.06,
    9.5,
    texMat("#cfd2d6", "paving", 6, 4, 0.85),
    0,
    0.03,
    3.2,
    gp,
    0,
    false,
  );
  addSurface(p.x, p.z + 3.2, 12.2, 9.5, 0.06);
  box(p.w, 0.76, p.d, marbleMat, 0, 0.38, -0.4, gp);
  addSurface(p.x, p.z - 0.4, p.w, p.d, 0.76);
  for (let st = 0; st < 4; st++) {
    const sy = 0.16 * (4 - st);
    const sz = 4.95 + st * 0.42;
    const sw = p.w - 0.4 + st * 0.35;
    box(sw, sy, 0.46, marbleTrim, 0, sy / 2, sz, gp, 0, false);
    addSurface(p.x, p.z + sz, sw, 0.5, sy);
  }

  const coreW = 9.4;
  const coreH = 6.2;
  const coreD = 7.4;
  const coreZ = -1.6;
  box(coreW, coreH, coreD, "#202838", 0, 0.76 + coreH / 2, coreZ, gp);
  for (const [fx, fy, fz, fw, fh, ry] of [
    [0, 3.86, coreZ + coreD / 2 + 0.04, coreW - 0.2, coreH - 0.25, 0],
    [-coreW / 2 - 0.04, 3.86, coreZ, coreD - 0.2, coreH - 0.25, -Math.PI / 2],
    [coreW / 2 + 0.04, 3.86, coreZ, coreD - 0.2, coreH - 0.25, Math.PI / 2],
  ] as const) {
    const pane = new THREE.Mesh(new THREE.PlaneGeometry(fw, fh), bankGlass);
    pane.position.set(fx, fy, fz);
    pane.rotation.y = ry;
    gp.add(pane);
  }
  box(coreW + 0.18, 0.24, coreD + 0.18, marbleTrim, 0, 3.92, coreZ, gp, 0, false);
  for (let mx = -4.2; mx <= 4.3; mx += 1.4) {
    box(
      0.08,
      coreH,
      0.1,
      darkMullion,
      mx,
      3.86,
      coreZ + coreD / 2 + 0.05,
      gp,
      0,
      false,
    );
  }
  for (let mz = coreZ - 3.2; mz <= coreZ + 3.3; mz += 1.6) {
    for (const s of [-1, 1])
      box(
        0.1,
        coreH,
        0.08,
        darkMullion,
        s * (coreW / 2 + 0.05),
        3.86,
        mz,
        gp,
        0,
        false,
      );
  }
  box(
    3.0,
    3.2,
    0.36,
    marbleMat,
    0,
    2.36,
    coreZ + coreD / 2 + 0.14,
    gp,
    0,
    false,
  );
  box(
    2.15,
    2.55,
    0.14,
    woodDoor,
    0,
    2.04,
    coreZ + coreD / 2 + 0.3,
    gp,
    0,
    false,
  );
  const bDoorGlass = new THREE.Mesh(
    new THREE.PlaneGeometry(1.82, 2.25),
    bankGlass,
  );
  bDoorGlass.position.set(0, 2.04, coreZ + coreD / 2 + 0.39);
  gp.add(bDoorGlass);
  box(
    0.08,
    2.25,
    0.06,
    woodDoor,
    0,
    2.04,
    coreZ + coreD / 2 + 0.4,
    gp,
    0,
    false,
  );

  const colH = 6.25;
  const colZ = 4.25;
  for (const cx of [-4.6, -1.65, 1.65, 4.6]) {
    box(1.05, 0.26, 1.05, marbleTrim, cx, 0.89, colZ, gp);
    cyl(0.42, 0.48, 0.22, marbleMat, cx, 1.12, colZ, 14, gp, false);
    cyl(
      0.32,
      0.38,
      colH - 0.65,
      marbleMat,
      cx,
      1.2 + (colH - 0.65) / 2,
      colZ,
      16,
      gp,
    );
    cyl(0.46, 0.34, 0.24, marbleTrim, cx, 0.76 + colH - 0.24, colZ, 14, gp, false);
    box(0.98, 0.2, 0.98, marbleMat, cx, 0.76 + colH - 0.04, colZ, gp, 0, false);
    addCol(p.x + cx, p.z + colZ, 0.95, 0.95, 99);
  }

  const entY = 0.76 + colH + 0.38;
  box(p.w + 0.7, 0.72, p.d + 0.8, marbleMat, 0, entY, -0.1, gp);
  box(p.w + 1.1, 0.24, p.d + 1.2, marbleTrim, 0, entY + 0.42, -0.1, gp, 0, false);

  const pedW = p.w + 0.6;
  const pedH = 3.15;
  const pedD = p.d + 0.7;
  const pedShape = new THREE.Shape();
  pedShape.moveTo(-pedW / 2, 0);
  pedShape.lineTo(pedW / 2, 0);
  pedShape.lineTo(0, pedH);
  pedShape.closePath();
  const pedGeo = new THREE.ExtrudeGeometry(pedShape, {
    depth: pedD,
    bevelEnabled: false,
  });
  pedGeo.translate(0, 0, -pedD / 2);
  const pedMesh = new THREE.Mesh(pedGeo, marbleMat);
  pedMesh.position.set(0, entY + 0.5, -0.1);
  pedMesh.castShadow = true;
  pedMesh.receiveShadow = true;
  gp.add(pedMesh);
  const slopeL = Math.hypot(pedW / 2 + 0.45, pedH + 0.15);
  const slopeAng = Math.atan2(pedH, pedW / 2);
  for (const s of [-1, 1]) {
    const eaves = box(
      slopeL,
      0.26,
      pedD + 0.6,
      marbleTrim,
      s * (pedW / 4 + 0.08),
      entY + 0.58 + pedH / 2,
      -0.1,
      gp,
    );
    eaves.rotation.z = -s * slopeAng;
  }
  const bankSignTex = makeNeonSignTex((ctxCanvas, W, Hc) => {
    ctxCanvas.clearRect(0, 0, W, Hc);
    ctxCanvas.shadowColor = "rgba(0,0,0,0.45)";
    ctxCanvas.shadowBlur = 10;
    ctxCanvas.shadowOffsetY = 5;
    ctxCanvas.fillStyle = "#1f2532";
    ctxCanvas.font = "900 112px Georgia";
    ctxCanvas.textAlign = "center";
    ctxCanvas.textBaseline = "middle";
    ctxCanvas.fillText("BANK", W / 2, Hc / 2 + 6);
  }, 512, 160);
  const bankSignMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(4.6, 1.38),
    new THREE.MeshStandardMaterial({
      map: bankSignTex,
      transparent: true,
      roughness: 0.35,
      metalness: 0.45,
    }),
  );
  bankSignMesh.position.set(0, entY + 1.48, -0.1 + pedD / 2 + 0.04);
  gp.add(bankSignMesh);
  const coin = cyl(
    0.56,
    0.56,
    0.12,
    goldCoin,
    0,
    entY + 2.55,
    -0.1 + pedD / 2 + 0.05,
    18,
    gp,
    false,
  );
  coin.rotation.x = Math.PI / 2;

  const atmX = 6.65;
  const atmZ = 0.85;
  box(1.9, 0.1, 1.8, marbleTrim, atmX, 0.05, atmZ, gp, 0, false);
  addSurface(p.x + atmX, p.z + atmZ, 1.9, 1.8, 0.1);
  box(1.38, 2.4, 1.05, "#2452a4", atmX, 1.3, atmZ, gp);
  box(1.52, 0.16, 1.24, marbleMat, atmX, 2.55, atmZ, gp, 0, false);
  box(
    0.84,
    0.62,
    0.08,
    makeNeonMat("#68e4ff", 0.2, 1.4),
    atmX,
    1.52,
    atmZ + 0.54,
    gp,
    0,
    false,
  );
  box(0.76, 0.18, 0.14, "#cfd6e2", atmX, 1.02, atmZ + 0.55, gp, 0, false);
  sign(
    "ATM 24H",
    "#ffd23f",
    "#1c2432",
    1.22,
    0.34,
    atmX,
    2.22,
    atmZ + 0.55,
    0,
    gp,
  );
  addCol(p.x + atmX, p.z + atmZ, 1.45, 1.15, 99);

  const bLight = new THREE.PointLight("#fff3d4", 0, 18, 1.5);
  bLight.position.set(0, 6.2, 3.8);
  gp.add(bLight);
  nightLights.push({ light: bLight, maxI: 4.5 });

  addCol(p.x, p.z + coreZ, coreW + 0.2, coreD + 0.2, 99);
  reserve(
    p.x - p.w / 2 - 1.4,
    p.z - p.d / 2 - 1.5,
    p.x + p.w / 2 + 2.4,
    -7.0,
  );
  p._view = { x: p.x, z: -3.8, lookX: p.x, lookZ: p.z, pitch: 0.08 };
}

export function buildPos(ctx: TownContext, p: Place): void {
  const {
    root,
    texMat,
    glossMat,
    box,
    cyl,
    hipRoof,
    addCol,
    addSurface,
    reserve,
    winMat,
    nightLights,
    makeNeonMat,
    makeNeonSignTex,
  } = ctx;

  p._wx = p.w;
  p._wz = p.d;
  const gp = new THREE.Group();
  gp.position.set(p.x, 0, p.z);
  root.add(gp);

  const posOrange = texMat("#f25c19", "stucco", 2, 2, 0.8, 0.04);
  const posWhite = texMat("#f6f7fa", "stucco", 2, 2, 0.84, 0.02);
  const blackStone = texMat("#1d2028", "stone", 2, 3, 0.65, 0.14);
  const darkFrame = glossMat("#22242c", 0.38, 0.32);
  const tileApron = texMat("#d6d4ce", "paving", 6, 4, 0.86, 0.02);
  const posWin = winMat();

  box(11.6, 0.06, 12.0, tileApron, 0, 0.03, 2.2, gp, 0, false);
  addSurface(p.x, p.z + 2.2, 11.6, 12.0, 0.06);
  box(4.6, 0.32, 1.35, posWhite, -0.35, 0.16, 4.1, gp, 0, false);
  box(4.8, 0.16, 0.55, "#e2e4ea", -0.35, 0.08, 4.9, gp, 0, false);
  addSurface(p.x - 0.35, p.z + 4.1, 4.6, 1.35, 0.32);
  addSurface(p.x - 0.35, p.z + 4.9, 4.8, 0.55, 0.16);

  const H = 6.9;
  box(p.w, H, p.d, posOrange, 0, H / 2, -0.4, gp);
  box(3.5, 1.35, 3.6, posOrange, 3.5, H + 0.65, 2.2, gp);
  const pRoof = new THREE.Group();
  pRoof.position.set(-1.6, 0, -0.8);
  gp.add(pRoof);
  hipRoof(7.4, 8.2, 2.2, "#7d4434", H - 0.05, pRoof, 0.4);
  box(4.2, H - 0.3, 0.2, posWhite, -0.35, H / 2, 4.05, gp, 0, false);
  box(1.95, 6.1, 0.24, blackStone, -3.75, 3.05, 4.06, gp, 0, false);
  box(2.05, 6.1, 0.24, blackStone, 3.85, 3.05, 4.06, gp, 0, false);
  box(2.15, 0.1, 0.36, posWhite, -3.75, 3.25, 4.12, gp, 0, false);
  box(2.25, 0.1, 0.36, posWhite, 3.85, 3.25, 4.12, gp, 0, false);

  const addPosWin = (wx: number, wy: number, ww: number, wh: number) => {
    box(ww + 0.16, wh + 0.16, 0.12, darkFrame, wx, wy, 4.14, gp, 0, false);
    const pn = new THREE.Mesh(new THREE.PlaneGeometry(ww, wh), posWin);
    pn.position.set(wx, wy, 4.21);
    gp.add(pn);
  };
  addPosWin(-3.75, 4.85, 1.45, 2.55);
  addPosWin(-3.75, 2.55, 1.35, 0.65);
  addPosWin(-1.65, 5.15, 0.62, 1.55);
  addPosWin(1.05, 5.15, 0.62, 1.55);
  addPosWin(3.85, 4.85, 1.55, 2.35);
  addPosWin(3.85, 1.65, 1.55, 2.45);
  box(1.95, 2.55, 0.16, posOrange, 0.45, 1.58, 4.12, gp, 0, false);
  const pDoor = new THREE.Mesh(new THREE.PlaneGeometry(1.55, 2.32), posWin);
  pDoor.position.set(0.45, 1.48, 4.21);
  gp.add(pDoor);
  box(0.06, 2.32, 0.05, darkFrame, 0.45, 1.48, 4.23, gp, 0, false);
  addPosWin(-1.55, 1.55, 0.44, 1.85);
  addPosWin(-0.92, 1.55, 0.44, 1.85);

  box(5.6, 1.55, 1.35, posOrange, -0.15, 3.65, 4.55, gp);
  box(5.7, 0.12, 1.45, posWhite, -0.15, 2.86, 4.55, gp, 0, false);
  const posSignTex = makeNeonSignTex((ctxCanvas, W, Hc) => {
    ctxCanvas.fillStyle = "#f25c19";
    ctxCanvas.fillRect(0, 0, W, Hc);
    ctxCanvas.fillStyle = "#14161c";
    ctxCanvas.beginPath();
    ctxCanvas.roundRect(10, 10, W - 20, Hc - 20, [10, 68, 68, 10]);
    ctxCanvas.fill();
    ctxCanvas.fillStyle = "#f25c19";
    ctxCanvas.font = "900 54px Segoe UI";
    ctxCanvas.textAlign = "left";
    ctxCanvas.textBaseline = "middle";
    ctxCanvas.fillText("POS INDONESIA", 38, Hc / 2 + 4);
    const cx = W - 92;
    const cy = Hc / 2;
    ctxCanvas.strokeStyle = "#f25c19";
    ctxCanvas.lineWidth = 5;
    ctxCanvas.beginPath();
    ctxCanvas.arc(cx, cy, 34, 0, 7);
    ctxCanvas.stroke();
    ctxCanvas.beginPath();
    ctxCanvas.moveTo(cx - 46, cy - 8);
    ctxCanvas.lineTo(cx + 38, cy - 8);
    ctxCanvas.lineTo(cx + 8, cy + 20);
    ctxCanvas.stroke();
    ctxCanvas.fillStyle = "#f25c19";
    ctxCanvas.beginPath();
    ctxCanvas.moveTo(cx - 52, cy - 12);
    ctxCanvas.lineTo(cx + 28, cy - 12);
    ctxCanvas.lineTo(cx + 4, cy + 8);
    ctxCanvas.closePath();
    ctxCanvas.fill();
  }, 640, 148);
  const posSignMat = makeNeonMat("#ffffff", 0.0, 1.15, posSignTex);
  const posSignMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(5.35, 1.18),
    posSignMat,
  );
  posSignMesh.position.set(-0.15, 3.82, 5.25);
  gp.add(posSignMesh);

  const fz = 6.45;
  for (const [fx, fw] of [
    [-3.8, 3.0],
    [3.1, 2.4],
  ] as const) {
    box(fw, 0.06, 0.06, darkFrame, fx, 1.18, fz, gp, 0, false);
    box(fw, 0.06, 0.06, darkFrame, fx, 0.2, fz, gp, 0, false);
    const nb = Math.max(6, Math.round(fw / 0.24));
    for (let b = 0; b <= nb; b++) {
      cyl(
        0.018,
        0.018,
        1.18,
        darkFrame,
        fx - fw / 2 + b * (fw / nb),
        0.6,
        fz,
        5,
        gp,
        false,
      );
    }
    addCol(p.x + fx, p.z + fz, fw + 0.1, 0.22, 1.3);
  }
  cyl(0.12, 0.14, 0.9, "#222630", -2.0, 0.45, fz + 0.55, 8, gp);
  box(0.56, 0.78, 0.46, "#f25c19", -2.0, 1.18, fz + 0.55, gp);
  addCol(p.x - 2.0, p.z + fz + 0.55, 0.6, 0.5, 99);

  const pLight = new THREE.PointLight("#ffdfaa", 0, 16, 1.5);
  pLight.position.set(-0.15, 2.7, 4.9);
  gp.add(pLight);
  nightLights.push({ light: pLight, maxI: 4.0 });

  addCol(p.x, p.z - 0.4, p.w + 0.15, p.d + 0.15, 99);
  reserve(
    p.x - p.w / 2 - 1.4,
    p.z - p.d / 2 - 1.5,
    p.x + p.w / 2 + 1.4,
    -7.0,
  );
  p._view = { x: p.x, z: -3.5, lookX: p.x, lookZ: p.z, pitch: 0.05 };
}

export function buildBengkel(ctx: TownContext, p: Place): void {
  const {
    root,
    texMat,
    glossMat,
    box,
    cyl,
    sign,
    addCol,
    addSurface,
    reserve,
    nightLights,
    makeNeonMat,
    makeNeonSignTex,
  } = ctx;

  p._wx = p.w;
  p._wz = p.d;
  const gp = new THREE.Group();
  gp.position.set(p.x, 0, p.z);
  root.add(gp);

  const yellowMain = glossMat("#f2c418", 0.34, 0.18);
  const matteBlack = glossMat("#191b22", 0.44, 0.22);
  const whiteClean = texMat("#f4f5f7", "stucco", 2, 1, 0.84, 0.02);
  const shopTile = texMat("#dcdde0", "paving", 5, 5, 0.8, 0.06);
  const apronPave = texMat("#cfd2d6", "paving", 6, 4, 0.86, 0.02);

  box(10.6, 0.06, 6.2, apronPave, 0, 0.03, 3.8, gp, 0, false);
  addSurface(p.x, p.z + 3.8, 10.6, 6.2, 0.06);
  box(p.w, 0.14, 8.4, shopTile, 0, 0.07, -1.0, gp, 0, false);
  addSurface(p.x, p.z - 1.0, p.w, 8.4, 0.14);

  const H = 3.85;
  box(p.w, H, 0.36, whiteClean, 0, H / 2, -5.05, gp);
  box(p.w - 0.4, 1.9, 0.08, yellowMain, 0, 2.75, -4.84, gp, 0, false);
  for (const s of [-1, 1]) {
    box(0.36, H, 8.4, whiteClean, s * (p.w / 2 - 0.18), H / 2, -1.0, gp);
    box(
      0.08,
      1.9,
      8.0,
      yellowMain,
      s * (p.w / 2 - 0.38),
      2.75,
      -1.0,
      gp,
      0,
      false,
    );
    addCol(p.x + s * (p.w / 2 - 0.18), p.z - 1.0, 0.42, 8.5, 99);
  }
  addCol(p.x, p.z - 5.05, p.w + 0.1, 0.45, 99);
  box(p.w + 0.3, 0.28, 8.6, whiteClean, 0, H + 0.1, -1.0, gp);
  for (const lx of [-2.0, 2.0]) {
    box(
      0.32,
      0.06,
      5.4,
      makeNeonMat("#ffffff", 0.4, 1.6),
      lx,
      H - 0.05,
      -0.8,
      gp,
      0,
      false,
    );
  }

  box(5.5, 1.75, 0.34, matteBlack, 2.05, H + 0.92, 3.15, gp);
  sign(
    "SERVICE • TUNE UP • GANTI OLI",
    "#191b22",
    "#ffffff",
    5.1,
    0.48,
    2.05,
    H + 0.35,
    3.34,
    0,
    gp,
  );
  box(4.2, 1.95, 0.56, yellowMain, -2.65, H + 0.98, 3.36, gp);
  for (let rx = -4.6; rx <= -0.7; rx += 0.22) {
    box(0.07, 1.96, 0.08, "#d4a60a", rx, H + 0.98, 3.66, gp, 0, false);
  }
  const bSignTex = makeNeonSignTex((ctxCanvas, W, Hc) => {
    ctxCanvas.clearRect(0, 0, W, Hc);
    ctxCanvas.fillStyle = "#14161c";
    ctxCanvas.font = "900 66px Segoe UI";
    ctxCanvas.textAlign = "center";
    ctxCanvas.textBaseline = "middle";
    ctxCanvas.fillText("BENGKEL", W / 2, Hc * 0.36);
    ctxCanvas.font = "900 56px Segoe UI";
    ctxCanvas.fillText("MOTOR", W / 2, Hc * 0.72);
  }, 420, 200);
  const bSign = new THREE.Mesh(
    new THREE.PlaneGeometry(3.8, 1.65),
    new THREE.MeshBasicMaterial({ map: bSignTex, transparent: true }),
  );
  bSign.position.set(-2.65, H + 0.98, 3.72);
  gp.add(bSign);

  box(2.35, 1.05, 0.85, matteBlack, -3.1, 0.66, 0.8, gp);
  for (let sy = 0.28; sy <= 0.96; sy += 0.16) {
    box(2.38, 0.05, 0.04, yellowMain, -3.1, sy, 1.24, gp, 0, false);
  }
  addCol(p.x - 3.1, p.z + 0.8, 2.45, 0.95, 1.2);
  box(1.5, 1.25, 0.65, "#d62828", 2.8, 0.76, -4.3, gp);
  box(1.1, 0.22, 2.35, "#d62828", 1.6, 0.25, -2.0, gp, 0, false);
  addCol(p.x + 2.8, p.z - 4.3, 1.6, 0.75, 1.4);

  for (const s of [-1, 1]) {
    const wx = s * (p.w / 2 - 0.1);
    box(0.24, 1.85, 3.0, matteBlack, wx, 0.95, 4.7, gp);
    box(0.3, 0.12, 3.08, whiteClean, wx, 1.92, 4.7, gp, 0, false);
    addCol(p.x + wx, p.z + 4.7, 0.34, 3.1, 2.0);
  }
  for (let t = 0; t < 3; t++)
    cyl(0.32, 0.32, 0.2, "#22202a", -3.8, 0.12 + t * 0.2, 4.9, 12, gp);
  addCol(p.x - 3.8, p.z + 4.9, 0.72, 0.72, 0.85);

  const ox = p.w / 2 + 2.4;
  box(3.4, 0.45, 0.65, "#7a5232", ox, 0.45, 1.4, gp);
  for (const sx of [-1.4, 1.4])
    cyl(0.07, 0.07, 2.5, "#5b5f6b", ox + sx, 1.25, 1.1, 6, gp);
  box(3.8, 0.12, 1.8, "#2f8f5b", ox, 2.55, 1.4, gp);
  sign("PANGKALAN OJEK", "#2f8f5b", "#ffffff", 3.4, 0.46, ox, 2.85, 2.32, 0, gp);
  addCol(p.x + ox, p.z + 1.4, 3.6, 1.8, 2.8);

  const bgLight = new THREE.PointLight("#fff8dc", 0, 16, 1.5);
  bgLight.position.set(0, 3.3, 0.2);
  gp.add(bgLight);
  nightLights.push({ light: bgLight, maxI: 4.5 });

  reserve(p.x - p.w / 2 - 1.5, p.z - p.d / 2 - 1.5, p.x + p.w / 2 + 4.8, -7.0);
  p._view = { x: p.x + 1.2, z: -3.5, lookX: p.x, lookZ: p.z, pitch: 0.04 };
}

export function buildPasar(ctx: TownContext, p: Place): void {
  const {
    root,
    texMat,
    glossMat,
    box,
    cyl,
    sph,
    sign,
    addCol,
    addSurface,
    reserve,
    nightLights,
  } = ctx;

  p._wx = p.w;
  p._wz = p.d;
  const gp = new THREE.Group();
  gp.position.set(p.x, 0, p.z);
  root.add(gp);

  const cobbleDark = texMat("#4a4e56", "paving", 12, 10, 0.88, 0.04);
  const grassStrip = texMat("#4e8236", "grass", 6, 2, 0.92);
  const whiteSteel = glossMat("#f4f5f8", 0.34, 0.24);
  const zincRoof = texMat("#c8cfd8", "zinc", 8, 2, 0.44, 0.45);
  const stallWood = texMat("#8a5a3a", "wood", 2, 1, 0.82);
  const cageMat = glossMat("#4e6e44", 0.48, 0.28);

  box(p.w, 0.1, p.d, cobbleDark, 0, 0.05, 0, gp, 0, false);
  box(6.2, 0.08, 12.0, cobbleDark, -p.w / 2 - 2.8, 0.04, 0, gp, 0, false);
  addSurface(p.x, p.z, p.w, p.d, 0.1);
  addSurface(p.x - p.w / 2 - 2.8, p.z, 6.2, 12.0, 0.08);
  for (const gz of [-3.6, 3.6]) {
    box(p.w - 4.5, 0.12, 2.2, grassStrip, 0, 0.06, gz, gp, 0, false);
  }

  const addTrussGallery = (gz: number, galW: number, galD: number) => {
    const gg = new THREE.Group();
    gg.position.set(0, 0, gz);
    gp.add(gg);
    box(galW + 0.6, 0.14, galD + 0.6, "#d6d8de", 0, 0.07, 0, gg, 0, false);
    box(galW, 0.16, galD, cobbleDark, 0, 0.08, 0, gg, 0, false);
    addSurface(p.x, p.z + gz, galW + 0.6, galD + 0.6, 0.16);
    const colStep = 4.5;
    const nBays = Math.round(galW / colStep);
    const startX = -galW / 2;
    const eaveY = 3.55;
    const ridgeY = 4.95;
    for (let i = 0; i <= nBays; i++) {
      const cx = startX + i * (galW / nBays);
      for (const sz of [-galD / 2 + 0.25, galD / 2 - 0.25]) {
        box(0.46, 0.65, 0.46, "#e8eaef", cx, 0.42, sz, gg);
        box(
          0.28,
          eaveY - 0.4,
          0.28,
          whiteSteel,
          cx,
          0.4 + (eaveY - 0.4) / 2,
          sz,
          gg,
        );
        addCol(p.x + cx, p.z + gz + sz, 0.5, 0.5, 99);
      }
      box(0.18, 0.2, galD, whiteSteel, cx, eaveY, 0, gg, 0, false);
      box(
        0.14,
        ridgeY - eaveY,
        0.16,
        whiteSteel,
        cx,
        (eaveY + ridgeY) / 2,
        0,
        gg,
        0,
        false,
      );
      const rLen = Math.hypot(galD / 2 + 0.65, ridgeY - eaveY);
      const rAng = Math.atan2(ridgeY - eaveY, galD / 2);
      for (const s of [-1, 1]) {
        const raf = box(
          0.14,
          0.16,
          rLen,
          whiteSteel,
          cx,
          (eaveY + ridgeY) / 2,
          s * (galD / 4 + 0.15),
          gg,
          0,
          false,
        );
        raf.rotation.x = s * rAng;
      }
    }
    for (const sz of [-galD / 2 + 0.25, galD / 2 - 0.25]) {
      box(galW + 0.4, 0.2, 0.18, whiteSteel, 0, eaveY, sz, gg, 0, false);
    }
    const halfSlope = Math.hypot(galD / 2 + 0.85, ridgeY - eaveY);
    const roofAng = Math.atan2(ridgeY - eaveY, galD / 2);
    for (const s of [-1, 1]) {
      const sheet = box(
        galW + 1.0,
        0.09,
        halfSlope,
        zincRoof,
        0,
        (eaveY + ridgeY) / 2 + 0.1,
        s * (galD / 4 + 0.18),
        gg,
      );
      sheet.rotation.x = s * roofAng;
    }
    const produceCols = ["#e2413a", "#f4b942", "#5fa84a", "#ff9f43", "#c77dff"];
    for (let b = 0; b < nBays; b++) {
      const bx = startX + (b + 0.5) * (galW / nBays);
      box(3.2, 0.82, 1.5, stallWood, bx, 0.55, 0, gg);
      for (let k = 0; k < 5; k++) {
        sph(0.2, produceCols[(k + b) % 5], bx - 1.1 + k * 0.55, 1.08, 0, gg);
      }
      addCol(p.x + bx, p.z + gz, 3.3, 1.6, 1.3);
      for (const hx of [-1.05, 0, 1.05]) {
        box(0.56, 0.56, 0.56, cageMat, bx + hx, 2.75, galD / 2 - 0.45, gg, 0, false);
        box(
          0.56,
          0.56,
          0.56,
          cageMat,
          bx + hx,
          2.75,
          -galD / 2 + 0.45,
          gg,
          0,
          false,
        );
      }
    }
  };
  addTrussGallery(-9.2, 26.5, 6.2);
  addTrussGallery(9.2, 26.5, 6.2);

  for (let cx = -11.5; cx <= 2.5; cx += 3.5) {
    cyl(0.24, 0.44, 0.65, "#e8eaef", cx, 0.4, 0, 4, gp);
    box(0.14, 2.95, 0.14, whiteSteel, cx, 1.85, 0, gp);
    box(0.1, 0.1, 1.9, whiteSteel, cx, 3.15, 0, gp, 0, false);
    addCol(p.x + cx, p.z, 0.65, 0.65, 99);
  }
  for (const s of [-1, 1]) {
    const spRoof = box(16.2, 0.08, 1.35, zincRoof, -4.5, 3.5, s * 0.58, gp);
    spRoof.rotation.x = s * 0.32;
  }
  for (let hx = -10.0; hx <= 1.2; hx += 1.6) {
    box(0.54, 0.54, 0.54, cageMat, hx, 2.25, 0, gp, 0, false);
  }
  for (const [tx, tz] of [
    [7.2, -1.2],
    [11.5, -1.2],
    [7.2, 1.8],
    [11.5, 1.8],
  ] as const) {
    cyl(0.72, 0.72, 0.08, "#eef0f4", tx, 0.86, tz, 12, gp, false);
    cyl(0.12, 0.16, 0.76, "#cfd4dc", tx, 0.46, tz, 8, gp, false);
    for (let a = 0; a < 4; a++) {
      const ang = a * (Math.PI / 2) + 0.4;
      box(
        0.55,
        0.42,
        0.28,
        "#e2e5ec",
        tx + Math.sin(ang) * 0.98,
        0.3,
        tz + Math.cos(ang) * 0.98,
        gp,
        ang,
        false,
      );
    }
    addCol(p.x + tx, p.z + tz, 1.8, 1.8, 0.95);
  }

  const gt = new THREE.Group();
  gt.position.set(-p.w / 2 - 0.6, 0, 0);
  gp.add(gt);
  for (const s of [-1, 1]) {
    box(1.15, 0.72, 1.15, "#d6d8de", 0, 0.36, s * 4.5, gt);
    box(0.88, 4.9, 0.88, whiteSteel, 0, 2.45, s * 4.5, gt);
    box(1.06, 0.2, 1.06, "#b84a32", 0, 4.92, s * 4.5, gt, 0, false);
    addCol(p.x - p.w / 2 - 0.6, p.z + s * 4.5, 0.95, 0.95, 99);
  }
  box(0.92, 1.35, 10.2, "#b84a32", 0, 5.05, 0, gt);
  box(1.12, 0.16, 10.4, whiteSteel, 0, 5.76, 0, gt, 0, false);
  sign(
    "PASAR SUKAMAJU",
    "#b84a32",
    "#ffe9b0",
    8.8,
    1.08,
    -0.49,
    5.05,
    0,
    -Math.PI / 2,
    gt,
  );

  const pasLight = new THREE.PointLight("#fff0cc", 0, 24, 1.4);
  pasLight.position.set(0, 4.5, 0);
  gp.add(pasLight);
  nightLights.push({ light: pasLight, maxI: 4.5 });

  reserve(
    p.x - p.w / 2 - 4.5,
    p.z - p.d / 2 - 2,
    p.x + p.w / 2 + 2,
    p.z + p.d / 2 + 2,
  );
  p._view = { x: 65, z: p.z, lookX: p.x, lookZ: p.z, pitch: 0.02 };
}

export function buildSpbu(ctx: TownContext, p: Place): void {
  const { root, glossMat, box, cyl, sign, addCol, addSurface, reserve } = ctx;

  p._wx = p.w;
  p._wz = p.d;
  const gp = new THREE.Group();
  gp.position.set(p.x, 0, p.z);
  root.add(gp);

  box(p.w, 0.08, p.d + 4.0, "#c9c3ae", 0, 0.04, -2.0, gp, 0, false);
  addSurface(p.x, p.z - 2.0, p.w, p.d + 4.0, 0.08);
  box(p.w - 1, 0.55, 8.0, "#f3f0e6", 0, 5.3, -1.2, gp);
  box(p.w - 0.8, 0.65, 0.22, "#d8453a", 0, 5.25, -5.2, gp);
  box(p.w - 0.8, 0.65, 0.22, "#d8453a", 0, 5.25, 2.8, gp);
  sign(
    "SPBU SUKAMAJU",
    "#d8453a",
    "#ffffff",
    9.0,
    0.85,
    0,
    5.28,
    -5.35,
    Math.PI,
    gp,
  );

  for (const s of [-1, 1]) {
    cyl(0.26, 0.3, 5.1, "#e8e4d4", s * 5.2, 2.55, -1.2, 10, gp);
    addCol(p.x + s * 5.2, p.z - 1.2, 0.65, 0.65, 99);
    box(3.4, 0.22, 1.3, "#9a9890", s * 2.6, 0.11, -1.2, gp);
    for (const bs of [-1.45, 1.45]) {
      cyl(0.08, 0.08, 0.82, "#ffd23f", s * 2.6 + bs, 0.56, -1.2, 8, gp);
      cyl(0.085, 0.085, 0.16, "#22202a", s * 2.6 + bs, 0.72, -1.2, 8, gp);
    }
    box(
      0.95,
      1.92,
      0.66,
      glossMat("#d8453a", 0.28, 0.2),
      s * 2.6,
      1.06,
      -1.2,
      gp,
    );
    box(1.02, 0.22, 0.72, "#f3f0e6", s * 2.6, 2.02, -1.2, gp);
    box(0.72, 0.52, 0.7, "#1c2432", s * 2.6, 1.52, -1.2, gp);
    box(0.58, 0.16, 0.72, "#4ee878", s * 2.6, 1.62, -1.2, gp);
    cyl(0.032, 0.032, 1.05, "#1e2026", s * 2.6 + 0.54, 1.15, -1.2, 6, gp);
    addCol(p.x + s * 2.6, p.z - 1.2, 1.2, 1.0);
  }

  box(
    1.9,
    6.4,
    0.46,
    glossMat("#d8453a", 0.28, 0.2),
    -p.w / 2 + 1.2,
    3.2,
    -p.d / 2 + 0.4,
    gp,
  );
  addCol(p.x - p.w / 2 + 1.2, p.z - p.d / 2 + 0.4, 1.9, 0.55, 99);
  sign(
    "SPBU",
    "#ffffff",
    "#d8453a",
    1.65,
    0.7,
    -p.w / 2 + 1.2,
    5.5,
    -p.d / 2 + 0.14,
    Math.PI,
    gp,
  );
  sign(
    "PERTALITE 10.000",
    "#1c2432",
    "#68ff8a",
    1.65,
    0.48,
    -p.w / 2 + 1.2,
    4.35,
    -p.d / 2 + 0.14,
    Math.PI,
    gp,
  );
  sign(
    "PERTAMAX 12.950",
    "#1c2432",
    "#64c8ff",
    1.65,
    0.48,
    -p.w / 2 + 1.2,
    3.72,
    -p.d / 2 + 0.14,
    Math.PI,
    gp,
  );

  box(6.5, 3.1, 3.6, "#fbfbf7", 4.5, 1.55, p.d / 2 - 2.0, gp);
  box(6.8, 0.25, 3.9, "#d8453a", 4.5, 3.2, p.d / 2 - 2.0, gp);
  box(1.1, 2.0, 0.1, "#6b4a2a", 4.5, 1.0, p.d / 2 - 3.82, gp);
  sign(
    "TOILET Rp2.000",
    "#2f4fa8",
    "#ffffff",
    4.0,
    0.5,
    4.5,
    2.65,
    p.d / 2 - 3.86,
    Math.PI,
    gp,
  );
  addCol(p.x + 4.5, p.z + p.d / 2 - 2.0, 6.5, 3.6);
  reserve(p.x - p.w / 2 - 2, 6.5, p.x + p.w / 2 + 2, p.z + p.d / 2 + 2);
  p._view = { x: p.x, z: 3.5, lookX: p.x, lookZ: p.z };
}
