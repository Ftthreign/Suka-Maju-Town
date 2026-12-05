import * as THREE from 'three';
import type { MaterialLib } from '@/engine/materials';
import type { WibTimeInfo } from '@/types/atmosphere';
import type { LampInfo, TownInstance } from '@/types/world';

export function getWibTime(overrideHour: number | null = null): WibTimeInfo {
  let hourFloat: number;
  if (overrideHour !== null && Number.isFinite(overrideHour)) {
    hourFloat = ((overrideHour % 24) + 24) % 24;
  } else {
    const now = new Date();
    const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
    const wib = new Date(utcMs + 7 * 3600000);
    hourFloat = wib.getHours() + wib.getMinutes() / 60 + wib.getSeconds() / 3600;
  }
  const hh = Math.floor(hourFloat);
  const mm = Math.floor((hourFloat - hh) * 60);
  const clockStr = `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')} WIB`;
  let label = 'Malam';
  let icon = '🌙';
  if (hourFloat >= 4.75 && hourFloat < 6.0) {
    label = 'Subuh';
    icon = '🌄';
  } else if (hourFloat >= 6.0 && hourFloat < 10.5) {
    label = 'Pagi';
    icon = '🌅';
  } else if (hourFloat >= 10.5 && hourFloat < 15.5) {
    label = 'Siang';
    icon = '☀️';
  } else if (hourFloat >= 15.5 && hourFloat < 17.75) {
    label = 'Sore';
    icon = '🌤️';
  } else if (hourFloat >= 17.75 && hourFloat < 18.75) {
    label = 'Maghrib';
    icon = '🌇';
  }
  return { hour: hourFloat, clockStr, label, icon };
}

export interface AtmosphereEnv {
  rainIntensity?: number;
  playerPos?: { x: number; y?: number; z: number };
  lookDir?: { x: number; z: number };
  sun?: THREE.DirectionalLight;
  hemi?: THREE.HemisphereLight;
  playerLight?: THREE.PointLight;
}

export interface ThunderEvent {
  delay: number;
  intensity: number;
  x: number;
  y: number;
  z: number;
}

export interface AtmosphereUpdateResult {
  nightFactor: number;
  isNight: boolean;
  mistStrength: number;
  sunDir: THREE.Vector3;
  stormFlash: number;
  thunderEvent: ThunderEvent | null;
  tpuFlickerEvent: { x: number; y: number; z: number } | null;
}

export interface AtmosphereSystem {
  root: THREE.Group;
  update: (dt: number, t: number, hour: number, env?: AtmosphereEnv) => AtmosphereUpdateResult;
  triggerLightning: (
    pos?: { x: number; z: number } | null,
    lookDir?: { x: number; z: number } | null
  ) => { x: number; y: number; z: number; segCount: number };
  getMistSample: () => Array<[number, number]>;
}

interface TownAtmosphereDeps {
  lampInfos?: Array<LampInfo & { isTpu?: boolean; bulb?: THREE.Mesh }>;
  waterStreaks?: Array<{ mesh: THREE.Mesh; speed: number; baseX: number; phase: number }>;
}

type KeyframeRow = [
  hour: number,
  sky: THREE.Color,
  fog: THREE.Color,
  sunCol: THREE.Color,
  sunInt: number,
  hemiCol: THREE.Color,
  hemiInt: number,
  cloud: THREE.Color,
  hillIn: THREE.Color,
  hillOut: THREE.Color,
  meadow: THREE.Color,
  water: THREE.Color,
  nightFactor: number,
];

