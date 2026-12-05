import * as THREE from "three";
import type {
  RoadKind,
  TownBuildOptions,
  TownInstance,
} from "@/types/world";
import {
  buildBengkel,
  buildBank,
  buildMinimarket,
  buildPasar,
  buildPos,
  buildSpbu,
  buildWarnet,
  buildWarteg,
} from "@/world/buildings/komersial";
import {
  buildBambu,
  buildLapangan,
  buildMenara,
  buildRonda,
  buildRumahtua,
  buildSawah,
  buildSungai,
  buildTpu,
} from "@/world/buildings/lingkungan";
import { buildPerumahanAndExtras } from "@/world/buildings/perumahan";
import {
  buildKelurahan,
  buildPuskesmas,
  buildSekolah,
  buildStasiun,
  buildTerminal,
} from "@/world/buildings/publik";
import {
  buildAlun,
  buildGereja,
  buildKampus,
  buildMasjid,
  type LandmarkBuilder,
} from "@/world/buildings/pusatIbadah";
import { PLACES } from "@/world/data/places";
import { ROADS, TOWN_NAME } from "@/world/data/roads";
import { buildGenericBuilding, createTownContext } from "@/world/townContext";

export { TOWN_NAME, ROADS, PLACES };

interface RoadInfo {
  name: string;
  x1: number;
  z1: number;
  x2: number;
  z2: number;
  wd: number;
  kind: RoadKind;
  h: boolean;
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
}

interface StaticMergeBucket {
  mat: THREE.Material;
  castShadow: boolean;
  receiveShadow: boolean;
  hasUV: boolean;
  meshes: THREE.Mesh[];
}

