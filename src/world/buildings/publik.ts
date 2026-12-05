import * as THREE from "three";
import type { Place } from "@/types/world";
import type { TownContext } from "@/world/townContext";

export function buildPuskesmas(ctx: TownContext, p: Place): void {
  const {
    root,
    texMat,
    glossMat,
    porchBulbMat,
    registerPorchBulb,
    box,
    addLocalCol,
    addLocalSurface,
    addContactAO,
    reserve,
    windowsMats,
    nightLights,
    makeNeonMat,
    makeNeonSignTex,
  } = ctx;

  const ry = p.face !== undefined ? p.face : -Math.PI / 2;
  p._ry = ry;
  p._wx = p.d;
  p._wz = p.w;
  const gp = new THREE.Group();
  gp.position.set(p.x, 0, p.z);
  gp.rotation.y = ry;
  root.add(gp);

  const whitePanelTex = (() => {
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 256;
    const ctxCanvas = c.getContext("2d");
    if (ctxCanvas) {
      ctxCanvas.fillStyle = "#f4f6f9";
      ctxCanvas.fillRect(0, 0, 256, 256);
      ctxCanvas.strokeStyle = "rgba(180,188,198,0.45)";
      ctxCanvas.lineWidth = 2;
      for (let i = 0; i <= 256; i += 64) {
        ctxCanvas.beginPath();
        ctxCanvas.moveTo(i, 0);
        ctxCanvas.lineTo(i, 256);
        ctxCanvas.stroke();
        ctxCanvas.beginPath();
        ctxCanvas.moveTo(0, i);
        ctxCanvas.lineTo(256, i);
        ctxCanvas.stroke();
      }
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(3, 3);
    return t;
  })();
  const whitePanelMat = new THREE.MeshStandardMaterial({
    map: whitePanelTex,
    roughness: 0.78,
    metalness: 0.06,
    envMapIntensity: 0.65,
  });
  const concPorticoMat = texMat("#d2d5dc", "stucco", 2, 2, 0.86, 0.04);
  const darkRoofMat = glossMat("#3c3936", 0.55, 0.15);
  const blueGlassMat = new THREE.MeshStandardMaterial({
    color: "#1b508a",
    roughness: 0.12,
    metalness: 0.42,
    envMapIntensity: 1.5,
    emissive: new THREE.Color("#78c6ff"),
    emissiveIntensity: 0,
  });
  windowsMats.push(blueGlassMat);

  box(
    30.0,
    0.07,
    12.6,
    texMat("#3c3f46", "asphaltPlain", 8, 4, 0.82),
    0,
    0.035,
    4.9,
    gp,
    0,
    false,
  );
  addLocalSurface(p.x, p.z, ry, 0, 4.9, 30.0, 12.6, 0.07);
  box(
    21.0,
    0.072,
    2.2,
    texMat("#3c3f46", "asphaltPlain", 6, 1, 0.82),
    2.5,
    0.036,
    12.0,
    gp,
    0,
    false,
  );
  addLocalSurface(p.x, p.z, ry, 2.5, 12.0, 21.0, 2.2, 0.072);
  box(28.0, 0.16, 2.2, "#e6e8ec", 0, 0.08, 4.4, gp, 0, false);
  addLocalSurface(p.x, p.z, ry, 0, 4.4, 28.0, 2.2, 0.16);
  addContactAO(0, -0.5, 26.5, 11.5, gp, 0.076);

  box(7.2, 4.4, 7.6, whitePanelMat, -10.0, 2.2, 0.2, gp);
  box(7.3, 0.22, 7.7, darkRoofMat, -10.0, 4.45, 0.2, gp, 0, false);
  for (const wy of [1.55, 3.05]) {
    const w1 = new THREE.Mesh(
      new THREE.PlaneGeometry(6.4, 0.68),
      blueGlassMat,
    );
    w1.position.set(-10.0, wy, 4.04);
    gp.add(w1);
  }
  box(4.0, 0.42, 2.4, whitePanelMat, -11.8, 2.35, 4.8, gp);
  box(4.1, 0.1, 2.5, darkRoofMat, -11.8, 2.6, 4.8, gp, 0, false);
  for (const px of [-13.5, -10.1]) {
    box(0.45, 2.3, 0.45, whitePanelMat, px, 1.15, 5.7, gp);
    addLocalCol(p.x, p.z, ry, px, 5.7, 0.5, 0.5, 99);
  }

  box(9.8, 12.2, 8.6, whitePanelMat, -5.2, 6.1, -1.2, gp);
  box(10.0, 0.25, 8.8, darkRoofMat, -5.2, 12.28, -1.2, gp, 0, false);
  const shX = -4.2;
  box(3.4, 13.0, 2.2, whitePanelMat, shX, 6.5, 3.3, gp);
  box(3.5, 0.22, 2.3, "#e2e6ec", shX, 13.05, 3.3, gp, 0, false);
  for (const sx of [-0.95, 0.95]) {
    const slot = new THREE.Mesh(
      new THREE.PlaneGeometry(0.48, 8.6),
      blueGlassMat,
    );
    slot.position.set(shX + sx, 5.4, 4.44);
    gp.add(slot);
    for (let fl = 0; fl < 6; fl++) {
      box(
        0.54,
        0.12,
        0.05,
        "#dce2ea",
        shX + sx,
        1.8 + fl * 1.45,
        4.45,
        gp,
        0,
        false,
      );
    }
  }

  const crossTex = makeNeonSignTex((ctxCanvas, W, H) => {
    ctxCanvas.clearRect(0, 0, W, H);
    ctxCanvas.fillStyle = "#e02424";
    ctxCanvas.beginPath();
    ctxCanvas.arc(W / 2, H / 2, W * 0.44, 0, Math.PI * 2);
    ctxCanvas.fill();
    ctxCanvas.strokeStyle = "#ffffff";
    ctxCanvas.lineWidth = 14;
    ctxCanvas.stroke();
    ctxCanvas.fillStyle = "#ffffff";
    ctxCanvas.fillRect(W / 2 - 22, H / 2 - 64, 44, 128);
    ctxCanvas.fillRect(W / 2 - 64, H / 2 - 22, 128, 44);
  }, 256, 256);
  const crossMat = makeNeonMat("#ff4a4a", 0.35, 1.15, crossTex);
  crossMat.transparent = true;
  const crossSign = new THREE.Mesh(
    new THREE.PlaneGeometry(1.95, 1.95),
    crossMat,
  );
  crossSign.position.set(shX, 10.6, 4.46);
  gp.add(crossSign);

  box(5.8, 5.8, 6.2, whitePanelMat, 2.2, 2.9, -0.8, gp);
  const linkGlass = new THREE.Mesh(
    new THREE.PlaneGeometry(5.2, 3.0),
    blueGlassMat,
  );
  linkGlass.position.set(2.2, 3.8, 2.34);
  gp.add(linkGlass);
  for (let m = -2.0; m <= 2.0; m += 1.0)
    box(0.08, 3.0, 0.06, "#dce2ea", 2.2 + m, 3.8, 2.36, gp, 0, false);

  box(8.8, 12.0, 9.2, whitePanelMat, 8.2, 6.0, -1.2, gp);
  box(9.0, 0.25, 9.4, darkRoofMat, 8.2, 12.08, -1.2, gp, 0, false);
  for (let fl = 0; fl < 4; fl++) {
    const fy = 2.4 + fl * 2.45;
    const rib = new THREE.Mesh(
      new THREE.PlaneGeometry(5.6, 1.05),
      blueGlassMat,
    );
    rib.position.set(6.9, fy, 3.44);
    gp.add(rib);
    for (let mx = -2.0; mx <= 2.0; mx += 1.35)
      box(0.08, 1.08, 0.05, "#dce2ea", 6.9 + mx, fy, 3.46, gp, 0, false);
  }
  const vGlass = new THREE.Mesh(
    new THREE.PlaneGeometry(2.15, 11.2),
    blueGlassMat,
  );
  vGlass.position.set(11.2, 5.9, 3.44);
  gp.add(vGlass);
  for (let y = 1.6; y <= 10.6; y += 1.5)
    box(2.2, 0.09, 0.06, "#dce2ea", 11.2, y, 3.46, gp, 0, false);
  box(0.09, 11.2, 0.06, "#dce2ea", 11.2, 5.9, 3.46, gp, 0, false);
  for (let fl = 0; fl < 3; fl++) {
    const sw = new THREE.Mesh(new THREE.PlaneGeometry(6.8, 1.0), blueGlassMat);
    sw.rotation.y = Math.PI / 2;
    sw.position.set(12.64, 3.2 + fl * 2.8, -1.2);
    gp.add(sw);
  }

  const ptX = 5.6;
  const ptZ = 6.6;
  for (const [cx, cz] of [
    [-4.0, 2.1],
    [4.0, 2.1],
    [-4.0, -2.1],
    [4.0, -2.1],
  ] as const) {
    box(0.92, 4.4, 0.92, concPorticoMat, ptX + cx, 2.2, ptZ + cz, gp);
    box(1.08, 0.24, 1.08, "#bcc2cc", ptX + cx, 0.16, ptZ + cz, gp, 0, false);
    addLocalCol(p.x, p.z, ry, ptX + cx, ptZ + cz, 1.0, 1.0, 99);
  }
  box(9.2, 1.25, 0.65, concPorticoMat, ptX, 4.85, ptZ + 2.35, gp);
  box(9.2, 1.05, 0.65, concPorticoMat, ptX, 4.75, ptZ - 2.35, gp);
  for (const bx of [-4.15, -1.4, 1.4, 4.15]) {
    box(0.85, 0.95, 5.2, concPorticoMat, ptX + bx, 4.78, ptZ, gp);
  }
  const emTex = makeNeonSignTex((ctxCanvas, W, H) => {
    ctxCanvas.fillStyle = "#ffffff";
    ctxCanvas.fillRect(0, 0, W, H);
    ctxCanvas.fillStyle = "#e02424";
    ctxCanvas.beginPath();
    ctxCanvas.arc(74, H / 2, 34, 0, Math.PI * 2);
    ctxCanvas.fill();
    ctxCanvas.fillStyle = "#ffffff";
    ctxCanvas.fillRect(67, H / 2 - 20, 14, 40);
    ctxCanvas.fillRect(54, H / 2 - 7, 40, 14);
    ctxCanvas.fillStyle = "#dc1e26";
    ctxCanvas.font = "900 72px Segoe UI";
    ctxCanvas.textAlign = "left";
    ctxCanvas.textBaseline = "middle";
    ctxCanvas.fillText("EMERGENCY", 124, H / 2 + 4);
  }, 680, 128);
  const emSign = new THREE.Mesh(
    new THREE.PlaneGeometry(7.2, 1.08),
    makeNeonMat("#ffffff", 0.45, 1.35, emTex),
  );
  emSign.position.set(ptX, 4.85, ptZ + 2.7);
  gp.add(emSign);
  for (const lx of [-2.4, 0, 2.4]) {
    const b = new THREE.Mesh(
      new THREE.SphereGeometry(0.11, 8, 6),
      porchBulbMat,
    );
    b.position.set(ptX + lx, 4.3, ptZ);
    gp.add(b);
    registerPorchBulb(b);
  }
  for (let zb = 0; zb < 7; zb++) {
    box(
      0.45,
      0.02,
      2.35,
      "#f2f4f8",
      ptX - 2.4 + zb * 0.8,
      0.085,
      ptZ,
      gp,
      0,
      false,
    );
  }

  const emLight = new THREE.PointLight("#eef6ff", 0, 18, 1.5);
  emLight.position.set(ptX, 4.1, ptZ);
  gp.add(emLight);
  nightLights.push({ light: emLight, maxI: 4.8 });
  const crLight = new THREE.PointLight("#ff8888", 0, 14, 1.6);
  crLight.position.set(shX, 10.6, 6.2);
  gp.add(crLight);
  nightLights.push({ light: crLight, maxI: 3.2 });

  addLocalCol(p.x, p.z, ry, -10.0, 0.2, 7.2, 7.6, 99);
  addLocalCol(p.x, p.z, ry, -5.2, -1.2, 9.8, 8.6, 99);
  addLocalCol(p.x, p.z, ry, 2.2, -0.8, 5.8, 6.2, 99);
  addLocalCol(p.x, p.z, ry, 8.2, -1.2, 8.8, 9.2, 99);
  reserve(6.5, p.z - 15.5, p.x + 6.5, p.z + 15.5);
  p._view = { x: 2.5, z: p.z + 2, lookX: p.x, lookZ: p.z, pitch: 0.04 };
}

export function buildSekolah(ctx: TownContext, p: Place): void {
  const {
    root,
    texMat,
    glossMat,
    box,
    cyl,
    leafCrownGeo,
    hipRoof,
    sign,
    addCol,
    addSurface,
    addContactAO,
    reserve,
    winMat,
    nightLights,
    addFramedWindow,
  } = ctx;

  p._wx = p.w;
  p._wz = p.d;
  const gp = new THREE.Group();
  gp.position.set(p.x, 0, p.z);
  root.add(gp);

  const wallGray = texMat("#c2c0ba", "stucco", 3, 2, 0.86, 0.02);
  const slabWhite = texMat("#f4f4f0", "stucco", 2, 1, 0.84, 0.02);
  const stoneRail = texMat("#7e7d78", "stone", 3, 1, 0.9, 0.02);
  const darkTrim = glossMat("#3c3e44", 0.45, 0.25);
  const woodLouver = texMat("#8f4616", "wood", 1, 2, 0.72, 0.06);
  const woodDark = texMat("#5a2b0d", "wood", 1, 2, 0.76, 0.05);
  const roofOrange = "#d44c26";
  const yardPave = texMat("#d6d4ce", "paving", 10, 12, 0.86, 0.02);
  const schoolWin = winMat();

  box(
    34.0,
    0.06,
    36.0,
    texMat("#669e40", "grass", 8, 8, 0.92),
    0,
    0.03,
    0.5,
    gp,
    0,
    false,
  );
  box(18.0, 0.1, 23.0, yardPave, 0, 0.05, 1.5, gp, 0, false);
  box(12.0, 0.09, 8.6, yardPave, 0, 0.045, 15.8, gp, 0, false);
  addSurface(p.x, p.z + 1.5, 34.0, 36.0, 0.1);
  addSurface(p.x, p.z + 15.8, 12.0, 8.6, 0.09);
  addContactAO(0, -4.0, 32.0, 24.0, gp, 0.07);

  const drawCourt = (cx: number, cz: number, rot = 0) => {
    const cg = new THREE.Group();
    cg.position.set(cx, 0.128, cz);
    cg.rotation.y = rot;
    gp.add(cg);
    const col = "#1ea84a";
    const cw = 4.0;
    const cd = 7.8;
    const lw = 0.09;
    box(cw, 0.016, lw, col, 0, 0, -cd / 2, cg, 0, false);
    box(cw, 0.016, lw, col, 0, 0, cd / 2, cg, 0, false);
    box(lw, 0.016, cd, col, -cw / 2, 0, 0, cg, 0, false);
    box(lw, 0.016, cd, col, cw / 2, 0, 0, cg, 0, false);
    box(cw, 0.016, lw, col, 0, 0, 0, cg, 0, false);
    box(cw, 0.016, lw, col, 0, 0, -1.5, cg, 0, false);
    box(cw, 0.016, lw, col, 0, 0, 1.5, cg, 0, false);
    box(lw, 0.016, cd - 3.0, col, 0, 0, 0, cg, 0, false);
  };
  drawCourt(-4.2, 0.6, 0.35);
  drawCourt(3.2, 1.6, 0.35);

  const fx = 1.2;
  const fz = -5.0;
  box(1.1, 0.34, 1.1, slabWhite, fx, 0.17, fz, gp);
  cyl(0.055, 0.085, 8.8, "#e8ecf2", fx, 4.4, fz, 8, gp);
  box(1.55, 0.48, 0.04, "#dc2626", fx + 0.8, 8.35, fz, gp, 0, false);
  box(1.55, 0.48, 0.04, "#ffffff", fx + 0.8, 7.87, fz, gp, 0, false);
  addCol(p.x + fx, p.z + fz, 1.15, 1.15, 99);

  const H = 10.5;
  const flH = 3.5;
  box(31.0, H, 5.2, wallGray, 0, H / 2, -13.6, gp);
  box(5.2, H, 22.4, wallGray, -12.9, H / 2, -5.0, gp);
  box(5.2, H, 22.4, wallGray, 12.9, H / 2, -5.0, gp);

  for (let fl = 0; fl < 3; fl++) {
    const yFloor = fl * flH;
    const ySlab = yFloor + flH;
    box(32.2, 0.28, 7.6, slabWhite, 0, ySlab, -12.8, gp);
    box(7.6, 0.28, 23.6, slabWhite, -12.2, ySlab, -4.9, gp);
    box(7.6, 0.28, 23.6, slabWhite, 12.2, ySlab, -4.9, gp);

    if (fl > 0) {
      box(17.2, 0.96, 0.22, stoneRail, 0, yFloor + 0.52, -9.2, gp);
      box(0.22, 0.96, 15.6, stoneRail, -8.6, yFloor + 0.52, -1.4, gp);
      box(0.22, 0.96, 15.6, stoneRail, 8.6, yFloor + 0.52, -1.4, gp);
    }
    for (const cx of [-8.6, -4.3, 0, 4.3, 8.6]) {
      box(0.32, flH, 0.32, slabWhite, cx, yFloor + flH / 2, -9.2, gp);
    }
    for (const cz of [-5.2, -1.2, 2.8, 6.4]) {
      box(0.32, flH, 0.32, slabWhite, -8.6, yFloor + flH / 2, cz, gp);
      box(0.32, flH, 0.32, slabWhite, 8.6, yFloor + flH / 2, cz, gp);
    }
    for (const wx of [-6.0, -2.0, 2.0, 6.0]) {
      const nw = new THREE.Mesh(
        new THREE.PlaneGeometry(2.6, 1.5),
        schoolWin,
      );
      nw.position.set(wx, yFloor + 1.85, -10.95);
      gp.add(nw);
    }
    for (const wz of [-6.8, -2.8, 1.2, 4.4]) {
      const ww = new THREE.Mesh(
        new THREE.PlaneGeometry(2.4, 1.5),
        schoolWin,
      );
      ww.rotation.y = Math.PI / 2;
      ww.position.set(-10.25, yFloor + 1.85, wz);
      gp.add(ww);
      const ew = new THREE.Mesh(
        new THREE.PlaneGeometry(2.4, 1.5),
        schoolWin,
      );
      ew.rotation.y = -Math.PI / 2;
      ew.position.set(10.25, yFloor + 1.85, wz);
      gp.add(ew);
    }
    for (const side of [-1, 1] as const) {
      box(
        4.8,
        0.48,
        0.72,
        darkTrim,
        side * 12.2,
        yFloor + 0.65,
        6.85,
        gp,
        0,
        false,
      );
      box(
        4.4,
        0.14,
        0.52,
        "#5a8f3a",
        side * 12.2,
        yFloor + 0.92,
        6.85,
        gp,
        0,
        false,
      );
      for (const oz of [-9.5, -3.5, 2.5]) {
        addFramedWindow(
          side * 15.55,
          yFloor + 1.85,
          oz,
          side > 0 ? Math.PI / 2 : -Math.PI / 2,
          gp,
          1.55,
          1.35,
        );
      }
    }
  }

  const addWoodBox = (
    bx: number,
    by: number,
    bz: number,
    bw: number,
    bd: number,
    rotY = 0,
  ) => {
    const bg = new THREE.Group();
    bg.position.set(bx, by, bz);
    bg.rotation.y = rotY;
    gp.add(bg);
    box(bw, 2.95, bd, woodDark, 0, 0, 0, bg);
    box(bw + 0.16, 0.22, bd + 0.16, slabWhite, 0, 1.56, 0, bg, 0, false);
    box(bw + 0.16, 0.22, bd + 0.16, slabWhite, 0, -1.56, 0, bg, 0, false);
    const nFront = Math.max(8, Math.round(bw * 4.5));
    for (let i = 0; i <= nFront; i++) {
      box(
        0.08,
        2.98,
        0.12,
        woodLouver,
        -bw / 2 + i * (bw / nFront),
        0,
        bd / 2 + 0.04,
        bg,
        0,
        false,
      );
    }
    const nSide = Math.max(4, Math.round(bd * 4.2));
    for (const s of [-1, 1]) {
      for (let i = 0; i <= nSide; i++) {
        box(
          0.12,
          2.98,
          0.08,
          woodLouver,
          s * (bw / 2 + 0.04),
          0,
          -bd / 2 + i * (bd / nSide),
          bg,
          0,
          false,
        );
      }
    }
  };
  addWoodBox(-7.4, 8.75, -6.2, 2.6, 2.1, Math.PI / 2);
  addWoodBox(-7.4, 5.25, -2.0, 2.8, 2.1, Math.PI / 2);
  addWoodBox(-7.4, 1.75, 1.4, 2.4, 2.1, Math.PI / 2);
  addWoodBox(-3.6, 8.75, -8.1, 3.4, 2.0, 0);
  addWoodBox(3.8, 8.75, -8.1, 3.4, 2.0, 0);
  addWoodBox(-1.2, 5.25, -8.1, 3.2, 2.0, 0);
  addWoodBox(7.4, 5.25, -0.5, 2.8, 2.1, -Math.PI / 2);
  addWoodBox(7.4, 1.75, 3.8, 2.6, 2.1, -Math.PI / 2);

  const nRoof = new THREE.Group();
  nRoof.position.set(0, 0, -12.8);
  gp.add(nRoof);
  hipRoof(32.0, 7.6, 3.2, roofOrange, H + 0.1, nRoof, 1.25);
  const wRoof = new THREE.Group();
  wRoof.position.set(-12.2, 0, -4.8);
  gp.add(wRoof);
  hipRoof(7.6, 23.6, 3.2, roofOrange, H + 0.1, wRoof, 1.25);
  const eRoof = new THREE.Group();
  eRoof.position.set(12.2, 0, -4.8);
  gp.add(eRoof);
  hipRoof(7.6, 23.6, 3.2, roofOrange, H + 0.1, eRoof, 1.25);

  sign(
    "SD NEGERI 1 SUKAMAJU",
    "#c2c0ba",
    "#32343a",
    6.4,
    1.25,
    12.2,
    5.4,
    6.82,
    0,
    gp,
  );

  const shX = 9.4;
  const shZ = 12.6;
  box(
    11.4,
    0.12,
    6.8,
    texMat("#e4e2dc", "paving", 6, 4, 0.85),
    shX,
    0.06,
    shZ,
    gp,
    0,
    false,
  );
  box(11.8, 0.26, 6.6, woodLouver, shX, 3.38, shZ, gp);
  box(12.0, 0.18, 6.8, darkTrim, shX, 3.22, shZ, gp, 0, false);
  box(2.6, 3.1, 2.4, stoneRail, shX - 4.1, 1.55, shZ, gp);
  box(1.5, 1.2, 0.08, schoolWin, shX - 4.1, 1.85, shZ + 1.22, gp, 0, false);
  addCol(p.x + shX - 4.1, p.z + shZ, 2.7, 2.5, 99);
  for (const [px, pz] of [
    [-0.2, -2.8],
    [4.8, -2.8],
    [-0.2, 2.8],
    [4.8, 2.8],
  ] as const) {
    cyl(0.085, 0.095, 3.15, darkTrim, shX + px, 1.62, shZ + pz, 6, gp);
    addCol(p.x + shX + px, p.z + shZ + pz, 0.28, 0.28, 99);
  }

  const cz = 17.2;
  const cxCil = -6.8;
  box(1.2, 0.85, 0.7, "#2d8bd8", cxCil, 0.85, cz, gp);
  box(1.32, 0.08, 0.82, "#ffd23f", cxCil, 1.95, cz, gp);
  for (const [px, pz] of [
    [-0.54, -0.3],
    [0.54, -0.3],
    [-0.54, 0.3],
    [0.54, 0.3],
  ] as const) {
    cyl(0.025, 0.025, 0.72, "#5b5f6b", cxCil + px, 1.6, cz + pz, 6, gp);
  }
  for (const wx of [-0.45, 0.45]) {
    for (const wz of [-0.36, 0.36]) {
      const wh = cyl(
        0.24,
        0.24,
        0.08,
        "#22202a",
        cxCil + wx,
        0.24,
        cz + wz,
        10,
        gp,
      );
      wh.rotation.x = Math.PI / 2;
    }
  }
  sign("CILOK", "#ffd23f", "#c0392b", 1.0, 0.32, cxCil, 0.95, cz + 0.37, 0, gp);
  addCol(p.x + cxCil, p.z + cz, 1.35, 0.85, 99);

  const sBushMat = texMat("#488234", "foliage", 2, 2, 0.9);
  for (const [bx, bz, bs] of [
    [-12.5, 12.2, 1.1],
    [-8.4, 15.0, 0.95],
    [14.8, 16.5, 1.0],
  ] as const) {
    const b = new THREE.Mesh(leafCrownGeo, sBushMat);
    b.scale.set(0.85 * bs, 0.72 * bs, 0.85 * bs);
    b.position.set(bx, 0.55 * bs, bz);
    gp.add(b);
  }
  const sdLight = new THREE.PointLight("#fff0cc", 0, 28, 1.4);
  sdLight.position.set(0, 8.5, -1.0);
  gp.add(sdLight);
  nightLights.push({ light: sdLight, maxI: 5.0 });

  addCol(p.x, p.z - 13.6, 31.2, 5.4, 99);
  addCol(p.x - 12.9, p.z - 5.0, 5.4, 22.6, 99);
  addCol(p.x + 12.9, p.z - 5.0, 5.4, 22.6, 99);
  reserve(p.x - 17.5, p.z - 18.0, p.x + 17.5, 65.5);
  p._view = { x: p.x - 2, z: 73.5, lookX: p.x, lookZ: p.z, pitch: 0.06 };
}

export function buildKelurahan(ctx: TownContext, p: Place): void {
  const {
    root,
    texMat,
    glossMat,
    porchBulbMat,
    registerPorchBulb,
    box,
    cyl,
    leafCrownGeo,
    hipRoof,
    sign,
    addCol,
    addSurface,
    addContactAO,
    reserve,
    winMat,
    nightLights,
    makeNeonSignTex,
    addFramedWindow,
  } = ctx;

  p._wx = p.w;
  p._wz = p.d;
  const gp = new THREE.Group();
  gp.position.set(p.x, 0, p.z);
  root.add(gp);

  const peachWall = texMat("#f6cf94", "stucco", 3, 2, 0.86, 0.02);
  const stoneDark = texMat("#5b5e66", "stone", 2, 3, 0.9, 0.04);
  const darkTrim = glossMat("#383a42", 0.44, 0.28);
  const redTrim = glossMat("#d62828", 0.34, 0.16);
  const woodBrown = texMat("#6e3e1e", "wood", 1, 2, 0.78, 0.04);
  const balcOrange = texMat("#e89942", "stucco", 2, 1, 0.84, 0.02);
  const roofSlate = "#383a40";
  const asphaltMat = texMat("#42464f", "asphaltPlain", 8, 6, 0.84, 0.04);
  const tileDeck = texMat("#d2d4d8", "paving", 4, 4, 0.82, 0.04);
  const kelWin = winMat();

  box(27.0, 0.08, 24.0, asphaltMat, 0.5, 0.04, 9.0, gp, 0, false);
  addSurface(p.x + 0.5, p.z + 9.0, 27.0, 24.0, 0.08);
  addContactAO(0, -3.5, 26.0, 14.0, gp, 0.086);

  const H = 7.4;
  box(25.0, H, 9.6, peachWall, 0, H / 2, -3.8, gp);
  for (const px of [-2.2, 6.2, 12.42]) {
    box(0.46, H + 0.05, 0.24, stoneDark, px, H / 2, 1.02, gp, 0, false);
  }
  box(25.6, 0.22, 10.2, redTrim, 0, H + 0.02, -3.8, gp, 0, false);
  const mainRoof = new THREE.Group();
  mainRoof.position.set(0, 0, -3.8);
  gp.add(mainRoof);
  hipRoof(25.2, 9.8, 2.95, roofSlate, H + 0.12, mainRoof, 1.25);

  const addWideWin = (
    wx: number,
    wy: number,
    wz: number,
    ww: number,
    wh: number,
    ry = 0,
  ) => {
    const wg = new THREE.Group();
    wg.position.set(wx, wy, wz);
    wg.rotation.y = ry;
    gp.add(wg);
    box(ww + 0.18, wh + 0.18, 0.1, "#cfd4dc", 0, 0, 0, wg, 0, false);
    const pane = new THREE.Mesh(new THREE.PlaneGeometry(ww, wh), kelWin);
    pane.position.set(0, 0, 0.06);
    wg.add(pane);
  };
  addWideWin(0.1, 5.45, 1.02, 2.8, 1.35);
  addWideWin(3.2, 5.55, 1.02, 2.6, 1.45);
  addWideWin(9.3, 5.45, 1.02, 3.6, 1.45);
  addWideWin(9.3, 2.05, 1.02, 3.6, 1.65);
  for (const rx of [-7.5, 0, 7.5]) {
    addWideWin(rx, 5.45, -8.62, 2.8, 1.35, Math.PI);
    addWideWin(rx, 2.05, -8.62, 2.8, 1.45, Math.PI);
  }
  addWideWin(12.52, 5.45, -3.8, 3.0, 1.35, Math.PI / 2);
  addWideWin(12.52, 2.05, -3.8, 3.0, 1.45, Math.PI / 2);

  box(9.0, H, 9.2, peachWall, -8.0, H / 2, 5.2, gp);
  box(9.6, 0.22, 9.8, redTrim, -8.0, H + 0.02, 5.2, gp, 0, false);
  const leftRoof = new THREE.Group();
  leftRoof.position.set(-8.0, 0, 5.2);
  gp.add(leftRoof);
  hipRoof(9.2, 9.6, 2.75, roofSlate, H + 0.12, leftRoof, 1.25);

  for (const wz of [3.4, 7.4]) {
    addFramedWindow(-12.52, 5.45, wz, -Math.PI / 2, gp, 1.25, 1.35);
    addFramedWindow(-12.52, 1.95, wz, -Math.PI / 2, gp, 1.25, 1.35);
    box(0.55, 0.1, 1.55, darkTrim, -12.78, 2.78, wz, gp, 0, false);
  }
  for (const wx of [-10.6, -8.4, -6.2]) {
    addFramedWindow(wx, 5.45, 9.82, 0, gp, 0.85, 1.55);
  }
  for (const wx of [-10.2, -6.8]) {
    addFramedWindow(wx, 1.95, 9.82, 0, gp, 1.15, 1.35);
    box(1.45, 0.1, 0.52, darkTrim, wx, 2.78, 10.06, gp, 0, false);
  }

  box(2.2, 0.24, 5.2, tileDeck, -2.4, 0.12, 5.6, gp, 0, false);
  addSurface(p.x - 2.4, p.z + 5.6, 2.2, 5.2, 0.24);
  for (const sz of [3.5, 7.7]) {
    box(0.45, 3.6, 0.45, stoneDark, -1.55, 1.8, sz, gp);
    addCol(p.x - 1.55, p.z + sz, 0.52, 0.52, 99);
  }
  box(2.15, 0.28, 4.9, stoneDark, -2.45, 3.62, 5.6, gp);
  box(0.24, 1.05, 4.4, balcOrange, -1.55, 4.25, 5.6, gp, 0, false);
  box(2.05, 1.05, 0.24, balcOrange, -2.55, 4.25, 7.75, gp, 0, false);
  box(0.45, 1.95, 0.45, stoneDark, -1.55, 4.55, 3.5, gp, 0, false);
  box(0.1, 2.35, 1.65, woodBrown, -3.48, 1.4, 5.6, gp, 0, false);
  for (const rz of [4.65, 6.55])
    box(0.22, 2.45, 0.22, redTrim, -3.4, 1.45, rz, gp, 0, false);
  box(0.12, 1.95, 2.6, woodBrown, -3.48, 5.45, 5.6, gp, 0, false);
  const bWin = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 1.65), kelWin);
  bWin.rotation.y = Math.PI / 2;
  bWin.position.set(-3.4, 5.45, 5.6);
  gp.add(bWin);

  const ptX = 3.2;
  const ptZ = 3.7;
  box(6.4, 0.26, 5.6, tileDeck, ptX, 0.13, ptZ, gp, 0, false);
  box(6.8, 0.14, 0.9, "#c8b89c", ptX, 0.07, ptZ + 3.05, gp, 0, false);
  addSurface(p.x + ptX, p.z + ptZ, 6.4, 5.6, 0.26);
  addSurface(p.x + ptX, p.z + ptZ + 3.05, 6.8, 0.9, 0.14);
  box(2.8, 2.65, 0.14, darkTrim, ptX, 1.58, 1.02, gp, 0, false);
  const mDoor = new THREE.Mesh(new THREE.PlaneGeometry(2.5, 2.42), kelWin);
  mDoor.position.set(ptX, 1.55, 1.1);
  gp.add(mDoor);
  box(0.08, 2.42, 0.06, darkTrim, ptX, 1.55, 1.12, gp, 0, false);

  for (const s of [-1, 1]) {
    box(0.76, 4.55, 0.76, stoneDark, ptX + s * 2.55, 2.4, ptZ + 2.35, gp);
    addCol(p.x + ptX + s * 2.55, p.z + ptZ + 2.35, 0.84, 0.84, 99);
  }
  box(6.2, 0.32, 5.6, stoneDark, ptX, 4.55, ptZ, gp);
  for (const s of [-1, 1]) {
    box(0.28, 1.25, 5.4, darkTrim, ptX + s * 2.95, 5.18, ptZ, gp, 0, false);
    box(0.34, 0.14, 5.6, "#cfd4dc", ptX + s * 2.95, 5.84, ptZ, gp, 0, false);
  }
  box(6.1, 1.75, 0.34, stoneDark, ptX, 5.15, ptZ + 2.55, gp);
  box(6.4, 0.16, 0.48, darkTrim, ptX, 6.08, ptZ + 2.55, gp, 0, false);
  for (let i = -4; i <= 4; i++) {
    const ax = ptX + i * 0.56;
    const ay = 4.25 + (1 - (i / 4.2) * (i / 4.2)) * 0.38;
    box(0.62, 0.14, 0.42, "#cfd4dc", ax, ay, ptZ + 2.55, gp, 0, false);
  }
  const kelSignTex = makeNeonSignTex((ctxCanvas, W, Hc) => {
    ctxCanvas.fillStyle = "#585c66";
    ctxCanvas.fillRect(0, 0, W, Hc);
    ctxCanvas.shadowColor = "rgba(0,0,0,0.65)";
    ctxCanvas.shadowBlur = 8;
    ctxCanvas.shadowOffsetY = 4;
    ctxCanvas.fillStyle = "#f2c94c";
    ctxCanvas.font = "900 46px Georgia";
    ctxCanvas.textAlign = "center";
    ctxCanvas.textBaseline = "middle";
    ctxCanvas.fillText("KANTOR KELURAHAN", W / 2, Hc * 0.38);
    ctxCanvas.fillStyle = "#ffe58f";
    ctxCanvas.font = "bold 34px Segoe UI";
    ctxCanvas.fillText("SUKAMAJU", W / 2, Hc * 0.74);
  }, 640, 180);
  const kelSignMat = new THREE.MeshStandardMaterial({
    map: kelSignTex,
    roughness: 0.38,
    metalness: 0.35,
  });
  const kelSignMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(5.1, 1.35),
    kelSignMat,
  );
  kelSignMesh.position.set(ptX, 5.25, ptZ + 2.74);
  gp.add(kelSignMesh);

  box(3.6, 0.24, 3.8, "#8a8d94", -1.65, 0.12, 2.55, gp, 0, false);
  box(
    3.3,
    0.28,
    3.5,
    texMat("#5a9c3c", "grass", 2, 2, 0.92),
    -1.65,
    0.14,
    2.55,
    gp,
    0,
    false,
  );
  cyl(0.08, 0.12, 1.85, "#6b4a2a", -1.65, 1.15, 2.65, 7, gp);
  const gTree = new THREE.Mesh(
    leafCrownGeo,
    texMat("#468234", "foliage", 2, 2, 0.88),
  );
  gTree.scale.set(0.95, 1.15, 0.95);
  gTree.position.set(-1.65, 2.35, 2.65);
  gp.add(gTree);
  addCol(p.x - 1.65, p.z + 2.55, 3.4, 3.6, 0.9);

  const fz = 11.4;
  const fPillars = [-12.4, -9.8, -7.2, -4.6];
  for (const fx of fPillars) {
    box(0.68, 1.65, 0.68, stoneDark, fx, 0.825, fz, gp);
    box(0.74, 0.16, 0.74, darkTrim, fx, 1.7, fz, gp, 0, false);
    for (const s of [-1, 1])
      box(0.1, 1.62, 0.72, redTrim, fx + s * 0.34, 0.82, fz, gp, 0, false);
    cyl(0.2, 0.14, 0.24, "#7a452b", fx, 1.9, fz, 8, gp, false);
    const pTop = new THREE.Mesh(
      leafCrownGeo,
      texMat("#4d8e36", "foliage", 1, 1, 0.9),
    );
    pTop.scale.set(0.24, 0.22, 0.24);
    pTop.position.set(fx, 2.12, fz);
    gp.add(pTop);
  }
  for (const midX of [-11.1, -8.5]) {
    box(2.0, 0.52, 0.24, stoneDark, midX, 0.26, fz, gp, 0, false);
    box(2.0, 0.08, 0.08, darkTrim, midX, 1.38, fz, gp, 0, false);
    for (let bx = -0.8; bx <= 0.85; bx += 0.28) {
      cyl(0.025, 0.025, 0.88, "#222630", midX + bx, 0.95, fz, 5, gp, false);
    }
  }
  box(2.05, 1.48, 0.32, stoneDark, -5.9, 0.74, fz, gp);
  sign(
    "KELURAHAN SUKAMAJU",
    "#444850",
    "#f4d35e",
    1.85,
    0.56,
    -5.9,
    0.95,
    fz + 0.18,
    0,
    gp,
  );
  addCol(p.x - 8.5, p.z + fz, 8.6, 0.75, 1.9);

  const flX = 10.6;
  const flZ = 10.2;
  box(1.2, 0.32, 1.2, "#e8e4da", flX, 0.16, flZ, gp);
  cyl(0.055, 0.085, 8.6, "#e6eaf0", flX, 4.3, flZ, 8, gp);
  box(1.5, 0.46, 0.04, "#dc2626", flX + 0.76, 8.2, flZ, gp, 0, false);
  box(1.5, 0.46, 0.04, "#ffffff", flX + 0.76, 7.74, flZ, gp, 0, false);
  addCol(p.x + flX, p.z + flZ, 1.25, 1.25, 99);

  for (const [tx, tz, ts] of [
    [-14.6, 6.8, 1.05],
    [-14.2, -5.8, 1.15],
  ] as const) {
    cyl(0.18 * ts, 0.25 * ts, 2.8 * ts, "#63462c", tx, 1.4 * ts, tz, 7, gp);
    const cr = new THREE.Mesh(
      leafCrownGeo,
      texMat("#417a30", "foliage", 2, 2, 0.9),
    );
    cr.scale.set(1.7 * ts, 2.1 * ts, 1.7 * ts);
    cr.position.set(tx, 3.6 * ts, tz);
    cr.castShadow = true;
    gp.add(cr);
    addCol(p.x + tx, p.z + tz, 0.65 * ts, 0.65 * ts, 99);
  }

  const pBulb = new THREE.Mesh(
    new THREE.SphereGeometry(0.14, 8, 6),
    porchBulbMat,
  );
  pBulb.position.set(ptX, 4.28, ptZ);
  gp.add(pBulb);
  registerPorchBulb(pBulb);
  const kelLight = new THREE.PointLight("#ffdf9e", 0, 22, 1.5);
  kelLight.position.set(ptX, 4.1, ptZ + 1.8);
  gp.add(kelLight);
  nightLights.push({ light: kelLight, maxI: 4.8 });

  addCol(p.x, p.z - 3.8, 25.2, 9.8, 99);
  addCol(p.x - 8.0, p.z + 5.2, 9.2, 9.4, 99);
  reserve(p.x - 15.5, p.z - 10.5, p.x + 14.5, -7.2);
  p._view = { x: p.x + 3.0, z: -4.5, lookX: p.x, lookZ: p.z, pitch: 0.04 };
}

