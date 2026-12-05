import * as THREE from "three";
import type { TownContext } from "@/world/townContext";

export function buildPerumahanAndExtras(ctx: TownContext): void {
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
    addLocalCol,
    addLocalSurface,
    addContactAO,
    reserve,
    overlapsAny,
    winMat,
    makeNeonMat,
    tree,
    addRoster,
    addPlnBox,
    addPorchLight,
    addFramedWindow,
    addVinePatch,
  } = ctx;

  const pal = [
    "#f2c9a0",
    "#cfe3c4",
    "#f6d9e0",
    "#cde0f2",
    "#f4e6b0",
    "#e8d0f0",
    "#e7d6b8",
  ];
  const roofPal = ["#b5523b", "#c0573f", "#8a5a3a"];
  const glassRailMat = new THREE.MeshStandardMaterial({
    color: "#b4d6ea",
    transparent: true,
    opacity: 0.42,
    roughness: 0.12,
    metalness: 0.25,
  });
  const bushMat = texMat("#467d34", "foliage", 2, 2, 0.9);
  const bushDarkMat = texMat("#336026", "foliage", 2, 2, 0.92);

  function buildHouseV1(gp: THREE.Group, x: number, z: number, ry: number) {
    addContactAO(0, 0, 7.2, 6.0, gp, 0.02);
    const whiteWall = texMat("#f4f2ec", "stucco", 2, 1, 0.85, 0.02);
    const greigeWall = texMat("#d6cfc0", "stucco", 2, 1, 0.88, 0.02);
    const beigeStone = texMat("#cfc5b0", "stone", 1, 3, 0.92, 0.02);
    const darkBrick = texMat("#3c4048", "stone", 1, 2, 0.92, 0.04);
    const baseStone = texMat("#afa788", "stone", 3, 1, 0.93, 0.02);
    const woodTeak = texMat("#cf8e48", "wood", 2, 1, 0.72, 0.04);
    const woodFrame = texMat("#7b4c28", "wood", 1, 2, 0.76, 0.04);

    box(7.0, 0.3, 5.8, baseStone, 0, 0.15, -0.1, gp);
    box(6.8, 3.35, 5.6, greigeWall, 0, 1.68, -0.1, gp);
    hipRoof(6.6, 5.4, 1.85, "#4c515a", 3.32, gp, 0.55);

    box(4.6, 0.2, 1.9, whiteWall, -1.45, 3.42, 3.15, gp);
    box(3.0, 0.22, 2.0, whiteWall, 2.25, 3.74, 3.1, gp);
    box(0.24, 3.82, 2.0, whiteWall, 3.63, 1.91, 3.1, gp);
    box(2.75, 0.14, 1.0, whiteWall, 2.05, 3.22, 3.25, gp, 0, false);
    box(3.45, 0.14, 1.15, woodTeak, -1.15, 2.86, 3.1, gp);

    box(1.12, 3.68, 0.34, beigeStone, 0.85, 1.84, 2.82, gp);
    box(
      7.2,
      0.16,
      1.45,
      texMat("#e0ddd4", "paving", 4, 1, 0.86),
      0,
      0.08,
      3.4,
      gp,
      0,
      false,
    );
    addLocalSurface(x, z, ry, 0, 3.4, 7.2, 1.45, 0.16);

    box(2.65, 2.45, 0.09, whiteWall, -1.15, 1.42, 2.72, gp, 0, false);
    box(1.36, 2.12, 0.1, woodFrame, -1.15, 1.2, 2.74, gp, 0, false);
    box(1.22, 2.02, 0.12, "#e6e2da", -1.15, 1.18, 2.76, gp, 0, false);
    box(0.04, 1.98, 0.14, "#7a756c", -1.15, 1.18, 2.77, gp, 0, false);
    for (const hx of [-1.25, -1.05])
      box(0.03, 0.34, 0.05, "#3c4048", hx, 1.15, 2.84, gp, 0, false);
    for (const sx of [-2.05, -0.25]) {
      box(0.46, 2.02, 0.11, woodFrame, sx, 1.2, 2.74, gp, 0, false);
      const sl = new THREE.Mesh(new THREE.PlaneGeometry(0.32, 1.86), winMat());
      sl.position.set(sx, 1.2, 2.81);
      gp.add(sl);
    }
    for (const [tx, tw] of [
      [-2.05, 0.38],
      [-1.15, 1.22],
      [-0.25, 0.38],
    ] as const) {
      box(tw + 0.08, 0.28, 0.1, woodFrame, tx, 2.44, 2.74, gp, 0, false);
      const tr = new THREE.Mesh(new THREE.PlaneGeometry(tw, 0.18), winMat());
      tr.position.set(tx, 2.44, 2.81);
      gp.add(tr);
    }
    addPorchLight(0.18, 2.12, 2.8, 0, gp);
    addPlnBox(-3.32, 1.55, 2.72, 0, 3.25, gp);

    box(1.75, 2.42, 0.1, whiteWall, 2.38, 1.42, 2.72, gp, 0, false);
    for (const rx of [2.04, 2.72]) {
      box(0.56, 1.86, 0.11, woodFrame, rx, 1.22, 2.75, gp, 0, false);
      const rw = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 1.7), winMat());
      rw.position.set(rx, 1.22, 2.82);
      gp.add(rw);
    }
    box(1.32, 0.28, 0.1, woodFrame, 2.38, 2.38, 2.75, gp, 0, false);
    const rtr = new THREE.Mesh(new THREE.PlaneGeometry(1.18, 0.18), winMat());
    rtr.position.set(2.38, 2.38, 2.82);
    gp.add(rtr);

    for (let s = 0; s < 6; s++)
      box(
        0.68,
        0.1,
        0.26,
        "#d6d2c8",
        -3.02,
        0.32 + s * 0.38,
        2.55 - s * 0.28,
        gp,
        0,
        false,
      );
    box(0.28, 3.2, 0.28, darkBrick, -3.48, 1.6, 3.72, gp);
    addFramedWindow(3.4, 1.78, -0.3, Math.PI / 2, gp, 1.1, 1.02);

    for (const [fx, fw] of [
      [-2.75, 1.35],
      [2.42, 2.25],
    ] as const) {
      box(fw, 0.48, 0.18, baseStone, fx, 0.24, 4.1, gp);
      box(fw + 0.04, 0.06, 0.22, whiteWall, fx, 0.5, 4.1, gp, 0, false);
      box(fw, 0.05, 0.05, "#f4f4f2", fx, 1.06, 4.1, gp, 0, false);
      const bars = Math.max(4, Math.floor(fw / 0.18));
      for (let b = 0; b <= bars; b++) {
        box(
          0.032,
          0.56,
          0.032,
          "#f4f4f2",
          fx - fw / 2 + b * (fw / bars),
          0.78,
          4.1,
          gp,
          0,
          false,
        );
      }
      addLocalCol(x, z, ry, fx, 4.1, fw + 0.15, 0.28, 1.15);
    }
    for (const gx of [-3.52, -2.02, 1.24, 3.58]) {
      box(0.3, 1.22, 0.3, darkBrick, gx, 0.61, 4.1, gp);
      addLocalCol(x, z, ry, gx, 4.1, 0.34, 0.34, 1.25);
    }
    for (const bx of [1.85, 2.52, 3.12]) {
      const sh = new THREE.Mesh(leafCrownGeo, bushMat);
      sh.scale.set(0.32, 0.28, 0.26);
      sh.position.set(bx, 0.68, 3.72);
      gp.add(sh);
    }
  }

  function buildHouseV2(gp: THREE.Group, x: number, z: number, ry: number) {
    addContactAO(0, 0, 7.0, 6.0, gp, 0.02);
    const creamWall = texMat("#ece4d2", "stucco", 2, 1, 0.86, 0.02);
    const sandAccent = texMat("#dcd0b4", "stucco", 1, 1, 0.88, 0.02);
    const whiteTrim = texMat("#f5f5f2", "stucco", 1, 1, 0.84, 0.02);
    const grayStone = texMat("#7e8288", "stone", 1, 3, 0.92, 0.02);
    const darkWood = texMat("#462c1f", "wood", 1, 2, 0.74, 0.04);
    const roofDark = texMat("#363a42", "roof", 3, 2, 0.82, 0.06);

    box(7.0, 0.28, 5.6, grayStone, 0, 0.14, -0.2, gp);
    box(6.8, 3.45, 5.4, creamWall, 0, 1.725, -0.2, gp);
    box(4.1, 1.05, 4.8, creamWall, 1.15, 3.92, -0.45, gp);

    const roofL = box(3.0, 0.18, 5.8, roofDark, -2.05, 3.85, -0.25, gp);
    roofL.rotation.x = 0.28;
    const roofR = box(4.5, 0.18, 5.9, roofDark, 1.15, 4.78, -0.35, gp);
    roofR.rotation.x = 0.28;
    box(0.14, 0.28, 5.85, whiteTrim, -3.52, 3.88, -0.25, gp, 0, false).rotation.x =
      0.28;
    box(0.14, 0.28, 5.95, whiteTrim, 3.38, 4.8, -0.35, gp, 0, false).rotation.x =
      0.28;

    box(1.55, 3.85, 0.42, sandAccent, -2.75, 1.92, 2.55, gp);
    for (const gy of [0.95, 1.78, 2.62, 3.42]) {
      box(1.58, 0.045, 0.45, "#aba088", -2.75, gy, 2.55, gp, 0, false);
    }

    box(3.15, 0.62, 0.1, darkWood, 1.15, 3.88, 1.96, gp, 0, false);
    const clWin = new THREE.Mesh(new THREE.PlaneGeometry(2.96, 0.46), winMat());
    clWin.position.set(1.15, 3.88, 2.02);
    gp.add(clWin);
    for (const mx of [0.4, 1.15, 1.9])
      box(0.06, 0.48, 0.04, darkWood, mx, 3.88, 2.04, gp, 0, false);

    box(4.45, 0.24, 1.65, whiteTrim, 1.05, 3.12, 3.05, gp);
    box(1.65, 0.14, 0.85, whiteTrim, -1.55, 2.98, 2.85, gp, 0, false);
    for (const cx of [-0.55, 2.72]) {
      box(0.4, 3.02, 0.4, grayStone, cx, 1.51, 3.55, gp);
      addLocalCol(x, z, ry, cx, 3.55, 0.44, 0.44, 99);
    }

    box(1.68, 2.3, 0.12, darkWood, 1.08, 1.24, 2.5, gp, 0, false);
    box(0.05, 2.2, 0.14, "#24160f", 1.08, 1.22, 2.52, gp, 0, false);
    for (const hy of [0.65, 1.05, 1.45, 1.85])
      box(1.52, 0.035, 0.14, "#2e1c12", 1.08, hy, 2.52, gp, 0, false);
    for (const hx of [0.96, 1.2])
      box(0.035, 0.36, 0.06, "#d0d4dc", hx, 1.14, 2.58, gp, 0, false);
    for (const sx of [0.02, 2.14]) {
      box(0.42, 2.15, 0.1, darkWood, sx, 1.22, 2.5, gp, 0, false);
      const sl = new THREE.Mesh(new THREE.PlaneGeometry(0.28, 1.98), winMat());
      sl.position.set(sx, 1.22, 2.56);
      gp.add(sl);
    }

    box(1.42, 1.82, 0.1, darkWood, -1.35, 1.38, 2.5, gp, 0, false);
    const lw = new THREE.Mesh(new THREE.PlaneGeometry(1.24, 1.66), winMat());
    lw.position.set(-1.35, 1.38, 2.56);
    gp.add(lw);
    box(0.06, 1.66, 0.04, darkWood, -1.48, 1.38, 2.58, gp, 0, false);
    for (const bx of [-1.72, -1.02, 0.05, 0.72, 1.42, 2.1]) {
      box(0.46, 0.16, 0.08, darkWood, bx, 2.66, 2.5, gp, 0, false);
      box(0.36, 0.09, 0.09, "#9ab0c4", bx, 2.66, 2.51, gp, 0, false);
    }
    addPorchLight(2.42, 2.25, 2.54, 0, gp);
    addFramedWindow(-3.4, 1.75, -0.4, -Math.PI / 2, gp, 1.08, 1.0);
    addFramedWindow(3.4, 1.75, -0.4, Math.PI / 2, gp, 1.08, 1.0);

    box(
      3.45,
      0.18,
      1.35,
      texMat("#b8745c", "paving", 3, 2, 0.84),
      1.08,
      0.09,
      3.1,
      gp,
      0,
      false,
    );
    box(
      3.35,
      0.08,
      1.85,
      texMat("#e4e6e8", "paving", 2, 2, 0.86),
      -1.78,
      0.04,
      3.35,
      gp,
      0,
      false,
    );
    addLocalSurface(x, z, ry, 0, 3.3, 6.8, 1.8, 0.16);
    box(2.85, 0.24, 1.15, whiteTrim, 1.85, 0.12, 3.88, gp, 0, false);
    box(
      2.55,
      0.27,
      0.86,
      texMat("#66a646", "grass", 2, 1, 0.92),
      1.85,
      0.14,
      3.88,
      gp,
      0,
      false,
    );
    for (const sx of [-3.46, 3.46]) {
      box(0.16, 1.18, 2.25, whiteTrim, sx, 0.59, 3.22, gp);
      addLocalCol(x, z, ry, sx, 3.22, 0.24, 2.25, 1.25);
    }
  }

  function buildHouseV3(gp: THREE.Group, x: number, z: number, ry: number) {
    addContactAO(0, 0, 7.4, 6.2, gp, 0.02);
    const whiteBox = texMat("#f2f0ea", "stucco", 2, 1, 0.84, 0.02);
    const warmGray = texMat("#5a5854", "stucco", 2, 1, 0.86, 0.02);
    const darkRim = glossMat("#282b32", 0.42, 0.28);
    const teakSoffit = texMat("#8f5930", "wood", 3, 2, 0.72, 0.04);
    const warmGlass = makeNeonMat("#ffd08a", 0.22, 1.05);

    box(
      7.2,
      0.22,
      5.8,
      texMat("#7e7d78", "stone", 3, 1, 0.92),
      0,
      0.11,
      -0.15,
      gp,
    );
    box(7.0, 3.15, 5.5, warmGray, 0, 1.58, -0.25, gp);
    box(3.35, 0.24, 1.95, warmGray, -2.05, 2.95, 3.15, gp);
    box(3.15, 0.08, 1.75, teakSoffit, -2.05, 2.81, 3.15, gp, 0, false);
    box(0.24, 2.88, 1.85, warmGray, -3.62, 1.44, 3.15, gp);
    addLocalCol(x, z, ry, -3.62, 3.15, 0.3, 1.85, 99);
    for (let s = 0; s < 10; s++)
      box(0.08, 2.65, 0.08, teakSoffit, -3.35 + s * 0.24, 1.38, 2.52, gp, 0, false);
    box(2.25, 0.2, 1.55, darkRim, 2.55, 2.92, 3.05, gp);
    box(2.05, 0.07, 1.38, teakSoffit, 2.55, 2.8, 3.05, gp, 0, false);
    cyl(0.09, 0.09, 2.75, darkRim, 3.45, 1.4, 3.55, 8, gp);
    addLocalCol(x, z, ry, 3.45, 3.55, 0.28, 0.28, 99);
    for (const wx of [-0.45, 1.05]) {
      box(1.18, 2.45, 0.1, darkRim, wx, 1.42, 2.5, gp, 0, false);
      const gw = new THREE.Mesh(
        new THREE.PlaneGeometry(1.04, 2.28),
        warmGlass,
      );
      gw.position.set(wx, 1.42, 2.56);
      gp.add(gw);
      box(0.04, 2.28, 0.04, darkRim, wx, 1.42, 2.58, gp, 0, false);
    }
    box(1.15, 2.4, 0.1, teakSoffit, 2.55, 1.35, 2.52, gp, 0, false);
    addPorchLight(1.82, 2.28, 2.56, 0, gp);

    box(6.6, 3.15, 5.2, warmGray, 0, 4.72, -0.45, gp);
    box(5.05, 0.3, 1.65, whiteBox, -0.35, 6.18, 2.25, gp);
    box(5.05, 0.26, 1.65, whiteBox, -0.35, 3.26, 2.25, gp);
    box(0.52, 3.15, 1.65, whiteBox, -2.62, 4.72, 2.25, gp);
    box(0.52, 3.15, 1.65, whiteBox, 1.92, 4.72, 2.25, gp);
    box(4.15, 0.14, 1.35, teakSoffit, -0.35, 5.95, 2.38, gp, 0, false);
    box(4.1, 0.14, 1.55, darkRim, -0.35, 6.06, 2.48, gp, 0, false);
    const upPan = new THREE.Mesh(
      new THREE.PlaneGeometry(3.85, 2.25),
      warmGlass,
    );
    upPan.position.set(-0.35, 4.62, 2.2);
    gp.add(upPan);
    for (const mx of [-1.32, -0.35, 0.62])
      box(0.05, 2.26, 0.04, darkRim, mx, 4.62, 2.23, gp, 0, false);
    box(4.02, 0.88, 0.06, glassRailMat, -0.35, 3.82, 3.0, gp, 0, false);
    box(4.05, 0.05, 0.08, darkRim, -0.35, 4.26, 3.0, gp, 0, false);
    for (const lx of [-1.4, -0.35, 0.7]) {
      const dl = new THREE.Mesh(
        new THREE.SphereGeometry(0.055, 6, 5),
        porchBulbMat,
      );
      dl.position.set(lx, 5.86, 2.75);
      gp.add(dl);
      registerPorchBulb(dl);
    }
    const rUp = new THREE.Mesh(new THREE.PlaneGeometry(1.32, 2.15), warmGlass);
    rUp.position.set(2.82, 4.62, 2.2);
    gp.add(rUp);
    box(1.55, 0.14, 1.05, darkRim, 2.82, 5.82, 2.58, gp, 0, false);
    box(1.45, 0.82, 0.06, glassRailMat, 2.82, 3.8, 2.85, gp, 0, false);

    box(7.85, 0.22, 6.85, darkRim, 0, 6.88, 0.15, gp);
    box(7.45, 0.16, 6.45, teakSoffit, 0, 6.68, 0.15, gp);
    addFramedWindow(-3.52, 4.72, -0.6, -Math.PI / 2, gp, 1.15, 1.25);
    addFramedWindow(3.52, 4.72, -0.6, Math.PI / 2, gp, 1.15, 1.25);

    box(
      7.2,
      0.1,
      1.75,
      texMat("#c4c2bc", "paving", 4, 1, 0.86),
      0,
      0.05,
      3.35,
      gp,
      0,
      false,
    );
    addLocalSurface(x, z, ry, 0, 3.35, 7.2, 1.75, 0.1);
    box(
      4.25,
      0.42,
      0.62,
      texMat("#9c9a94", "stone", 3, 1, 0.9),
      0.72,
      0.21,
      3.92,
      gp,
    );
    addLocalCol(x, z, ry, 0.72, 3.92, 4.3, 0.68, 0.92);
    for (let b = 0; b < 7; b++) {
      const sh = new THREE.Mesh(leafCrownGeo, b % 2 ? bushMat : bushDarkMat);
      sh.scale.set(0.36, 0.34, 0.3);
      sh.position.set(-1.12 + b * 0.62, 0.62, 3.92);
      gp.add(sh);
    }
  }

  function buildHouseV4(gp: THREE.Group, x: number, z: number, ry: number) {
    addContactAO(0, 0, 7.2, 6.0, gp, 0.02);
    const concreteMat = texMat("#a8a6a0", "stucco", 2, 1, 0.88, 0.03);
    const whitePlaster = texMat("#efece4", "stucco", 2, 1, 0.85, 0.02);
    const teakSlat = texMat("#8b542c", "wood", 1, 3, 0.76, 0.04);
    const darkFrame = glossMat("#2d2926", 0.42, 0.22);

    box(
      7.0,
      0.22,
      5.6,
      texMat("#8d8b84", "stone", 3, 1, 0.92),
      0,
      0.11,
      -0.2,
      gp,
    );
    box(6.8, 6.15, 5.4, whitePlaster, 0, 3.08, -0.25, gp);
    box(0.28, 6.1, 1.45, whitePlaster, 3.36, 3.05, 2.55, gp);
    box(0.28, 6.1, 1.25, whitePlaster, -3.38, 3.05, 2.4, gp);
    box(3.55, 0.24, 1.45, whitePlaster, 1.72, 3.22, 2.55, gp);
    box(3.55, 0.24, 1.45, whitePlaster, 1.72, 5.82, 2.55, gp);
    box(3.45, 0.75, 4.4, concreteMat, 1.65, 6.22, -0.4, gp, 0, false);

    box(3.75, 3.55, 5.95, concreteMat, -1.62, 4.78, -0.05, gp);
    for (const sy of [3.85, 4.78, 5.72])
      box(3.78, 0.035, 0.05, "#686660", -1.62, sy, 2.93, gp, 0, false);
    for (const sx of [-2.85, -1.62, -0.4])
      box(0.035, 3.55, 0.05, "#686660", sx, 4.78, 2.93, gp, 0, false);
    for (const [wy, wz] of [
      [5.45, 2.94],
      [4.18, 2.94],
      [1.65, 2.48],
    ] as const) {
      box(2.55, 0.44, 0.1, darkFrame, -1.78, wy, wz, gp, 0, false);
      const sw = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 0.32), winMat());
      sw.position.set(-1.78, wy, wz + 0.06);
      gp.add(sw);
      box(0.05, 0.34, 0.04, darkFrame, -1.42, wy, wz + 0.08, gp, 0, false);
    }

    for (let k = 0; k < 10; k++) {
      box(0.065, 2.48, 0.14, teakSlat, 0.28 + k * 0.13, 4.54, 2.86, gp, 0, false);
    }
    box(1.58, 2.15, 0.1, teakSlat, 2.38, 4.44, 2.44, gp, 0, false);
    const bDoor = new THREE.Mesh(new THREE.PlaneGeometry(1.38, 1.98), winMat());
    bDoor.position.set(2.38, 4.44, 2.5);
    gp.add(bDoor);
    box(0.06, 2.0, 0.04, teakSlat, 2.38, 4.44, 2.52, gp, 0, false);
    box(1.75, 0.88, 0.06, glassRailMat, 2.42, 3.78, 3.22, gp, 0, false);
    cyl(0.18, 0.14, 0.34, "#e4e0d8", 2.95, 3.5, 2.95, 8, gp, false);
    const bPl = new THREE.Mesh(leafCrownGeo, bushMat);
    bPl.scale.set(0.32, 0.45, 0.32);
    bPl.position.set(2.95, 4.02, 2.95);
    gp.add(bPl);

    box(0.95, 2.28, 0.12, teakSlat, 0.96, 1.24, 2.44, gp, 0, false);
    for (const sx of [0.34, 1.58]) {
      box(0.28, 2.24, 0.1, darkFrame, sx, 1.24, 2.44, gp, 0, false);
      const sl = new THREE.Mesh(new THREE.PlaneGeometry(0.18, 2.08), winMat());
      sl.position.set(sx, 1.24, 2.5);
      gp.add(sl);
    }
    box(1.22, 1.82, 0.1, teakSlat, 2.58, 1.38, 2.44, gp, 0, false);
    const rLw = new THREE.Mesh(new THREE.PlaneGeometry(1.04, 1.66), winMat());
    rLw.position.set(2.58, 1.38, 2.5);
    gp.add(rLw);
    box(0.05, 1.66, 0.04, teakSlat, 2.58, 1.38, 2.52, gp, 0, false);
    addPorchLight(1.85, 1.72, 2.48, 0, gp);
    addPorchLight(3.22, 1.72, 2.48, 0, gp);
    addFramedWindow(-3.45, 4.65, -0.5, -Math.PI / 2, gp, 1.05, 0.85);
    addFramedWindow(3.45, 1.75, -0.5, Math.PI / 2, gp, 1.05, 1.0);

    box(
      7.0,
      0.06,
      1.75,
      texMat("#6ea848", "grass", 3, 1, 0.92),
      0,
      0.03,
      3.35,
      gp,
      0,
      false,
    );
    for (let st = 0; st < 4; st++) {
      box(
        2.45,
        0.08,
        0.28,
        "#dcdad2",
        1.62,
        0.05,
        2.85 + st * 0.4,
        gp,
        0,
        false,
      );
    }
    addLocalSurface(x, z, ry, 0, 3.35, 7.0, 1.75, 0.09);
    for (let b = 0; b < 6; b++) {
      const sh = new THREE.Mesh(leafCrownGeo, b % 2 ? bushMat : bushDarkMat);
      sh.scale.set(0.42, 0.44, 0.36);
      sh.position.set(-3.1 + b * 0.56, 0.44, 3.32 + (b % 2) * 0.28);
      gp.add(sh);
    }
    const rSh = new THREE.Mesh(leafCrownGeo, bushMat);
    rSh.scale.set(0.38, 0.42, 0.34);
    rSh.position.set(3.05, 0.42, 3.55);
    gp.add(rSh);
    for (const sx of [-3.46, 3.46]) {
      box(0.16, 0.65, 1.75, whitePlaster, sx, 0.32, 3.4, gp);
      addLocalCol(x, z, ry, sx, 3.4, 0.32, 1.85, 1.55);
    }
  }

  const APPLY_MODERN_HOUSES_RANDOMLY = true;
  let hi = 0;
  const tryHouse = (x: number, z: number, ry: number, forcedVariant = 0) => {
    const rot = Math.abs(Math.sin(ry)) > 0.5;
    const hw = rot ? 4.3 : 3.9;
    const hd = rot ? 3.9 : 4.3;
    if (overlapsAny(x - hw, z - hd, x + hw, z + hd)) return false;
    const gp = new THREE.Group();
    gp.position.set(x, 0, z);
    gp.rotation.y = ry;
    root.add(gp);

    const modernVariant =
      forcedVariant ||
      (APPLY_MODERN_HOUSES_RANDOMLY
        ? (Math.abs(Math.round(x * 7 + z * 13 + hi * 3)) % 4) + 1
        : 0);
    hi++;

    if (modernVariant === 1) {
      buildHouseV1(gp, x, z, ry);
      addCol(x, z, rot ? 5.8 : 7.0, rot ? 7.0 : 5.8);
      reserve(x - hw, z - hd, x + hw, z + hd);
      return true;
    }
    if (modernVariant === 2) {
      buildHouseV2(gp, x, z, ry);
      addCol(x, z, rot ? 5.6 : 7.0, rot ? 7.0 : 5.6);
      reserve(x - hw, z - hd, x + hw, z + hd);
      return true;
    }
    if (modernVariant === 3) {
      buildHouseV3(gp, x, z, ry);
      addCol(x, z, rot ? 5.8 : 7.2, rot ? 7.2 : 5.8);
      reserve(x - hw, z - hd, x + hw, z + hd);
      return true;
    }
    if (modernVariant === 4) {
      buildHouseV4(gp, x, z, ry);
      addCol(x, z, rot ? 5.6 : 7.0, rot ? 7.0 : 5.6);
      reserve(x - hw, z - hd, x + hw, z + hd);
      return true;
    }

    const c = pal[hi % pal.length];
    const rc = roofPal[hi % roofPal.length];
    const isOldHouse = hi % 3 === 0;
    addContactAO(0, 0, 6.8, 5.8, gp, 0.02);
    const hWallMat = texMat(
      c,
      isOldHouse ? "stuccoAged" : "stucco",
      2,
      1,
      isOldHouse ? 0.91 : 0.87,
      0.02,
    );
    const hStoneMat = texMat(
      isOldHouse ? "#a4a194" : "#b8b4a6",
      "stone",
      2,
      1,
      0.92,
      0.02,
    );
    const hTrimMat = texMat("#e8e2d2", "stucco", 1, 1, 0.86, 0.02);
    box(7.05, 0.38, 6.05, hStoneMat, 0, 0.19, 0, gp);
    box(7.14, 0.07, 6.14, hTrimMat, 0, 0.4, 0, gp, 0, false);
    box(6.8, 3.6, 5.8, hWallMat, 0, 1.8, 0, gp);
    box(7.02, 0.13, 6.02, hTrimMat, 0, 3.53, 0, gp, 0, false);
    for (const [cx, cz] of [
      [-1, -1],
      [1, -1],
      [-1, 1],
      [1, 1],
    ] as const) {
      box(0.22, 3.6, 0.22, hTrimMat, cx * 3.36, 1.8, cz * 2.86, gp, 0, false);
    }
    hipRoof(6.8, 5.8, 2.15, rc, 3.6, gp, 0.95);
    box(5.8, 0.18, 1.3, texMat("#e4ded0", "paving", 3, 1), 0, 0.09, 3.45, gp);
    addLocalSurface(x, z, ry, 0, 3.45, 5.8, 1.3, 0.18);
    box(5.9, 0.14, 1.35, rc, 0, 2.88, 3.45, gp);
    for (const px of [-2.65, 2.65]) {
      box(0.28, 0.36, 0.28, hStoneMat, px, 0.28, 3.98, gp, 0, false);
      box(0.2, 2.75, 0.2, hTrimMat, px, 1.48, 3.98, gp);
      addLocalCol(x, z, ry, px, 3.98, 0.26, 0.26, 99);
    }
    box(1.16, 2.28, 0.1, texMat("#4a321c", "wood", 1, 2), -1.45, 1.24, 2.92, gp);
    box(
      0.94,
      1.88,
      0.12,
      texMat("#75502e", "wood", 1, 2, 0.75),
      -1.45,
      1.06,
      2.94,
      gp,
    );
    box(0.94, 0.22, 0.12, "#282d36", -1.45, 2.16, 2.94, gp);
    addPorchLight(-0.62, 2.18, 2.92, 0, gp);
    addPlnBox(-2.62, 1.55, 2.9, 0, 2.86, gp);
    box(1.62, 1.22, 0.08, "#f4f0e4", 1.2, 1.82, 2.92, gp);
    box(1.76, 0.09, 0.2, "#dcd6c6", 1.2, 1.2, 2.98, gp);
    box(1.78, 0.09, 0.26, "#e8e2d2", 1.2, 2.45, 3.01, gp);
    const wm = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.0), winMat());
    wm.position.set(1.2, 1.82, 2.97);
    gp.add(wm);
    box(0.05, 1.0, 0.04, "#f4f0e4", 1.2, 1.82, 2.98, gp);
    addRoster(1.36, 1.2, 2.74, 2.92, 0, gp);
    addFramedWindow(-3.4, 1.82, 0.2, -Math.PI / 2, gp, 1.06, 0.96);
    addFramedWindow(3.4, 1.82, 0.2, Math.PI / 2, gp, 1.06, 0.96);
    cyl(0.04, 0.04, 3.6, "#848d98", 3.3, 1.8, 2.96, 5, gp, false);
    if (isOldHouse && hi % 4 === 0)
      addVinePatch(-3.42, 0.95, -1.6, 1.4, 0.8, -Math.PI / 2, gp, hi);

    const fenceMat = texMat(
      "#efe9db",
      isOldHouse ? "stuccoAged" : "stucco",
      1,
      1,
      0.9,
    );
    for (const fx of [-2.25, 2.25]) {
      box(2.3, 0.24, 0.2, hStoneMat, fx, 0.12, 4.12, gp, 0, false);
      box(2.3, 0.72, 0.16, fenceMat, fx, 0.36, 4.12, gp);
      box(2.3, 0.34, 0.06, "#363b45", fx, 0.88, 4.12, gp);
      addLocalCol(x, z, ry, fx, 4.12, 2.55, 0.32, 1.18);
    }
    for (const gx of [-1.05, 1.05, -3.4, 3.4]) {
      box(0.28, 1.18, 0.28, fenceMat, gx, 0.59, 4.12, gp);
      box(0.34, 0.1, 0.34, rc, gx, 1.22, 4.12, gp);
      addLocalCol(x, z, ry, gx, 4.12, 0.34, 0.34, 1.28);
    }
    if (hi % 2 === 0) {
      cyl(0.02, 0.025, 2.2, "#8b929e", 2.4, 4.9, -1.6, 5, gp);
      box(0.95, 0.03, 0.03, "#b8c0cc", 2.4, 5.85, -1.6, gp);
      box(0.03, 0.03, 0.75, "#b8c0cc", 2.4, 5.85, -1.6, gp);
    }
    addCol(x, z, rot ? 5.8 : 6.8, rot ? 6.8 : 5.8);
    reserve(x - hw, z - hd, x + hw, z + hd);
    return true;
  };

  // Showcase prototypes
  tryHouse(-19.5, 48, Math.PI, 1);
  tryHouse(-50, 61.5, -Math.PI / 2, 2);
  tryHouse(-50, 52, -Math.PI / 2, 3);
  tryHouse(-48, 32, 0, 4);

  for (let x = -86; x <= -10; x += 9.5) {
    tryHouse(x, 32, 0);
    tryHouse(x, 48, Math.PI);
  }
  for (let z = 14; z <= 80; z += 9.5) {
    tryHouse(-50, z, -Math.PI / 2);
    tryHouse(-66, z, Math.PI / 2);
  }
  for (let x = -50; x <= 42; x += 9.5) {
    tryHouse(x, 80, 0);
    tryHouse(x, 96, Math.PI);
  }
  for (let x = 14; x <= 52; x += 9.5) {
    tryHouse(x, -71, Math.PI);
  }
  for (let x = -82; x <= -16; x += 10) {
    tryHouse(x, -55, 0);
  }

  // Gapura "SELAMAT DATANG DI KOTA SUKAMAJU"
  const gapura = new THREE.Group();
  gapura.position.set(134, 0, 0);
  root.add(gapura);
  for (const s of [-1, 1]) {
    box(
      1.5,
      0.85,
      1.5,
      texMat("#aba89a", "stone", 2, 1, 0.94),
      0,
      0.42,
      s * 6.4,
      gapura,
    );
    box(
      1.2,
      6.2,
      1.2,
      texMat("#f3efe4", "stuccoAged", 1, 2, 0.9),
      0,
      3.1,
      s * 6.4,
      gapura,
    );
    box(1.4, 0.5, 1.4, "#2f8f5b", 0, 6.2, s * 6.4, gapura);
    addCol(134, s * 6.4, 1.4, 1.4);
  }
  box(1.1, 1.6, 14.0, "#2f8f5b", 0, 5.7, 0, gapura);
  sign(
    "SELAMAT DATANG DI KOTA SUKAMAJU",
    "#2f8f5b",
    "#ffe9b0",
    12.2,
    1.25,
    0.58,
    5.7,
    0,
    Math.PI / 2,
    gapura,
  );
  sign(
    "SELAMAT JALAN • KOTA SUKAMAJU",
    "#2f8f5b",
    "#ffffff",
    12.2,
    1.25,
    -0.58,
    5.7,
    0,
    -Math.PI / 2,
    gapura,
  );
  reserve(132, -8, 136, 8);

  // Avenue & outskirt trees
  const tryTree = (x: number, z: number, s = 0.9, col = "#5f9e45") => {
    const r = 1.6 * s;
    if (overlapsAny(x - r, z - r, x + r, z + r)) return false;
    tree(x, z, s, col);
    reserve(x - r, z - r, x + r, z + r);
    return true;
  };
  for (let z = -94; z <= 102; z += 14) {
    for (const s of [-1, 1]) tryTree(s * 8.2, z, 0.9);
  }
  for (let i = 0; i < 90; i++) {
    const x = -188 + ((i * 97) % 368);
    const z = -165 + ((i * 61) % 330);
    tryTree(x, z, 0.85 + (i % 3) * 0.22);
  }
}