export function buildTown(
  scene: THREE.Scene,
  opts: TownBuildOptions = {},
): TownInstance {
  const ctx = createTownContext(scene, opts);
  const {
    RAIL_X,
    root,
    texMat,
    box,
    colliders,
    addCol,
    addLocalCol,
    surfaces,
    addSurface,
    getSurfaceY,
    hasHighStep,
    reserve,
    overlapsAny,
    windowsMats,
    lampBulbs,
    lampInfos,
    neonMats,
    nightLights,
    waterStreaks,
    crossingGates,
    crossingLights,
    leafCrownGeo,
    lamp,
  } = ctx;

  // Ground (textured grass split around Kali Sukamaju x = -100, w = 14)
  const gEast = new THREE.Mesh(
    new THREE.PlaneGeometry(310, 380),
    texMat("#ffffff", "grass", 38, 46, 0.92, 0.0),
  );
  gEast.rotation.x = -Math.PI / 2;
  gEast.position.set(62, -0.01, 0);
  gEast.receiveShadow = true;
  root.add(gEast);

  const gWest = new THREE.Mesh(
    new THREE.PlaneGeometry(120, 380),
    texMat("#f6f8f0", "grass", 15, 46, 0.92, 0.0),
  );
  gWest.rotation.x = -Math.PI / 2;
  gWest.position.set(-167, -0.01, 0);
  gWest.receiveShadow = true;
  root.add(gWest);

  // Reserve river and railway corridors
  reserve(-109, -190, -91, 190);
  reserve(RAIL_X - 4.5, -190, RAIL_X + 4.5, 190);

  // Roads (layered heights, segmented sidewalks, clean intersections)
  const roadTopY: Record<RoadKind, number> = {
    tanah: 0.035,
    gang: 0.05,
    jalan: 0.062,
    raya: 0.074,
  };
  const drivewayCuts: Array<[number, number, number, number]> = [
    [-85, 4, -67, 10],
    [71, 4, 134, 10],
    [-84, -10, -57, -4],
    [-38, -10, -22, -4],
    [33.2, -10, 38.8, -4],
    [24, 4, 48, 10],
    [4, 34, 11, 55],
    [36.5, 63, 48.5, 68],
    [-11, -104, 11, -97],
    [39.05, -89, 52.95, -84],
    [RAIL_X - 3.5, -8, RAIL_X + 3.5, 8],
  ];

  const isHoriz = ([, , z1, , z2]: (typeof ROADS)[number]) =>
    Math.abs(z1 - z2) < 0.1;
  const roadInfos: RoadInfo[] = ROADS.map((r) => {
    const [name, x1, z1, x2, z2, wd, kind] = r;
    const h = isHoriz(r);
    const minX = Math.min(x1, x2);
    const maxX = Math.max(x1, x2);
    const minZ = Math.min(z1, z2);
    const maxZ = Math.max(z1, z2);
    return { name, x1, z1, x2, z2, wd, kind, h, minX, maxX, minZ, maxZ };
  });

  for (const r of roadInfos) {
    const sw = r.kind === "raya" || r.kind === "jalan" ? 1.8 : 0.4;
    if (r.h)
      reserve(
        r.minX - 1,
        r.z1 - r.wd / 2 - sw - 1.2,
        r.maxX + 1,
        r.z1 + r.wd / 2 + sw + 1.2,
      );
    else
      reserve(
        r.x1 - r.wd / 2 - sw - 1.2,
        r.minZ - 1,
        r.x1 + r.wd / 2 + sw + 1.2,
        r.maxZ + 1,
      );
  }

  const cutIntervals = (
    a: number,
    b: number,
    cuts: Array<[number, number]>,
  ): Array<[number, number]> => {
    let segs: Array<[number, number]> = [[a, b]];
    for (const [c1, c2] of cuts) {
      const next: Array<[number, number]> = [];
      for (const [s1, s2] of segs) {
        if (c2 <= s1 || c1 >= s2) next.push([s1, s2]);
        else {
          if (c1 > s1 + 0.4) next.push([s1, c1]);
          if (c2 < s2 - 0.4) next.push([c2, s2]);
        }
      }
      segs = next;
    }
    return segs;
  };

  for (const r of roadInfos) {
    const len = r.h ? r.maxX - r.minX : r.maxZ - r.minZ;
    const cx = (r.minX + r.maxX) / 2;
    const cz = (r.minZ + r.maxZ) / 2;
    const topY = roadTopY[r.kind] + (r.h ? 0.004 : 0);
    const repAlong = Math.max(2, Math.round(len / 8));
    const roadMat =
      r.kind === "tanah"
        ? texMat("#ffffff", "dirt", repAlong, 1, 0.94, 0.0)
        : r.kind === "gang"
          ? texMat(
              "#b4b6be",
              "paving",
              Math.max(2, Math.round(len / 3)),
              1,
              0.88,
              0.02,
            )
          : texMat("#ffffff", "asphalt", repAlong, 1, 0.76, 0.06);
    const roadMesh = box(
      len,
      topY,
      r.wd,
      roadMat,
      cx,
      topY / 2,
      cz,
      root,
      r.h ? 0 : Math.PI / 2,
      false,
    );
    roadMesh.castShadow = false;
    addSurface(cx, cz, r.h ? len : r.wd, r.h ? r.wd : len, topY);

    if (r.kind === "raya" || r.kind === "jalan") {
      const crossCuts: Array<[number, number, RoadInfo | null]> = [];
      for (const o of roadInfos) {
        if (o === r || o.h === r.h) continue;
        if (r.h) {
          if (
            o.x1 >= r.minX - 2 &&
            o.x1 <= r.maxX + 2 &&
            o.minZ <= r.z1 + r.wd / 2 + 2 &&
            o.maxZ >= r.z1 - r.wd / 2 - 2
          ) {
            crossCuts.push([
              o.x1 - o.wd / 2 - 2.2,
              o.x1 + o.wd / 2 + 2.2,
              o,
            ]);
          }
        } else {
          if (
            o.z1 >= r.minZ - 2 &&
            o.z1 <= r.maxZ + 2 &&
            o.minX <= r.x1 + r.wd / 2 + 2 &&
            o.maxX >= r.x1 - r.wd / 2 - 2
          ) {
            crossCuts.push([
              o.z1 - o.wd / 2 - 2.2,
              o.z1 + o.wd / 2 + 2.2,
              o,
            ]);
          }
        }
      }
      if (r.h && Math.abs(r.z1) < 1)
        crossCuts.push([RAIL_X - 4, RAIL_X + 4, null]);

      const start = r.h ? r.minX + 2 : r.minZ + 2;
      const end = r.h ? r.maxX - 2 : r.maxZ - 2;
      for (let t = start; t < end; t += 6) {
        const inCut = crossCuts.some(([c1, c2]) => t + 1.3 > c1 && t - 1.3 < c2);
        if (inCut) continue;
        if (r.h)
          box(2.6, 0.012, 0.18, "#f3efe4", t, topY + 0.006, r.z1, root, 0, false);
        else
          box(0.18, 0.012, 2.6, "#f3efe4", r.x1, topY + 0.006, t, root, 0, false);
      }

      for (const side of [-1, 1] as const) {
        const swPos = (r.h ? r.z1 : r.x1) + side * (r.wd / 2 + 0.9);
        const cuts: Array<[number, number]> = [];
        for (const o of roadInfos) {
          if (o === r || o.h === r.h) continue;
          const oSw = o.kind === "raya" || o.kind === "jalan" ? 1.8 : 0.0;
          if (r.h) {
            const crossesSide =
              side < 0
                ? o.minZ < swPos + 0.4 && o.maxZ > swPos - 0.9
                : o.maxZ > swPos - 0.4 && o.minZ < swPos + 0.9;
            if (crossesSide && o.x1 >= r.minX - 1 && o.x1 <= r.maxX + 1) {
              cuts.push([o.x1 - o.wd / 2 - oSw, o.x1 + o.wd / 2 + oSw]);
            }
          } else {
            const crossesSide =
              side < 0
                ? o.minX < swPos + 0.4 && o.maxX > swPos - 0.9
                : o.maxX > swPos - 0.4 && o.minX < swPos + 0.9;
            if (crossesSide && o.z1 >= r.minZ - 1 && o.z1 <= r.maxZ + 1) {
              cuts.push([o.z1 - o.wd / 2 - oSw, o.z1 + o.wd / 2 + oSw]);
            }
          }
        }
        for (const [dx1, dz1, dx2, dz2] of drivewayCuts) {
          if (r.h) {
            if (swPos + 0.9 > dz1 && swPos - 0.9 < dz2) cuts.push([dx1, dx2]);
          } else {
            if (swPos + 0.9 > dx1 && swPos - 0.9 < dx2) cuts.push([dz1, dz2]);
          }
        }
        const segs = cutIntervals(
          r.h ? r.minX : r.minZ,
          r.h ? r.maxX : r.maxZ,
          cuts,
        );
        for (const [s1, s2] of segs) {
          const slen = s2 - s1;
          if (slen < 0.8) continue;
          const sc = (s1 + s2) / 2;
          const swRep = Math.max(1, Math.round(slen / 2.8));
          const kerbRep = Math.max(1, Math.round(slen / 2.4));
          const topMat = texMat(
            "#ffffff",
            "paving",
            r.h ? swRep : 1,
            r.h ? 1 : swRep,
            0.86,
            0.02,
          );
          const kerbMat = texMat("#ffffff", "kerb", kerbRep, 1, 0.82, 0.04);
          const plainSide = texMat("#cfc8b8", "paving", 1, 1, 0.88, 0.02);
          const swMats = r.h
            ? [
                plainSide,
                plainSide,
                topMat,
                topMat,
                side < 0 ? kerbMat : plainSide,
                side > 0 ? kerbMat : plainSide,
              ]
            : [
                side < 0 ? kerbMat : plainSide,
                side > 0 ? kerbMat : plainSide,
                topMat,
                topMat,
                plainSide,
                plainSide,
              ];
          const swMesh = new THREE.Mesh(
            new THREE.BoxGeometry(r.h ? slen : 1.8, 0.16, r.h ? 1.8 : slen),
            swMats,
          );
          swMesh.position.set(r.h ? sc : swPos, 0.08, r.h ? swPos : sc);
          swMesh.receiveShadow = true;
          root.add(swMesh);
          addSurface(
            r.h ? sc : swPos,
            r.h ? swPos : sc,
            r.h ? slen : 1.8,
            r.h ? 1.8 : slen,
            0.16,
          );
        }
      }

      if (r.kind === "raya") {
        const side = -1;
        const swEdge = (r.h ? r.z1 : r.x1) + side * (r.wd / 2 + 1.35);
        const lampRot = r.h ? -Math.PI / 2 : 0;
        const startL = (r.h ? r.minX : r.minZ) + 12;
        const endL = (r.h ? r.maxX : r.maxZ) - 10;
        for (let t = startL; t < endL; t += 24) {
          const lx = r.h ? t : swEdge;
          const lz = r.h ? swEdge : t;
          const nearCross = crossCuts.some(([c1, c2]) => t > c1 - 4 && t < c2 + 4);
          const nearDrive = drivewayCuts.some(
            ([dx1, dz1, dx2, dz2]) =>
              lx > dx1 - 1.5 &&
              lx < dx2 + 1.5 &&
              lz > dz1 - 1.5 &&
              lz < dz2 + 1.5,
          );
          const nearSign = PLACES.some(
            (p) => Math.abs(p.x - lx) < 5 && Math.abs(p.z - lz) < 22 && r.h,
          );
          if (nearCross || nearDrive || nearSign) continue;
          lamp(lx, lz, lampRot);
        }
      }
    }
  }

  const plainRoadMat = texMat("#ffffff", "asphaltPlain", 2, 2, 0.76, 0.06);
  const cornerPaveMat = texMat("#ffffff", "paving", 1, 1, 0.86, 0.02);
  const plainEdgeMat = texMat("#cfc8b8", "paving", 1, 1, 0.88, 0.02);
  const cornerKerbMat = texMat("#ffffff", "kerb", 1, 1, 0.82, 0.04);
  for (const hRoad of roadInfos) {
    if (!hRoad.h || (hRoad.kind !== "raya" && hRoad.kind !== "jalan")) continue;
    for (const vRoad of roadInfos) {
      if (vRoad.h || (vRoad.kind !== "raya" && vRoad.kind !== "jalan")) continue;
      if (vRoad.x1 < hRoad.minX - 0.5 || vRoad.x1 > hRoad.maxX + 0.5) continue;
      if (hRoad.z1 < vRoad.minZ - 0.5 || hRoad.z1 > vRoad.maxZ + 0.5) continue;
      const padY =
        Math.max(roadTopY[hRoad.kind] + 0.004, roadTopY[vRoad.kind]) + 0.004;
      const pad = box(
        vRoad.wd,
        0.012,
        hRoad.wd,
        plainRoadMat,
        vRoad.x1,
        padY,
        hRoad.z1,
        root,
        0,
        false,
      );
      pad.castShadow = false;
      for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
          const hExtends =
            sx < 0
              ? hRoad.minX < vRoad.x1 - vRoad.wd / 2 - 0.5
              : hRoad.maxX > vRoad.x1 + vRoad.wd / 2 + 0.5;
          const vExtends =
            sz < 0
              ? vRoad.minZ < hRoad.z1 - hRoad.wd / 2 - 0.5
              : vRoad.maxZ > hRoad.z1 + hRoad.wd / 2 + 0.5;
          if (hExtends !== vExtends) continue;
          const cx = vRoad.x1 + sx * (vRoad.wd / 2 + 0.9);
          const cz = hRoad.z1 + sz * (hRoad.wd / 2 + 0.9);
          const onRoad = roadInfos.some((o) =>
            o.h
              ? cx > o.minX + 0.1 &&
                cx < o.maxX - 0.1 &&
                Math.abs(cz - o.z1) < o.wd / 2 + 0.1
              : cz > o.minZ + 0.1 &&
                cz < o.maxZ - 0.1 &&
                Math.abs(cx - o.x1) < o.wd / 2 + 0.1,
          );
          const inDriveway = drivewayCuts.some(
            ([dx1, dz1, dx2, dz2]) =>
              cx > dx1 && cx < dx2 && cz > dz1 && cz < dz2,
          );
          if (onRoad || inDriveway) continue;
          const isInner = hExtends && vExtends;
          const cMats = isInner
            ? [
                sx < 0 ? cornerKerbMat : plainEdgeMat,
                sx > 0 ? cornerKerbMat : plainEdgeMat,
                cornerPaveMat,
                cornerPaveMat,
                sz < 0 ? cornerKerbMat : plainEdgeMat,
                sz > 0 ? cornerKerbMat : plainEdgeMat,
              ]
            : [
                plainEdgeMat,
                plainEdgeMat,
                cornerPaveMat,
                cornerPaveMat,
                plainEdgeMat,
                plainEdgeMat,
              ];
          const cap = new THREE.Mesh(
            new THREE.BoxGeometry(1.8, 0.16, 1.8),
            cMats,
          );
          cap.position.set(cx, 0.08, cz);
          cap.receiveShadow = true;
          root.add(cap);
          addSurface(cx, cz, 1.8, 1.8, 0.16);
        }
      }
    }
  }

  for (let i = -3; i <= 3; i++) {
    box(0.55, 0.012, 2.2, "#f5f2e8", i * 1.1, 0.09, -6.2, root, 0, false);
    box(0.55, 0.012, 2.2, "#f5f2e8", i * 1.1, 0.09, 6.2, root, 0, false);
    box(2.2, 0.012, 0.55, "#f5f2e8", -6.2, 0.09, i * 1.1, root, 0, false);
    box(2.2, 0.012, 0.55, "#f5f2e8", 6.2, 0.09, i * 1.1, root, 0, false);
  }

  // Dispatch special landmarks and generic buildings
  const specialBuilders: Record<string, LandmarkBuilder> = {
    alun: buildAlun,
    masjid: buildMasjid,
    gereja: buildGereja,
    kampus: buildKampus,
    warnet: buildWarnet,
    warteg: buildWarteg,
    minimarket: buildMinimarket,
    bank: buildBank,
    pos: buildPos,
    bengkel: buildBengkel,
    pasar: buildPasar,
    spbu: buildSpbu,
    puskesmas: buildPuskesmas,
    sekolah: buildSekolah,
    kelurahan: buildKelurahan,
    terminal: buildTerminal,
    stasiun: buildStasiun,
    ronda: buildRonda,
    lapangan: buildLapangan,
    sungai: buildSungai,
    sawah: buildSawah,
    tpu: buildTpu,
    rumahtua: buildRumahtua,
    bambu: buildBambu,
    menara: buildMenara,
  };

  for (const p of PLACES) {
    const fn = specialBuilders[p.kind];
    if (fn) fn(ctx, p);
    else buildGenericBuilding(ctx, p);
  }

  // Supermarket Hemat parking lot
  box(
    9.5,
    0.08,
    10.6,
    texMat("#b8b6b0", "paving", 4, 4, 0.88),
    53.6,
    0.04,
    12.1,
    root,
    0,
    false,
  );
  addSurface(53.6, 12.1, 9.5, 10.6, 0.08);
  for (const sx of [50.4, 53.2, 56.0])
    box(0.12, 0.015, 5.2, "#f4f0e4", sx, 0.088, 11.8, root, 0, false);
  reserve(48.5, 6.8, 59.5, 19.0);

  // Clean visual sightline pockets opposite Kos Bu Ratmi & Warnet
  reserve(-43, 27, -29, 39);
  reserve(-80, 27, -68, 39);

  // Housing prototypes, filler kampung houses, Gapura, and perimeter trees
  buildPerumahanAndExtras(ctx);

  // FPS Super-Optimizer: 4-light proximity pool
  root.updateMatrixWorld(true);
  const tmpV = new THREE.Vector3();
  const lightDescs: Array<{
    x: number;
    y: number;
    z: number;
    color: number;
    maxI: number;
    distance: number;
    decay: number;
  }> = [];
  for (const it of nightLights) {
    const l = it.light;
    l.getWorldPosition(tmpV);
    lightDescs.push({
      x: tmpV.x,
      y: tmpV.y,
      z: tmpV.z,
      color: l.color.getHex(),
      maxI: it.maxI,
      distance: l.distance || 20,
      decay: l.decay || 1.5,
    });
    if (l.parent) l.parent.remove(l);
  }
  const POOL_LIGHTS = 4;
  const pooledLights: THREE.PointLight[] = [];
  for (let i = 0; i < POOL_LIGHTS; i++) {
    const pl = new THREE.PointLight("#fff0cc", 0, 24, 1.5);
    root.add(pl);
    pooledLights.push(pl);
  }
  function updateProximityLights(
    px: number,
    pz: number,
    nightFactor: number,
    _time?: number,
  ): void {
    if (nightFactor < 0.02) {
      for (let i = 0; i < POOL_LIGHTS; i++) pooledLights[i].intensity = 0;
      return;
    }
    const best: Array<{
      d: (typeof lightDescs)[number];
      d2: number;
    }> = [];
    for (let i = 0; i < lightDescs.length; i++) {
      const d = lightDescs[i];
      const dx = d.x - px;
      const dz = d.z - pz;
      const d2 = dx * dx + dz * dz;
      if (d2 > 52 * 52) continue;
      best.push({ d, d2 });
    }
    best.sort((a, b) => a.d2 - b.d2);
    for (let i = 0; i < POOL_LIGHTS; i++) {
      const pl = pooledLights[i];
      if (i < best.length) {
        const { d, d2 } = best[i];
        const dist = Math.sqrt(d2);
        const fade = dist < 36 ? 1 : Math.max(0, 1 - (dist - 36) / 16);
        pl.position.set(d.x, d.y, d.z);
        pl.color.setHex(d.color);
        pl.distance = d.distance;
        pl.decay = d.decay;
        pl.intensity = d.maxI * nightFactor * fade;
      } else {
        pl.intensity = 0;
      }
    }
  }

  const markDynamic = (obj: THREE.Object3D | undefined | null) => {
    if (!obj) return;
    obj.traverse((c) => {
      c.userData.noMerge = true;
    });
  };
  crossingGates.forEach((g) => markDynamic(g.arm));
  const crossingLightMats = new Set(crossingLights.map((c) => c.mat));
  waterStreaks.forEach((w) => markDynamic(w.mesh));
  lampBulbs.forEach((b) => {
    b.userData.noMerge = true;
    b.userData.isBeacon = b.getWorldPosition(tmpV).y > 20;
  });

  function mergeStaticChunks(
    targetRoot: THREE.Object3D,
    chunkSize = 60,
  ): void {
    targetRoot.updateMatrixWorld(true);
    const sz = new THREE.Vector3();
    const ctr = new THREE.Vector3();
    const buckets = new Map<string, StaticMergeBucket>();
    const toRemove: THREE.Mesh[] = [];

    targetRoot.traverse((obj) => {
      if (!(obj instanceof THREE.Mesh) || !obj.geometry || !obj.material) return;
      if (obj.userData.noMerge || obj instanceof THREE.InstancedMesh) return;
      if (Array.isArray(obj.material)) {
        obj.matrixAutoUpdate = false;
        return;
      }
      if (
        obj.material instanceof THREE.MeshBasicMaterial &&
        crossingLightMats.has(obj.material)
      ) {
        obj.userData.noMerge = true;
        return;
      }
      let anc = obj.parent;
      while (anc && anc !== targetRoot) {
        if (anc.userData && anc.userData.noMerge) return;
        anc = anc.parent;
      }
      const g = obj.geometry;
      if (!g.attributes || !g.attributes.position || !g.attributes.normal)
        return;
      if (obj.matrixWorld.determinant() <= 0) return;

      if (!g.boundingBox) g.computeBoundingBox();
      g.boundingBox?.getSize(sz);
      sz.multiply(obj.scale);
      const maxDim = Math.max(sz.x, sz.y, sz.z);
      const minDim = Math.min(sz.x, sz.y, sz.z);
      if (
        obj.castShadow &&
        (maxDim < 1.15 || (minDim < 0.16 && maxDim < 2.6))
      ) {
        obj.castShadow = false;
      }

      g.boundingBox?.getCenter(ctr);
      ctr.applyMatrix4(obj.matrixWorld);
      const cx = Math.floor(ctr.x / chunkSize);
      const cz = Math.floor(ctr.z / chunkSize);
      const hasUV = !!g.attributes.uv;
      const key = `${cx},${cz}|${obj.material.uuid}|${obj.castShadow ? 1 : 0}|${obj.receiveShadow ? 1 : 0}|${hasUV ? 1 : 0}`;
      let b = buckets.get(key);
      if (!b) {
        b = {
          mat: obj.material,
          castShadow: obj.castShadow,
          receiveShadow: obj.receiveShadow,
          hasUV,
          meshes: [],
        };
        buckets.set(key, b);
      }
      b.meshes.push(obj);
    });

    const chunkGroup = new THREE.Group();
    chunkGroup.matrixAutoUpdate = false;
    chunkGroup.updateMatrix();
    const normalMat = new THREE.Matrix3();
    const vTmp = new THREE.Vector3();

    for (const b of buckets.values()) {
      if (b.meshes.length < 2) {
        b.meshes[0].matrixAutoUpdate = false;
        continue;
      }
      let totalVerts = 0;
      const prepped: Array<{
        m: THREE.Mesh;
        g: THREE.BufferGeometry;
        owned: boolean;
      }> = [];
      for (const m of b.meshes) {
        const g = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry;
        const pos = g.attributes.position;
        if (!pos || pos.count === 0) continue;
        totalVerts += pos.count;
        prepped.push({ m, g, owned: !!m.geometry.index });
      }
      if (totalVerts === 0) continue;

      const positions = new Float32Array(totalVerts * 3);
      const normals = new Float32Array(totalVerts * 3);
      const uvs = b.hasUV ? new Float32Array(totalVerts * 2) : null;
      let offset = 0;

      for (const { m, g, owned } of prepped) {
        const pos = g.attributes.position;
        const norm = g.attributes.normal;
        const uv = b.hasUV ? g.attributes.uv : null;
        const mw = m.matrixWorld;
        normalMat.getNormalMatrix(mw);

        for (let i = 0; i < pos.count; i++) {
          vTmp.set(pos.getX(i), pos.getY(i), pos.getZ(i)).applyMatrix4(mw);
          const p3 = (offset + i) * 3;
          positions[p3] = vTmp.x;
          positions[p3 + 1] = vTmp.y;
          positions[p3 + 2] = vTmp.z;

          vTmp
            .set(norm.getX(i), norm.getY(i), norm.getZ(i))
            .applyMatrix3(normalMat)
            .normalize();
          normals[p3] = vTmp.x;
          normals[p3 + 1] = vTmp.y;
          normals[p3 + 2] = vTmp.z;

          if (uvs && uv) {
            const p2 = (offset + i) * 2;
            uvs[p2] = uv.getX(i);
            uvs[p2 + 1] = uv.getY(i);
          }
        }
        offset += pos.count;
        if (owned) g.dispose();
        toRemove.push(m);
      }

      const mergedGeo = new THREE.BufferGeometry();
      mergedGeo.setAttribute(
        "position",
        new THREE.BufferAttribute(positions, 3),
      );
      mergedGeo.setAttribute("normal", new THREE.BufferAttribute(normals, 3));
      if (uvs) mergedGeo.setAttribute("uv", new THREE.BufferAttribute(uvs, 2));
      mergedGeo.computeBoundingBox();
      mergedGeo.computeBoundingSphere();

      const mergedMesh = new THREE.Mesh(mergedGeo, b.mat);
      mergedMesh.castShadow = b.castShadow;
      mergedMesh.receiveShadow = b.receiveShadow;
      mergedMesh.matrixAutoUpdate = false;
      mergedMesh.updateMatrix();
      chunkGroup.add(mergedMesh);
    }

    for (const m of toRemove) {
      if (m.parent) m.parent.remove(m);
      if (m.geometry && m.geometry !== leafCrownGeo) m.geometry.dispose();
    }
    targetRoot.add(chunkGroup);
  }

  mergeStaticChunks(root, 95);

  let lastNightBucket = -1;
  function setNight(n: number | boolean): void {
    const f = typeof n === "number" ? n : n ? 1 : 0;
    const bucket = Math.round(f * 200);
    if (bucket === lastNightBucket) return;
    lastNightBucket = bucket;
    const on = f > 0.45;
    for (let i = 0; i < windowsMats.length; i++)
      windowsMats[i].emissiveIntensity = f * 0.9;
    for (let i = 0; i < neonMats.length; i++) {
      const it = neonMats[i];
      it.mat.emissiveIntensity = it.dayI + (it.nightI - it.dayI) * f;
    }
    for (let i = 0; i < lampBulbs.length; i++) {
      const b = lampBulbs[i];
      const beacon = !!b.userData.isBeacon;
      const mat = b.material;
      if (mat instanceof THREE.MeshBasicMaterial) {
        mat.color.set(
          on ? (beacon ? "#ff3030" : "#fff2c4") : beacon ? "#a02020" : "#e8e4d4",
        );
      }
    }
  }

  return {
    root,
    colliders,
    addCol,
    addLocalCol,
    surfaces,
    addSurface,
    getSurfaceY,
    hasHighStep,
    setNight,
    updateProximityLights,
    mergeStaticChunks,
    lampBulbs,
    lampInfos,
    waterStreaks,
    crossingGates,
    crossingLights,
    overlapsAny,
  };
}