export function buildTerminal(ctx: TownContext, p: Place): void {
  const {
    root,
    texMat,
    glossMat,
    porchBulbMat,
    registerPorchBulb,
    box,
    cyl,
    leafCrownGeo,
    sign,
    addCol,
    addSurface,
    reserve,
    winMat,
    nightLights,
    lamp,
  } = ctx;

  p._wx = p.w;
  p._wz = p.d;
  const gp = new THREE.Group();
  gp.position.set(p.x, 0, p.z);
  root.add(gp);

  const asphaltMat = texMat("#4a4e58", "asphaltPlain", 10, 7, 0.82, 0.04);
  const islandMat = texMat("#e4e2dc", "paving", 12, 3, 0.84, 0.02);
  const limeRoofMat = glossMat("#b8cf3c", 0.3, 0.24);
  const limeEdgeMat = glossMat("#2e333c", 0.42, 0.35);
  const trussWhiteMat = glossMat("#eceff4", 0.28, 0.48);
  const steelColMat = glossMat("#b8c0cc", 0.26, 0.62);
  const skyGlassMat = new THREE.MeshStandardMaterial({
    color: "#9ec8ec",
    transparent: true,
    opacity: 0.44,
    roughness: 0.12,
    metalness: 0.28,
    side: THREE.DoubleSide,
  });
  const loungeGlassMat = winMat();

  box(63.0, 0.08, 40.0, asphaltMat, 6.5, 0.04, 0.0, gp, 0, false);
  addSurface(p.x + 6.5, p.z + 0.0, 63.0, 40.0, 0.08);
  const iz = -5.5;
  box(43.0, 0.24, 9.2, islandMat, 0, 0.12, iz, gp, 0, false);
  cyl(4.6, 4.6, 0.24, islandMat, 21.5, 0.12, iz, 16, gp, false);
  addSurface(p.x, p.z + iz, 45.0, 9.2, 0.24);
  for (let i = 0; i < 8; i++) {
    const bx = -19.5 + i * 5.8;
    const stripe = box(
      0.16,
      0.02,
      11.2,
      "#f2f2ee",
      bx,
      0.09,
      iz + 9.4,
      gp,
      0.48,
      false,
    );
    stripe.receiveShadow = true;
  }
  for (let k = 0; k <= 10; k++) {
    const ang = -Math.PI * 0.48 + (k / 10) * Math.PI * 0.96;
    const rx = 22.8 + Math.cos(ang) * 9.8;
    const rz = iz + Math.sin(ang) * 10.6;
    box(0.22, 0.02, 1.35, "#ffd23f", rx, 0.09, rz, gp, -ang, false);
  }
  for (let lx = -18; lx <= 20; lx += 4.2) {
    box(2.1, 0.02, 0.2, "#ffd23f", lx, 0.09, 15.8, gp, 0, false);
  }

  const roofY = (x: number) => {
    if (x >= -13.0) return 5.55 - (x + 13.0) * 0.015;
    const u = Math.max(0, Math.min(1, (x + 22.0) / 9.0));
    return 0.15 + 5.4 * Math.sin(u * Math.PI * 0.5);
  };
  const segs = 22;
  const xStart = -22.0;
  const xEnd = 22.5;
  const dx = (xEnd - xStart) / segs;
  for (let i = 0; i < segs; i++) {
    const x0 = xStart + i * dx;
    const x1 = x0 + dx;
    const xm = (x0 + x1) / 2;
    const y0 = roofY(x0);
    const y1 = roofY(x1);
    const ym = (y0 + y1) / 2;
    const segLen = Math.hypot(dx, y1 - y0) + 0.06;
    const tiltZ = Math.atan2(y1 - y0, dx);
    for (const s of [-1, 1]) {
      const rz = iz + s * 4.25;
      const wing = box(
        segLen,
        0.28,
        3.65,
        limeRoofMat,
        xm,
        ym + 0.14,
        rz,
        gp,
      );
      wing.rotation.z = tiltZ;
      const under = box(
        segLen,
        0.14,
        3.55,
        limeEdgeMat,
        xm,
        ym - 0.06,
        rz,
        gp,
        0,
        false,
      );
      under.rotation.z = tiltZ;
    }
    if (xm > -18.5) {
      const sky = new THREE.Mesh(
        new THREE.BoxGeometry(segLen, 0.08, 4.9),
        skyGlassMat,
      );
      sky.position.set(xm, ym - 0.02, iz);
      sky.rotation.z = tiltZ;
      gp.add(sky);
      const rib = box(
        0.14,
        0.18,
        4.9,
        trussWhiteMat,
        x1,
        y1 - 0.08,
        iz,
        gp,
        0,
        false,
      );
      rib.rotation.z = tiltZ;
      const diag1 = box(
        segLen * 1.15,
        0.11,
        0.11,
        trussWhiteMat,
        xm,
        ym - 0.12,
        iz,
        gp,
        0.52,
        false,
      );
      diag1.rotation.z = tiltZ;
      const diag2 = box(
        segLen * 1.15,
        0.11,
        0.11,
        trussWhiteMat,
        xm,
        ym - 0.12,
        iz,
        gp,
        -0.52,
        false,
      );
      diag2.rotation.z = tiltZ;
    }
  }
  addCol(p.x - 21.6, p.z + iz, 1.4, 11.8, 99);

  box(26.0, 3.65, 4.6, "#262d3a", -4.5, 2.06, iz, gp);
  for (const s of [-1, 1]) {
    const gw = new THREE.Mesh(
      new THREE.PlaneGeometry(25.2, 3.2),
      loungeGlassMat,
    );
    gw.position.set(-4.5, 2.02, iz + s * 2.34);
    if (s < 0) gw.rotation.y = Math.PI;
    gp.add(gw);
    for (let m = -16.5; m <= 8.0; m += 2.6) {
      box(0.09, 3.55, 0.12, "#343c4c", m, 2.02, iz + s * 2.35, gp, 0, false);
    }
  }
  const westGlass = new THREE.Mesh(
    new THREE.PlaneGeometry(4.4, 3.4),
    loungeGlassMat,
  );
  westGlass.rotation.y = -Math.PI / 2;
  westGlass.position.set(-17.54, 1.95, iz);
  gp.add(westGlass);
  addCol(p.x - 4.5, p.z + iz, 26.2, 4.8, 99);

  for (let cx = -11.0; cx <= 16.0; cx += 6.75) {
    const cyTop = roofY(cx) - 0.1;
    for (const s of [-1, 1]) {
      cyl(
        0.18,
        0.22,
        cyTop - 0.24,
        steelColMat,
        cx,
        (cyTop + 0.24) / 2,
        iz + s * 2.95,
        10,
        gp,
      );
      addCol(p.x + cx, p.z + iz + s * 2.95, 0.48, 0.48, 99);
    }
  }
  for (const s of [-1, 1]) {
    const vLeg = cyl(
      0.18,
      0.22,
      4.85,
      "#383e4a",
      19.6 + s * 0.68,
      2.48,
      iz + s * 1.4,
      8,
      gp,
    );
    vLeg.rotation.z = -s * 0.26;
  }
  for (const bx of [11.5, 15.8]) {
    box(2.8, 0.45, 0.65, "#3b4252", bx, 0.48, iz, gp);
    addSurface(p.x + bx, p.z + iz, 2.8, 0.7, 0.72);
  }
  for (let lx = -14; lx <= 20; lx += 5.5) {
    const b = new THREE.Mesh(
      new THREE.SphereGeometry(0.12, 8, 6),
      porchBulbMat,
    );
    b.position.set(lx, roofY(lx) - 0.25, iz);
    gp.add(b);
    registerPorchBulb(b);
  }

  box(12.2, 1.35, 0.28, "#262d3a", 2.0, 6.28, iz - 6.1, gp, 0, false);
  sign(
    "TERMINAL SUKAMAJU",
    "#242b38",
    "#c6e23c",
    11.6,
    1.12,
    2.0,
    6.28,
    iz - 6.28,
    Math.PI,
    gp,
  );
  const termBushMat = texMat("#467d34", "foliage", 2, 2, 0.9);
  const termBushDarkMat = texMat("#336026", "foliage", 2, 2, 0.92);
  for (let z = -12; z <= 18; z += 2.8) {
    const h1 = new THREE.Mesh(leafCrownGeo, termBushMat);
    h1.scale.set(0.68, 0.82, 1.12);
    h1.position.set(-24.6, 0.7, z);
    gp.add(h1);
  }
  for (let x = -22; x <= 35; x += 4.2) {
    const h2 = new THREE.Mesh(leafCrownGeo, termBushDarkMat);
    h2.scale.set(1.2, 0.75, 0.75);
    h2.position.set(x, 0.65, 19.8);
    gp.add(h2);
  }
  for (let z = -12; z <= 18; z += 3.6) {
    const h3 = new THREE.Mesh(leafCrownGeo, termBushMat);
    h3.scale.set(0.75, 0.78, 1.15);
    h3.position.set(37.8, 0.68, z);
    gp.add(h3);
  }
  for (const [lx, lz, lry] of [
    [-22, iz - 7.5, Math.PI],
    [34, iz - 7.5, Math.PI],
    [-22, 18.8, 0],
    [34, 18.8, 0],
  ] as const) {
    lamp(p.x + lx, p.z + lz, lry);
  }
  const termL1 = new THREE.PointLight("#eef8ff", 0, 26, 1.4);
  termL1.position.set(-4.0, 4.6, iz);
  gp.add(termL1);
  nightLights.push({ light: termL1, maxI: 5.0 });
  const termL2 = new THREE.PointLight("#fff0c8", 0, 24, 1.4);
  termL2.position.set(14.0, 4.8, iz + 4.0);
  gp.add(termL2);
  nightLights.push({ light: termL2, maxI: 4.5 });

  reserve(p.x - 25.5, 6.5, p.x + 39.0, p.z + 21.5);
  p._view = { x: p.x + 8, z: 3.5, lookX: p.x + 6, lookZ: p.z, pitch: 0.02 };
}