export function buildAtmosphere(
  scene: THREE.Scene,
  town: (Pick<TownInstance, 'lampInfos'> & TownAtmosphereDeps) | null,
  mats: MaterialLib | null = null
): AtmosphereSystem {
  const root = new THREE.Group();
  scene.add(root);

  const grad = (() => {
    const d = new Uint8Array([95, 175, 255]);
    const t = new THREE.DataTexture(d, 3, 1, THREE.RedFormat);
    t.minFilter = t.magFilter = THREE.NearestFilter;
    t.needsUpdate = true;
    return t;
  })();

  // 1. Extended Horizon Meadows
  const farMeadowMat = mats
    ? new THREE.MeshStandardMaterial({
        color: '#8ac068',
        map: mats.tiledClone(mats.baseTex.grass, 54, 88),
        roughness: 0.94,
        metalness: 0.0,
        envMapIntensity: 0.35,
      })
    : new THREE.MeshToonMaterial({ color: '#7fb560', gradientMap: grad });
  const skEast = new THREE.Mesh(new THREE.PlaneGeometry(560, 920), farMeadowMat);
  skEast.rotation.x = -Math.PI / 2;
  skEast.position.set(187, -0.06, 0);
  root.add(skEast);
  const skWest = new THREE.Mesh(new THREE.PlaneGeometry(360, 920), farMeadowMat);
  skWest.rotation.x = -Math.PI / 2;
  skWest.position.set(-287, -0.06, 0);
  root.add(skWest);
  const farWaterMat = mats
    ? mats.riverWaterMat
    : new THREE.MeshToonMaterial({ color: '#3b9cc8', gradientMap: grad });
  for (const rz of [-315, 315]) {
    const fw = new THREE.Mesh(new THREE.PlaneGeometry(16, 260), farWaterMat);
    fw.rotation.x = -Math.PI / 2;
    fw.position.set(-100, -0.35, rz);
    root.add(fw);
  }

  // 2. Surrounding Horizon Hills & Gunung Sukamaju
  const innerHillMat = mats
    ? new THREE.MeshStandardMaterial({
        color: '#74b05c',
        map: mats.tiledClone(mats.baseTex.grass, 6, 4),
        roughness: 0.94,
        metalness: 0,
        envMapIntensity: 0.3,
      })
    : new THREE.MeshToonMaterial({ color: '#74b05c', gradientMap: grad });
  const outerMtnMat = mats
    ? new THREE.MeshStandardMaterial({
        color: '#5f9672',
        roughness: 0.95,
        metalness: 0,
        envMapIntensity: 0.25,
      })
    : new THREE.MeshToonMaterial({ color: '#5f9672', gradientMap: grad });
  const peakMat = mats
    ? new THREE.MeshStandardMaterial({
        color: '#568972',
        roughness: 0.95,
        metalness: 0,
        envMapIntensity: 0.25,
      })
    : new THREE.MeshToonMaterial({ color: '#568972', gradientMap: grad });

  const domeGeo = new THREE.SphereGeometry(1, 14, 9, 0, Math.PI * 2, 0, Math.PI / 2);
  for (let i = 0; i < 20; i++) {
    const ang = (i / 20) * Math.PI * 2 + 0.14;
    const rx = 248 + (i % 3) * 18;
    const rz = 232 + ((i + 1) % 3) * 18;
    const x = -10 + Math.cos(ang) * rx;
    const z = Math.sin(ang) * rz;
    if (Math.abs(x + 100) < 28) continue;
    const m = new THREE.Mesh(domeGeo, innerHillMat);
    const radXZ = 48 + (i % 4) * 14;
    const h = 16 + (i % 4) * 5.5;
    m.scale.set(radXZ, h, radXZ * 0.85);
    m.position.set(x, -1.5, z);
    root.add(m);
  }

  const mtnGeo = new THREE.ConeGeometry(1, 1, 7);
  for (let i = 0; i < 16; i++) {
    const ang = (i / 16) * Math.PI * 2 + 0.08;
    const rx = 315 + (i % 3) * 24;
    const rz = 295 + ((i + 2) % 3) * 22;
    const x = -10 + Math.cos(ang) * rx;
    const z = Math.sin(ang) * rz;
    const m = new THREE.Mesh(mtnGeo, outerMtnMat);
    const rad = 75 + (i % 3) * 22;
    const h = 42 + (i % 4) * 13;
    m.scale.set(rad, h, rad * 0.9);
    m.position.set(x, h * 0.45 - 2, z);
    m.rotation.y = i * 0.7;
    root.add(m);
  }

  const gunung = new THREE.Mesh(new THREE.ConeGeometry(118, 92, 10), peakMat);
  gunung.position.set(-160, 44, -310);
  root.add(gunung);
  const gunung2 = new THREE.Mesh(new THREE.ConeGeometry(88, 66, 9), outerMtnMat);
  gunung2.position.set(-72, 31, -320);
  root.add(gunung2);

  // 3. Drifting Clouds
  const cloudMat = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.9 });
  const clouds: Array<{ g: THREE.Group; speed: number }> = [];
  const puffGeo = new THREE.SphereGeometry(1, 10, 8);
  for (let i = 0; i < 18; i++) {
    const cg = new THREE.Group();
    const x = -280 + ((i * 33 + (i % 3) * 19) % 560);
    const z = -220 + ((i * 89) % 440);
    const y = 58 + (i % 5) * 6.5;
    const s = 1.0 + (i % 3) * 0.35;
    const puffs: Array<[number, number, number, number, number, number]> = [
      [0, 0, 0, 7.5, 4.2, 5.2],
      [-5.5, -0.7, 0.4, 5.2, 3.2, 4.2],
      [5.8, -0.8, -0.3, 5.6, 3.4, 4.4],
      [1.8, 1.4, -0.6, 4.8, 3.0, 3.8],
    ];
    for (const [px, py, pz, sx, sy, sz] of puffs) {
      const m = new THREE.Mesh(puffGeo, cloudMat);
      m.position.set(px * s, py * s, pz * s);
      m.scale.set(sx * s, sy * s, sz * s);
      cg.add(m);
    }
    cg.position.set(x, y, z);
    root.add(cg);
    clouds.push({ g: cg, speed: 1.6 + (i % 4) * 0.55 });
  }

  // 3b. Storm Overcast & Lightning
  const stormGroup = new THREE.Group();
  stormGroup.visible = false;
  root.add(stormGroup);

  const stormPuffTex = (() => {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext('2d');
    if (ctx) {
      const gr = ctx.createRadialGradient(128, 128, 16, 128, 128, 124);
      gr.addColorStop(0.0, 'rgba(255,255,255,0.92)');
      gr.addColorStop(0.38, 'rgba(255,255,255,0.68)');
      gr.addColorStop(0.7, 'rgba(255,255,255,0.24)');
      gr.addColorStop(1.0, 'rgba(255,255,255,0.0)');
      ctx.fillStyle = gr;
      ctx.fillRect(0, 0, 256, 256);
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  })();

  const stormCloudMat = new THREE.SpriteMaterial({
    map: stormPuffTex,
    color: '#1b2434',
    transparent: true,
    opacity: 0,
    depthWrite: false,
    fog: false,
  });
  const stormBellyMat = new THREE.SpriteMaterial({
    map: stormPuffTex,
    color: '#0f1624',
    transparent: true,
    opacity: 0,
    depthWrite: false,
    fog: false,
  });
  const stormClouds: Array<{
    g: THREE.Sprite;
    ox: number;
    oy: number;
    oz: number;
    spd: number;
  }> = [];
  for (let i = 0; i < 24; i++) {
    const mat = i % 2 === 0 ? stormCloudMat : stormBellyMat;
    const sp = new THREE.Sprite(mat);
    const ang = (i / 24) * Math.PI * 2 + (i % 3) * 0.25;
    const rad = i < 6 ? 12 + i * 14 : 64 + (i % 4) * 34;
    const ox = Math.cos(ang) * rad;
    const oz = Math.sin(ang) * rad;
    const oy = 68 + (i % 4) * 5.5;
    const sc = 72 + (i % 4) * 24;
    sp.scale.set(sc * 1.45, sc * 0.52, 1);
    sp.position.set(ox, oy, oz);
    sp.renderOrder = 2;
    stormGroup.add(sp);
    stormClouds.push({ g: sp, ox, oy, oz, spd: 2.0 + (i % 4) * 0.65 });
  }

  const stormFlashTex = (() => {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext('2d');
    if (ctx) {
      const gr = ctx.createRadialGradient(128, 128, 2, 128, 128, 126);
      gr.addColorStop(0.0, 'rgba(235,245,255,0.95)');
      gr.addColorStop(0.22, 'rgba(170,210,255,0.52)');
      gr.addColorStop(0.55, 'rgba(110,150,235,0.16)');
      gr.addColorStop(1.0, 'rgba(90,120,220,0)');
      ctx.fillStyle = gr;
      ctx.fillRect(0, 0, 256, 256);
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  })();

  const sheetFlashes: Array<{
    sp: THREE.Sprite;
    mat: THREE.SpriteMaterial;
    ox: number;
    oy: number;
    oz: number;
    life: number;
    dur: number;
    peak: number;
  }> = [];
  for (let i = 0; i < 8; i++) {
    const mat = new THREE.SpriteMaterial({
      map: stormFlashTex,
      color: new THREE.Color(2.4, 2.7, 3.4),
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      fog: false,
    });
    const sp = new THREE.Sprite(mat);
    const sz = 46 + (i % 3) * 18;
    sp.scale.set(sz * 1.4, sz * 0.75, 1);
    stormGroup.add(sp);
    const ang = (i / 8) * Math.PI * 2 + 0.3;
    const rad = 58 + (i % 3) * 32;
    sheetFlashes.push({
      sp,
      mat,
      ox: Math.cos(ang) * rad,
      oy: 45 + (i % 3) * 4.5,
      oz: Math.sin(ang) * rad,
      life: 0,
      dur: 0.28,
      peak: 0.85,
    });
  }

  const boltGroup = new THREE.Group();
  boltGroup.visible = false;
  root.add(boltGroup);

  const boltCoreMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color(4.2, 4.6, 5.8),
    transparent: true,
    opacity: 0,
    side: THREE.DoubleSide,
    depthWrite: false,
    fog: false,
  });
  const boltGlowMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color(0.95, 1.4, 2.95),
    transparent: true,
    opacity: 0,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    fog: false,
  });
  const boltOriginMat = new THREE.SpriteMaterial({
    map: stormFlashTex,
    color: new THREE.Color(2.8, 3.2, 4.2),
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    fog: false,
  });
  const boltOriginSprite = new THREE.Sprite(boltOriginMat);
  boltOriginSprite.scale.set(92, 54, 1);
  boltGroup.add(boltOriginSprite);

  let boltCoreMesh: THREE.Mesh | null = null;
  let boltGlowMesh: THREE.Mesh | null = null;
  let boltLife = 0;
  let boltDur = 0.56;
  let boltPeak = 1.0;
  let sheetTimer = 2.6;
  let boltTimer = 6.5;
  let pendingThunder: ThunderEvent | null = null;

  interface BoltSeg {
    x0: number;
    y0: number;
    z0: number;
    x1: number;
    y1: number;
    z1: number;
    w0: number;
    w1: number;
  }

  function buildRibbonGeo(segs: BoltSeg[], widthMult = 1.0): THREE.BufferGeometry {
    const pos = new Float32Array(segs.length * 12 * 3);
    let o = 0;
    const put = (x: number, y: number, z: number) => {
      pos[o++] = x;
      pos[o++] = y;
      pos[o++] = z;
    };
    for (const s of segs) {
      const dx = s.x1 - s.x0;
      const dy = s.y1 - s.y0;
      const dz = s.z1 - s.z0;
      const len = Math.hypot(dx, dy, dz) || 1;
      const ux = dx / len;
      const uy = dy / len;
      const uz = dz / len;
      let ax = -uz;
      let ay = 0;
      let az = ux;
      let al = Math.hypot(ax, ay, az);
      if (al < 0.05) {
        ax = 1;
        ay = 0;
        az = 0;
        al = 1;
      }
      ax /= al;
      ay /= al;
      az /= al;
      const bx = uy * az - uz * ay;
      const by = uz * ax - ux * az;
      const bz = ux * ay - uy * ax;
      const w0 = s.w0 * widthMult;
      const w1 = s.w1 * widthMult;

      for (const [px, py, pz] of [
        [ax, ay, az],
        [bx, by, bz],
      ]) {
        const x0a = s.x0 - px * w0;
        const y0a = s.y0 - py * w0;
        const z0a = s.z0 - pz * w0;
        const x0b = s.x0 + px * w0;
        const y0b = s.y0 + py * w0;
        const z0b = s.z0 + pz * w0;
        const x1a = s.x1 - px * w1;
        const y1a = s.y1 - py * w1;
        const z1a = s.z1 - pz * w1;
        const x1b = s.x1 + px * w1;
        const y1b = s.y1 + py * w1;
        const z1b = s.z1 + pz * w1;
        put(x0a, y0a, z0a);
        put(x0b, y0b, z0b);
        put(x1b, y1b, z1b);
        put(x0a, y0a, z0a);
        put(x1b, y1b, z1b);
        put(x1a, y1a, z1a);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    return geo;
  }

  function spawnLightningBolt(px: number, pz: number, lookX = 0, lookZ = -1) {
    if (boltCoreMesh) {
      boltGroup.remove(boltCoreMesh);
      boltCoreMesh.geometry.dispose();
      boltCoreMesh = null;
    }
    if (boltGlowMesh) {
      boltGroup.remove(boltGlowMesh);
      boltGlowMesh.geometry.dispose();
      boltGlowMesh = null;
    }

    const baseAng = Math.atan2(lookZ, lookX);
    const ang = baseAng + (Math.random() - 0.5) * 2.15;
    const dist = 62 + Math.random() * 68;
    const sx = px + Math.cos(ang) * dist;
    const sz = pz + Math.sin(ang) * dist;
    const sy = 58 + Math.random() * 14;
    const tx = -Math.sin(ang);
    const tz = Math.cos(ang);
    const segs: BoltSeg[] = [];

    function growBranch(
      x0: number,
      y0: number,
      z0: number,
      dirX: number,
      dirY: number,
      dirZ: number,
      length: number,
      steps: number,
      width: number,
      depth: number
    ) {
      let cx = x0;
      let cy = y0;
      let cz = z0;
      const stepLen = length / steps;
      for (let i = 0; i < steps; i++) {
        const u0 = i / steps;
        const u1 = (i + 1) / steps;
        const jitter = stepLen * (depth === 0 ? 0.52 : 0.62);
        const nx =
          cx +
          dirX * stepLen +
          (Math.random() - 0.5) * jitter +
          tx * (Math.random() - 0.5) * jitter * 0.7;
        const ny = Math.max(0.5, cy + dirY * stepLen + (Math.random() - 0.5) * jitter * 0.45);
        const nz =
          cz +
          dirZ * stepLen +
          (Math.random() - 0.5) * jitter +
          tz * (Math.random() - 0.5) * jitter * 0.7;
        const w0 = width * (1 - u0 * 0.55);
        const w1 = width * (1 - u1 * 0.55);
        segs.push({ x0: cx, y0: cy, z0: cz, x1: nx, y1: ny, z1: nz, w0, w1 });

        if (depth < 2 && i >= 1 && i < steps - 1) {
          const chance = depth === 0 ? 0.62 : 0.42;
          if (Math.random() < chance) {
            const side = Math.random() < 0.5 ? -1 : 1;
            const spread = (0.45 + Math.random() * 0.75) * side;
            let bdx = dirX + tx * spread + (Math.random() - 0.5) * 0.35;
            let bdy = dirY * (0.55 + Math.random() * 0.5) - (depth === 0 ? 0.15 : 0.08);
            let bdz = dirZ + tz * spread + (Math.random() - 0.5) * 0.35;
            const bl = Math.hypot(bdx, bdy, bdz) || 1;
            bdx /= bl;
            bdy /= bl;
            bdz /= bl;
            growBranch(
              nx,
              ny,
              nz,
              bdx,
              bdy,
              bdz,
              length * (0.38 + Math.random() * 0.32),
              Math.max(4, Math.floor(steps * 0.65)),
              w1 * 0.66,
              depth + 1
            );
          }
        }
        cx = nx;
        cy = ny;
        cz = nz;
      }
    }

    const isGroundStrike = Math.random() < 0.48;
    if (isGroundStrike) {
      const tilt = (Math.random() - 0.5) * 0.38;
      const dx = tx * tilt;
      const dy = -0.95;
      const dz = tz * tilt;
      const dl = Math.hypot(dx, dy, dz);
      growBranch(sx, sy, sz, dx / dl, dy / dl, dz / dl, sy * 1.05, 13, 0.52, 0);
      for (const sgn of [-1, 1]) {
        const ax = tx * sgn * 0.85;
        const ay = -0.38;
        const az = tz * sgn * 0.85;
        const al = Math.hypot(ax, ay, az);
        growBranch(sx, sy, sz, ax / al, ay / al, az / al, 28 + Math.random() * 16, 8, 0.34, 1);
      }
    } else {
      for (const sgn of [-1, 1]) {
        const ax = tx * sgn * 0.88 + (Math.random() - 0.5) * 0.2;
        const ay = -0.34 - Math.random() * 0.22;
        const az = tz * sgn * 0.88;
        const al = Math.hypot(ax, ay, az);
        growBranch(sx, sy, sz, ax / al, ay / al, az / al, 40 + Math.random() * 22, 11, 0.48, 0);
      }
      growBranch(
        sx,
        sy,
        sz,
        tx * (Math.random() - 0.5) * 0.3,
        -0.94,
        tz * (Math.random() - 0.5) * 0.3,
        30 + Math.random() * 16,
        9,
        0.4,
        1
      );
    }

    boltCoreMesh = new THREE.Mesh(buildRibbonGeo(segs, 1.0), boltCoreMat);
    boltGlowMesh = new THREE.Mesh(buildRibbonGeo(segs, 2.75), boltGlowMat);
    boltCoreMesh.renderOrder = 22;
    boltGlowMesh.renderOrder = 21;
    boltGroup.add(boltGlowMesh);
    boltGroup.add(boltCoreMesh);
    boltOriginSprite.position.set(sx, sy, sz);

    boltGroup.visible = true;
    boltDur = 0.54 + Math.random() * 0.14;
    boltLife = boltDur;
    boltPeak = 0.95 + Math.random() * 0.25;

    const soundDelay = Math.max(0.08, Math.min(0.42, (dist - 50) / 210));
    pendingThunder = {
      delay: soundDelay,
      intensity: Math.max(0.85, 1.28 - (dist - 60) / 170),
      x: sx,
      y: sy * 0.5,
      z: sz,
    };
    return { x: sx, y: sy, z: sz, segCount: segs.length };
  }

  // 4. GPU Sky Gradient Dome + Sun, Moon, Stars
  const skyUniforms = {
    uTopColor: { value: new THREE.Color('#3582dc') },
    uMidColor: { value: new THREE.Color('#86c8f4') },
    uHorizonColor: { value: new THREE.Color('#d6ecfa') },
    uSunDir: { value: new THREE.Vector3(0, 1, 0) },
    uSunGlowColor: { value: new THREE.Color('#ffe2a8') },
    uSunGlowAmt: { value: 0.35 },
    uRainAmt: { value: 0.0 },
    uTime: { value: 0.0 },
    uStormFlash: { value: 0.0 },
  };
  const skyDome = new THREE.Mesh(
    new THREE.SphereGeometry(430, 28, 18),
    new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
      uniforms: skyUniforms,
      vertexShader: `
        varying vec3 vWorldDir;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldDir = normalize(position);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        uniform vec3 uTopColor;
        uniform vec3 uMidColor;
        uniform vec3 uHorizonColor;
        uniform vec3 uSunDir;
        uniform vec3 uSunGlowColor;
        uniform float uSunGlowAmt;
        uniform float uRainAmt;
        uniform float uTime;
        uniform float uStormFlash;
        varying vec3 vWorldDir;
        float hash21(vec2 p) {
          p = fract(p * vec2(123.34, 456.21));
          p += dot(p, p + 45.32);
          return fract(p.x * p.y);
        }
        float vnoise(vec2 p) {
          vec2 i = floor(p), f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
            mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x),
            f.y
          );
        }
        float fbm(vec2 p) {
          float s = 0.0, a = 0.5;
          for (int i = 0; i < 4; i++) {
            s += a * vnoise(p);
            p *= 2.04;
            a *= 0.5;
          }
          return s;
        }
        void main() {
          vec3 d = normalize(vWorldDir);
          float h = clamp(d.y, 0.0, 1.0);
          vec3 col = mix(uHorizonColor, uMidColor, smoothstep(0.0, 0.28, h));
          col = mix(col, uTopColor, smoothstep(0.24, 0.85, h));
          float sunDot = max(dot(d, normalize(uSunDir)), 0.0);
          float glow = pow(sunDot, 7.0) * 0.45 + pow(sunDot, 36.0) * 0.55;
          col += uSunGlowColor * glow * uSunGlowAmt * smoothstep(-0.08, 0.12, d.y);
          if (uRainAmt > 0.02 && d.y > 0.02) {
            vec2 cuv = d.xz / (d.y + 0.26) * 1.45 + vec2(uTime * 0.028, uTime * 0.011);
            float n = fbm(cuv);
            float cover = smoothstep(0.06, 0.36, d.y) * uRainAmt;
            vec3 darkCloud = mix(col * 0.36, col * 0.72, smoothstep(0.28, 0.76, n));
            darkCloud += vec3(0.45, 0.58, 0.85) * uStormFlash * (0.28 + n * 0.55);
            col = mix(col, darkCloud, cover * 0.88);
          }
          gl_FragColor = vec4(col, 1.0);
        }
      `,
    })
  );
  skyDome.renderOrder = -10;
  root.add(skyDome);

  const birdGroup = new THREE.Group();
  root.add(birdGroup);
  const birdMat = new THREE.MeshBasicMaterial({ color: '#2b3240', side: THREE.DoubleSide });
  const wingGeo = new THREE.BufferGeometry();
  wingGeo.setAttribute(
    'position',
    new THREE.BufferAttribute(new Float32Array([0, 0, 0.14, 0.55, 0.02, -0.05, 0, 0, -0.22]), 3)
  );
  const birds: Array<{
    g: THREE.Group;
    wL: THREE.Mesh;
    wR: THREE.Mesh;
    cx: number;
    cz: number;
    r: number;
    y: number;
    ang: number;
    spd: number;
    flapPh: number;
  }> = [];
  const birdFlocks = [
    { cx: 20, cz: -30, r: 42, y: 34, spd: 0.24 },
    { cx: -125, cz: 25, r: 48, y: 30, spd: -0.21 },
    { cx: -35, cz: -75, r: 52, y: 40, spd: 0.18 },
  ];
  for (let i = 0; i < 9; i++) {
    const fl = birdFlocks[i % birdFlocks.length];
    const bg = new THREE.Group();
    const wL = new THREE.Mesh(wingGeo, birdMat);
    const wR = new THREE.Mesh(wingGeo, birdMat);
    wR.scale.x = -1;
    bg.add(wL, wR);
    bg.scale.setScalar(0.85 + (i % 3) * 0.22);
    birdGroup.add(bg);
    birds.push({
      g: bg,
      wL,
      wR,
      cx: fl.cx + ((i % 3) - 1) * 7,
      cz: fl.cz + ((i % 2) - 0.5) * 8,
      r: fl.r + (i % 3) * 6,
      y: fl.y + (i % 4) * 2.5,
      ang: i * 1.4,
      spd: fl.spd * (0.9 + (i % 3) * 0.12),
      flapPh: i * 1.9,
    });
  }

  function makeRadialTex(innerCol: string, midCol: string, outerCol: string): THREE.CanvasTexture {
    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 128;
    const ctx = c.getContext('2d');
    if (ctx) {
      const g = ctx.createRadialGradient(64, 64, 2, 64, 64, 62);
      g.addColorStop(0, innerCol);
      g.addColorStop(0.4, midCol);
      g.addColorStop(1, outerCol);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 128, 128);
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }

  function makeGaussianGlowTex(r: number, g: number, b: number, peakA = 0.78): THREE.CanvasTexture {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext('2d');
    if (ctx) {
      const gr = ctx.createRadialGradient(128, 128, 1, 128, 128, 126);
      gr.addColorStop(0.0, `rgba(${r},${g},${b},${peakA})`);
      gr.addColorStop(0.09, `rgba(${r},${g},${b},${(peakA * 0.46).toFixed(3)})`);
      gr.addColorStop(0.22, `rgba(${r},${g},${b},${(peakA * 0.19).toFixed(3)})`);
      gr.addColorStop(0.42, `rgba(${r},${g},${b},${(peakA * 0.07).toFixed(3)})`);
      gr.addColorStop(0.7, `rgba(${r},${g},${b},${(peakA * 0.018).toFixed(3)})`);
      gr.addColorStop(1.0, `rgba(${r},${g},${b},0)`);
      ctx.fillStyle = gr;
      ctx.fillRect(0, 0, 256, 256);
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }

  const warmGlowTex = makeGaussianGlowTex(255, 228, 152, 0.72);
  const sunGlowTex = makeRadialTex(
    'rgba(255,250,210,1.0)',
    'rgba(255,210,95,0.45)',
    'rgba(255,160,50,0)'
  );
  const tpuGlowTex = makeGaussianGlowTex(182, 240, 178, 0.68);

  const ORBIT_R = 360;
  const sunMat = new THREE.MeshBasicMaterial({ color: '#fff5b8', fog: false });
  const sunBody = new THREE.Mesh(new THREE.SphereGeometry(16, 18, 14), sunMat);
  root.add(sunBody);
  const sunHaloMat = new THREE.SpriteMaterial({
    map: sunGlowTex,
    transparent: true,
    opacity: 0.75,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    fog: false,
  });
  const sunHalo = new THREE.Sprite(sunHaloMat);
  sunHalo.scale.set(95, 95, 1);
  root.add(sunHalo);

  const moonMat = new THREE.MeshBasicMaterial({ color: '#fff4d4', fog: false });
  const moonBody = new THREE.Mesh(new THREE.SphereGeometry(12.5, 18, 14), moonMat);
  root.add(moonBody);
  const moonHaloMat = new THREE.SpriteMaterial({
    map: warmGlowTex,
    transparent: true,
    opacity: 0.45,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    fog: false,
  });
  const moonHalo = new THREE.Sprite(moonHaloMat);
  moonHalo.scale.set(66, 66, 1);
  root.add(moonHalo);

  const starPos = new Float32Array(240 * 3);
  for (let i = 0; i < 240; i++) {
    const theta = (((i * 137.5) % 360) * Math.PI) / 180;
    const phi = 0.18 + (((i * 29) % 100) / 100) * 1.2;
    const r = 370;
    starPos[i * 3] = Math.cos(theta) * Math.cos(phi) * r;
    starPos[i * 3 + 1] = Math.sin(phi) * r + 20;
    starPos[i * 3 + 2] = Math.sin(theta) * Math.cos(phi) * r;
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  const starMat = new THREE.PointsMaterial({
    color: '#eef4ff',
    size: 2.3,
    transparent: true,
    opacity: 0,
    fog: false,
  });
  const stars = new THREE.Points(starGeo, starMat);
  root.add(stars);

  // 5. Warm Streetlamp Night Glows & Flickering TPU Lamp
  const lampGlowGroup = new THREE.Group();
  lampGlowGroup.visible = false;
  root.add(lampGlowGroup);

  const poolGeo = new THREE.PlaneGeometry(10.5, 10.5);
  poolGeo.rotateX(-Math.PI / 2);

  const regularLampGlows: Array<{
    haloMat: THREE.SpriteMaterial;
    poolMat: THREE.MeshBasicMaterial;
    coneMat: THREE.ShaderMaterial;
  }> = [];
  let tpuLampEffect: {
    info: LampInfo & { isTpu?: boolean; bulb?: THREE.Mesh };
    haloMat: THREE.SpriteMaterial;
    poolMat: THREE.MeshBasicMaterial;
    coneMat: THREE.ShaderMaterial;
    wasOn: boolean;
    sfxCd: number;
  } | null = null;

  function makeVolumetricConeMat(hexCol: string, baseOpacity = 0.28): THREE.ShaderMaterial {
    return new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      uniforms: {
        uColor: { value: new THREE.Color(hexCol) },
        uOpacity: { value: baseOpacity },
      },
      vertexShader: `
        varying vec2 vUv;
        varying vec3 vNormalV;
        varying vec3 vViewDir;
        void main() {
          vUv = uv;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          vNormalV = normalize(normalMatrix * normal);
          vViewDir = normalize(-mv.xyz);
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: `
        uniform vec3 uColor;
        uniform float uOpacity;
        varying vec2 vUv;
        varying vec3 vNormalV;
        varying vec3 vViewDir;
        void main() {
          float edge = pow(abs(dot(normalize(vNormalV), normalize(vViewDir))), 1.75);
          float vert = smoothstep(0.0, 0.65, vUv.y) * smoothstep(1.0, 0.86, vUv.y);
          float alpha = edge * vert * uOpacity;
          gl_FragColor = vec4(uColor * alpha, alpha);
        }
      `,
    });
  }
  const coneGeo = new THREE.ConeGeometry(2.45, 5.2, 20, 1, true);

  for (const info of town?.lampInfos || []) {
    const tex = info.isTpu ? tpuGlowTex : warmGlowTex;
    const haloMat = new THREE.SpriteMaterial({
      map: tex,
      color: new THREE.Color(1.18, 1.12, 0.96),
      transparent: true,
      opacity: 0.78,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const halo = new THREE.Sprite(haloMat);
    halo.position.set(info.x, info.y, info.z);
    halo.scale.set(5.8, 5.8, 1);
    lampGlowGroup.add(halo);

    const poolMat = new THREE.MeshBasicMaterial({
      map: tex,
      transparent: true,
      opacity: 0.34,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const pool = new THREE.Mesh(poolGeo, poolMat);
    pool.position.set(info.x, 0.11, info.z);
    pool.scale.setScalar(1.35);
    lampGlowGroup.add(pool);

    const coneMat = makeVolumetricConeMat(info.isTpu ? '#9ce8a0' : '#ffdfa0', 0.22);
    const cone = new THREE.Mesh(coneGeo, coneMat);
    const ch = Math.max(2.6, info.y - 0.12);
    cone.scale.set(1, ch / 5.2, 1);
    cone.position.set(info.x, info.y - ch * 0.5, info.z);
    lampGlowGroup.add(cone);

    if (info.isTpu) tpuLampEffect = { info, haloMat, poolMat, coneMat, wasOn: true, sfxCd: 0 };
    else regularLampGlows.push({ haloMat, poolMat, coneMat });
  }

  // 6. Night Fireflies
  const ffZones: Array<[number, number, number]> = [
    [-142, 42, 24],
    [34, -28, 15],
    [-136, -106, 15],
    [-96, -24, 10],
    [-96, 28, 10],
  ];
  const FF_COUNT = 50;
  const ffBase: Array<[number, number, number, number]> = [];
  const ffArr = new Float32Array(FF_COUNT * 3);
  for (let i = 0; i < FF_COUNT; i++) {
    const [zx, zz, zr] = ffZones[i % ffZones.length];
    const ang = i * 2.399;
    const dist = (((i * 37) % 100) / 100) * zr;
    const bx = zx + Math.cos(ang) * dist;
    const by = 0.8 + (i % 5) * 0.42;
    const bz = zz + Math.sin(ang) * dist;
    ffBase.push([bx, by, bz, i * 1.17]);
    ffArr[i * 3] = bx;
    ffArr[i * 3 + 1] = by;
    ffArr[i * 3 + 2] = bz;
  }
  const ffGeo = new THREE.BufferGeometry();
  ffGeo.setAttribute('position', new THREE.BufferAttribute(ffArr, 3));
  const ffMat = new THREE.PointsMaterial({
    color: '#e8ff7a',
    size: 0.38,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const fireflies = new THREE.Points(ffGeo, ffMat);
  fireflies.visible = false;
  root.add(fireflies);

  // 6b. Sunlit Breeze Motes
  const MOTE_COUNT = 48;
  const MOTE_SPAN = 44;
  const MOTE_HALF = MOTE_SPAN * 0.5;
  const moteArr = new Float32Array(MOTE_COUNT * 3);
  const moteSeed: Array<{ wx: number; oy: number; wz: number; ph: number; spd: number }> = [];
  for (let i = 0; i < MOTE_COUNT; i++) {
    const wx = ((i * 29.7) % MOTE_SPAN) - MOTE_HALF;
    const oy = 0.7 + ((i * 17.3) % 6.5);
    const wz = ((i * 41.9) % MOTE_SPAN) - MOTE_HALF;
    moteSeed.push({ wx, oy, wz, ph: i * 1.43, spd: 0.55 + (i % 4) * 0.22 });
    moteArr[i * 3] = wx;
    moteArr[i * 3 + 1] = oy;
    moteArr[i * 3 + 2] = wz;
  }
  const moteGeo = new THREE.BufferGeometry();
  moteGeo.setAttribute('position', new THREE.BufferAttribute(moteArr, 3));
  const moteMat = new THREE.PointsMaterial({
    color: '#fff7d6',
    size: 0.16,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
  });
  const sunMotes = new THREE.Points(moteGeo, moteMat);
  sunMotes.frustumCulled = false;
  let motesInitialized = false;
  root.add(sunMotes);

  // 6c. Ground Mist Wisps
  const mistTex = makeRadialTex(
    'rgba(175,198,235,0.22)',
    'rgba(150,176,220,0.09)',
    'rgba(130,158,205,0)'
  );
  const mistGroup = new THREE.Group();
  mistGroup.visible = false;
  root.add(mistGroup);
  const MIST_SPAN = 84;
  const MIST_HALF = MIST_SPAN * 0.5;
  const mistWisps: Array<{
    sp: THREE.Sprite;
    mat: THREE.SpriteMaterial;
    wx: number;
    wz: number;
    y: number;
    spd: number;
    ph: number;
  }> = [];
  let mistInitialized = false;
  for (let i = 0; i < 24; i++) {
    const mm = new THREE.SpriteMaterial({
      map: mistTex,
      transparent: true,
      opacity: 0,
      depthWrite: false,
    });
    const sp = new THREE.Sprite(mm);
    const sc = 14 + (i % 4) * 5;
    sp.scale.set(sc * 1.6, sc * 0.52, 1);
    mistGroup.add(sp);
    mistWisps.push({
      sp,
      mat: mm,
      wx: ((i * 27.3) % MIST_SPAN) - MIST_HALF,
      wz: ((i * 39.1) % MIST_SPAN) - MIST_HALF,
      y: 1.4 + (i % 3) * 0.7,
      spd: 0.35 + (i % 4) * 0.15,
      ph: i * 1.1,
    });
  }

  // 7. 24-Hour Color Keyframes
  const C = (hex: string) => new THREE.Color(hex);
  const KEYS: KeyframeRow[] = [
    [0.0, C('#101738'), C('#141d42'), C('#7b96f0'), 0.42, C('#5064ba'), 0.42, C('#28345c'), C('#40546a'), C('#1b2742'), C('#5a7060'), C('#285478'), 1.0],
    [4.7, C('#131b40'), C('#1a234c'), C('#859ff2'), 0.44, C('#566ac0'), 0.44, C('#2f3c66'), C('#44586e'), C('#1e2a46'), C('#5e7464'), C('#2b587c'), 1.0],
    [5.5, C('#4b4272'), C('#8a5f7a'), C('#f09d78'), 0.85, C('#b0829c'), 0.68, C('#d9a3a8'), C('#88a48e'), C('#3d5162'), C('#9eb496'), C('#3e7496'), 0.65],
    [6.3, C('#f0a268'), C('#f8c796'), C('#ffc978'), 1.85, C('#ffdcba'), 0.94, C('#fff0db'), C('#d8e6c4'), C('#6c8b78'), C('#f6f6e8'), C('#4aa0ca'), 0.12],
    [7.8, C('#7fc0ee'), C('#cce4f6'), C('#fff2d4'), 2.25, C('#d4ecff'), 1.02, C('#ffffff'), C('#e2f0da'), C('#629674'), C('#ffffff'), C('#46aad6'), 0.0],
    [15.2, C('#7fc0ee'), C('#cce4f6'), C('#fff2d4'), 2.25, C('#d4ecff'), 1.02, C('#ffffff'), C('#e2f0da'), C('#629674'), C('#ffffff'), C('#46aad6'), 0.0],
    [16.8, C('#94b8dc'), C('#f2c898'), C('#ffc87c'), 2.05, C('#ffddb4'), 0.94, C('#ffeed6'), C('#e0e4be'), C('#6b8c6c'), C('#faf2df'), C('#4da0c6'), 0.0],
    [17.7, C('#e57a52'), C('#f4a26c'), C('#ff9448'), 1.58, C('#f29e78'), 0.8, C('#ffcaa6'), C('#c2be9c'), C('#5c6266'), C('#e2cfb6'), C('#5884a4'), 0.25],
    [18.3, C('#4a3366'), C('#784768'), C('#d87872'), 0.68, C('#8c6694'), 0.56, C('#8a6382'), C('#62707a'), C('#2b334e'), C('#7a8c7e'), C('#346082'), 0.85],
    [19.2, C('#12183a'), C('#161e44'), C('#7b96f0'), 0.42, C('#5064ba'), 0.42, C('#28345c'), C('#40546a'), C('#1b2742'), C('#5a7060'), C('#285478'), 1.0],
    [24.0, C('#101738'), C('#141d42'), C('#7b96f0'), 0.42, C('#5064ba'), 0.42, C('#28345c'), C('#40546a'), C('#1b2742'), C('#5a7060'), C('#285478'), 1.0],
  ];

  // Reusable color scratch objects (zero-allocation render loop)
  const tmpSky = new THREE.Color();
  const tmpFog = new THREE.Color();
  const tmpSunCol = new THREE.Color();
  const tmpHemiCol = new THREE.Color();
  const tmpCloud = new THREE.Color();
  const tmpHillIn = new THREE.Color();
  const tmpHillOut = new THREE.Color();
  const tmpMeadow = new THREE.Color();
  const tmpWater = new THREE.Color();
  const tmpZenith = new THREE.Color();
  const tmpMistFog = new THREE.Color();
  const colDawnMist = new THREE.Color('#8a99b0');
  const colNightMist = new THREE.Color('#2a3650');
  const colStormSkyNight = new THREE.Color('#0b111e');
  const colStormSkyDay = new THREE.Color('#3d4a5c');
  const colStormFogNight = new THREE.Color('#162033');
  const colStormFogDay = new THREE.Color('#5e6e80');
  const colStormCloudLit = new THREE.Color('#8eb4ec');
  const colStormBellyLit = new THREE.Color('#6b94d6');
  const colFlash = new THREE.Color('#bfd8ff');
  const colZenithDay = new THREE.Color('#2b6fd1');
  const colCloudRainNight = new THREE.Color('#121a2c');
  const colCloudRainDay = new THREE.Color('#323d4f');
  const colCloudFlash = new THREE.Color('#c8e0ff');
  const colOrange = new THREE.Color('#ff8c42');
  const colOrangeGlow = new THREE.Color('#ff8240');
  const colLightFlashHemi = new THREE.Color('#cce4ff');
  const colLightFlashSun = new THREE.Color('#d8ecff');

  const lerpNum = (a: number, b: number, k: number) => a + (b - a) * k;

  function sampleSky(hour: number) {
    let k0 = KEYS[0];
    let k1 = KEYS[KEYS.length - 1];
    for (let i = 0; i < KEYS.length - 1; i++) {
      if (hour >= KEYS[i][0] && hour <= KEYS[i + 1][0]) {
        k0 = KEYS[i];
        k1 = KEYS[i + 1];
        break;
      }
    }
    const span = Math.max(0.001, k1[0] - k0[0]);
    const f = Math.max(0, Math.min(1, (hour - k0[0]) / span));
    return {
      sky: tmpSky.copy(k0[1]).lerp(k1[1], f),
      fog: tmpFog.copy(k0[2]).lerp(k1[2], f),
      sunCol: tmpSunCol.copy(k0[3]).lerp(k1[3], f),
      sunInt: lerpNum(k0[4], k1[4], f),
      hemiCol: tmpHemiCol.copy(k0[5]).lerp(k1[5], f),
      hemiInt: lerpNum(k0[6], k1[6], f),
      cloud: tmpCloud.copy(k0[7]).lerp(k1[7], f),
      hillIn: tmpHillIn.copy(k0[8]).lerp(k1[8], f),
      hillOut: tmpHillOut.copy(k0[9]).lerp(k1[9], f),
      meadow: tmpMeadow.copy(k0[10]).lerp(k1[10], f),
      water: tmpWater.copy(k0[11]).lerp(k1[11], f),
      nightFactor: lerpNum(k0[12], k1[12], f),
    };
  }

  const FOG_CURVE: Array<[number, number]> = [
    [0.0, 0.8],
    [2.0, 0.92],
    [4.5, 1.0],
    [5.5, 0.82],
    [6.3, 0.48],
    [7.2, 0.18],
    [8.2, 0.0],
    [16.5, 0.0],
    [18.0, 0.1],
    [19.5, 0.25],
    [21.5, 0.48],
    [23.0, 0.68],
    [24.0, 0.8],
  ];

  function sampleFogDensity(hour: number): number {
    const h = ((hour % 24) + 24) % 24;
    let i = 0;
    while (i < FOG_CURVE.length - 2 && h >= FOG_CURVE[i + 1][0]) i++;
    const [h0, d0] = FOG_CURVE[i];
    const [h1, d1] = FOG_CURVE[i + 1];
    const u = Math.max(0, Math.min(1, (h - h0) / Math.max(0.001, h1 - h0)));
    return d0 + (d1 - d0) * u;
  }

  function update(
    dt: number,
    t: number,
    hour: number,
    env: AtmosphereEnv = {}
  ): AtmosphereUpdateResult {
    const st = sampleSky(hour);
    const rainAmt = env.rainIntensity ?? 0;
    const mistStrength = Math.max(sampleFogDensity(hour), rainAmt * 0.65);
    const fogCurve = mistStrength * mistStrength * 0.55 + mistStrength * 0.45;
    const fogNear = lerpNum(112, 13, fogCurve);
    const fogFar = lerpNum(325, 68, fogCurve);

    tmpMistFog.copy(st.fog);
    if (mistStrength > 0.35) {
      tmpMistFog.lerp(
        hour >= 4.0 && hour <= 6.8 ? colDawnMist : colNightMist,
        (mistStrength - 0.35) * 0.48
      );
    }
    if (rainAmt > 0.02) {
      st.sky.lerp(st.nightFactor > 0.5 ? colStormSkyNight : colStormSkyDay, rainAmt * 0.78);
      tmpMistFog.lerp(st.nightFactor > 0.5 ? colStormFogNight : colStormFogDay, rainAmt * 0.76);
    }

    const px = env.playerPos ? env.playerPos.x : 0;
    const pz = env.playerPos ? env.playerPos.z : 0;
    const lookX = env.lookDir ? env.lookDir.x : 0;
    const lookZ = env.lookDir ? env.lookDir.z : -1;
    let stormFlash = 0;
    let thunderEvent: ThunderEvent | null = null;

    stormGroup.visible = rainAmt > 0.04;
    if (stormGroup.visible) {
      stormCloudMat.color.set(st.nightFactor > 0.5 ? '#0e1628' : '#2b3547');
      stormBellyMat.color.set(st.nightFactor > 0.5 ? '#080e1a' : '#1b2434');
      stormCloudMat.opacity = Math.min(0.62, rainAmt * 0.62);
      stormBellyMat.opacity = Math.min(0.68, rainAmt * 0.68);
      for (const sc of stormClouds) {
        const driftX = (((sc.ox + t * sc.spd) % 280) + 420) % 280 - 140;
        sc.g.position.set(px + driftX, sc.oy, pz + sc.oz);
      }

      if (rainAmt > 0.62) {
        sheetTimer -= dt;
        if (sheetTimer <= 0) {
          const sf = sheetFlashes[Math.floor(Math.random() * sheetFlashes.length)];
          sf.dur = 0.22 + Math.random() * 0.16;
          sf.life = sf.dur;
          sf.peak = 0.55 + Math.random() * 0.45;
          sheetTimer = 2.0 + Math.random() * 3.8;
        }
        boltTimer -= dt;
        if (boltTimer <= 0) {
          spawnLightningBolt(px, pz, lookX, lookZ);
          boltTimer = 7.5 + Math.random() * 9.5;
        }
      }

      for (const sf of sheetFlashes) {
        sf.sp.position.set(px + sf.ox, sf.oy, pz + sf.oz);
        if (sf.life > 0) {
          sf.life = Math.max(0, sf.life - dt);
          const u = 1 - sf.life / sf.dur;
          const pulse =
            u < 0.25
              ? Math.sin((u / 0.25) * Math.PI)
              : u < 0.42
                ? 0.12
                : u < 0.72
                  ? Math.sin(((u - 0.42) / 0.3) * Math.PI) * 0.85
                  : 0;
          const a = pulse * sf.peak;
          sf.mat.opacity = a;
          stormFlash = Math.max(stormFlash, a * 0.28);
        } else {
          sf.mat.opacity = 0;
        }
      }
    }

    if (boltLife > 0) {
      boltLife = Math.max(0, boltLife - dt);
      const u = 1 - boltLife / boltDur;
      let envPulse = 0;
      if (u < 0.12) envPulse = 1.0;
      else if (u < 0.22) envPulse = 0.2;
      else if (u < 0.38) envPulse = 0.96;
      else envPulse = Math.pow(1 - (u - 0.38) / 0.62, 1.8) * (0.75 + Math.sin(t * 90) * 0.25);
      const fl = envPulse * boltPeak;
      boltCoreMat.opacity = Math.min(1, fl * 1.15);
      boltGlowMat.opacity = Math.min(0.95, fl * 0.82);
      boltOriginMat.opacity = Math.min(0.95, fl * 0.9);
      stormFlash = Math.max(stormFlash, fl);
      if (stormGroup.visible) {
        stormCloudMat.color.lerp(colStormCloudLit, fl * 0.55);
        stormBellyMat.color.lerp(colStormBellyLit, fl * 0.62);
      }
      if (boltLife <= 0) boltGroup.visible = false;
    }

    if (pendingThunder) {
      pendingThunder.delay -= dt;
      if (pendingThunder.delay <= 0) {
        thunderEvent = pendingThunder;
        pendingThunder = null;
      }
    }

    if (stormFlash > 0.01) {
      st.sky.lerp(colFlash, Math.min(0.68, stormFlash * 0.56));
      tmpMistFog.lerp(colFlash, Math.min(0.5, stormFlash * 0.36));
    }

    if (scene.background instanceof THREE.Color) {
      scene.background.copy(st.sky);
    } else {
      scene.background = st.sky.clone();
    }
    if (!scene.fog || !(scene.fog instanceof THREE.Fog)) {
      scene.fog = new THREE.Fog(tmpMistFog.clone(), fogNear, fogFar);
    } else {
      scene.fog.color.copy(tmpMistFog);
      scene.fog.near = fogNear;
      scene.fog.far = fogFar;
    }

    tmpZenith.copy(st.sky).multiplyScalar(lerpNum(0.68, 0.55, st.nightFactor));
    if (st.nightFactor < 0.35) {
      tmpZenith.lerp(colZenithDay, (1 - st.nightFactor / 0.35) * 0.55 * (1 - rainAmt * 0.85));
    }
    skyUniforms.uTopColor.value.copy(tmpZenith);
    skyUniforms.uMidColor.value.copy(st.sky);
    skyUniforms.uHorizonColor.value.copy(tmpMistFog);
    skyUniforms.uRainAmt.value = rainAmt;
    skyUniforms.uTime.value = t;
    skyUniforms.uStormFlash.value = stormFlash;
    if (env.playerPos) {
      skyDome.position.set(env.playerPos.x, 0, env.playerPos.z);
    }

    cloudMat.color.copy(st.cloud);
    if (rainAmt > 0.02) {
      cloudMat.color.lerp(st.nightFactor > 0.5 ? colCloudRainNight : colCloudRainDay, rainAmt * 0.88);
    }
    if (stormFlash > 0.01) cloudMat.color.lerp(colCloudFlash, stormFlash * 0.55);
    cloudMat.opacity = lerpNum(0.92, 0.55, st.nightFactor);
    innerHillMat.color.copy(st.hillIn);
    outerMtnMat.color.copy(st.hillOut);
    peakMat.color.copy(st.hillOut).multiplyScalar(0.94);
    farMeadowMat.color.copy(st.meadow);
    farWaterMat.color.copy(st.water);

    const sunAngle = ((hour - 6) / 24) * Math.PI * 2;
    const sx = Math.cos(sunAngle) * ORBIT_R;
    const sy = Math.sin(sunAngle) * ORBIT_R;
    const sz = -70;

    sunBody.position.set(px + sx, sy, pz + sz);
    sunHalo.position.set(px + sx, sy, pz + sz);
    const sunAbove = sy > -24;
    sunBody.visible = sunAbove;
    sunHalo.visible = sunAbove;
    const sunClear = Math.max(0, 1 - rainAmt * 0.92);
    const lowSun = Math.max(0, 1 - Math.max(0, sy) / 140);
    sunMat.color
      .set('#fff6c4')
      .lerp(colOrange, lowSun * 0.72)
      .multiplyScalar(1.25 * sunClear + 0.15);
    sunHaloMat.opacity = Math.max(0, Math.min(0.68, (sy + 20) / 80)) * sunClear;
    skyUniforms.uSunDir.value.set(sx, sy, sz).normalize();
    skyUniforms.uSunGlowColor.value.set('#fff0c0').lerp(colOrangeGlow, lowSun * 0.85);
    skyUniforms.uSunGlowAmt.value =
      Math.max(0, Math.min(1, (sy + 35) / 80)) * (0.28 + lowSun * 0.45) * sunClear;

    const mx = -sx;
    const my = -sy;
    const mz = -sz;
    moonBody.position.set(px + mx, my, pz + mz);
    moonHalo.position.set(px + mx, my, pz + mz);
    const moonAbove = my > -20;
    moonBody.visible = moonAbove;
    moonHalo.visible = moonAbove;
    moonHaloMat.opacity = Math.max(0, Math.min(0.55, (my + 18) / 80)) * Math.max(0.25, st.nightFactor);

    if (env.sun && env.hemi) {
      env.hemi.color.copy(st.hemiCol);
      env.hemi.intensity = st.hemiInt * (1 - rainAmt * 0.25) + stormFlash * 2.1;
      if (stormFlash > 0.02) env.hemi.color.lerp(colLightFlashHemi, Math.min(0.85, stormFlash));
      env.sun.color.copy(st.sunCol);
      env.sun.intensity = st.sunInt * (1 - rainAmt * 0.8) + stormFlash * 2.6;
      if (stormFlash > 0.02) env.sun.color.lerp(colLightFlashSun, Math.min(0.9, stormFlash));
      const useSun = sy >= 12;
      const lx = useSun ? sx : mx;
      const ly = Math.max(24, useSun ? sy : my);
      const lz = useSun ? sz : mz;
      const len = Math.hypot(lx, ly, lz) || 1;
      env.sun.position.set(px + (lx / len) * 110, (ly / len) * 110, pz + (lz / len) * 110);
      env.sun.target.position.set(px, 0, pz);
      if (env.playerLight) env.playerLight.intensity = st.nightFactor * 6.2;
    }

    const nf = st.nightFactor;
    const starClear = Math.max(0, 1 - rainAmt * 1.45);
    stars.visible = nf > 0.12 && starClear > 0.02;
    if (stars.visible) {
      stars.rotation.z = sunAngle * 0.15;
      starMat.opacity = nf * starClear * (0.72 + Math.sin(t * 1.8) * 0.16);
    }

    let tpuFlickerEvent: { x: number; y: number; z: number } | null = null;
    lampGlowGroup.visible = nf > 0.25 || rainAmt > 0.55;
    if (lampGlowGroup.visible) {
      const lg = Math.max(Math.min(1, Math.max(0, nf - 0.25) / 0.5), rainAmt * 0.45);
      const coneBoost = 0.14 + mistStrength * 0.24 + rainAmt * 0.12;
      for (const rl of regularLampGlows) {
        rl.haloMat.opacity = 0.7 * lg;
        rl.poolMat.opacity = (0.28 + rainAmt * 0.16) * lg;
        if (rl.coneMat?.uniforms) rl.coneMat.uniforms.uOpacity.value = coneBoost * lg;
      }
      if (tpuLampEffect) {
        const cyc = t % 7.2;
        let power = 0.85;
        if (cyc > 3.2 && cyc < 4.35) power = Math.sin(t * 21) > 0.1 ? 0.82 : 0.04;
        else if (cyc >= 4.35 && cyc < 5.95) power = 0.0;
        else if (cyc >= 5.95 && cyc < 6.55) power = Math.sin(t * 25) > -0.15 ? 0.78 : 0.04;
        const isOn = power > 0.2;
        if (tpuLampEffect.sfxCd > 0) tpuLampEffect.sfxCd -= dt;
        if (tpuLampEffect.wasOn && !isOn && tpuLampEffect.sfxCd <= 0) {
          tpuLampEffect.sfxCd = 0.22;
          tpuFlickerEvent = {
            x: tpuLampEffect.info.x,
            y: tpuLampEffect.info.y,
            z: tpuLampEffect.info.z,
          };
        }
        tpuLampEffect.wasOn = isOn;
        tpuLampEffect.haloMat.opacity = power * 0.72 * lg;
        tpuLampEffect.poolMat.opacity = power * 0.3 * lg;
        if (tpuLampEffect.coneMat?.uniforms) {
          tpuLampEffect.coneMat.uniforms.uOpacity.value = power * coneBoost * lg;
        }
        if (tpuLampEffect.info.bulb?.material instanceof THREE.MeshBasicMaterial ||
            tpuLampEffect.info.bulb?.material instanceof THREE.MeshStandardMaterial) {
          tpuLampEffect.info.bulb.material.color.set(isOn ? '#d8ffd0' : '#2a2e2a');
        }
      }
    }

    fireflies.visible = nf > 0.55;
    if (fireflies.visible) {
      const posAttr = ffGeo.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < FF_COUNT; i++) {
        const [bx, by, bz, ph] = ffBase[i];
        posAttr.setXYZ(
          i,
          bx + Math.sin(t * 0.9 + ph) * 1.2,
          by + Math.sin(t * 1.7 + ph * 1.3) * 0.35,
          bz + Math.cos(t * 0.8 + ph) * 1.2
        );
      }
      posAttr.needsUpdate = true;
      ffMat.opacity = ((nf - 0.55) / 0.45) * (0.55 + Math.sin(t * 3.2) * 0.3);
    }

    sunMotes.visible = nf < 0.72;
    if (sunMotes.visible) {
      if (!motesInitialized) {
        motesInitialized = true;
        for (let i = 0; i < MOTE_COUNT; i++) {
          moteSeed[i].wx = px + (((i * 29.7) % MOTE_SPAN) - MOTE_HALF);
          moteSeed[i].wz = pz + (((i * 41.9) % MOTE_SPAN) - MOTE_HALF);
        }
      }
      const mAttr = moteGeo.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < MOTE_COUNT; i++) {
        const m = moteSeed[i];
        m.wx += m.spd * dt;
        m.wz += Math.cos(t * 0.4 + m.ph) * 0.28 * dt;
        const dx = m.wx - px;
        const dz = m.wz - pz;
        if (dx > MOTE_HALF) m.wx -= Math.ceil((dx - MOTE_HALF) / MOTE_SPAN) * MOTE_SPAN;
        else if (dx < -MOTE_HALF) m.wx += Math.ceil((-dx - MOTE_HALF) / MOTE_SPAN) * MOTE_SPAN;
        if (dz > MOTE_HALF) m.wz -= Math.ceil((dz - MOTE_HALF) / MOTE_SPAN) * MOTE_SPAN;
        else if (dz < -MOTE_HALF) m.wz += Math.ceil((-dz - MOTE_HALF) / MOTE_SPAN) * MOTE_SPAN;
        const ry = m.oy + Math.sin(t * 0.85 + m.ph) * 0.45;
        mAttr.setXYZ(i, m.wx, ry, m.wz);
      }
      mAttr.needsUpdate = true;
      const goldenBoost = (hour >= 15.8 && hour <= 18.0) || (hour >= 5.8 && hour <= 7.6) ? 1.35 : 1.0;
      moteMat.color.set(goldenBoost > 1 ? '#ffe6a8' : '#fff8e2');
      moteMat.opacity = Math.min(0.65, (1 - nf / 0.72) * 0.38 * goldenBoost);
    } else {
      motesInitialized = false;
    }

    mistGroup.visible = mistStrength > 0.18;
    if (mistGroup.visible) {
      if (!mistInitialized) {
        mistInitialized = true;
        for (let i = 0; i < mistWisps.length; i++) {
          mistWisps[i].wx = px + (((i * 27.3) % MIST_SPAN) - MIST_HALF);
          mistWisps[i].wz = pz + (((i * 39.1) % MIST_SPAN) - MIST_HALF);
        }
      }
      const mAlpha = Math.min(1, (mistStrength - 0.18) / 0.82) * 0.72;
      for (const w of mistWisps) {
        w.wx += w.spd * dt;
        w.wz += Math.cos(t * 0.22 + w.ph) * 0.24 * dt;
        const dx = w.wx - px;
        const dz = w.wz - pz;
        if (dx > MIST_HALF) w.wx -= Math.ceil((dx - MIST_HALF) / MIST_SPAN) * MIST_SPAN;
        else if (dx < -MIST_HALF) w.wx += Math.ceil((-dx - MIST_HALF) / MIST_SPAN) * MIST_SPAN;
        if (dz > MIST_HALF) w.wz -= Math.ceil((dz - MIST_HALF) / MIST_SPAN) * MIST_SPAN;
        else if (dz < -MIST_HALF) w.wz += Math.ceil((-dz - MIST_HALF) / MIST_SPAN) * MIST_SPAN;
        const distEdge = Math.max(Math.abs(w.wx - px), Math.abs(w.wz - pz)) / MIST_HALF;
        const edgeFade = Math.max(0, Math.min(1, (1 - distEdge) / 0.24));
        w.sp.position.set(w.wx, w.y + Math.sin(t * 0.4 + w.ph) * 0.25, w.wz);
        w.mat.opacity = mAlpha * edgeFade * (0.72 + Math.sin(t * 0.5 + w.ph) * 0.28);
      }
    } else {
      mistInitialized = false;
    }

    for (const c of clouds) {
      c.g.position.x += c.speed * dt;
      if (c.g.position.x > 300) c.g.position.x = -300;
    }
    birdGroup.visible = nf < 0.65;
    if (birdGroup.visible) {
      for (const b of birds) {
        b.ang += b.spd * dt;
        const bx = b.cx + Math.cos(b.ang) * b.r;
        const bz = b.cz + Math.sin(b.ang) * b.r;
        const by = b.y + Math.sin(t * 0.8 + b.flapPh) * 1.4;
        b.g.position.set(bx, by, bz);
        const dir = b.spd >= 0 ? 1 : -1;
        b.g.rotation.y = -b.ang + (dir > 0 ? 0 : Math.PI);
        const flap = Math.sin(t * 7.5 + b.flapPh) * 0.52;
        b.wL.rotation.z = flap;
        b.wR.rotation.z = -flap;
      }
    }
    if (town?.waterStreaks) {
      for (const s of town.waterStreaks) {
        s.mesh.position.z += s.speed * dt;
        if (s.mesh.position.z > 175) s.mesh.position.z = -175;
        s.mesh.position.x = s.baseX + Math.sin(t * 1.4 + s.phase) * 0.25;
      }
    }

    return {
      nightFactor: nf,
      isNight: nf > 0.5,
      mistStrength,
      sunDir: skyUniforms.uSunDir.value,
      stormFlash,
      thunderEvent,
      tpuFlickerEvent,
    };
  }

  return {
    root,
    update,
    triggerLightning: (pos, lookDir) =>
      spawnLightningBolt(pos ? pos.x : 0, pos ? pos.z : 0, lookDir ? lookDir.x : 0, lookDir ? lookDir.z : -1),
    getMistSample: () => mistWisps.slice(0, 5).map((w) => [w.wx, w.wz]),
  };
}
