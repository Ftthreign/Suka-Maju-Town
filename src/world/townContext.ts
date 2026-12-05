import * as THREE from "three";
import type { MaterialLib } from "@/engine/materials";
import type {
  ColliderTuple,
  CrossingGateInfo,
  CrossingLightInfo,
  LampInfo,
  NeonMatEntry,
  NightLightEntry,
  Place,
  SurfaceRect,
  TownBuildOptions,
  WaterStreakInfo,
} from "@/types/world";

export type RectBounds = [x1: number, z1: number, x2: number, z2: number];

export interface TownContext {
  OX: number;
  OZ: number;
  RAIL_X: number;
  mats: MaterialLib | null;
  root: THREE.Group;
  grad: THREE.DataTexture;
  toon: (c: string) => THREE.MeshStandardMaterial | THREE.MeshToonMaterial;
  texMat: (
    c: string,
    kind: string,
    rx?: number,
    ry?: number,
    rough?: number,
    metal?: number,
  ) => THREE.MeshStandardMaterial | THREE.MeshToonMaterial;
  glossMat: (
    c: string,
    rough?: number,
    metal?: number,
  ) => THREE.MeshStandardMaterial | THREE.MeshToonMaterial;
  basic: (c: string, map?: THREE.Texture | null) => THREE.MeshBasicMaterial;
  porchBulbMat: THREE.MeshBasicMaterial;
  registerPorchBulb: (mesh: THREE.Mesh) => void;
  box: (
    w: number,
    h: number,
    d: number,
    c: string | THREE.Material,
    x: number,
    y: number,
    z: number,
    par?: THREE.Object3D,
    ry?: number,
    cast?: boolean,
  ) => THREE.Mesh;
  cyl: (
    rt: number,
    rb: number,
    h: number,
    c: string | THREE.Material,
    x: number,
    y: number,
    z: number,
    seg?: number,
    par?: THREE.Object3D,
    cast?: boolean,
  ) => THREE.Mesh;
  sph: (
    r: number,
    c: string | THREE.Material,
    x: number,
    y: number,
    z: number,
    par?: THREE.Object3D,
  ) => THREE.Mesh;
  cone: (
    r: number,
    h: number,
    c: string | THREE.Material,
    x: number,
    y: number,
    z: number,
    seg?: number,
    ry?: number,
    par?: THREE.Object3D,
  ) => THREE.Mesh;
  leafCrownGeo: THREE.IcosahedronGeometry;
  hipRoof: (
    w: number,
    d: number,
    h: number,
    c: string | THREE.Material,
    yBase: number,
    par?: THREE.Object3D,
    overhang?: number,
  ) => THREE.Mesh;
  signTex: (
    text: string,
    bg: string,
    fg: string,
    w?: number,
    h?: number,
  ) => THREE.CanvasTexture;
  sign: (
    text: string,
    bg: string,
    fg: string,
    w: number,
    h: number,
    x: number,
    y: number,
    z: number,
    ry?: number,
    par?: THREE.Object3D,
  ) => THREE.Mesh;
  colliders: ColliderTuple[];
  addCol: (
    x: number,
    z: number,
    w: number,
    d: number,
    maxY?: number,
    minY?: number,
  ) => number;
  toWorld: (
    cx: number,
    cz: number,
    ry: number,
    lx: number,
    lz: number,
  ) => [number, number];
  addLocalCol: (
    cx: number,
    cz: number,
    ry: number,
    lx: number,
    lz: number,
    w: number,
    d: number,
    maxY?: number,
    minY?: number,
  ) => void;
  addLocalSurface: (
    cx: number,
    cz: number,
    ry: number,
    lx: number,
    lz: number,
    w: number,
    d: number,
    topY: number,
  ) => void;
  surfaces: SurfaceRect[];
  addSurface: (
    x: number,
    z: number,
    w: number,
    d: number,
    topY: number,
    extra?: Partial<SurfaceRect> | boolean | null,
  ) => void;
  addRamp: (
    x1: number,
    z1: number,
    x2: number,
    z2: number,
    y1: number,
    y2: number,
    axis?: "x" | "z",
  ) => void;
  evalSurfY: (s: SurfaceRect, x: number, z: number) => number;
  getSurfaceY: (x: number, z: number, maxY?: number) => number;
  hasHighStep: (x: number, z: number, footY: number, stepMax?: number) => boolean;
  addContactAO: (
    x: number,
    z: number,
    w: number,
    d: number,
    par?: THREE.Object3D,
    y?: number,
  ) => void;
  usedBoxes: RectBounds[];
  reserve: (x1: number, z1: number, x2: number, z2: number) => number;
  overlapsAny: (x1: number, z1: number, x2OrR: number, z2?: number) => boolean;
  windowsMats: Array<THREE.MeshStandardMaterial | THREE.MeshToonMaterial>;
  winMat: () => THREE.MeshStandardMaterial | THREE.MeshToonMaterial;
  lampBulbs: THREE.Mesh[];
  lampInfos: LampInfo[];
  neonMats: NeonMatEntry[];
  nightLights: NightLightEntry[];
  waterStreaks: WaterStreakInfo[];
  crossingGates: CrossingGateInfo[];
  crossingLights: CrossingLightInfo[];
  makeNeonMat: (
    col: string,
    dayI?: number,
    nightI?: number,
    tex?: THREE.Texture | null,
  ) => THREE.MeshStandardMaterial;
  makeNeonSignTex: (
    drawFn: (ctx: CanvasRenderingContext2D, w: number, h: number) => void,
    w?: number,
    h?: number,
  ) => THREE.CanvasTexture;
  tree: (x: number, z: number, s?: number, col?: string) => void;
  lamp: (x: number, z: number, ry?: number, isTpu?: boolean) => void;
  addRoster: (
    w: number,
    x: number,
    y: number,
    z: number,
    ry: number,
    par: THREE.Object3D,
  ) => void;
  addPlnBox: (
    x: number,
    y: number,
    z: number,
    ry: number,
    hTop: number,
    par: THREE.Object3D,
  ) => void;
  addPorchLight: (
    x: number,
    y: number,
    z: number,
    ry: number,
    par: THREE.Object3D,
  ) => void;
  addFramedWindow: (
    x: number,
    y: number,
    z: number,
    ry: number,
    par: THREE.Object3D,
    ww?: number,
    wh?: number,
  ) => void;
  addVinePatch: (...args: unknown[]) => void;
}

