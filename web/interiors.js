// Kota Sukamaju Interiors — modular indoor rooms accessed via "Masuk / Keluar" button.
// First interior: Kos Bu Ratmi (Lorong Kos, Kamar Dimas, Kamar Bayu, spinning fan, sleeping Kocheng, & Bayu).
import { drawChar } from './cast.js';

export const INTERIOR_PLACES = new Set(['kos', 'gereja']);

export function buildInteriors(THREE, scene, mats = null) {
  const grad = (() => {
    const d = new Uint8Array([105, 185, 255]);
    const t = new THREE.DataTexture(d, 3, 1, THREE.RedFormat);
    t.minFilter = t.magFilter = THREE.NearestFilter;
    t.needsUpdate = true;
    return t;
  })();
  const MC = new Map();
  const toon = c => {
    if (!MC.has(c)) {
      if (mats) {
        const isWood = c === '#8a5a3a' || c === '#7a5232' || c === '#9e6b43' || c === '#8a6240' || c === '#7a4d2b' || c === '#6b4a2a' || c === '#5a3a1e';
        const isGloss = c === '#6dc8f2' || c === '#2d8bd8' || c === '#2f9e94' || c === '#3aa0d8' || c === '#f2c14e';
        MC.set(c, isWood
          ? mats.matte(c, 'wood', 2, 2, 0.72, 0.04)
          : isGloss
            ? mats.glossy(c, 0.25, 0.2)
            : new THREE.MeshStandardMaterial({ color: c, map: mats.baseTex.stucco, roughness: 0.85, metalness: 0.02, envMapIntensity: 0.35 }));
      } else {
        MC.set(c, new THREE.MeshToonMaterial({ color: c, gradientMap: grad }));
      }
    }
    return MC.get(c);
  };

  const makeBox = (par, w, h, d, c, x, y, z, ry = 0) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), typeof c === 'string' ? toon(c) : c);
    m.position.set(x, y, z); m.rotation.y = ry;
    m.castShadow = false; m.receiveShadow = true;
    par.add(m); return m;
  };
  const makeCyl = (par, rt, rb, h, c, x, y, z, seg = 12) => {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), typeof c === 'string' ? toon(c) : c);
    m.position.set(x, y, z);
    par.add(m); return m;
  };

  function makeCanvasPlane(w, h, drawFn, cw = 512, ch = 256) {
    const c = document.createElement('canvas'); c.width = cw; c.height = ch;
    drawFn(c.getContext('2d'), cw, ch);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    return new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, polygonOffset: true, polygonOffsetFactor: -1 }));
  }

  function makeTileTexture(bg, lineCol) {
    const c = document.createElement('canvas'); c.width = 256; c.height = 256;
    const x = c.getContext('2d');
    x.fillStyle = bg; x.fillRect(0, 0, 256, 256);
    x.strokeStyle = lineCol; x.lineWidth = 4;
    x.strokeRect(2, 2, 124, 124); x.strokeRect(130, 2, 124, 124);
    x.strokeRect(2, 130, 124, 124); x.strokeRect(130, 130, 124, 124);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(8, 6.5);
    return t;
  }

  function makeNpcCard(who, state, scale = 1) {
    const c = document.createElement('canvas'); c.width = 300; c.height = 500;
    const ctx = c.getContext('2d'); ctx.scale(0.5, 0.5);
    drawChar(ctx, who, state);
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
    const w = 1.35 * scale, h = 2.25 * scale;
    const g = new THREE.PlaneGeometry(w, h);
    g.translate(0, h * (1000 - 975) / 1000 * -1 + h / 2, 0);
    return new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: tex, transparent: true, alphaTest: 0.05, side: THREE.DoubleSide }));
  }

  function makeBubble(name, line) {
    const c = document.createElement('canvas'); c.width = 640; c.height = 185;
    const x = c.getContext('2d');
    x.fillStyle = 'rgba(255, 253, 246, 0.96)'; x.strokeStyle = '#4b2346'; x.lineWidth = 8;
    x.beginPath(); x.roundRect(14, 12, 612, 132, 28); x.fill(); x.stroke();
    x.fillStyle = 'rgba(255, 253, 246, 0.96)';
    x.beginPath(); x.moveTo(296, 140); x.lineTo(320, 174); x.lineTo(344, 140); x.closePath(); x.fill(); x.stroke();
    x.fillStyle = '#c0392b'; x.font = '900 28px Segoe UI, Arial, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillText(name, 320, 46);
    x.fillStyle = '#241a2e'; x.font = '700 27px Segoe UI, Arial, sans-serif';
    x.fillText(line, 320, 98);
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false }));
    sp.scale.set(3.2, 0.92, 1); sp.visible = false; sp.renderOrder = 14;
    return sp;
  }

  // ==================== BUILDER #1: KOS BU RATMI ====================
  function buildKosBuRatmi() {
    const group = new THREE.Group();
    group.visible = false;
    scene.add(group);

    const W = 14.0, D = 11.2, H = 4.2;
    const bounds = { minX: -W / 2 + 0.5, maxX: W / 2 - 0.5, minZ: -D / 2 + 0.5, maxZ: D / 2 - 0.5 };
    const colliders = [];
    const addCol = (x, z, w, d) => colliders.push([x - w / 2, z - d / 2, x + w / 2, z + d / 2]);

    // Cozy indoor lighting (kept inside the room group so zero cost outdoors!)
    const amb = new THREE.AmbientLight('#fff4e4', 0.85);
    group.add(amb);
    const lightLeft = new THREE.PointLight('#ffe8c4', 1.4, 16, 1.1);
    lightLeft.position.set(-3.4, 3.6, -1.2);
    group.add(lightLeft);
    const lightRight = new THREE.PointLight('#ffe8c4', 1.4, 16, 1.1);
    lightRight.position.set(3.4, 3.6, -1.2);
    group.add(lightRight);

    // Polished ceramic tiled floor (soft specular reflection!) + ceiling
    const floorMat = mats
      ? new THREE.MeshStandardMaterial({ map: makeTileTexture('#f2ece0', '#ded4c2'), roughness: 0.34, metalness: 0.06, envMapIntensity: 0.55 })
      : new THREE.MeshToonMaterial({ map: makeTileTexture('#f2ece0', '#ded4c2'), gradientMap: grad });
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(W, D), floorMat);
    floor.rotation.x = -Math.PI / 2; floor.position.y = 0; group.add(floor);
    const ceil = new THREE.Mesh(new THREE.PlaneGeometry(W, D), toon('#f8f4ea'));
    ceil.rotation.x = Math.PI / 2; ceil.position.y = H; group.add(ceil);

    // 4 Perimeter walls + wood baseboard trim
    const wallCol = '#f3e5cf', trimCol = '#8a6240';
    makeBox(group, W, H, 0.24, wallCol, 0, H / 2, -D / 2); // North
    makeBox(group, W, H, 0.24, wallCol, 0, H / 2, D / 2);  // South (front door wall)
    makeBox(group, 0.24, H, D, wallCol, -W / 2, H / 2, 0); // West
    makeBox(group, 0.24, H, D, wallCol, W / 2, H / 2, 0);  // East
    // Baseboard trim
    makeBox(group, W - 0.2, 0.16, 0.06, trimCol, 0, 0.08, -D / 2 + 0.14);
    makeBox(group, W - 0.2, 0.16, 0.06, trimCol, 0, 0.08, D / 2 - 0.14);
    makeBox(group, 0.06, 0.16, D - 0.2, trimCol, -W / 2 + 0.14, 0.08, 0);
    makeBox(group, 0.06, 0.16, D - 0.2, trimCol, W / 2 - 0.14, 0.08, 0);

    // Center divider wall between Kamar Dimas (west) and Kamar Bayu (east) — leaves wide open hall at z > 1.2!
    makeBox(group, 0.22, H, 6.6, '#eadbc2', 0, H / 2, -2.3);
    addCol(0, -2.3, 0.35, 6.6);
    // Partial front room jambs + overhead lintel beam across z = 1.0 (leaving tall 2.9m open doorways!)
    makeBox(group, 2.2, H, 0.22, '#eadbc2', -5.9, H / 2, 1.0);
    addCol(-5.9, 1.0, 2.2, 0.35);
    makeBox(group, 2.2, H, 0.22, '#eadbc2', 5.9, H / 2, 1.0);
    addCol(5.9, 1.0, 2.2, 0.35);
    makeBox(group, W - 0.3, H - 2.9, 0.22, '#eadbc2', 0, 2.9 + (H - 2.9) / 2, 1.0);
    // Room name door-header plaques mounted cleanly on the overhead lintel!
    const plDimas = makeCanvasPlane(2.0, 0.42, (x, cw, ch) => {
      x.fillStyle = '#2f9e94'; x.fillRect(0, 0, cw, ch);
      x.strokeStyle = '#fff'; x.lineWidth = 10; x.strokeRect(8, 8, cw - 16, ch - 16);
      x.fillStyle = '#fff'; x.font = '900 58px Arial'; x.textAlign = 'center'; x.textBaseline = 'middle';
      x.fillText('KAMAR DIMAS', cw / 2, ch / 2 + 3);
    }, 512, 110);
    plDimas.position.set(-2.5, 3.35, 1.13); group.add(plDimas);
    const plBayu = makeCanvasPlane(2.0, 0.42, (x, cw, ch) => {
      x.fillStyle = '#d8453a'; x.fillRect(0, 0, cw, ch);
      x.strokeStyle = '#fff'; x.lineWidth = 10; x.strokeRect(8, 8, cw - 16, ch - 16);
      x.fillStyle = '#fff'; x.font = '900 58px Arial'; x.textAlign = 'center'; x.textBaseline = 'middle';
      x.fillText('KAMAR BAYU', cw / 2, ch / 2 + 3);
    }, 512, 110);
    plBayu.position.set(2.5, 3.35, 1.13); group.add(plBayu);

    // Ceiling lamps (2 warm glowing kos lamps + 1 hallway lamp)
    const bulbMats = [];
    for (const [lx, lz] of [[-3.4, -2.0], [3.4, -2.0], [0, 3.2]]) {
      makeCyl(group, 0.03, 0.03, 0.45, '#5b5f6b', lx, H - 0.22, lz, 8);
      makeCyl(group, 0.32, 0.42, 0.14, '#e8e2d0', lx, H - 0.45, lz, 14);
      const bm = new THREE.MeshBasicMaterial({ color: '#fff4c4' });
      bulbMats.push(bm);
      const b = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8), bm);
      b.position.set(lx, H - 0.56, lz); group.add(b);
    }

    // Windows on North wall (color dynamically synced to live WIB sky!)
    const windowPanes = [];
    for (const wx of [-4.6, 4.6]) {
      makeBox(group, 2.3, 1.55, 0.12, '#6b4a2a', wx, 2.25, -D / 2 + 0.14);
      const wm = new THREE.MeshBasicMaterial({ color: '#8cc8f0' });
      windowPanes.push(wm);
      const wp = new THREE.Mesh(new THREE.PlaneGeometry(2.05, 1.32), wm);
      wp.position.set(wx, 2.25, -D / 2 + 0.21); group.add(wp);
      // Window mullions & curtains
      makeBox(group, 0.07, 1.35, 0.06, '#6b4a2a', wx, 2.25, -D / 2 + 0.22);
      makeBox(group, 2.08, 0.07, 0.06, '#6b4a2a', wx, 2.25, -D / 2 + 0.22);
      for (const s of [-1, 1]) makeBox(group, 0.34, 1.72, 0.08, wx < 0 ? '#5b8dc9' : '#65ad68', wx + s * 1.15, 2.2, -D / 2 + 0.24);
    }

    // ---------------- LORONG KOS & PINTU KELUAR (South z = +2..+5.5) ----------------
    // Wooden exit door + legendary blue bucket rigged above it!
    makeBox(group, 1.85, 2.55, 0.14, '#5a3a1e', 0, 1.28, D / 2 - 0.14);
    makeBox(group, 1.6, 2.4, 0.16, '#7a5232', 0, 1.22, D / 2 - 0.16);
    makeCyl(group, 0.06, 0.06, 0.14, '#f2c14e', 0.62, 1.2, D / 2 - 0.26, 8); // doorknob
    // Legendary ember biru perched on a tiny wooden ledge right above the door!
    makeBox(group, 0.65, 0.08, 0.45, '#8a5a3a', 0, 2.66, D / 2 - 0.34);
    const ember = makeCyl(group, 0.23, 0.17, 0.38, '#2d8bd8', 0, 2.89, D / 2 - 0.35, 12);
    ember.rotation.z = 0.08;
    // Exit mat
    makeBox(group, 1.7, 0.03, 0.9, '#c0573f', 0, 0.015, D / 2 - 0.85);
    // "TATA TERTIB KOS BU RATMI" noticeboard on south-east wall
    const rules = makeCanvasPlane(2.4, 1.5, (x, cw, ch) => {
      x.fillStyle = '#fff9e6'; x.fillRect(0, 0, cw, ch);
      x.strokeStyle = '#7a3f2b'; x.lineWidth = 14; x.strokeRect(7, 7, cw - 14, ch - 14);
      x.fillStyle = '#c0392b'; x.font = '900 34px Arial'; x.textAlign = 'center';
      x.fillText('TATA TERTIB KOS BU RATMI', cw / 2, 54);
      x.fillStyle = '#2a2230'; x.font = '700 26px Segoe UI, Arial'; x.textAlign = 'left';
      x.fillText('1. Bayar kos tgl 1 (NO NGUTANG!)', 36, 118);
      x.fillText('2. Awas ember di atas pintu!', 36, 162);
      x.fillText('3. Kocheng oren bebas masuk.', 36, 206);
      x.fillText('4. Jam malam 22:00 WIB.', 36, 250);
    }, 560, 320);
    rules.rotation.y = Math.PI; rules.position.set(3.1, 2.1, D / 2 - 0.14); group.add(rules);

    // Shoe rack (Rak Sandal) left of front door
    makeBox(group, 1.7, 0.95, 0.46, '#8a5a3a', -2.7, 0.48, D / 2 - 0.42);
    for (let i = 0; i < 4; i++) {
      makeBox(group, 0.18, 0.08, 0.3, ['#d8453a', '#3aa0d8', '#f4b942', '#2f8f5b'][i], -3.2 + i * 0.35, 1.0, D / 2 - 0.42);
    }
    addCol(-2.7, D / 2 - 0.42, 1.8, 0.6);

    // Galon air & dispenser in SW corner of hallway
    makeBox(group, 0.72, 1.05, 0.65, '#f2f0ea', -6.15, 0.525, 4.75);
    makeBox(group, 0.12, 0.14, 0.08, '#d8453a', -6.32, 0.78, 4.42); // hot tap
    makeBox(group, 0.12, 0.14, 0.08, '#3d8fd1', -6.0, 0.78, 4.42);  // cold tap
    makeCyl(group, 0.26, 0.28, 0.62, '#6dc8f2', -6.15, 1.36, 4.75, 14); // blue gallon jug!
    addCol(-6.15, 4.75, 0.9, 0.8);

    // ---------------- KAMAR DIMAS (West: x = -6.8..-0.2, z = -5.4..+1.0) ----------------
    // Cozy bed with blue sheet, pillow, and Indonesian guling (bolster!)
    const bedD = new THREE.Group(); bedD.position.set(-5.3, 0, -3.5); group.add(bedD);
    makeBox(bedD, 2.1, 0.42, 2.9, '#8a5a3a', 0, 0.21, 0);
    makeBox(bedD, 1.96, 0.28, 2.75, '#4b86c8', 0, 0.54, 0); // blue sheet
    makeBox(bedD, 1.98, 0.3, 1.65, '#f4b942', 0, 0.55, 0.52); // yellow blanket folded
    makeBox(bedD, 0.95, 0.18, 0.52, '#ffffff', -0.25, 0.76, -1.0); // pillow
    const gulingD = makeCyl(bedD, 0.16, 0.16, 1.15, '#e8f4ff', 0.48, 0.78, -0.35, 12);
    gulingD.rotation.x = Math.PI / 2;
    addCol(-5.3, -3.5, 2.2, 3.0);

    // Study desk + glowing laptop ("SKRIPSI_FINAL_99.docx") + coffee mug + chair
    makeBox(group, 1.9, 0.08, 0.95, '#9e6b43', -1.8, 0.88, -4.85);
    for (const [lx, lz] of [[-0.86, -0.4], [0.86, -0.4], [-0.86, 0.4], [0.86, 0.4]]) {
      makeBox(group, 0.08, 0.88, 0.08, '#7a4d2b', -1.8 + lx, 0.44, -4.85 + lz);
    }
    // Laptop base & tilted glowing screen
    makeBox(group, 0.62, 0.04, 0.44, '#3a3f4a', -1.85, 0.94, -4.78);
    const lapScr = makeBox(group, 0.62, 0.42, 0.04, '#242834', -1.85, 1.15, -5.0);
    lapScr.rotation.x = -0.18;
    const lapGlow = makeCanvasPlane(0.56, 0.36, (x, cw, ch) => {
      x.fillStyle = '#e8f4ff'; x.fillRect(0, 0, cw, ch);
      x.fillStyle = '#2f4fa8'; x.fillRect(0, 0, cw, 44);
      x.fillStyle = '#fff'; x.font = 'bold 20px Arial'; x.fillText('SKRIPSI_REVISI_99.docx', 14, 28);
      x.fillStyle = '#556'; for (let y = 70; y < 190; y += 22) x.fillRect(20, y, 200 + (y % 40) * 2, 10);
    }, 320, 210);
    lapGlow.position.set(-1.85, 1.15, -4.97); lapGlow.rotation.x = -0.18; group.add(lapGlow);
    // Coffee mug on desk
    makeCyl(group, 0.08, 0.07, 0.16, '#2f9e94', -1.2, 1.0, -4.75, 10);
    // Desk chair
    makeBox(group, 0.58, 0.08, 0.56, '#3d4f7c', -1.85, 0.52, -3.95);
    makeBox(group, 0.58, 0.6, 0.08, '#3d4f7c', -1.85, 0.82, -3.7);
    makeCyl(group, 0.05, 0.05, 0.5, '#3a3f4a', -1.85, 0.25, -3.95, 8);
    addCol(-1.8, -4.6, 2.0, 1.5);

    // Wardrobe + instant noodle stash shelf on west wall
    makeBox(group, 0.72, 2.25, 1.5, '#7a5232', -6.48, 1.125, -0.5);
    makeBox(group, 0.04, 2.05, 0.05, '#4a321c', -6.1, 1.125, -0.5); // door split
    addCol(-6.48, -0.5, 0.85, 1.6);
    // Shelf full of colorful instant noodle boxes ("Stok Tanggal Tua")
    makeBox(group, 0.45, 0.08, 1.55, '#9e6b43', -0.35, 1.85, -1.6);
    for (let k = 0; k < 5; k++) {
      makeBox(group, 0.32, 0.26, 0.24, ['#e2413a', '#f4b942', '#5fa84a', '#ff9f43', '#e2413a'][k], -0.35, 2.02, -2.18 + k * 0.29);
    }

    // Animated Standing Fan (Kipas Angin Berputar + Menggeleng!)
    const fanBase = new THREE.Group(); fanBase.position.set(-5.95, 0, -1.65); group.add(fanBase);
    makeCyl(fanBase, 0.3, 0.34, 0.08, '#dfe4ec', 0, 0.04, 0, 14);
    makeCyl(fanBase, 0.045, 0.055, 1.35, '#c8ced8', 0, 0.72, 0, 8);
    const fanHead = new THREE.Group(); fanHead.position.set(0, 1.42, 0); fanBase.add(fanHead);
    makeBox(fanHead, 0.24, 0.22, 0.28, '#2f9e94', 0, 0, -0.06);
    const cage = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.025, 8, 20), toon('#b8c0cc'));
    cage.position.set(0, 0, 0.14); fanHead.add(cage);
    const fanBlades = new THREE.Group(); fanBlades.position.set(0, 0, 0.14); fanHead.add(fanBlades);
    for (let b = 0; b < 3; b++) {
      const bl = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.3, 0.02), toon('#3aa0d8'));
      const ang = b * (Math.PI * 2 / 3);
      bl.position.set(Math.cos(ang) * 0.15, Math.sin(ang) * 0.15, 0);
      bl.rotation.z = ang + Math.PI / 2;
      fanBlades.add(bl);
    }

    // Dimas wall posters
    const posterD = makeCanvasPlane(1.15, 1.45, (x, cw, ch) => {
      x.fillStyle = '#ffd23f'; x.fillRect(0, 0, cw, ch);
      x.strokeStyle = '#4b2346'; x.lineWidth = 14; x.strokeRect(10, 10, cw - 20, ch - 20);
      x.fillStyle = '#4b2346'; x.font = '900 54px Arial'; x.textAlign = 'center';
      x.fillText('AJA AJA', cw / 2, 115); x.fillText('ADA!', cw / 2, 180);
      x.fillStyle = '#d8453a'; x.font = '800 32px Arial'; x.fillText('Semangat Skripsi', cw / 2, 275);
    }, 320, 380);
    posterD.position.set(-1.8, 2.35, -D / 2 + 0.15); group.add(posterD);

    // Sleeping Kocheng Oren on a cozy rug beside Dimas's bed!
    makeBox(group, 1.5, 0.03, 1.1, '#e89b6c', -3.65, 0.015, -2.5);
    const kochengCard = makeNpcCard('kucing', { pose: 'sleep' }, 0.62);
    kochengCard.position.set(-3.65, 0.03, -2.5); group.add(kochengCard);
    const kochengBubble = makeBubble('Kocheng Kos', 'Zzz... adem banget kena kipas Dimas~');
    kochengBubble.position.set(-3.65, 1.45, -2.5); group.add(kochengBubble);

    // ---------------- KAMAR BAYU (East: x = +0.2..+6.8, z = -5.4..+1.0) ----------------
    const bedB = new THREE.Group(); bedB.position.set(5.3, 0, -3.5); group.add(bedB);
    makeBox(bedB, 2.1, 0.42, 2.9, '#8a5a3a', 0, 0.21, 0);
    makeBox(bedB, 1.96, 0.28, 2.75, '#4fb39a', 0, 0.54, 0); // Bayu green sheet
    makeBox(bedB, 1.98, 0.3, 1.55, '#e07a5f', 0, 0.55, 0.55); // orange blanket
    makeBox(bedB, 0.95, 0.18, 0.52, '#ffffff', 0.2, 0.76, -1.0);
    const gulingB = makeCyl(bedB, 0.16, 0.16, 1.15, '#fff4dc', -0.45, 0.78, -0.35, 12);
    gulingB.rotation.x = Math.PI / 2;
    addCol(5.3, -3.5, 2.2, 3.0);

    // TV + Console + Lesehan Carpet for PS nights!
    makeBox(group, 1.8, 0.55, 0.65, '#5a4a3a', 2.0, 0.275, -5.0);
    makeBox(group, 1.35, 0.85, 0.14, '#22202a', 2.0, 1.0, -5.05);
    const tvScr = makeCanvasPlane(1.22, 0.72, (x, cw, ch) => {
      x.fillStyle = '#4fa846'; x.fillRect(0, 0, cw, ch);
      x.strokeStyle = '#fff'; x.lineWidth = 6; x.strokeRect(18, 18, cw - 36, ch - 36);
      x.beginPath(); x.arc(cw / 2, ch / 2, 42, 0, 7); x.stroke();
      x.fillStyle = '#ffd23f'; x.font = '900 44px Arial'; x.textAlign = 'center'; x.fillText('GOL!! 3 - 0', cw / 2, ch / 2 + 14);
    }, 380, 220);
    tvScr.position.set(2.0, 1.0, -4.97); group.add(tvScr);
    makeBox(group, 0.45, 0.1, 0.35, '#2b2d38', 1.5, 0.6, -4.82); // console
    makeBox(group, 2.4, 0.03, 1.8, '#c95c48', 2.1, 0.015, -2.85); // karpet lesehan
    makeBox(group, 0.95, 0.32, 0.58, '#8a5a3a', 2.1, 0.16, -3.45); // low snack table
    addCol(2.0, -5.0, 1.9, 0.8);

    // Acoustic guitar leaning in east corner
    const gtr = new THREE.Group(); gtr.position.set(6.45, 0.58, -0.35); gtr.rotation.y = -Math.PI / 2; gtr.rotation.z = 0.14; group.add(gtr);
    makeCyl(gtr, 0.26, 0.28, 0.12, '#d8984a', 0, -0.1, 0, 12).rotation.x = Math.PI / 2;
    makeBox(gtr, 0.09, 0.72, 0.06, '#5a3a1e', 0, 0.48, 0);

    // Bayu hanging out inside his room!
    const bayuCard = makeNpcCard('bayu', { armL: [12, 6], armR: [145, 165], eyes: 'happy', mouth: 'smile' }, 1.0);
    bayuCard.position.set(3.45, 0.02, -1.9); group.add(bayuCard);
    const bayuBubble = makeBubble('Bayu', 'Bro, stok mi tinggal sebungkus... suit dulu!');
    bayuBubble.position.set(3.45, 2.75, -1.9); group.add(bayuBubble);

    const indoorNpcs = [
      { mesh: kochengCard, bubble: kochengBubble, x: -3.65, z: -2.5 },
      { mesh: bayuCard, bubble: bayuBubble, x: 3.45, z: -1.9 },
    ];

    function update(dt, t, playerPos, cameraPos, skyColor, nightFactor) {
      // Spin fan blades & oscillate head gently!
      fanBlades.rotation.z += dt * 15;
      fanHead.rotation.y = Math.PI * 0.42 + Math.sin(t * 0.9) * 0.55;

      // Sync window panes to live WIB sky outside & adjust indoor warmth
      for (const wm of windowPanes) wm.color.copy(skyColor);
      const lampInt = 1.0 + nightFactor * 0.95;
      lightLeft.intensity = lampInt;
      lightRight.intensity = lampInt;
      amb.intensity = 0.95 - nightFactor * 0.25;

      // Billboard indoor NPCs & show closest comic speech bubble
      let closest = null, bestD = 4.6;
      for (const n of indoorNpcs) {
        n.mesh.lookAt(cameraPos.x, n.mesh.position.y, cameraPos.z);
        n.bubble.visible = false;
        const d = Math.hypot(playerPos.x - n.x, playerPos.z - n.z);
        if (d < bestD) { bestD = d; closest = n; }
      }
      if (closest) closest.bubble.visible = true;
    }

    return {
      id: 'kos',
      name: 'Kos Bu Ratmi (Dalam)',
      desc: 'Lorong kos, Kamar Dimas (kipas angin, laptop skripsi, Kocheng tidur), dan Kamar Bayu.',
      ide: 'Sehari Bareng Dimas, tanggal tua stok mi instan, Kocheng nebeng kipas, ember di atas pintu!',
      group,
      bounds,
      colliders,
      spawn: { x: 0, z: 2.0, yaw: 0, pitch: -0.05 },
      exitDoor: { x: 0, z: 4.5, radius: 1.8 },
      update,
    };
  }

  // =========================================================================
  // INTERIOR 2: GEREJA KASIH SUKAMAJU — MAJESTIC A-FRAME CATHEDRAL SANCTUARY!
  // =========================================================================
  function buildGerejaCathedral() {
    const group = new THREE.Group();
    group.visible = false;
    scene.add(group);

    // Grand 18m wide x 28m deep x 13.5m high soaring A-Frame cathedral!
    // South Entrance = +13.5m, North Raised Altar Sanctuary = -13.5m
    const W = 18.0, D = 28.0, wallH = 4.6, apexH = 13.4;
    const bounds = { minX: -W / 2 + 0.7, maxX: W / 2 - 0.7, minZ: -D / 2 + 1.0, maxZ: D / 2 - 0.8 };
    const colliders = [];
    const addCol = (cx, cz, cw, cd) => colliders.push([cx - cw / 2, cz - cd / 2, cx + cw / 2, cz + cd / 2]);
    const surfaces = [];
    const addSurf = (cx, cz, cw, cd, y) => surfaces.push([cx - cw / 2, cz - cd / 2, cx + cw / 2, cz + cd / 2, y]);

    const marbleCream = mats
      ? mats.matte('#f2ede2', 'paving', 12, 16, 0.34, 0.08)
      : new THREE.MeshStandardMaterial({ color: '#f2ede2', roughness: 0.35, metalness: 0.08 });
    const marbleWhite = new THREE.MeshStandardMaterial({ color: '#f7f5ef', roughness: 0.28, metalness: 0.06 });
    const wallPlaster = new THREE.MeshStandardMaterial({ color: '#f4efe4', roughness: 0.84, metalness: 0.02 });
    const cedarWood = mats
      ? mats.matte('#8c5630', 'wood', 6, 8, 0.66, 0.05)
      : new THREE.MeshStandardMaterial({ color: '#8c5630', roughness: 0.68 });
    const darkTeak = mats
      ? mats.matte('#5a331a', 'wood', 2, 2, 0.62, 0.06)
      : new THREE.MeshStandardMaterial({ color: '#5a331a', roughness: 0.65 });
    const crimsonVelvet = new THREE.MeshStandardMaterial({ color: '#9c1e2a', roughness: 0.90, metalness: 0.02 });
    const goldMetal = new THREE.MeshStandardMaterial({ color: '#f0c248', roughness: 0.22, metalness: 0.86 });
    const goldGlow = new THREE.MeshStandardMaterial({ color: '#ffe89c', emissive: '#ffcf58', emissiveIntensity: 1.45, roughness: 0.2, metalness: 0.5 });
    const darkSteel = new THREE.MeshStandardMaterial({ color: '#2b2e36', roughness: 0.42, metalness: 0.55 });

    // ---------------- 1. CATHEDRAL LIGHTING (3 Strategic Warm Lights + Soft Vault Ambient!)
    const amb = new THREE.HemisphereLight('#fff2d8', '#6e523a', 0.95);
    group.add(amb);
    const altarLight = new THREE.PointLight('#ffdca0', 4.2, 24, 1.25);
    altarLight.position.set(0, 7.2, -9.8); group.add(altarLight);
    const naveLight1 = new THREE.PointLight('#ffe8be', 2.8, 22, 1.35);
    naveLight1.position.set(0, 8.2, -1.5); group.add(naveLight1);
    const naveLight2 = new THREE.PointLight('#ffe6ba', 2.4, 22, 1.35);
    naveLight2.position.set(0, 8.2, 7.8); group.add(naveLight2);

    // ---------------- 2. POLISHED MARBLE FLOOR, ROYAL CRIMSON AISLE RUNNER & 3-STEP WALKABLE ALTAR PODIUM!
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(W, D), marbleCream);
    floor.rotation.x = -Math.PI / 2; group.add(floor);
    // Decorative dark-gold marble floor border lines along the nave
    for (const bx of [-2.4, 2.4, -7.2, 7.2]) {
      makeBox(group, 0.16, 0.015, D - 4.0, '#c8a862', bx, 0.008, 0.5);
    }
    // Royal Crimson Velvet Processional Aisle Carpet with Gold Trim Borders!
    makeBox(group, 3.2, 0.024, 20.6, crimsonVelvet, 0, 0.012, 3.0);
    for (const s of [-1, 1]) makeBox(group, 0.12, 0.028, 20.6, goldMetal, s * 1.62, 0.014, 3.0);

    // Grand 3-Step Walkable Raised Marble Sanctuary Stage (North end: z = -14.0 .. -7.2, top y = 0.66m!)
    const stageSteps = [
      { z: -7.5, d: 0.65, w: 15.8, y: 0.22 },
      { z: -8.1, d: 0.65, w: 15.4, y: 0.44 },
      { z: -11.1, d: 5.8, w: 15.0, y: 0.66 },
    ];
    for (const st of stageSteps) {
      makeBox(group, st.w, st.y, st.d, marbleWhite, 0, st.y / 2, st.z);
      makeBox(group, st.w + 0.06, 0.03, 0.06, goldMetal, 0, st.y, st.z + st.d / 2);
      addSurf(0, st.z, st.w, st.d, st.y);
    }
    // Crimson sanctuary carpet climbing up the center of the marble steps onto the altar stage!
    makeBox(group, 3.2, 0.025, 0.66, crimsonVelvet, 0, 0.23, -7.5);
    makeBox(group, 3.2, 0.025, 0.66, crimsonVelvet, 0, 0.45, -8.1);
    makeBox(group, 7.2, 0.025, 5.0, crimsonVelvet, 0, 0.675, -10.9);

    // ---------------- 3. SOARING 13.4m A-FRAME VAULTED CEILING, EXPOSED TRUSSES & WHITE CATHEDRAL WALLS!
    // Left & Right low perimeter walls (h = 4.6m) + dramatic angled warm-cedar A-frame roof ceiling slopes!
    for (const s of [-1, 1]) {
      makeBox(group, 0.35, wallH, D, wallPlaster, s * (W / 2), wallH / 2, 0);
      // Warm dark-wood lower wainscoting paneling along both side walls
      makeBox(group, 0.14, 1.35, D - 0.6, darkTeak, s * (W / 2 - 0.22), 0.68, 0);
      makeBox(group, 0.18, 0.10, D - 0.6, goldMetal, s * (W / 2 - 0.22), 1.38, 0);
    }
    // Sloped soaring warm-cedar A-frame roof planes meeting at y = 13.4m!
    const slopeRun = W / 2;
    const slopeRise = apexH - wallH;
    const slopeLen = Math.hypot(slopeRun, slopeRise) + 0.35;
    const slopeAng = Math.atan2(slopeRise, slopeRun);
    for (const s of [-1, 1]) {
      const ceil = makeBox(group, slopeLen, 0.24, D + 0.4, cedarWood, s * (slopeRun / 2), wallH + slopeRise / 2, 0);
      ceil.rotation.z = -s * slopeAng;
    }
    // North (Altar Apse) & South (Entrance) Full Triangular Gable End Walls!
    const endShape = new THREE.Shape();
    endShape.moveTo(-W / 2, 0); endShape.lineTo(W / 2, 0);
    endShape.lineTo(W / 2, wallH); endShape.lineTo(0, apexH); endShape.lineTo(-W / 2, wallH);
    endShape.closePath();
    const endGeo = new THREE.ShapeGeometry(endShape);
    const northWall = new THREE.Mesh(endGeo, wallPlaster);
    northWall.position.set(0, 0, -D / 2 + 0.05); group.add(northWall);
    const southWall = new THREE.Mesh(endGeo, wallPlaster);
    southWall.rotation.y = Math.PI; southWall.position.set(0, 0, D / 2 - 0.05); group.add(southWall);

    // 7 Monumental White Structural A-Frame Portal Ribs + Dark-Steel Horizontal Tie-Beams (matching gereja.jpg cutaway!)
    for (let i = 0; i < 7; i++) {
      const rz = -11.5 + i * 3.85;
      for (const s of [-1, 1]) {
        // Tall sculpted white cathedral pilasters flanking the side aisles!
        makeBox(group, 0.56, wallH, 0.56, marbleWhite, s * (W / 2 - 0.42), wallH / 2, rz);
        // Soaring white A-frame roof rib arch climbing to the 13.4m apex!
        const rib = makeBox(group, slopeLen - 0.2, 0.46, 0.42, marbleWhite, s * (slopeRun / 2), wallH + slopeRise / 2 - 0.24, rz);
        rib.rotation.z = -s * slopeAng;
      }
      // Slender dark-steel collar tie-beam spanning high across the vault (y = 9.4m)
      makeBox(group, 8.2, 0.14, 0.14, darkSteel, 0, 9.4, rz);
    }

    // ---------------- 4. LUMINOUS STAINED-GLASS LANCET WINDOWS, ROSE WINDOW & VOLUMETRIC SUNBEAMS!
    const stainedTex = (() => {
      const c = document.createElement('canvas'); c.width = 160; c.height = 360;
      const ctx = c.getContext('2d');
      ctx.fillStyle = '#182442'; ctx.fillRect(0, 0, 160, 360);
      const cols = ['#2563eb', '#e8a838', '#c83446', '#16a34a', '#7c3aed', '#f59e0b'];
      for (let r = 0; r < 9; r++) {
        for (let cl = 0; cl < 4; cl++) {
          ctx.fillStyle = cols[(r * 3 + cl * 2) % cols.length];
          ctx.fillRect(10 + cl * 36, 12 + r * 37, 30, 31);
        }
      }
      // Radiant golden cross motif embedded inside each stained glass lancet!
      ctx.fillStyle = '#ffeb85';
      ctx.fillRect(72, 46, 16, 195); ctx.fillRect(36, 98, 88, 16);
      ctx.strokeStyle = '#1a1820'; ctx.lineWidth = 6; ctx.strokeRect(4, 4, 152, 352);
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
      return t;
    })();
    const stainedMat = new THREE.MeshStandardMaterial({
      map: stainedTex, emissiveMap: stainedTex, emissive: new THREE.Color('#ffdf9c'), emissiveIntensity: 0.95, roughness: 0.18,
    });
    const beamTex = (() => {
      const c = document.createElement('canvas'); c.width = 128; c.height = 256;
      const ctx = c.getContext('2d');
      const g = ctx.createLinearGradient(0, 0, 0, 256);
      g.addColorStop(0, 'rgba(255,232,175,0.65)');
      g.addColorStop(0.55, 'rgba(255,232,175,0.22)');
      g.addColorStop(1, 'rgba(255,232,175,0)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, 128, 256);
      // Soft horizontal edge feathering so god-rays have zero sharp rectangular borders!
      ctx.globalCompositeOperation = 'destination-in';
      const hg = ctx.createLinearGradient(0, 0, 128, 0);
      hg.addColorStop(0, 'rgba(0,0,0,0)'); hg.addColorStop(0.28, 'rgba(0,0,0,1)');
      hg.addColorStop(0.72, 'rgba(0,0,0,1)'); hg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = hg; ctx.fillRect(0, 0, 128, 256);
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
      return t;
    })();
    const beamMat = new THREE.MeshBasicMaterial({
      map: beamTex, transparent: true, opacity: 0.28, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
    });

    // 6 Tall Stained-Glass Windows on BOTH West & East Walls + Angled Golden God-Ray Sunbeams!
    for (let i = 0; i < 6; i++) {
      const wz = -9.6 + i * 3.85;
      for (const s of [-1, 1]) {
        makeBox(group, 0.14, 3.05, 1.95, darkSteel, s * (W / 2 - 0.18), 3.0, wz);
        const wm = new THREE.Mesh(new THREE.PlaneGeometry(1.72, 2.82), stainedMat);
        wm.rotation.y = -s * Math.PI / 2;
        wm.position.set(s * (W / 2 - 0.27), 3.0, wz);
        group.add(wm);
        // Dramatic diagonal sunlight beam streaming from the East stained glass into the cathedral!
        if (s === 1 && i < 5) {
          const ray = new THREE.Mesh(new THREE.PlaneGeometry(1.75, 8.2), beamMat);
          ray.position.set(W / 2 - 3.6, 2.2, wz);
          ray.rotation.set(0, Math.PI / 2, 0.82);
          group.add(ray);
        }
      }
    }
    // Giant Glowing Circular Rose Window ("Jendela Mawar") high above the South Entrance Doors!
    const roseTex = (() => {
      const c = document.createElement('canvas'); c.width = 256; c.height = 256;
      const ctx = c.getContext('2d');
      ctx.clearRect(0, 0, 256, 256);
      ctx.beginPath(); ctx.arc(128, 128, 120, 0, Math.PI * 2); ctx.fillStyle = '#1e2c52'; ctx.fill();
      const petCols = ['#3b82f6', '#f59e0b', '#dc2626', '#10b981', '#8b5cf6', '#eab308'];
      for (let k = 0; k < 12; k++) {
        const a = (k / 12) * Math.PI * 2;
        ctx.fillStyle = petCols[k % petCols.length];
        ctx.beginPath(); ctx.moveTo(128, 128);
        ctx.arc(128, 128, 108, a, a + Math.PI / 6 - 0.04); ctx.closePath(); ctx.fill();
      }
      ctx.beginPath(); ctx.arc(128, 128, 42, 0, Math.PI * 2); ctx.fillStyle = '#ffe580'; ctx.fill();
      ctx.strokeStyle = '#1a1820'; ctx.lineWidth = 10;
      ctx.beginPath(); ctx.arc(128, 128, 118, 0, Math.PI * 2); ctx.stroke();
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
      return t;
    })();
    const roseMat = new THREE.MeshStandardMaterial({
      map: roseTex, emissiveMap: roseTex, emissive: new THREE.Color('#ffdf98'), emissiveIntensity: 1.0, transparent: true,
    });
    const roseMesh = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 4.2), roseMat);
    roseMesh.rotation.y = Math.PI; roseMesh.position.set(0, 7.6, D / 2 - 0.14); group.add(roseMesh);

    // ---------------- 5. MAJESTIC SANCTUARY: MONUMENTAL BACKLIT CROSS, ALTAR, CANDLES, PULPIT, PIPE ORGAN & GRAND PIANO!
    // Fluted warm-oak & white-marble Sanctuary Apse Reredos Backdrop behind the Altar
    makeBox(group, 9.2, 9.6, 0.35, cedarWood, 0, 5.4, -D / 2 + 0.25);
    for (let fx = -4.2; fx <= 4.3; fx += 0.6) {
      makeBox(group, 0.14, 9.4, 0.12, '#6b3e1e', fx, 5.4, -D / 2 + 0.46);
    }
    // Soft feathered heavenly radial halo glow behind the Giant Cross (zero sharp circle edge!)
    const haloTex = (() => {
      const c = document.createElement('canvas'); c.width = 256; c.height = 256;
      const ctx = c.getContext('2d');
      const g = ctx.createRadialGradient(128, 128, 10, 128, 128, 126);
      g.addColorStop(0, 'rgba(255,230,152,0.72)');
      g.addColorStop(0.45, 'rgba(255,214,120,0.26)');
      g.addColorStop(1, 'rgba(255,200,100,0)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, 256, 256);
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
      return t;
    })();
    const haloMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(8.2, 8.2),
      new THREE.MeshBasicMaterial({ map: haloTex, transparent: true, opacity: 0.92, depthWrite: false, blending: THREE.AdditiveBlending })
    );
    haloMesh.position.set(0, 5.8, -D / 2 + 0.56); group.add(haloMesh);
    // MONUMENTAL 5.4m ILLUMINATED GOLDEN-BRASS & OAK CROSS ("SALIB AGUNG")!
    makeBox(group, 0.52, 5.6, 0.30, darkTeak, 0, 5.7, -D / 2 + 0.72);
    makeBox(group, 3.25, 0.52, 0.30, darkTeak, 0, 6.85, -D / 2 + 0.72);
    makeBox(group, 0.26, 5.35, 0.34, goldGlow, 0, 5.7, -D / 2 + 0.75);
    makeBox(group, 2.95, 0.26, 0.34, goldGlow, 0, 6.85, -D / 2 + 0.75);

    // Grand Marble & Gold-Trimmed Main Altar Table (at z = -10.8, standing on stage y = 0.66m!)
    const altY = 0.66;
    makeBox(group, 3.6, 1.05, 1.35, marbleWhite, 0, altY + 0.525, -10.8);
    makeBox(group, 3.85, 0.12, 1.55, marbleWhite, 0, altY + 1.08, -10.8);
    makeBox(group, 3.75, 0.36, 1.48, crimsonVelvet, 0, altY + 0.90, -10.8); // crimson liturgical altar frontal!
    makeBox(group, 0.22, 0.42, 0.06, goldMetal, 0, altY + 0.55, -10.10);    // gold front altar cross
    makeBox(group, 0.34, 0.08, 0.06, goldMetal, 0, altY + 0.64, -10.10);
    // Golden Chalice + 6 Animated Flickering Altar Candles!
    makeCyl(group, 0.10, 0.06, 0.24, goldMetal, 0, altY + 1.26, -10.8, 10);
    const flames = [];
    const flameMat = new THREE.MeshBasicMaterial({ color: '#ffdf66' });
    for (const cx of [-1.45, -1.15, -0.85, 0.85, 1.15, 1.45]) {
      makeCyl(group, 0.045, 0.06, 0.22, goldMetal, cx, altY + 1.25, -10.95, 8);
      makeCyl(group, 0.032, 0.032, 0.36, '#fffaf0', cx, altY + 1.50, -10.95, 8);
      const fl = new THREE.Mesh(new THREE.ConeGeometry(0.036, 0.11, 6), flameMat);
      fl.position.set(cx, altY + 1.74, -10.95);
      group.add(fl);
      flames.push({ mesh: fl, baseY: altY + 1.74, ph: cx * 3.1 });
    }
    addCol(0, -10.8, 3.8, 1.6);

    // Carved Wooden Pulpit / Mimbar (Left of Altar) + Open Bible
    makeBox(group, 1.05, 1.18, 0.85, darkTeak, -3.4, altY + 0.59, -9.2);
    makeBox(group, 1.18, 0.10, 0.95, goldMetal, -3.4, altY + 1.20, -9.2);
    makeBox(group, 0.46, 0.06, 0.32, '#fffdf5', -3.4, altY + 1.28, -9.2); // open Bible
    addCol(-3.4, -9.2, 1.25, 1.05);

    // Lush White-Lily Floral Arrangements flanking the Sanctuary Steps!
    for (const fx of [-4.8, 4.8]) {
      makeCyl(group, 0.28, 0.20, 0.65, goldMetal, fx, altY + 0.32, -8.8, 10);
      const fol = new THREE.Mesh(new THREE.DodecahedronGeometry(0.45, 0), new THREE.MeshStandardMaterial({ color: '#3c7a36', roughness: 0.85 }));
      fol.position.set(fx, altY + 0.88, -8.8); group.add(fol);
      for (const [ox, oy, oz] of [[-0.2, 0.28, 0.15], [0.22, 0.24, 0.12], [0, 0.36, -0.05]]) {
        const lly = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 6), marbleWhite);
        lly.position.set(fx + ox, altY + 0.88 + oy, -8.8 + oz); group.add(lly);
      }
    }

    // GRAND CATHEDRAL PIPE ORGAN (Twin Gleaming Gold/Silver Pipe Banks flanking the Apse!)
    for (const s of [-1, 1]) {
      const ox = s * 6.0, oz = -12.6;
      makeBox(group, 2.8, 2.2, 1.15, darkTeak, ox, altY + 1.1, oz);
      for (let p = 0; p < 9; p++) {
        const px = ox - 1.12 + p * 0.28;
        const ph = 2.4 + Math.sin((p / 8) * Math.PI) * 3.1;
        makeCyl(group, 0.075, 0.075, ph, p % 2 === 0 ? goldMetal : '#d8dee8', px, altY + 2.2 + ph / 2, oz + 0.18, 8);
      }
      addCol(ox, oz, 2.9, 1.3);
    }
    // Glossy Black Concert Grand Piano on Right Choir Podium!
    const pnX = 4.6, pnZ = -10.5;
    const pianoGloss = new THREE.MeshStandardMaterial({ color: '#14161c', roughness: 0.12, metalness: 0.35 });
    makeBox(group, 1.75, 0.32, 2.05, pianoGloss, pnX, altY + 0.88, pnZ);
    makeBox(group, 1.55, 0.12, 0.38, '#fffef8', pnX, altY + 0.78, pnZ + 1.05); // ivory keyboard
    for (const [lx, lz] of [[-0.72, 0.82], [0.72, 0.82], [0, -0.82]]) {
      makeCyl(group, 0.05, 0.04, 0.75, pianoGloss, pnX + lx, altY + 0.38, pnZ + lz, 6);
    }
    addCol(pnX, pnZ, 2.0, 2.3);

    // ---------------- 6. TWELVE ROWS OF HANDCRAFTED DARK-TEAK CHURCH PEWS ("BANGKU JEMAAT")!
    for (let r = 0; r < 6; r++) {
      const pz = -4.2 + r * 2.45;
      for (const s of [-1, 1]) {
        const px = s * 4.55;
        makeBox(group, 4.6, 0.10, 0.56, darkTeak, px, 0.48, pz);          // wooden pew seat
        makeBox(group, 4.6, 0.58, 0.10, darkTeak, px, 0.78, pz + 0.26);   // pew backrest
        makeBox(group, 4.6, 0.08, 0.14, cedarWood, px, 1.08, pz + 0.26);  // top cap rail
        makeBox(group, 4.4, 0.12, 0.20, crimsonVelvet, px, 0.18, pz + 0.48); // padded kneeler
        for (const ex of [-2.22, 0, 2.22]) {
          makeBox(group, 0.12, 0.92, 0.62, darkTeak, px + ex, 0.46, pz + 0.02); // sculpted end legs
        }
        addCol(px, pz + 0.08, 4.7, 0.72);
      }
    }

    // ---------------- 7. FOUR ORNATE GOLDEN RING CHANDELIERS + GRAND DOUBLE EXIT DOORS!
    for (const cz of [-5.5, -0.5, 4.5, 9.5]) {
      const chY = 8.4;
      makeCyl(group, 0.03, 0.03, apexH - chY, darkSteel, 0, (apexH + chY) / 2, cz, 6);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(1.45, 0.075, 8, 20), goldMetal);
      ring.rotation.x = Math.PI / 2; ring.position.set(0, chY, cz); group.add(ring);
      for (let k = 0; k < 8; k++) {
        const a = (k / 8) * Math.PI * 2;
        const bx = Math.sin(a) * 1.45, bz = cz + Math.cos(a) * 1.45;
        const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 6), goldGlow);
        bulb.position.set(bx, chY + 0.16, bz); group.add(bulb);
      }
    }
    // Grand South Wooden Exit Doors ("KELUAR KE KOTA")!
    makeBox(group, 3.2, 3.6, 0.22, darkTeak, 0, 1.8, D / 2 - 0.12);
    makeBox(group, 0.10, 3.5, 0.26, goldMetal, 0, 1.75, D / 2 - 0.14);
    const exitLbl = makeCanvasPlane(2.4, 0.44, (x, cw, ch) => {
      x.fillStyle = '#382012'; x.fillRect(0, 0, cw, ch);
      x.strokeStyle = '#f0c248'; x.lineWidth = 6; x.strokeRect(4, 4, cw - 8, ch - 8);
      x.fillStyle = '#ffe580'; x.font = 'bold 34px Segoe UI'; x.textAlign = 'center'; x.textBaseline = 'middle';
      x.fillText('PINTU KELUAR (E)', cw / 2, ch / 2);
    }, 360, 72);
    exitLbl.rotation.y = Math.PI; exitLbl.position.set(0, 3.85, D / 2 - 0.22); group.add(exitLbl);

    // Floating Golden Dust Motes drifting peacefully in the Cathedral Light!
    const dustCount = 45;
    const dustPos = new Float32Array(dustCount * 3);
    const dustSeed = [];
    for (let i = 0; i < dustCount; i++) {
      const dx = (Math.random() - 0.5) * 12;
      const dy = 1.0 + Math.random() * 8.5;
      const dz = (Math.random() - 0.5) * 20;
      dustPos[i * 3] = dx; dustPos[i * 3 + 1] = dy; dustPos[i * 3 + 2] = dz;
      dustSeed.push({ dx, dy, dz, ph: Math.random() * 6.28 });
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
    const dustPts = new THREE.Points(dustGeo, new THREE.PointsMaterial({ color: '#ffeaa8', size: 0.10, transparent: true, opacity: 0.65, depthWrite: false }));
    group.add(dustPts);

    // Friendly Pak Pendeta welcoming Dimas beside the Sanctuary!
    const pendetaCard = makeNpcCard('sultan', { armL: [18, 12], armR: [142, 160], eyes: 'happy', mouth: 'smile' }, 1.02);
    pendetaCard.position.set(-2.2, 0.66, -8.8); group.add(pendetaCard);
    const pendetaBubble = makeBubble('Pak Pendeta', 'Shalom Dimas! Selamat datang di Gereja Kasih Sukamaju.');
    pendetaBubble.position.set(-2.2, 3.4, -8.8); group.add(pendetaBubble);

    function getSurfaceY(x, z, maxY = 2.0) {
      let best = 0;
      for (const [x1, z1, x2, z2, sy] of surfaces) {
        if (sy <= maxY && x >= x1 && x <= x2 && z >= z1 && z <= z2 && sy > best) best = sy;
      }
      return best;
    }

    function update(dt, t, playerPos, cameraPos, skyColor, nightFactor) {
      // Gentle candlelight flicker + drifting golden dust motes + live WIB stained-glass brightness!
      for (const f of flames) {
        const sc = 0.88 + Math.sin(t * 11 + f.ph) * 0.16;
        f.mesh.scale.set(1, sc, 1);
      }
      const posAttr = dustGeo.attributes.position;
      for (let i = 0; i < dustCount; i++) {
        const s = dustSeed[i];
        posAttr.setXYZ(i, s.dx + Math.sin(t * 0.4 + s.ph) * 0.35, s.dy + Math.cos(t * 0.3 + s.ph) * 0.25, s.dz);
      }
      posAttr.needsUpdate = true;
      stainedMat.emissiveIntensity = 1.15 - nightFactor * 0.45;
      roseMat.emissiveIntensity = 1.20 - nightFactor * 0.45;
      beamMat.opacity = Math.max(0.04, (1 - nightFactor) * 0.30);
      altarLight.intensity = 3.8 + nightFactor * 1.4;
      amb.intensity = 0.95 - nightFactor * 0.22;

      pendetaCard.lookAt(cameraPos.x, pendetaCard.position.y, cameraPos.z);
      pendetaBubble.visible = Math.hypot(playerPos.x - (-2.2), playerPos.z - (-8.8)) < 6.5;
    }

    return {
      id: 'gereja',
      name: 'Gereja Kasih Sukamaju (Dalam)',
      desc: 'Interior katedral A-Frame megah setinggi 13,4 m dengan rangka atap kayu-putih, 12 baris bangku jemaat, kaca patri & jendela mawar, 4 lampu kristal, organ pipa, grand piano, dan altar marmer bersalib agung.',
      ide: 'Paduan suara sore, latihan organ pipa, suasana damai & toleransi warga Sukamaju.',
      group,
      bounds,
      colliders,
      getSurfaceY,
      maxCamY: 11.5,
      maxJumpY: 2.5,
      bgColor: '#1b1620',
      spawn: { x: 0, z: 11.2, yaw: 0, pitch: 0.04 },
      exitDoor: { x: 0, z: 13.0, radius: 2.2 },
      update,
    };
  }

  const rooms = {
    kos: buildKosBuRatmi(),
    gereja: buildGerejaCathedral(),
  };

  return { rooms };
}