export function buildStasiun(ctx: TownContext, p: Place): void {
  const {
    RAIL_X,
    root,
    texMat,
    glossMat,
    porchBulbMat,
    registerPorchBulb,
    box,
    cyl,
    sign,
    addCol,
    addSurface,
    addRamp,
    reserve,
    nightLights,
    crossingGates,
    crossingLights,
  } = ctx;

  p._wx = 34;
  p._wz = 38;
  const gp = new THREE.Group();
  gp.position.set(p.x, 0, p.z);
  root.add(gp);

  const concBaseMat = texMat("#d2cec2", "stucco", 4, 1, 0.88, 0.02);
  const slateDeckMat = texMat("#5a6274", "paving", 6, 10, 0.84, 0.06);
  const royalBlueMat = glossMat("#1f4fd4", 0.3, 0.52);
  const darkSteelMat = glossMat("#262e42", 0.36, 0.55);
  const silverRibMat = glossMat("#dde4ee", 0.26, 0.65);
  const copperBeamMat = glossMat("#a4582a", 0.42, 0.45);
  const glassRoofMat = new THREE.MeshStandardMaterial({
    color: "#88b4e6",
    transparent: true,
    opacity: 0.46,
    roughness: 0.14,
    metalness: 0.28,
    side: THREE.DoubleSide,
  });
  const glassSideMat = new THREE.MeshStandardMaterial({
    color: "#7da8dc",
    transparent: true,
    opacity: 0.4,
    roughness: 0.12,
    metalness: 0.25,
    side: THREE.DoubleSide,
  });

  box(12.2, 0.85, 22.0, concBaseMat, -3.2, 0.425, 0, gp);
  box(11.6, 0.08, 21.4, slateDeckMat, -3.2, 0.86, 0, gp, 0, false);
  addSurface(p.x - 3.2, p.z, 12.2, 22.0, 0.9);
  for (let st = 0; st < 3; st++) {
    const sy = 0.28 * (st + 1);
    const sx = -10.4 + st * 0.55;
    box(0.58, sy, 10.5, "#dad6ca", sx, sy / 2, 0, gp, 0, false);
    addSurface(p.x + sx, p.z, 0.65, 10.5, sy);
  }

  const platLen = 36.0;
  const platforms = [
    { cx: 7.0, w: 5.4, yellowL: false, yellowR: true },
    { cx: 16.3, w: 4.0, yellowL: true, yellowR: false },
  ];
  for (const pl of platforms) {
    box(pl.w, 0.88, platLen, concBaseMat, pl.cx, 0.44, 0, gp);
    box(pl.w - 0.16, 0.08, platLen - 0.2, slateDeckMat, pl.cx, 0.9, 0, gp, 0, false);
    addSurface(p.x + pl.cx, p.z, pl.w, platLen, 0.94);
    if (pl.yellowR)
      box(
        0.24,
        0.04,
        platLen - 0.5,
        "#ffd23f",
        pl.cx + pl.w / 2 - 0.34,
        0.94,
        0,
        gp,
        0,
        false,
      );
    if (pl.yellowL)
      box(
        0.24,
        0.04,
        platLen - 0.5,
        "#ffd23f",
        pl.cx - pl.w / 2 + 0.34,
        0.94,
        0,
        gp,
        0,
        false,
      );
  }
  for (let st = 0; st < 3; st++) {
    const sy = 0.28 * (st + 1);
    const sz = platLen / 2 + 1.4 - st * 0.55;
    box(4.2, sy, 0.58, "#dad6ca", 7.0, sy / 2, sz, gp, 0, false);
    addSurface(p.x + 7.0, p.z + sz, 4.2, 0.65, sy);
  }

  const railMat = glossMat("#868d9a", 0.32, 0.75);

  const waveY = (z: number) => 7.65 + 3.05 * Math.cos((z / 19.8) * Math.PI * 0.52);
  const archY = (x: number, z: number) => {
    const u = (x - 11.1) / 8.2;
    return waveY(z) + 0.65 * (1 - u * u);
  };
  const ribZs: number[] = [];
  for (let i = 0; i <= 16; i++) ribZs.push(-19.0 + i * (38.0 / 16));
  const spanXs = [3.0, 6.2, 9.5, 12.8, 16.0, 19.2];

  for (const rz of ribZs) {
    for (let k = 0; k < spanXs.length - 1; k++) {
      const x0 = spanXs[k];
      const x1 = spanXs[k + 1];
      const y0 = archY(x0, rz);
      const y1 = archY(x1, rz);
      const len = Math.hypot(x1 - x0, y1 - y0);
      const rib = box(
        len + 0.08,
        0.22,
        0.18,
        silverRibMat,
        (x0 + x1) / 2,
        (y0 + y1) / 2,
        rz,
        gp,
        0,
        false,
      );
      rib.rotation.z = Math.atan2(y1 - y0, x1 - x0);
    }
  }
  for (let i = 0; i < ribZs.length - 1; i++) {
    const z0 = ribZs[i];
    const z1 = ribZs[i + 1];
    const zm = (z0 + z1) / 2;
    const dz = z1 - z0;
    const y0 = waveY(z0);
    const y1 = waveY(z1);
    const pitchX = -Math.atan2(y1 - y0, dz);
    const segL = Math.hypot(dz, y1 - y0) + 0.06;
    for (const [cx, cw, rollZ] of [
      [7.05, 8.2, 0.05],
      [15.15, 8.2, -0.05],
    ] as const) {
      const panel = new THREE.Mesh(
        new THREE.BoxGeometry(cw, 0.08, segL),
        glassRoofMat,
      );
      panel.position.set(cx, archY(cx, zm) + 0.12, zm);
      panel.rotation.set(pitchX, 0, rollZ);
      gp.add(panel);
    }
    for (const lx of [3.2, 8.5, 13.8, 19.0]) {
      const pur = box(
        0.14,
        0.14,
        segL,
        silverRibMat,
        lx,
        archY(lx, zm) - 0.08,
        zm,
        gp,
        0,
        false,
      );
      pur.rotation.x = pitchX;
    }
    const skirtTopY = archY(3.0, zm);
    const skirtBotY = Math.max(5.55, skirtTopY - 2.65);
    const skH = Math.hypot(2.2, skirtTopY - skirtBotY);
    const skPanel = new THREE.Mesh(
      new THREE.BoxGeometry(0.08, skH, segL),
      glassSideMat,
    );
    skPanel.position.set(1.9, (skirtTopY + skirtBotY) / 2, zm);
    skPanel.rotation.set(0, 0, -Math.atan2(2.2, skirtTopY - skirtBotY));
    gp.add(skPanel);
  }

  const colZs = [-16.0, -10.5, -5.0, 5.0, 10.5, 16.0];
  const colXs = [4.9, 8.8, 15.1, 17.5];
  for (const cz of colZs) {
    for (const cx of colXs) {
      const topY = archY(cx, cz) - 0.05;
      const hCol = topY - 0.9;
      cyl(
        0.13,
        0.14,
        hCol,
        royalBlueMat,
        cx,
        0.9 + hCol / 2,
        cz - 0.22,
        8,
        gp,
      );
      cyl(
        0.13,
        0.14,
        hCol,
        royalBlueMat,
        cx,
        0.9 + hCol / 2,
        cz + 0.22,
        8,
        gp,
      );
      box(0.32, 0.14, 0.72, darkSteelMat, cx, 0.97, cz, gp, 0, false);
      addCol(p.x + cx, p.z + cz, 0.42, 0.75, 99);
    }
    const pBulb = new THREE.Mesh(
      new THREE.SphereGeometry(0.12, 8, 6),
      porchBulbMat,
    );
    pBulb.position.set(7.0, archY(7.0, cz) - 0.35, cz);
    gp.add(pBulb);
    registerPorchBulb(pBulb);
    const pBulb2 = new THREE.Mesh(
      new THREE.SphereGeometry(0.12, 8, 6),
      porchBulbMat,
    );
    pBulb2.position.set(16.3, archY(16.3, cz) - 0.35, cz);
    gp.add(pBulb2);
  }
  box(0.24, 0.42, 34.0, silverRibMat, 8.8, 5.15, 0, gp, 0, false);
  box(0.26, 0.44, 34.0, copperBeamMat, 15.1, 5.15, 0, gp, 0, false);
  box(0.24, 0.42, 34.0, silverRibMat, 17.5, 5.15, 0, gp, 0, false);

  const brY = 5.6;
  box(18.8, 0.42, 5.6, darkSteelMat, 9.2, brY - 0.21, 0, gp);
  box(18.6, 0.06, 5.2, slateDeckMat, 9.2, brY + 0.03, 0, gp, 0, false);
  addSurface(p.x + 9.2, p.z, 18.8, 5.6, brY + 0.06);

  const addGlassRailSeg = (x1: number, x2: number, bz: number) => {
    const w = x2 - x1;
    const cx = (x1 + x2) / 2;
    box(w, 0.12, 0.14, darkSteelMat, cx, brY + 1.12, bz, gp, 0, false);
    box(w, 0.96, 0.06, glassSideMat, cx, brY + 0.56, bz, gp, 0, false);
    const nPosts = Math.max(2, Math.round(w / 2.2) + 1);
    for (let i = 0; i < nPosts; i++) {
      const px = x1 + (i / (nPosts - 1)) * w;
      box(0.1, 1.12, 0.12, royalBlueMat, px, brY + 0.56, bz, gp, 0, false);
    }
    addCol(p.x + cx, p.z + bz, w, 0.24, brY + 1.5, brY - 0.1);
  };
  addGlassRailSeg(-0.2, 5.9, -2.72);
  addGlassRailSeg(8.1, 18.6, -2.72);
  addGlassRailSeg(-0.2, 15.2, 2.72);
  addGlassRailSeg(17.4, 18.6, 2.72);
  box(0.14, 0.12, 5.56, darkSteelMat, 18.55, brY + 1.12, 0, gp, 0, false);
  box(0.06, 0.96, 5.44, glassSideMat, 18.55, brY + 0.56, 0, gp, 0, false);
  for (const ez of [-2.72, -0.9, 0.9, 2.72]) {
    box(0.12, 1.12, 0.1, royalBlueMat, 18.55, brY + 0.56, ez, gp, 0, false);
  }
  addCol(p.x + 18.55, p.z, 0.28, 5.6, brY + 1.5, brY - 0.1);
  for (const pz of [-2.4, 2.4]) {
    cyl(0.18, 0.2, brY - 0.85, royalBlueMat, -0.1, (brY + 0.85) / 2, pz, 8, gp);
    addCol(p.x - 0.1, p.z + pz, 0.48, 0.48, brY);
  }

  const addEscalator = (
    x0: number,
    y0: number,
    z0: number,
    x1: number,
    y1: number,
    z1: number,
    width = 1.25,
  ) => {
    const low = y0 <= y1 ? { x: x0, y: y0, z: z0 } : { x: x1, y: y1, z: z1 };
    const high = y0 <= y1 ? { x: x1, y: y1, z: z1 } : { x: x0, y: y0, z: z0 };
    const dx = high.x - low.x;
    const dy = high.y - low.y;
    const dz = high.z - low.z;
    const horiz = Math.hypot(dx, dz);
    const len = Math.hypot(horiz, dy);
    const ux = dx / horiz;
    const uz = dz / horiz;
    const yaw = Math.atan2(dx, dz);
    const pitch = Math.atan2(dy, horiz);
    const trimH = 0.28;
    const mx = (low.x + high.x) / 2;
    const my = (low.y + high.y) / 2;
    const mz = (low.z + high.z) / 2;
    const eg = new THREE.Group();
    eg.position.set(mx, my, mz);
    eg.rotation.y = yaw;
    gp.add(eg);
    const tilt = new THREE.Group();
    tilt.rotation.x = -pitch;
    eg.add(tilt);
    const inclLen = Math.max(0.5, len - trimH * 2.2);
    box(width, 0.24, inclLen + 0.35, "#2d3342", 0, -0.1, 0, tilt, 0, false);
    for (const s of [-1, 1]) {
      box(
        0.14,
        0.88,
        inclLen + 0.22,
        silverRibMat,
        s * (width / 2 + 0.06),
        0.38,
        0,
        tilt,
        0,
        false,
      );
      box(
        0.16,
        0.1,
        inclLen + 0.16,
        "#161820",
        s * (width / 2 + 0.06),
        0.85,
        0,
        tilt,
        0,
        false,
      );
    }
    const steps = Math.max(8, Math.round(len / 0.42));
    for (let i = 0; i < steps; i++) {
      const lz = -inclLen / 2 + (i + 0.5) * (inclLen / steps);
      box(width - 0.08, 0.04, 0.14, "#4c5468", 0, 0.03, lz, tilt, 0, false);
    }

    const bLand = new THREE.Group();
    bLand.position.set(low.x - ux * 0.22, low.y, low.z - uz * 0.22);
    bLand.rotation.y = yaw;
    gp.add(bLand);
    box(width + 0.28, 0.08, 1.05, "#2d3342", 0, 0.04, 0.15, bLand, 0, false);
    box(
      width - 0.04,
      0.02,
      0.55,
      "#687288",
      0,
      0.085,
      -0.05,
      bLand,
      0,
      false,
    );
    for (const s of [-1, 1]) {
      const sx = s * (width / 2 + 0.06);
      box(0.14, 0.88, 0.96, silverRibMat, sx, 0.44, 0.14, bLand, 0, false);
      box(0.16, 0.1, 0.96, "#161820", sx, 0.9, 0.14, bLand, 0, false);
      const cap = cyl(
        0.18,
        0.18,
        0.16,
        "#161820",
        sx,
        0.77,
        -0.34,
        10,
        bLand,
        false,
      );
      cap.rotation.z = Math.PI / 2;
    }

    const tLand = new THREE.Group();
    tLand.position.set(high.x + ux * 0.14, high.y, high.z + uz * 0.14);
    tLand.rotation.y = yaw;
    gp.add(tLand);
    box(width + 0.28, 0.1, 0.85, "#2d3342", 0, -0.04, -0.1, tLand, 0, false);
    for (const s of [-1, 1]) {
      const sx = s * (width / 2 + 0.06);
      box(0.14, 0.88, 0.82, silverRibMat, sx, 0.44, -0.1, tLand, 0, false);
      box(0.16, 0.1, 0.84, "#161820", sx, 0.9, -0.1, tLand, 0, false);
      const capT = cyl(
        0.18,
        0.18,
        0.16,
        "#161820",
        sx,
        0.77,
        0.3,
        10,
        tLand,
        false,
      );
      capT.rotation.z = Math.PI / 2;
    }
  };

  for (const ez of [-1.75, 0.0, 1.75]) {
    addEscalator(-6.2, 0.9, ez, -0.15, brY, ez, 1.25);
  }
  addRamp(p.x - 6.3, p.z - 2.4, p.x - 0.1, p.z + 2.4, 0.9, brY + 0.06, "x");

  addEscalator(7.0, 0.94, -9.4, 7.0, brY, -2.7, 1.45);
  addRamp(p.x + 6.1, p.z - 9.5, p.x + 7.9, p.z - 2.6, 0.94, brY + 0.06, "z");
  addEscalator(16.3, brY, 2.7, 16.3, 0.94, 9.4, 1.45);
  addRamp(p.x + 15.4, p.z + 2.6, p.x + 17.2, p.z + 9.5, brY + 0.06, 0.94, "z");

  box(0.32, 1.25, 11.4, royalBlueMat, -0.35, brY + 1.55, 0, gp, 0, false);
  sign(
    "STASIUN SUKAMAJU",
    "#1f4fd4",
    "#ffffff",
    10.6,
    1.05,
    -0.53,
    brY + 1.55,
    0,
    -Math.PI / 2,
    gp,
  );
  box(0.24, 1.05, 3.6, "#1a2030", 7.0, 4.15, 7.2, gp, 0, false);
  sign(
    "KRL COMMUTER • JALUR 1",
    "#141a28",
    "#ffd23f",
    3.3,
    0.85,
    6.86,
    4.15,
    7.2,
    -Math.PI / 2,
    gp,
  );
  sign(
    "KRL COMMUTER • JALUR 1",
    "#141a28",
    "#ffd23f",
    3.3,
    0.85,
    7.14,
    4.15,
    7.2,
    Math.PI / 2,
    gp,
  );

  box(
    4.2,
    0.14,
    360,
    texMat("#ffffff", "ballast", 2, 95, 0.94, 0.0),
    RAIL_X,
    0.07,
    0,
    root,
    0,
    false,
  );
  addSurface(RAIL_X, 0, 4.2, 360, 0.14);
  for (const k of [-0.75, 0.75]) {
    box(0.12, 0.16, 360, railMat, RAIL_X + k, 0.16, 0, root, 0, false);
  }
  for (let tz = -178; tz <= 178; tz += 1.6) {
    if (Math.abs(tz) < 5.6) continue;
    box(2.4, 0.09, 0.28, "#6b4a2a", RAIL_X, 0.11, tz, root, 0, false);
  }
  box(3.4, 0.15, 10.6, "#b8b4aa", RAIL_X, 0.08, 0, root, 0, false);
  for (const [gx, gz, s] of [
    [RAIL_X - 3.0, -5.8, 1],
    [RAIL_X + 3.0, 5.8, -1],
  ] as const) {
    box(0.35, 1.3, 0.35, "#22202a", gx, 0.65, gz, root);
    addCol(gx, gz, 0.42, 0.42, 99);
    addCol(gx, gz - s * 1.1, 0.3, 0.3, 99);
    const arm = new THREE.Group();
    arm.position.set(gx, 1.1, gz);
    arm.rotation.x = s * 0.42;
    root.add(arm);
    box(0.14, 5.2, 0.14, "#ffd23f", 0, 2.6, 0, arm);
    for (let b = 0; b < 5; b++)
      box(0.16, 0.45, 0.16, "#22202a", 0, 0.7 + b * 0.95, 0, arm);
    crossingGates.push({ arm, side: s });
    const pz = gz - s * 1.1;
    cyl(0.06, 0.06, 3.1, "#d0d4dc", gx, 1.55, pz, 6, root);
    const x1 = box(0.16, 1.2, 0.06, "#d8453a", gx, 2.85, pz, root);
    x1.rotation.z = 0.75;
    const x2 = box(0.16, 1.2, 0.06, "#ffffff", gx, 2.85, pz, root);
    x2.rotation.z = -0.75;
    box(0.16, 0.28, 0.65, "#22202a", gx, 2.15, pz, root);
    for (const [dz, phase] of [
      [-0.18, 0],
      [0.18, 1],
    ] as const) {
      const lm = new THREE.MeshBasicMaterial({ color: "#4a1818" });
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 6), lm);
      bulb.position.set(gx + (s > 0 ? -0.1 : 0.1), 2.15, pz + dz);
      root.add(bulb);
      crossingLights.push({ mat: lm, phase });
    }
  }

  const stL1 = new THREE.PointLight("#d8ebff", 0, 22, 1.5);
  stL1.position.set(-2.2, 6.2, 0);
  gp.add(stL1);
  nightLights.push({ light: stL1, maxI: 4.5 });
  const stL2 = new THREE.PointLight("#fff0cc", 0, 26, 1.4);
  stL2.position.set(12.5, 8.2, 0);
  gp.add(stL2);
  nightLights.push({ light: stL2, maxI: 5.2 });

  reserve(p.x - 12, p.z - 22, p.x + 22, p.z + 22);
  p._view = { x: 112, z: p.z + 8, lookX: p.x + 8, lookZ: p.z, pitch: 0.05 };
}