export function createTownContext(
  scene: THREE.Scene,
  opts: TownBuildOptions = {},
): TownContext {
  const OX = opts.x || 0;
  const OZ = opts.z || 0;
  const RAIL_X = 142;
  const mats = opts.mats || null;
  const root = new THREE.Group();
  root.position.set(OX, 0, OZ);
  scene.add(root);

  const grad = (() => {
    const d = new Uint8Array([95, 175, 255]);
    const t = new THREE.DataTexture(d, 3, 1, THREE.RedFormat);
    t.minFilter = t.magFilter = THREE.NearestFilter;
    t.needsUpdate = true;
    return t;
  })();

  const MC = new Map<
    string,
    THREE.MeshStandardMaterial | THREE.MeshToonMaterial
  >();
  // Smart material picker: upgrades flat colors to crisp textured PBR when mats library is supplied
  const toon = (c: string) => {
    const existing = MC.get(c);
    if (existing) return existing;
    const mat = mats
      ? new THREE.MeshStandardMaterial({
          color: c,
          map: mats.baseTex.stucco,
          bumpMap: mats.baseTex.stuccoBump,
          bumpScale: 0.03,
          roughness: 0.88,
          metalness: 0.02,
          envMapIntensity: 0.5,
        })
      : new THREE.MeshToonMaterial({ color: c, gradientMap: grad });
    MC.set(c, mat);
    return mat;
  };

  const texMat = (
    c: string,
    kind: string,
    rx = 2,
    ry = 2,
    rough = 0.86,
    metal = 0.03,
  ) => (mats ? mats.matte(c, kind, rx, ry, rough, metal) : toon(c));

  const glossMat = (c: string, rough = 0.28, metal = 0.22) =>
    mats ? mats.glossy(c, rough, metal) : toon(c);

  const basic = (c: string, map?: THREE.Texture | null) =>
    new THREE.MeshBasicMaterial({
      color: c,
      map: map || null,
      transparent: !!map,
    });

  const lampBulbs: THREE.Mesh[] = [];
  const lampInfos: LampInfo[] = [];
  const neonMats: NeonMatEntry[] = [];
  const nightLights: NightLightEntry[] = [];
  const waterStreaks: WaterStreakInfo[] = [];
  const crossingGates: CrossingGateInfo[] = [];
  const crossingLights: CrossingLightInfo[] = [];

  // Shared porch sconce bulb material (single proxy pushed to lampBulbs turns ALL building porch lamps on at night!)
  const porchBulbMat = new THREE.MeshBasicMaterial({ color: "#e8e4d4" });
  let porchBulbRegistered = false;
  const registerPorchBulb = (mesh: THREE.Mesh) => {
    if (!porchBulbRegistered) {
      lampBulbs.push(mesh);
      porchBulbRegistered = true;
    }
  };

  const box = (
    w: number,
    h: number,
    d: number,
    c: string | THREE.Material,
    x: number,
    y: number,
    z: number,
    par: THREE.Object3D = root,
    ry = 0,
    cast = true,
  ) => {
    const m = new THREE.Mesh(
      new THREE.BoxGeometry(w, h, d),
      typeof c === "string" ? toon(c) : c,
    );
    m.position.set(x, y, z);
    m.rotation.y = ry;
    m.castShadow = cast;
    m.receiveShadow = true;
    par.add(m);
    return m;
  };

  const cyl = (
    rt: number,
    rb: number,
    h: number,
    c: string | THREE.Material,
    x: number,
    y: number,
    z: number,
    seg = 12,
    par: THREE.Object3D = root,
    cast = true,
  ) => {
    const m = new THREE.Mesh(
      new THREE.CylinderGeometry(rt, rb, h, seg),
      typeof c === "string" ? toon(c) : c,
    );
    m.position.set(x, y, z);
    m.castShadow = cast;
    m.receiveShadow = true;
    par.add(m);
    return m;
  };

  const sph = (
    r: number,
    c: string | THREE.Material,
    x: number,
    y: number,
    z: number,
    par: THREE.Object3D = root,
  ) => {
    const m = new THREE.Mesh(
      new THREE.SphereGeometry(r, 14, 10),
      typeof c === "string" ? toon(c) : c,
    );
    m.position.set(x, y, z);
    m.castShadow = true;
    m.receiveShadow = true;
    par.add(m);
    return m;
  };

  const cone = (
    r: number,
    h: number,
    c: string | THREE.Material,
    x: number,
    y: number,
    z: number,
    seg = 4,
    ry = Math.PI / 4,
    par: THREE.Object3D = root,
  ) => {
    const m = new THREE.Mesh(
      new THREE.ConeGeometry(r, h, seg),
      typeof c === "string" ? toon(c) : c,
    );
    m.position.set(x, y, z);
    m.rotation.y = ry;
    m.castShadow = true;
    m.receiveShadow = true;
    par.add(m);
    return m;
  };

  // Shared organic bumpy foliage cluster geometry
  const leafCrownGeo = (() => {
    const g = new THREE.IcosahedronGeometry(1, 1);
    const pos = g.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = pos.getZ(i);
      const n =
        Math.sin(x * 4.1 + y * 3.3) * Math.cos(z * 4.5 - x * 2.1) * 0.16 +
        Math.sin(y * 7.3 + z * 5.7) * 0.06;
      const s = 1 + n;
      pos.setXYZ(i, x * s, y * s, z * s);
    }
    g.computeVertexNormals();
    return g;
  })();

  // Proper overhanging rectangular hip roof with terracotta genteng tiles, white fascia board (lisplang), & ridge cap
  const hipRoof = (
    w: number,
    d: number,
    h: number,
    c: string | THREE.Material,
    yBase: number,
    par: THREE.Object3D = root,
    overhang = 0.9,
  ) => {
    const g = new THREE.ConeGeometry(1 / Math.SQRT2, h, 4);
    g.rotateY(Math.PI / 4);
    const rx = Math.max(2, Math.round((w + d) / 4));
    const mat =
      typeof c === "string" ? texMat(c, "roof", rx, 2, 0.76, 0.05) : c;
    const rf = new THREE.Mesh(g, mat);
    rf.position.set(0, yBase + h / 2, 0);
    rf.scale.set(w + overhang, 1, d + overhang);
    rf.castShadow = true;
    rf.receiveShadow = true;
    par.add(rf);
    const ew = w + overhang + 0.04;
    const ed = d + overhang + 0.04;
    const fasciaMat = toon("#f4f1e6");
    const f1 = new THREE.Mesh(new THREE.BoxGeometry(ew, 0.14, 0.08), fasciaMat);
    f1.position.set(0, yBase - 0.02, ed / 2);
    par.add(f1);
    const f2 = new THREE.Mesh(new THREE.BoxGeometry(ew, 0.14, 0.08), fasciaMat);
    f2.position.set(0, yBase - 0.02, -ed / 2);
    par.add(f2);
    const f3 = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.14, ed), fasciaMat);
    f3.position.set(ew / 2, yBase - 0.02, 0);
    par.add(f3);
    const f4 = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.14, ed), fasciaMat);
    f4.position.set(-ew / 2, yBase - 0.02, 0);
    par.add(f4);
    const cap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.12, 0.22, 0.22, 4),
      mat,
    );
    cap.rotation.y = Math.PI / 4;
    cap.position.set(0, yBase + h + 0.06, 0);
    par.add(cap);
    return rf;
  };

  const signTex = (
    text: string,
    bg: string,
    fg: string,
    w = 1024,
    h = 220,
  ) => {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    const x = c.getContext("2d");
    if (x) {
      x.fillStyle = bg;
      x.fillRect(0, 0, w, h);
      x.strokeStyle = "rgba(0,0,0,.35)";
      x.lineWidth = 14;
      x.strokeRect(7, 7, w - 14, h - 14);
      let s = h * 0.62;
      x.font = `900 ${s}px Arial Black, Arial`;
      while (x.measureText(text).width > w * 0.88 && s > 20) {
        s -= 4;
        x.font = `900 ${s}px Arial Black, Arial`;
      }
      x.fillStyle = fg;
      x.textAlign = "center";
      x.textBaseline = "middle";
      x.fillText(text, w / 2, h / 2 + 4);
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    return t;
  };

  const sign = (
    text: string,
    bg: string,
    fg: string,
    w: number,
    h: number,
    x: number,
    y: number,
    z: number,
    ry = 0,
    par: THREE.Object3D = root,
  ) => {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({
        color: "#fff",
        map: signTex(
          text,
          bg,
          fg,
          1024,
          Math.max(96, Math.round((1024 * h) / w)),
        ),
        polygonOffset: true,
        polygonOffsetFactor: -1,
      }),
    );
    m.position.set(x, y, z);
    m.rotation.y = ry;
    par.add(m);
    return m;
  };

  const colliders: ColliderTuple[] = [];
  const addCol = (
    x: number,
    z: number,
    w: number,
    d: number,
    maxY = 99,
    minY = -99,
  ) =>
    colliders.push([
      OX + x - w / 2,
      OZ + z - d / 2,
      OX + x + w / 2,
      OZ + z + d / 2,
      maxY,
      minY,
    ]);

  const toWorld = (
    cx: number,
    cz: number,
    ry: number,
    lx: number,
    lz: number,
  ): [number, number] => {
    const c = Math.cos(ry);
    const s = Math.sin(ry);
    return [cx + lx * c + lz * s, cz - lx * s + lz * c];
  };

  const addLocalCol = (
    cx: number,
    cz: number,
    ry: number,
    lx: number,
    lz: number,
    w: number,
    d: number,
    maxY = 99,
    minY = -99,
  ) => {
    const [wx, wz] = toWorld(cx, cz, ry, lx, lz);
    const rot = Math.abs(Math.sin(ry)) > 0.5;
    addCol(wx, wz, rot ? d : w, rot ? w : d, maxY, minY);
  };

  const surfaces: SurfaceRect[] = [];
  const addSurface = (
    x: number,
    z: number,
    w: number,
    d: number,
    topY: number,
    extra: Partial<SurfaceRect> | boolean | null = null,
  ) => {
    const x1 = OX + x - w / 2;
    const x2 = OX + x + w / 2;
    const z1 = OZ + z - d / 2;
    const z2 = OZ + z + d / 2;
    const extraObj: Partial<SurfaceRect> =
      typeof extra === "boolean" ? { stair: extra } : extra || {};
    surfaces.push({ x1, z1, x2, z2, y: topY, ...extraObj });
  };

  const addLocalSurface = (
    cx: number,
    cz: number,
    ry: number,
    lx: number,
    lz: number,
    w: number,
    d: number,
    topY: number,
  ) => {
    const [wx, wz] = toWorld(cx, cz, ry, lx, lz);
    const rot = Math.abs(Math.sin(ry)) > 0.5;
    addSurface(wx, wz, rot ? d : w, rot ? w : d, topY);
  };

  const addRamp = (
    x1: number,
    z1: number,
    x2: number,
    z2: number,
    y1: number,
    y2: number,
    axis: "x" | "z" = "x",
  ) => {
    surfaces.push({
      x1: OX + Math.min(x1, x2),
      x2: OX + Math.max(x1, x2),
      z1: OZ + Math.min(z1, z2),
      z2: OZ + Math.max(z1, z2),
      y: Math.max(y1, y2),
      ramp: {
        axis,
        a: axis === "x" ? OX + x1 : OZ + z1,
        b: axis === "x" ? OX + x2 : OZ + z2,
        y1,
        y2,
      },
    });
  };

  const evalSurfY = (s: SurfaceRect, x: number, z: number) => {
    if (!s.ramp) return s.y;
    const v = s.ramp.axis === "x" ? x : z;
    const u = Math.max(
      0,
      Math.min(1, (v - s.ramp.a) / (s.ramp.b - s.ramp.a || 1)),
    );
    return s.ramp.y1 + (s.ramp.y2 - s.ramp.y1) * u;
  };

  const getSurfaceY = (x: number, z: number, maxY = 999) => {
    let best = 0;
    for (let i = 0; i < surfaces.length; i++) {
      const s = surfaces[i];
      if (x >= s.x1 && x <= s.x2 && z >= s.z1 && z <= s.z2) {
        const sy = evalSurfY(s, x, z);
        if (sy <= maxY && sy > best) best = sy;
      }
    }
    return best;
  };

  const hasHighStep = (
    x: number,
    z: number,
    footY: number,
    stepMax = 0.38,
  ) => {
    const pad = 0.24;
    let blockedTall = false;
    for (let i = 0; i < surfaces.length; i++) {
      const s = surfaces[i];
      if (
        x + pad > s.x1 &&
        x - pad < s.x2 &&
        z + pad > s.z1 &&
        z - pad < s.z2
      ) {
        const sy = evalSurfY(s, x, z);
        if (sy > footY + stepMax && sy < footY + 1.85) blockedTall = true;
      }
    }
    if (!blockedTall) return false;
    const centerY = getSurfaceY(x, z, footY + stepMax);
    const highestAtCenter = getSurfaceY(x, z, footY + 1.85);
    if (highestAtCenter <= footY + stepMax) return false;
    if (centerY > footY + 0.08 && highestAtCenter - centerY <= stepMax)
      return false;
    return true;
  };

  const aoTex = (() => {
    const c = document.createElement("canvas");
    c.width = 128;
    c.height = 128;
    const ctx = c.getContext("2d");
    if (ctx) {
      const g = ctx.createRadialGradient(64, 64, 24, 64, 64, 62);
      g.addColorStop(0, "rgba(18,22,16,0.44)");
      g.addColorStop(0.68, "rgba(18,22,16,0.22)");
      g.addColorStop(1, "rgba(18,22,16,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 128, 128);
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  })();

  const aoMat = new THREE.MeshBasicMaterial({
    map: aoTex,
    transparent: true,
    depthWrite: false,
  });

  const addContactAO = (
    x: number,
    z: number,
    w: number,
    d: number,
    par: THREE.Object3D = root,
    y = 0.022,
  ) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w + 1.8, d + 1.8), aoMat);
    m.rotation.x = -Math.PI / 2;
    m.position.set(x, y, z);
    par.add(m);
  };

  const usedBoxes: RectBounds[] = [];
  const reserve = (x1: number, z1: number, x2: number, z2: number) =>
    usedBoxes.push([
      Math.min(x1, x2),
      Math.min(z1, z2),
      Math.max(x1, x2),
      Math.max(z1, z2),
    ]);

  const overlapsAny = (
    x1: number,
    z1: number,
    x2OrR: number,
    z2?: number,
  ) => {
    const bx1 = z2 === undefined ? x1 - x2OrR : x1;
    const bz1 = z2 === undefined ? z1 - x2OrR : z1;
    const bx2 = z2 === undefined ? x1 + x2OrR : x2OrR;
    const bz2 = z2 === undefined ? z1 + x2OrR : z2;
    return usedBoxes.some(
      ([a, b, c, d]) => bx1 < c && bx2 > a && bz1 < d && bz2 > b,
    );
  };

  const windowsMats: Array<
    THREE.MeshStandardMaterial | THREE.MeshToonMaterial
  > = [];
  let sharedWinMat: THREE.MeshStandardMaterial | THREE.MeshToonMaterial | null =
    null;
  const winMat = () => {
    if (!sharedWinMat) {
      sharedWinMat = mats
        ? mats.glass("#283450", "#ffcf6a")
        : new THREE.MeshToonMaterial({
            color: "#2c3550",
            gradientMap: grad,
            emissive: new THREE.Color("#ffcf6a"),
            emissiveIntensity: 0,
          });
      windowsMats.push(sharedWinMat);
    }
    return sharedWinMat;
  };

  const makeNeonMat = (
    col: string,
    dayI = 0.42,
    nightI = 1.45,
    tex: THREE.Texture | null = null,
  ) => {
    const m = new THREE.MeshStandardMaterial({
      color: tex ? "#ffffff" : col,
      map: tex || null,
      emissive: new THREE.Color(tex ? "#ffffff" : col),
      emissiveMap: tex || null,
      emissiveIntensity: dayI,
      roughness: 0.28,
      metalness: 0.1,
    });
    neonMats.push({ mat: m, dayI, nightI });
    return m;
  };

  const makeNeonSignTex = (
    drawFn: (ctx: CanvasRenderingContext2D, w: number, h: number) => void,
    w = 512,
    h = 160,
  ) => {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    const ctx = c.getContext("2d");
    if (ctx) drawFn(ctx, w, h);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    return t;
  };

  const barkTreeMat = texMat("#704c2f", "wood", 1, 2, 0.92);
  const tree = (x: number, z: number, s = 1, col = "#5a9942") => {
    const gp = new THREE.Group();
    gp.position.set(x, 0, z);
    const seed = Math.abs(Math.sin(x * 12.9898 + z * 78.233)) * 6.283;
    gp.rotation.y = seed;
    root.add(gp);

    const leafMain = texMat(col, "foliage", 2, 2, 0.88, 0.02);
    const leafDark = texMat(
      col === "#4a6a3a" ? "#364f2a" : "#3e742e",
      "foliage",
      2,
      2,
      0.9,
      0.02,
    );
    const leafLight = texMat(
      col === "#4a6a3a" ? "#5e7e4a" : "#76b454",
      "foliage",
      2,
      2,
      0.86,
      0.02,
    );

    for (let r = 0; r < 3; r++) {
      const ra = r * 2.094;
      const rt = cyl(
        0.08 * s,
        0.17 * s,
        0.72 * s,
        barkTreeMat,
        Math.cos(ra) * 0.24 * s,
        0.24 * s,
        Math.sin(ra) * 0.24 * s,
        6,
        gp,
      );
      rt.rotation.z = -Math.cos(ra) * 0.48;
      rt.rotation.x = Math.sin(ra) * 0.48;
    }

    addCol(x, z, 0.56 * s, 0.56 * s, 99);
    const trunk = cyl(
      0.15 * s,
      0.28 * s,
      2.75 * s,
      barkTreeMat,
      0,
      1.38 * s,
      0,
      8,
      gp,
    );
    trunk.rotation.z = 0.05;
    for (const [bx, bz, rz, rx] of [
      [0.34, 0.16, -0.45, 0.18],
      [-0.3, -0.18, 0.42, -0.22],
      [0.04, -0.32, 0.08, -0.46],
    ] as const) {
      const br = cyl(
        0.065 * s,
        0.12 * s,
        1.35 * s,
        barkTreeMat,
        bx * s,
        2.48 * s,
        bz * s,
        6,
        gp,
      );
      br.rotation.z = rz;
      br.rotation.x = rx;
    }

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
      [0, 3.38, 0, 1.32, 0.98, 1.28, leafMain],
      [-0.92, 2.92, 0.48, 0.98, 0.72, 0.94, leafDark],
      [0.95, 3.02, -0.38, 1.02, 0.76, 0.98, leafDark],
      [0.24, 4.02, 0.34, 0.96, 0.76, 0.94, leafLight],
      [-0.42, 3.74, -0.68, 0.88, 0.7, 0.88, leafMain],
      [0.58, 3.55, 0.76, 0.8, 0.64, 0.78, leafLight],
      [-0.78, 3.32, -0.42, 0.78, 0.62, 0.76, leafDark],
    ];
    puffs.forEach(([px, py, pz, sx, sy, sz, mat], idx) => {
      const m = new THREE.Mesh(leafCrownGeo, mat);
      m.position.set(px * s, py * s, pz * s);
      m.scale.set(sx * s, sy * s, sz * s);
      m.rotation.set(idx * 0.7, seed + idx * 1.1, idx * 0.5);
      m.castShadow = true;
      m.receiveShadow = true;
      gp.add(m);
    });
  };

  const lampPoleMat = glossMat("#5e6470", 0.38, 0.62);
  const lampHeadMat = glossMat("#2f3540", 0.35, 0.55);
  const lampPlinthMat = texMat("#b8b4a8", "stone", 1, 1, 0.9);
  const lamp = (x: number, z: number, ry = 0, isTpu = false) => {
    const gp = new THREE.Group();
    gp.position.set(x, 0, z);
    gp.rotation.y = ry;
    root.add(gp);
    addCol(x, z, 0.4, 0.4, 99);
    cyl(0.16, 0.21, 0.42, lampPlinthMat, 0, 0.21, 0, 8, gp);
    cyl(0.085, 0.125, 1.5, lampPoleMat, 0, 1.15, 0, 8, gp);
    cyl(0.06, 0.085, 3.45, lampPoleMat, 0, 3.55, 0, 8, gp);
    const arm1 = cyl(0.042, 0.048, 0.65, lampPoleMat, 0.22, 5.26, 0, 6, gp);
    arm1.rotation.z = -0.85;
    const arm2 = cyl(0.036, 0.042, 0.68, lampPoleMat, 0.72, 5.44, 0, 6, gp);
    arm2.rotation.z = -1.42;
    box(0.56, 0.11, 0.24, lampHeadMat, 1.08, 5.42, 0, gp);
    box(0.46, 0.06, 0.2, lampHeadMat, 1.12, 5.48, 0, gp);
    const b = new THREE.Mesh(
      new THREE.BoxGeometry(0.42, 0.06, 0.18),
      new THREE.MeshBasicMaterial({ color: "#f2edd8" }),
    );
    b.position.set(1.08, 5.34, 0);
    gp.add(b);
    lampBulbs.push(b);
    lampInfos.push({
      x: OX + x + Math.cos(ry) * 1.08,
      y: 5.3,
      z: OZ + z - Math.sin(ry) * 1.08,
      bulb: b,
      isTpu,
    });
  };

  const addRoster = (
    w: number,
    x: number,
    y: number,
    z: number,
    ry: number,
    par: THREE.Object3D,
  ) => {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    g.rotation.y = ry;
    par.add(g);
    box(w, 0.28, 0.07, "#dcd6c6", 0, 0, 0, g, 0, false);
    box(w - 0.1, 0.18, 0.08, "#282c34", 0, 0, 0.01, g, 0, false);
    const slots = Math.max(2, Math.floor((w - 0.12) / 0.24));
    for (let i = 1; i < slots; i++) {
      box(
        0.045,
        0.2,
        0.09,
        "#d4cebe",
        -w / 2 + 0.06 + i * ((w - 0.12) / slots),
        0,
        0.015,
        g,
        0,
        false,
      );
    }
  };

  const addPlnBox = (
    x: number,
    y: number,
    z: number,
    ry: number,
    hTop: number,
    par: THREE.Object3D,
  ) => {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    g.rotation.y = ry;
    par.add(g);
    box(0.28, 0.38, 0.14, "#dfe3e8", 0, 0, 0.07, g, 0, false);
    box(0.16, 0.12, 0.03, "#222b36", 0, 0.06, 0.14, g, 0, false);
    box(0.14, 0.06, 0.03, "#2d78c8", 0, -0.1, 0.14, g, 0, false);
    const pipeH = Math.max(0.4, hTop - y - 0.18);
    cyl(
      0.018,
      0.018,
      pipeH,
      "#2c3038",
      0,
      0.18 + pipeH / 2,
      0.04,
      5,
      g,
      false,
    );
  };

  const addPorchLight = (
    x: number,
    y: number,
    z: number,
    ry: number,
    par: THREE.Object3D,
  ) => {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    g.rotation.y = ry;
    par.add(g);
    box(0.12, 0.16, 0.06, "#343842", 0, 0.04, 0.03, g, 0, false);
    box(0.16, 0.04, 0.16, "#343842", 0, 0.11, 0.09, g, 0, false);
    const bulb = new THREE.Mesh(
      new THREE.SphereGeometry(0.068, 8, 6),
      porchBulbMat,
    );
    bulb.position.set(0, 0.01, 0.1);
    g.add(bulb);
    registerPorchBulb(bulb);
  };

  const addFramedWindow = (
    x: number,
    y: number,
    z: number,
    ry: number,
    par: THREE.Object3D,
    ww = 1.24,
    wh = 1.08,
  ) => {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    g.rotation.y = ry;
    par.add(g);
    box(ww + 0.18, wh + 0.18, 0.07, "#ece6d8", 0, 0, 0.02, g, 0, false);
    box(
      ww + 0.34,
      0.09,
      0.2,
      "#d2cbb8",
      0,
      -wh / 2 - 0.1,
      0.08,
      g,
      0,
      false,
    );
    box(
      ww + 0.38,
      0.09,
      0.26,
      "#e2dccb",
      0,
      wh / 2 + 0.11,
      0.11,
      g,
      0,
      false,
    );
    const wm = new THREE.Mesh(new THREE.PlaneGeometry(ww, wh), winMat());
    wm.position.set(0, 0, 0.062);
    g.add(wm);
    box(0.045, wh, 0.035, "#e6e1d3", 0, 0, 0.072, g, 0, false);
    box(ww, 0.045, 0.035, "#e6e1d3", 0, 0.05, 0.072, g, 0, false);
  };

  const addVinePatch = (..._args: unknown[]) => {};

  return {
    OX,
    OZ,
    RAIL_X,
    mats,
    root,
    grad,
    toon,
    texMat,
    glossMat,
    basic,
    porchBulbMat,
    registerPorchBulb,
    box,
    cyl,
    sph,
    cone,
    leafCrownGeo,
    hipRoof,
    signTex,
    sign,
    colliders,
    addCol,
    toWorld,
    addLocalCol,
    addLocalSurface,
    surfaces,
    addSurface,
    addRamp,
    evalSurfY,
    getSurfaceY,
    hasHighStep,
    addContactAO,
    usedBoxes,
    reserve,
    overlapsAny,
    windowsMats,
    winMat,
    lampBulbs,
    lampInfos,
    neonMats,
    nightLights,
    waterStreaks,
    crossingGates,
    crossingLights,
    makeNeonMat,
    makeNeonSignTex,
    tree,
    lamp,
    addRoster,
    addPlnBox,
    addPorchLight,
    addFramedWindow,
    addVinePatch,
  };
}

/**
 * Generic procedural building builder for standard shophouses, kos, bank/klinik-style boxes.
 */
export function buildGenericBuilding(ctx: TownContext, p: Place): void {
  const {
    mats,
    root,
    grad,
    texMat,
    glossMat,
    box,
    cyl,
    sph,
    hipRoof,
    sign,
    addCol,
    addLocalCol,
    addLocalSurface,
    addSurface,
    addContactAO,
    reserve,
    windowsMats,
    winMat,
    leafCrownGeo,
    addRoster,
    addPlnBox,
    addPorchLight,
    addFramedWindow,
    addVinePatch,
  } = ctx;

  const ry = p.face !== undefined ? p.face : 0;
  const rotated = Math.abs(Math.sin(ry)) > 0.5;
  p._ry = ry;
  p._wx = rotated ? p.d : p.w;
  p._wz = rotated ? p.w : p.d;

  const gp = new THREE.Group();
  gp.position.set(p.x, 0, p.z);
  gp.rotation.y = ry;
  root.add(gp);
  const h = (p.h || 4) * 1.15;
  const floors = p.floors || 1;
  const fz = p.d / 2 + 0.04;
  const isAged = p.id === "bengkel" || p.id === "pos" || p.id === "warnet";
  const wallKind = isAged ? "stuccoAged" : "stucco";
  const wallMat = texMat(
    p.color || "#f3e9d2",
    wallKind,
    Math.max(1, Math.round(p.w / 6.0)),
    1,
    isAged ? 0.91 : 0.86,
    0.02,
  );
  const stonePlinthMat = texMat(
    isAged ? "#a8a596" : "#bcb7a8",
    "stone",
    Math.max(2, Math.round(p.w / 3.2)),
    1,
    0.92,
    0.02,
  );
  const trimMat = texMat(
    isAged ? "#dfd8c6" : "#ece7da",
    "stucco",
    1,
    1,
    0.86,
    0.02,
  );

  if (p.apronToZ !== undefined) {
    const zMin = Math.min(p.z, p.apronToZ);
    const zMax = Math.max(p.z, p.apronToZ);
    const aLen = zMax - zMin;
    const aCol = p.schoolYard ? "#f4efe0" : "#ece7da";
    box(
      p.w + 2,
      0.05,
      aLen,
      texMat(
        aCol,
        "paving",
        Math.max(2, Math.round(p.w / 3)),
        Math.max(2, Math.round(aLen / 3)),
        0.86,
      ),
      p.x,
      0.025,
      (zMin + zMax) / 2,
      root,
      0,
      false,
    );
    addSurface(p.x, (zMin + zMax) / 2, p.w + 2, aLen, 0.05);
  } else if (p.apronToX !== undefined) {
    const xMin = Math.min(p.x, p.apronToX);
    const xMax = Math.max(p.x, p.apronToX);
    const aLen = xMax - xMin;
    box(
      aLen,
      0.05,
      p.w + 1,
      texMat(
        "#ece7da",
        "paving",
        Math.max(2, Math.round(aLen / 3)),
        Math.max(2, Math.round(p.w / 3)),
        0.86,
      ),
      (xMin + xMax) / 2,
      0.025,
      p.z,
      root,
      0,
      false,
    );
    addSurface((xMin + xMax) / 2, p.z, aLen, p.w + 1, 0.05);
  }

  addContactAO(0, 0, p.w, p.d, gp, 0.056);
  box(p.w + 0.34, 0.5, p.d + 0.34, stonePlinthMat, 0, 0.25, 0, gp);
  box(p.w + 0.42, 0.09, p.d + 0.42, trimMat, 0, 0.53, 0, gp, 0, false);
  box(p.w, h, p.d, wallMat, 0, h / 2, 0, gp);

  for (const [cx, cz] of [
    [-1, -1],
    [1, -1],
    [-1, 1],
    [1, 1],
  ] as const) {
    const px = cx * (p.w / 2 - 0.04);
    const pz = cz * (p.d / 2 - 0.04);
    box(0.28, h, 0.28, trimMat, px, h / 2, pz, gp, 0, false);
    box(0.36, 0.16, 0.36, trimMat, px, h - 0.12, pz, gp, 0, false);
    box(0.36, 0.22, 0.36, stonePlinthMat, px, 0.62, pz, gp, 0, false);
  }
  if (floors > 1) {
    for (let fl = 1; fl < floors; fl++) {
      const cy = fl * (h / floors);
      box(p.w + 0.22, 0.16, p.d + 0.22, trimMat, 0, cy, 0, gp, 0, false);
    }
  }
  box(p.w + 0.28, 0.16, p.d + 0.28, trimMat, 0, h - 0.08, 0, gp, 0, false);
  box(
    p.w + 0.36,
    0.09,
    0.11,
    glossMat("#7f8994", 0.44, 0.52),
    0,
    h - 0.02,
    p.d / 2 + 0.18,
    gp,
    0,
    false,
  );

  if (p.roof === "gable") {
    hipRoof(
      p.w,
      p.d,
      Math.min(2.8, Math.max(1.8, p.d * 0.24)),
      p.roofColor || "#b5523b",
      h,
      gp,
      1.1,
    );
  } else {
    box(
      p.w + 0.4,
      0.48,
      p.d + 0.4,
      texMat("#c9c3ae", "stuccoAged", 2, 1, 0.9),
      0,
      h + 0.24,
      0,
      gp,
    );
    box(
      p.w + 0.5,
      0.08,
      p.d + 0.5,
      "#b2aca0",
      0,
      h + 0.5,
      0,
      gp,
      0,
      false,
    );
    if (p.stripeColors) {
      p.stripeColors.forEach((sc, idx) =>
        box(p.w + 0.46, 0.14, p.d + 0.46, sc, 0, h + 0.42 - idx * 0.14, 0, gp),
      );
    }
  }

  const sideCount = Math.max(1, Math.min(3, Math.floor((p.d - 2.2) / 3.2)));
  for (const sSide of [-1, 1] as const) {
    const sry = sSide > 0 ? Math.PI / 2 : -Math.PI / 2;
    const sx = sSide * (p.w / 2);
    for (let fl = 0; fl < floors; fl++) {
      const sy = 1.65 + fl * (h / floors);
      for (let k = 0; k < sideCount; k++) {
        const sz =
          sideCount === 1
            ? 0
            : -p.d * 0.32 + k * ((p.d * 0.64) / (sideCount - 1));
        if (sSide > 0 && p.ojek && fl === 0) continue;
        if (
          sSide > 0 &&
          Math.abs(sz - 0.6) < 1.1 &&
          Math.abs(sy - (floors > 1 ? 3.5 : 2.3)) < 0.9
        )
          continue;
        addFramedWindow(sx, sy, sz, sry, gp, 1.18, 1.02);
        if (fl === 0 && !p.glassFront)
          addRoster(1.1, sx + sSide * 0.02, sy + 0.96, sz, sry, gp);
      }
    }
  }

  if (isAged) {
    addVinePatch(
      -p.w / 2 + 0.12,
      1.15,
      -p.d / 2 - 0.02,
      1.7,
      0.9,
      Math.PI,
      gp,
      p.w | 0,
    );
    addVinePatch(
      p.w / 2 + 0.02,
      1.05,
      -p.d / 2 + 1.1,
      1.5,
      0.85,
      Math.PI / 2,
      gp,
      (p.d | 0) + 3,
    );
  }

  if (p.glassFront) {
    const gw = p.w * 0.84;
    const gh = h * 0.56;
    box(
      gw + 0.24,
      gh + 0.2,
      0.12,
      glossMat("#363e4d", 0.35, 0.5),
      0,
      gh / 2 + 0.25,
      p.d / 2 + 0.02,
      gp,
    );
    const glMat = mats
      ? mats.glass("#98d4ff", "#fff2c4")
      : new THREE.MeshToonMaterial({
          color: "#9fd4ff",
          gradientMap: grad,
          emissive: new THREE.Color("#fff2c4"),
          emissiveIntensity: 0,
        });
    windowsMats.push(glMat);
    const gl = new THREE.Mesh(new THREE.PlaneGeometry(gw, gh), glMat);
    gl.position.set(0, gh / 2 + 0.25, p.d / 2 + 0.09);
    gp.add(gl);
    const cols = Math.max(4, Math.floor(gw / 2.2));
    for (let i = 1; i < cols; i++) {
      box(
        0.08,
        gh,
        0.1,
        glossMat("#363e4d", 0.35, 0.5),
        -gw / 2 + i * (gw / cols),
        gh / 2 + 0.25,
        p.d / 2 + 0.08,
        gp,
      );
    }
    box(
      2.4,
      2.35,
      0.14,
      glossMat("#242b38", 0.35, 0.5),
      0,
      1.35,
      p.d / 2 + 0.08,
      gp,
    );
    box(
      2.1,
      2.15,
      0.16,
      mats ? mats.glass("#bfe8ff") : "#bfe6ff",
      0,
      1.3,
      p.d / 2 + 0.09,
      gp,
    );
    box(0.07, 2.15, 0.18, "#242b38", 0, 1.3, p.d / 2 + 0.1, gp);
    box(
      p.w * 0.88,
      0.22,
      1.5,
      glossMat(p.awningColor || "#d8453a", 0.42, 0.15),
      0,
      gh + 0.45,
      p.d / 2 + 0.75,
      gp,
    );
  } else {
    for (let fl = 0; fl < floors; fl++) {
      const y = 1.45 + fl * (h / floors);
      const n = Math.max(2, Math.floor(p.w / 3.0));
      for (let i = 0; i < n; i++) {
        const wx = -p.w / 2 + (i + 0.5) * (p.w / n);
        if (fl === 0 && Math.abs(wx) < 1.3) continue;
        if (p.atm && fl === 0 && wx > p.w / 2 - 2.4) continue;
        box(1.36, 1.22, 0.08, "#f4f0e4", wx, y + 0.2, p.d / 2 + 0.02, gp);
        box(1.52, 0.1, 0.22, "#dcd6c6", wx, y - 0.4, p.d / 2 + 0.09, gp);
        box(1.56, 0.1, 0.28, "#e8e2d2", wx, y + 0.84, p.d / 2 + 0.12, gp);
        const wm = new THREE.Mesh(new THREE.PlaneGeometry(1.12, 0.98), winMat());
        wm.position.set(wx, y + 0.2, p.d / 2 + 0.068);
        gp.add(wm);
        box(0.05, 0.98, 0.04, "#e6e1d3", wx, y + 0.2, p.d / 2 + 0.08, gp);
        box(1.12, 0.05, 0.04, "#e6e1d3", wx, y + 0.24, p.d / 2 + 0.08, gp);
      }
    }
    box(
      1.66,
      2.55,
      0.12,
      texMat("#4a321c", "wood", 1, 2),
      0,
      1.32,
      p.d / 2 + 0.02,
      gp,
    );
    box(
      1.36,
      2.08,
      0.14,
      texMat("#7a5430", "wood", 1, 2, 0.74),
      0,
      1.12,
      p.d / 2 + 0.05,
      gp,
    );
    box(
      0.52,
      0.72,
      0.16,
      texMat("#664426", "wood", 1, 1, 0.78),
      -0.32,
      1.54,
      p.d / 2 + 0.06,
      gp,
    );
    box(
      0.52,
      0.72,
      0.16,
      texMat("#664426", "wood", 1, 1, 0.78),
      0.32,
      1.54,
      p.d / 2 + 0.06,
      gp,
    );
    box(1.24, 0.26, 0.14, "#2b303a", 0, 2.38, p.d / 2 + 0.05, gp);
    for (const vx of [-0.36, 0, 0.36])
      box(0.05, 0.26, 0.16, "#4a321c", vx, 2.38, p.d / 2 + 0.06, gp);
    sph(
      0.05,
      glossMat("#e6be58", 0.2, 0.85),
      0.48,
      1.08,
      p.d / 2 + 0.14,
      gp,
    );
    box(
      2.2,
      0.2,
      0.85,
      texMat("#e4ded0", "paving", 2, 1),
      0,
      0.1,
      p.d / 2 + 0.42,
      gp,
    );
    addLocalSurface(p.x, p.z, ry, 0, p.d / 2 + 0.42, 2.2, 0.85, 0.2);
    if (p.awningColor)
      box(
        p.w * 0.8,
        0.18,
        1.2,
        glossMat(p.awningColor, 0.45, 0.15),
        0,
        2.7,
        p.d / 2 + 0.6,
        gp,
      );
  }

  cyl(0.052, 0.052, h, "#868f9a", p.w / 2 - 0.14, h / 2, p.d / 2 + 0.07, 6, gp);
  for (let cy = 1.1; cy < h - 0.5; cy += 1.65) {
    cyl(
      0.068,
      0.068,
      0.07,
      "#4c525c",
      p.w / 2 - 0.14,
      cy,
      p.d / 2 + 0.07,
      6,
      gp,
      false,
    );
  }
  if (!p.glassFront) {
    addPlnBox(-p.w / 2 + 0.62, 1.55, p.d / 2, 0, h - 0.12, gp);
    addPorchLight(1.18, 2.28, p.d / 2 + 0.02, 0, gp);
    addPorchLight(-1.18, 2.28, p.d / 2 + 0.02, 0, gp);
    if (floors === 1 && p.w >= 7) {
      addRoster(1.35, -p.w / 2 + 1.55, h - 0.85, p.d / 2 + 0.02, 0, gp);
      addRoster(1.35, p.w / 2 - 1.55, h - 0.85, p.d / 2 + 0.02, 0, gp);
    }
  } else {
    addPlnBox(
      -p.w / 2 - 0.02,
      1.55,
      p.d / 2 - 0.72,
      -Math.PI / 2,
      h - 0.12,
      gp,
    );
    addPorchLight(-1.55, 2.55, p.d / 2 + 0.08, 0, gp);
    addPorchLight(1.55, 2.55, p.d / 2 + 0.08, 0, gp);
  }
  if (
    p.glassFront ||
    p.kosDetail ||
    p.id === "warnet" ||
    p.id === "puskesmas" ||
    p.id === "kelurahan" ||
    p.id === "bank"
  ) {
    const acX = p.w / 2 + 0.22;
    const acY = floors > 1 ? 3.5 : 2.3;
    box(0.42, 0.56, 0.78, "#e8e6de", acX, acY, 0.6, gp);
    box(0.46, 0.05, 0.06, "#505662", acX - 0.02, acY - 0.3, 0.32, gp, 0, false);
    box(0.46, 0.05, 0.06, "#505662", acX - 0.02, acY - 0.3, 0.88, gp, 0, false);
    cyl(0.2, 0.2, 0.04, "#2a2e36", acX + 0.21, acY, 0.68, 10, gp).rotation.z =
      Math.PI / 2;
    cyl(
      0.022,
      0.022,
      1.15,
      "#c4b8a6",
      acX - 0.14,
      acY - 0.62,
      0.98,
      5,
      gp,
      false,
    );
  }
  if (
    p.roof === "gable" &&
    (p.kosDetail ||
      p.wartegDetail ||
      p.id === "kelurahan" ||
      p.id === "pos" ||
      p.id === "sekolah")
  ) {
    const ax = p.w * 0.24;
    const az = -p.d * 0.18;
    const ay = h + 1.45;
    cyl(0.024, 0.032, 2.8, "#8a929e", ax, ay + 1.0, az, 5, gp, false);
    box(1.15, 0.032, 0.032, "#c0c8d4", ax, ay + 2.25, az, gp, 0, false);
    for (const ez of [-0.36, -0.12, 0.12, 0.36])
      box(
        0.03,
        0.03,
        0.82,
        "#c0c8d4",
        ax + ez * 0.9,
        ay + 2.25,
        az,
        gp,
        0,
        false,
      );
  }
  if (p.roof !== "gable" || p.kosDetail) {
    const tx = -p.w / 2 + 1.5;
    const tz = -p.d / 2 + 1.5;
    const ty = p.roof === "gable" ? h + 0.15 : h + 0.52;
    if (p.roof !== "gable") {
      for (const [lx, lz] of [
        [-0.4, -0.4],
        [0.4, -0.4],
        [-0.4, 0.4],
        [0.4, 0.4],
      ] as const) {
        cyl(0.035, 0.035, 0.65, "#4b505a", tx + lx, ty + 0.32, tz + lz, 5, gp);
      }
      cyl(
        0.58,
        0.62,
        1.15,
        glossMat(
          p.id === "bank" || p.id === "apotek" ? "#2c78c8" : "#e67824",
          0.32,
          0.14,
        ),
        tx,
        ty + 1.22,
        tz,
        12,
        gp,
      );
      cyl(
        0.24,
        0.48,
        0.22,
        glossMat(
          p.id === "bank" || p.id === "apotek" ? "#205ca0" : "#cc6216",
          0.32,
          0.14,
        ),
        tx,
        ty + 1.88,
        tz,
        10,
        gp,
      );
    }
  }

  if (p.porch) {
    box(
      p.w * 0.55,
      0.22,
      2.0,
      p.roofColor || "#b5523b",
      0,
      3.15,
      p.d / 2 + 1.0,
      gp,
    );
    for (const sx of [-1, 1]) {
      cyl(0.16, 0.18, 3.1, "#f3efe4", sx * (p.w * 0.24), 1.55, p.d / 2 + 1.8, 8, gp);
      addLocalCol(p.x, p.z, ry, sx * (p.w * 0.24), p.d / 2 + 1.8, 0.4, 0.4, 99);
    }
  }

  if (p.sign) {
    const sw = Math.min(p.w * 0.86, 11);
    const sy = p.glassFront ? h - 0.58 : floors > 1 ? h - 0.55 : h - 0.52;
    sign(p.sign, p.signColor || "#7a3f2b", "#ffffff", sw, 0.88, 0, sy, fz + 0.06, 0, gp);
  }

  if (p.cross) {
    const cc = p.crossColor || "#d8453a";
    const cx = -p.w / 2 + 1.15;
    box(0.28, 0.95, 0.08, cc, cx, h - 0.55, fz + 0.05, gp);
    box(0.95, 0.28, 0.08, cc, cx, h - 0.55, fz + 0.05, gp);
  }
  if (p.atm) {
    box(1.5, 2.3, 0.8, "#2f4fa8", p.w / 2 - 1.3, 1.15, p.d / 2 + 0.4, gp);
    box(0.8, 0.65, 0.06, "#7be0ff", p.w / 2 - 1.3, 1.45, p.d / 2 + 0.82, gp);
    sign(
      "ATM",
      "#ffd23f",
      "#1c2b5a",
      1.3,
      0.36,
      p.w / 2 - 1.3,
      2.05,
      p.d / 2 + 0.82,
      0,
      gp,
    );
    addLocalCol(p.x, p.z, ry, p.w / 2 - 1.3, p.d / 2 + 0.4, 1.5, 0.85, 99);
  }
  if (p.mailbox) {
    cyl(0.12, 0.14, 0.9, "#c0392b", -2.4, 0.45, p.d / 2 + 1.1, 8, gp);
    box(0.55, 0.75, 0.45, "#ff7f11", -2.4, 1.15, p.d / 2 + 1.1, gp);
    addLocalCol(p.x, p.z, ry, -2.4, p.d / 2 + 1.1, 0.58, 0.48, 99);
  }
  if (p.kosDetail) {
    box(p.w * 0.92, 0.18, 1.3, "#d9c6b0", 0, 3.35, p.d / 2 + 0.65, gp);
    box(p.w * 0.92, 0.08, 0.08, "#464b56", 0, 4.25, p.d / 2 + 1.25, gp);
    for (const cx of [-p.w * 0.44, -p.w * 0.16, p.w * 0.16, p.w * 0.44]) {
      box(0.22, 3.35, 0.22, "#e6dcc8", cx, 1.68, p.d / 2 + 1.18, gp);
      addLocalCol(p.x, p.z, ry, cx, p.d / 2 + 1.18, 0.28, 0.28, 99);
    }
    for (let bx = -p.w * 0.44; bx <= p.w * 0.45; bx += 0.7) {
      cyl(0.03, 0.03, 0.9, "#464b56", bx, 3.8, p.d / 2 + 1.25, 6, gp);
    }
    box(0.65, 0.62, 0.07, "#e85a4f", -3.6, 3.92, p.d / 2 + 1.3, gp);
    box(0.58, 0.56, 0.07, "#4ea8de", 3.4, 3.95, p.d / 2 + 1.3, gp);
    box(0.52, 0.5, 0.07, "#f4d35e", 4.1, 3.98, p.d / 2 + 1.3, gp);
    cyl(
      0.22,
      0.17,
      0.35,
      glossMat("#2d8bd8", 0.25, 0.12),
      0,
      2.65,
      p.d / 2 + 0.32,
      10,
      gp,
    );
    for (const sx of [-1.45, 1.45]) {
      cyl(0.22, 0.16, 0.36, "#b85d38", sx, 0.18, p.d / 2 + 0.65, 8, gp);
      const pl = new THREE.Mesh(
        leafCrownGeo,
        texMat("#4a8e36", "foliage", 1, 1, 0.88),
      );
      pl.scale.set(0.32, 0.36, 0.32);
      pl.position.set(sx, 0.54, p.d / 2 + 0.65);
      gp.add(pl);
      addLocalCol(p.x, p.z, ry, sx, p.d / 2 + 0.65, 0.45, 0.45, 0.8);
    }
  }
  if (p.wartegDetail) {
    box(2.4, 1.1, 0.55, "#bfe6f5", 1.9, 1.15, p.d / 2 + 0.28, gp);
    box(2.5, 0.1, 0.6, "#d8453a", 1.9, 1.72, p.d / 2 + 0.28, gp);
    cyl(0.18, 0.18, 0.4, "#f4e6b0", 2.6, 1.95, p.d / 2 + 0.28, 10, gp);
    box(p.w * 0.9, 0.14, 1.4, "#2f8f5b", 0, 2.55, p.d / 2 + 0.7, gp);
    addLocalCol(p.x, p.z, ry, 1.9, p.d / 2 + 0.28, 2.4, 0.62, 99);
  }
  if (p.ojek) {
    const ox = p.w / 2 + 2.6;
    box(3.4, 0.45, 0.65, "#7a5232", ox, 0.45, 0.8, gp);
    for (const sx of [-1.4, 1.4])
      cyl(0.07, 0.07, 2.5, "#5b5f6b", ox + sx, 1.25, 0.5, 6, gp);
    box(3.8, 0.12, 1.8, "#2f8f5b", ox, 2.55, 0.8, gp);
    sign("PANGKALAN OJEK", "#2f8f5b", "#ffffff", 3.4, 0.46, ox, 2.85, 1.72, 0, gp);
    for (let t = 0; t < 3; t++)
      cyl(
        0.32,
        0.32,
        0.2,
        "#22202a",
        -p.w / 2 + 1.1,
        0.12 + t * 0.2,
        p.d / 2 + 0.65,
        12,
        gp,
      );
    addLocalCol(p.x, p.z, ry, -p.w / 2 + 1.1, p.d / 2 + 0.65, 0.72, 0.72, 0.85);
    addCol(p.x + Math.cos(ry) * ox, p.z - Math.sin(ry) * ox, 3.6, 1.8);
  }
  if (p.flag) {
    const fxPole = p.schoolYard ? 8.2 : 5.6;
    const fzPole = p.schoolYard ? p.d / 2 + 5.5 : p.d / 2 + 7.5;
    cyl(0.06, 0.08, 7.5, "#d0d4dc", fxPole, 3.75, fzPole, 8, gp);
    box(1.1, 0.28, 1.1, "#f3efe4", fxPole, 0.14, fzPole, gp);
    box(1.4, 0.42, 0.03, "#d8453a", fxPole + 0.72, 7.1, fzPole, gp);
    box(1.4, 0.42, 0.03, "#ffffff", fxPole + 0.72, 6.68, fzPole, gp);
    addLocalCol(p.x, p.z, ry, fxPole, fzPole, 1.08, 1.08, 99);
  }
  if (p.schoolYard) {
    const fzWall = p.d / 2 + 9.6;
    for (const s of [-1, 1]) {
      box(10.5, 1.1, 0.25, "#f3efe4", s * 8.5, 0.55, fzWall, gp);
      box(10.5, 0.18, 0.32, "#c0392b", s * 8.5, 1.15, fzWall, gp);
      box(0.65, 2.4, 0.65, "#c0392b", s * 3.1, 1.2, fzWall, gp);
      addCol(p.x + s * 8.5, p.z + fzWall, 10.6, 0.45);
      addCol(p.x + s * 3.1, p.z + fzWall, 0.72, 0.72, 99);
    }
    const cz = fzWall + 1.15;
    box(1.2, 0.85, 0.7, "#2d8bd8", -5.4, 0.85, cz, gp);
    box(1.32, 0.08, 0.82, "#ffd23f", -5.4, 1.95, cz, gp);
    for (const [px, pz] of [
      [-0.54, -0.3],
      [0.54, -0.3],
      [-0.54, 0.3],
      [0.54, 0.3],
    ] as const) {
      cyl(0.025, 0.025, 0.72, "#5b5f6b", -5.4 + px, 1.6, cz + pz, 6, gp);
    }
    for (const wx of [-0.45, 0.45]) {
      const wh = cyl(
        0.24,
        0.24,
        0.08,
        "#22202a",
        -5.4 + wx,
        0.24,
        cz + 0.35,
        10,
        gp,
      );
      wh.rotation.x = Math.PI / 2;
    }
    sign("CILOK", "#ffd23f", "#c0392b", 1.0, 0.32, -5.4, 0.95, cz + 0.37, 0, gp);
    addLocalCol(p.x, p.z, ry, -5.4, cz, 1.32, 0.82, 99);
  }

  addCol(p.x, p.z, p._wx, p._wz);
  const rx1 = p.x - p._wx / 2 - 2;
  const rx2 = p.x + p._wx / 2 + 2;
  const rz1 = p.z - p._wz / 2 - 2;
  const rz2 = p.z + p._wz / 2 + 2;
  reserve(
    p.apronToX !== undefined ? Math.min(rx1, p.apronToX) : rx1,
    p.apronToZ !== undefined ? Math.min(rz1, p.apronToZ) : rz1,
    p.apronToX !== undefined ? Math.max(rx2, p.apronToX) : rx2,
    p.apronToZ !== undefined ? Math.max(rz2, p.apronToZ) : rz2,
  );

  const viewDist = p.schoolYard
    ? p.d / 2 + 18.2
    : p.id === "kelurahan"
      ? p.d / 2 + 13.5
      : p.id === "kos"
        ? p.d / 2 + 7.2
        : p.id === "warteg"
          ? p.d / 2 + 6.5
          : p.id === "warnet"
            ? p.d / 2 + 6.2
            : p.d / 2 + 8.5;
  p._view = {
    x: p.x + Math.sin(ry) * viewDist,
    z: p.z + Math.cos(ry) * viewDist,
    lookX: p.x,
    lookZ: p.z,
  };
}
