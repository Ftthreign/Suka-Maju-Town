// Kota Sukamaju Super-Detailed Natural Vegetation & Sawah
// Realistic ringed coconut palms with multi-leaflet fronds, bumpy organic foliage bushes with multi-petal flowers,
// 2,600+ InstancedMesh 3D rice stalks + bird-scarer flags in Sawah, mossy river rocks, feathery reeds, & grass tufts.

export function buildNature(THREE, scene, town, mats = null) {
  const group = new THREE.Group();
  scene.add(group);

  const matte = (col, kind = 'foliage', rx = 2, ry = 2, rough = 0.88) =>
    mats ? mats.matte(col, kind, rx, ry, rough, 0.02) : new THREE.MeshStandardMaterial({ color: col, roughness: rough });

  const barkPalm = matte('#8c6d4c', 'wood', 1, 2, 0.92);
  const ringMat = matte('#6d5238', 'wood', 1, 1, 0.95);
  const frondMat = matte('#4d8e38', 'foliage', 2, 1, 0.82);
  const frondLight = matte('#65a646', 'foliage', 2, 1, 0.82);
  const frondSpine = matte('#749440', 'wood', 1, 1, 0.86);
  const cocoGreen = new THREE.MeshStandardMaterial({ color: '#5b8a32', roughness: 0.55, metalness: 0.04 });
  const cocoBrown = matte('#5e4326', 'wood', 1, 1, 0.82);

  const bushMats = [
    matte('#478634', 'foliage', 2, 2, 0.9),
    matte('#5b9d42', 'foliage', 2, 2, 0.88),
    matte('#3b732c', 'foliage', 2, 2, 0.92),
  ];
  const soilMat = matte('#5c4632', 'dirt', 1, 1, 0.96);
  const flowerCols = ['#ff5e88', '#ffd23f', '#ff9638', '#fff5eb', '#dc5498'];
  const flowerMats = flowerCols.map(c => new THREE.MeshStandardMaterial({ color: c, roughness: 0.65, metalness: 0.02 }));
  const rockMats = [
    matte('#8e8c82', 'stone', 1, 1, 0.88),
    matte('#75766c', 'stone', 1, 1, 0.90),
    matte('#6c785c', 'stone', 1, 1, 0.92), // mossy riverbank boulder!
  ];
  const reedMatA = matte('#669640', 'foliage', 1, 2, 0.88);
  const reedMatB = matte('#84a64a', 'foliage', 1, 2, 0.88);
  const plumeMat = new THREE.MeshStandardMaterial({ color: '#dfd6be', roughness: 0.95 });

  // Helper: Organic bumpy foliage cluster geometry (replaces smooth plastic spheres!)
  function makeOrganicGeo(radius = 1, detail = 1, amp = 0.16) {
    const g = new THREE.IcosahedronGeometry(radius, detail);
    const pos = g.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
      const n = Math.sin(x * 4.3 + y * 3.1) * Math.cos(z * 4.7 - x * 2.3) * amp
              + Math.sin(y * 7.1 + z * 5.9) * (amp * 0.4);
      const s = 1 + n;
      pos.setXYZ(i, x * s, y * s, z * s);
    }
    g.computeVertexNormals();
    return g;
  }

  // Helper: Realistic arched palm frond geometry with serrated leaflet blades (baked ONCE, shared across all palms!)
  function makePalmFrondGeo() {
    const positions = [];
    const normals = [];
    const uvs = [];
    const addTri = (a, b, c) => {
      const abx = b[0] - a[0], aby = b[1] - a[1], abz = b[2] - a[2];
      const acx = c[0] - a[0], acy = c[1] - a[1], acz = c[2] - a[2];
      let nx = aby * acz - abz * acy;
      let ny = abz * acx - abx * acz;
      let nz = abx * acy - aby * acx;
      const len = Math.hypot(nx, ny, nz) || 1;
      nx /= len; ny /= len; nz /= len;
      positions.push(...a, ...b, ...c);
      normals.push(nx, ny, nz, nx, ny, nz, nx, ny, nz);
      uvs.push(0, 0, 1, 0, 0.5, 1);
    };
    // Central arching curve along +Z (0 to 3.15m) with 10 pairs of drooping serrated leaflets!
    const archY = z => 0.52 * Math.sin(z * 0.88) - 0.16 * z * z;
    const steps = 11;
    for (let i = 0; i < steps; i++) {
      const z0 = 0.25 + (i / steps) * 2.85;
      const z1 = 0.25 + ((i + 1) / steps) * 2.85;
      const zm = (z0 + z1) * 0.5;
      const y0 = archY(z0), y1 = archY(z1);
      const env = Math.sin(((i + 0.5) / steps) * Math.PI); // tapers at base & tip
      const span = 0.22 + env * 0.62;
      const droop = 0.22 + env * 0.24;
      // Left & right drooping serrated leaflets (double-sided by adding both faces cleanly)
      for (const s of [-1, 1]) {
        const tip = [s * span, (y0 + y1) * 0.5 - droop, zm + 0.18];
        const r0 = [0, y0, z0];
        const r1 = [0, y1, z1];
        if (s > 0) { addTri(r0, r1, tip); addTri(r0, tip, r1); }
        else { addTri(r0, tip, r1); addTri(r0, r1, tip); }
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    return g;
  }

  // Shared geometries
  const segGeo = new THREE.CylinderGeometry(0.145, 0.185, 1.18, 8);
  const ringGeo = new THREE.TorusGeometry(0.165, 0.024, 5, 10); ringGeo.rotateX(Math.PI / 2);
  const rootGeo = new THREE.CylinderGeometry(0.24, 0.36, 0.52, 9);
  const cocoGeo = new THREE.SphereGeometry(0.155, 8, 6);
  const frondGeo = makePalmFrondGeo();
  const stemGeo = new THREE.BoxGeometry(0.055, 0.05, 1.85);
  const bushGeo = makeOrganicGeo(1, 1, 0.18);
  const rockGeo = makeOrganicGeo(1, 1, 0.22);
  const flowerPetalGeo = new THREE.OctahedronGeometry(0.085, 0);
  const reedGeo = new THREE.ConeGeometry(0.045, 1.25, 4);
  const plumeGeo = new THREE.ConeGeometry(0.055, 0.28, 5);

  const palmCrowns = [];
  const reedClumps = [];

  // ---------------- 1. Super-Detailed Pohon Kelapa (Ringed Curved Trunk + Serrated Fronds + Coconuts) ----------------
  function addPalm(x, z, scale = 1.0, leanAngle = 0) {
    if (town && town.addCol) town.addCol(x, z, 0.54 * scale, 0.54 * scale, 99);
    const pg = new THREE.Group();
    pg.position.set(x, 0, z);
    pg.rotation.y = leanAngle;
    group.add(pg);

    // Flared fibrous root collar
    const rootBase = new THREE.Mesh(rootGeo, ringMat);
    rootBase.scale.setScalar(scale);
    rootBase.position.y = 0.24 * scale;
    rootBase.castShadow = true;
    pg.add(rootBase);

    // 6 gently curving ringed trunk segments
    let cx = 0, cy = 0.15 * scale;
    const tilts = [0.05, 0.11, 0.15, 0.16, 0.11, 0.05];
    for (let i = 0; i < 6; i++) {
      const t = tilts[i];
      const shrink = 1 - i * 0.095;
      const seg = new THREE.Mesh(segGeo, barkPalm);
      seg.scale.set(shrink * scale, scale, shrink * scale);
      seg.position.set(cx + Math.sin(t) * 0.56 * scale, cy + Math.cos(t) * 0.56 * scale, 0);
      seg.rotation.z = -t;
      seg.castShadow = true;
      pg.add(seg);

      // Raised annular leaf-scar ring between trunk segments
      if (i > 0) {
        const rg = new THREE.Mesh(ringGeo, ringMat);
        rg.scale.setScalar(shrink * scale * 1.04);
        rg.position.set(cx, cy, 0);
        rg.rotation.z = -t;
        pg.add(rg);
      }
      cx += Math.sin(t) * 1.06 * scale;
      cy += Math.cos(t) * 1.06 * scale;
    }

    // Crownshaft + cluster of 5 green/brown coconuts + 9 realistic arched serrated fronds!
    const crown = new THREE.Group();
    crown.position.set(cx, cy, 0);
    pg.add(crown);
    palmCrowns.push({ g: crown, ph: x * 0.13 + z * 0.17 });

    for (let k = 0; k < 5; k++) {
      const a = k * 1.26;
      const co = new THREE.Mesh(cocoGeo, k % 2 === 0 ? cocoGreen : cocoBrown);
      co.scale.set(scale * 0.92, scale * 1.15, scale * 0.92);
      co.position.set(Math.cos(a) * 0.24 * scale, (-0.16 - (k % 2) * 0.1) * scale, Math.sin(a) * 0.24 * scale);
      crown.add(co);
    }

    for (let f = 0; f < 9; f++) {
      const fg = new THREE.Group();
      const upper = f >= 5;
      fg.rotation.y = (f / 9) * Math.PI * 2 + (upper ? 0.35 : 0);
      fg.rotation.x = upper ? -0.34 : 0.04; // 2 natural tiers: lower spreading fronds + upper rising fronds!
      const mat = upper ? frondLight : frondMat;
      const fr = new THREE.Mesh(frondGeo, mat);
      fr.scale.setScalar(scale * (upper ? 0.86 : 1.04));
      fr.castShadow = !upper;
      fg.add(fr);
      crown.add(fg);
    }
  }

  const palmSpots = [
    [-90.2, -32, 1.05, 0.4], [-90.5, 22, 1.12, 1.8], [-90.0, 56, 1.0, 2.7],
    [-109.2, -26, 1.08, 3.6], [-109.0, 28, 1.15, 0.9], [-109.5, 68, 1.02, 4.4],
    [-109.2, -88, 1.1, 2.1],
    [-122, 11, 1.15, 1.2], [-156, 11, 1.08, 3.1], [-174, 34, 1.18, 0.5],
    [-174, 62, 1.1, 2.4], [-134, 74, 1.05, 4.0],
    [10, -48, 1.02, 1.5], [60, -68, 0.98, 3.8],
    [97, 82, 1.1, 0.8], [97, 102, 1.05, 2.9], [48, 104, 1.02, 4.8],
    [136.5, 42, 1.08, 1.9], [108, -72, 1.05, 3.4], [161, -34, 1.12, 0.3],
    [150, 22, 1.08, 2.6],
  ];
  for (const [x, z, sc, ang] of palmSpots) addPalm(x, z, sc, ang);

  // ---------------- 2. Organic Multi-Cluster Bushes & Tropical Blooms ----------------
  const soilRingGeo = new THREE.CylinderGeometry(0.68, 0.76, 0.06, 9);
  function addBush(x, z, s = 1.0, withFlowers = false, seed = 0) {
    if (town && town.addCol) town.addCol(x, z, 0.86 * s, 0.86 * s, 0.78 * s);
    const bg = new THREE.Group();
    bg.position.set(x, 0, z);
    bg.rotation.y = seed * 1.1;
    group.add(bg);
    const matA = bushMats[seed % bushMats.length];
    const matB = bushMats[(seed + 1) % bushMats.length];
    const matC = bushMats[(seed + 2) % bushMats.length];

    const mulch = new THREE.Mesh(soilRingGeo, soilMat);
    mulch.scale.setScalar(s); mulch.position.y = 0.03; bg.add(mulch);

    const puffs = [
      [0, 0.46, 0, 0.66, 0.52, 0.64, matA],
      [0.44, 0.34, 0.20, 0.48, 0.38, 0.46, matB],
      [-0.42, 0.36, -0.18, 0.50, 0.40, 0.48, matC],
      [0.14, 0.62, -0.22, 0.42, 0.36, 0.42, matB],
      [-0.18, 0.32, 0.36, 0.40, 0.34, 0.40, matA],
    ];
    for (let idx = 0; idx < puffs.length; idx++) {
      const [px, py, pz, sx, sy, sz, m] = puffs[idx];
      const b = new THREE.Mesh(bushGeo, m);
      b.position.set(px * s, py * s, pz * s);
      b.scale.set(sx * s, sy * s, sz * s);
      b.rotation.set(idx * 0.6, seed + idx * 1.3, idx * 0.4);
      b.castShadow = idx === 0; b.receiveShadow = true;
      bg.add(b);
    }
    if (withFlowers) {
      const fm = flowerMats[seed % flowerMats.length];
      for (let k = 0; k < 7; k++) {
        const a = k * 0.92 + seed;
        const r = (0.34 + (k % 3) * 0.14) * s;
        const fl = new THREE.Mesh(flowerPetalGeo, fm);
        fl.position.set(Math.cos(a) * r, (0.58 + (k % 3) * 0.14) * s, Math.sin(a) * r);
        fl.rotation.set(k, a, k * 0.5);
        bg.add(fl);
      }
    }
  }

  const bushSpots = [
    [31.0, -12.6, 1.05, true], [41.0, -12.6, 1.05, true],
    [18.8, -13.6, 1.1, false], [49.2, -13.6, 1.1, false],
    [18.8, -42.4, 1.15, true], [49.2, -42.4, 1.15, true],
    [-40.5, -19.5, 1.0, true], [-19.5, -19.5, 1.0, true],
    [-41.2, -37.5, 1.15, false], [-18.8, -37.5, 1.15, false],
    [-86.2, -14.5, 1.0, true], [-55.2, -14.5, 1.0, true],
    [-86.2, -28.5, 1.1, false], [-55.2, -28.5, 1.1, false],
    [-10.2, -98.8, 1.1, true], [-18.5, -98.8, 1.0, false], [-25.5, -98.8, 1.1, true],
    [15.5, -98.8, 1.0, true], [23.5, -98.8, 1.1, false],
    [7.2, -8.2, 0.85, true],
    [-18.8, -8.2, 0.85, true], [-7.0, -8.2, 0.85, false],
    [8.6, 9.2, 0.85, true], [17.4, 9.2, 0.85, false],
    [-29.6, 9.2, 0.9, true], [-14.6, 9.2, 0.9, false],
    [23.2, 9.2, 1.05, true], [48.8, 9.2, 1.05, true],
    [8.0, 26.8, 1.0, true], [8.0, 56.8, 1.0, true],
    [25.5, 64.2, 1.0, true], [58.8, 64.2, 1.0, true],
    [25.5, 29.0, 1.1, false], [58.8, 29.0, 1.1, false],
    [-43.2, 44.6, 0.9, true], [-28.8, 44.6, 0.9, true],
    [-26.6, 35.2, 0.8, true], [-13.4, 35.2, 0.8, false],
    [-79.0, 45.0, 0.85, false], [-69.0, 45.0, 0.85, false],
    [-66.4, 35.4, 0.75, false],
    [-84.5, -73.0, 1.25, false], [-71.5, -73.5, 1.2, false],
    [-150.2, -50.2, 1.0, false], [-141.8, -50.2, 1.0, false],
    [122.2, -36.5, 1.0, true], [122.2, -63.5, 1.0, true],
    [136.2, 10.5, 1.0, false], [136.2, 36.5, 1.0, false],
  ];
  bushSpots.forEach(([x, z, s, fl], i) => addBush(x, z, s, fl, i));

  // ---------------- 3. Super-Detailed Sawah 3D Rice Stalks (InstancedMesh = 2 Draw Calls!) + Bird-Scarer Flags ----------------
  // Sawah footprint in town.js: center (-146, 42), w = 48 (-170..-122), d = 56 (14..70), 8 rows x 2 columns!
  function makeRiceTuftGeo() {
    // Crossed multi-blade 3D rice clump (6 graceful arching stalks per tuft!)
    const pos = [], norm = [];
    const addBlade = (ang, lean, h, w) => {
      const c = Math.cos(ang), s = Math.sin(ang);
      const px = -s * w, pz = c * w;
      const tipX = c * lean, tipZ = s * lean;
      const p0 = [-px, 0, -pz], p1 = [px, 0, pz], p2 = [tipX, h, tipZ];
      pos.push(...p0, ...p1, ...p2, ...p0, ...p2, ...p1);
      norm.push(0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0);
    };
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * Math.PI * 2 + (k % 2) * 0.2;
      addBlade(a, 0.16 + (k % 2) * 0.08, 0.56 + (k % 3) * 0.10, 0.065);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(norm, 3));
    return g;
  }

  const riceGeo = makeRiceTuftGeo();
  const riceLushMat = new THREE.MeshStandardMaterial({ color: '#6cb83e', roughness: 0.85, metalness: 0.02 });
  const riceGoldMat = new THREE.MeshStandardMaterial({ color: '#9cc44a', roughness: 0.86, metalness: 0.02 });

  const lushMats = [];
  const goldMats = [];
  const dummy = new THREE.Object3D();
  const sawahX = -146, sawahZ = 42, sawahW = 48, sawahD = 56;
  const plotD = sawahD / 8;

  for (let row = 0; row < 8; row++) {
    const zCenter = sawahZ - sawahD / 2 + (row + 0.5) * plotD;
    for (let col = 0; col < 2; col++) {
      const sx = col === 0 ? -1 : 1;
      const xCenter = sawahX + sx * (sawahW / 4);
      const isGold = (row + col) % 2 === 1;
      // Leave crisp margins for the raised mud bunds (pematang) and Gubuk Sawah (-132, 34) & Scarecrow (-136, 50)
      for (let rx = -10.0; rx <= 10.0; rx += 1.45) {
        for (let rz = -2.3; rz <= 2.3; rz += 1.15) {
          const wx = xCenter + rx + Math.sin(rx * 3.1 + rz * 2.7) * 0.25;
          const wz = zCenter + rz + Math.cos(rx * 2.3 - rz * 3.7) * 0.22;
          // Skip Gubuk Sawah footprint (-132 ± 2.8, 34 ± 2.3)
          if (Math.abs(wx + 132) < 3.0 && Math.abs(wz - 34) < 2.5) continue;
          dummy.position.set(wx, 0.14, wz);
          dummy.rotation.set(0, (rx * 1.7 + rz * 2.3), 0);
          const sc = 0.85 + Math.abs(Math.sin(wx * 1.9 + wz * 1.3)) * 0.35;
          dummy.scale.set(sc, sc * (isGold ? 1.08 : 0.96), sc);
          dummy.updateMatrix();
          (isGold ? goldMats : lushMats).push(dummy.matrix.clone());
        }
      }
    }
  }

  const lushInst = new THREE.InstancedMesh(riceGeo, riceLushMat, lushMats.length);
  lushMats.forEach((m, i) => lushInst.setMatrixAt(i, m));
  lushInst.instanceMatrix.needsUpdate = true;
  lushInst.receiveShadow = true;
  group.add(lushInst);

  const goldInst = new THREE.InstancedMesh(riceGeo, riceGoldMat, goldMats.length);
  goldMats.forEach((m, i) => goldInst.setMatrixAt(i, m));
  goldInst.instanceMatrix.needsUpdate = true;
  goldInst.receiveShadow = true;
  group.add(goldInst);

  // Iconic Indonesian Sawah Bird-Scarer Lines (Tali & bendera plastik pengusir burung pipit!)
  const stakeGeo = new THREE.CylinderGeometry(0.035, 0.045, 1.55, 5);
  const stakeMat = matte('#8c6b42', 'wood', 1, 1, 0.92);
  const lineMat = new THREE.LineBasicMaterial({ color: '#dcd6c4', transparent: true, opacity: 0.72 });
  const flagCols = ['#e84a42', '#ffd23f', '#ffffff', '#3d8fd1'];
  const flagMats = flagCols.map(c => new THREE.MeshStandardMaterial({ color: c, roughness: 0.5, side: THREE.DoubleSide }));
  const flagGeo = new THREE.PlaneGeometry(0.22, 0.34);

  const scarerLines = [
    [[-166, 20], [-136, 26]],
    [[-164, 46], [-134, 52]],
    [[-158, 62], [-128, 58]],
  ];
  for (let li = 0; li < scarerLines.length; li++) {
    const [[x1, z1], [x2, z2]] = scarerLines[li];
    for (const [sx, sz] of [[x1, z1], [x2, z2]]) {
      const st = new THREE.Mesh(stakeGeo, stakeMat);
      st.position.set(sx, 0.78, sz); st.castShadow = true; group.add(st);
    }
    const pts = [];
    const segs = 12;
    for (let k = 0; k <= segs; k++) {
      const u = k / segs;
      const lx = x1 + (x2 - x1) * u;
      const lz = z1 + (z2 - z1) * u;
      const ly = 1.48 - Math.sin(u * Math.PI) * 0.28;
      pts.push(new THREE.Vector3(lx, ly, lz));
      if (k > 0 && k < segs && k % 2 === 0) {
        const fl = new THREE.Mesh(flagGeo, flagMats[(li + k) % flagMats.length]);
        fl.position.set(lx, ly - 0.16, lz);
        fl.rotation.y = Math.atan2(z2 - z1, x2 - x1) + (k % 4 === 0 ? 0.3 : -0.3);
        fl.rotation.z = 0.15;
        group.add(fl);
      }
    }
    group.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), lineMat));
  }

  // ---------------- 4. Kali Sukamaju Mossy River Boulders & Feathery Reeds (Alang-alang) ----------------
  function addRockCluster(x, z, seed) {
    const count = 2 + (seed % 3);
    for (let k = 0; k < count; k++) {
      const m = new THREE.Mesh(rockGeo, rockMats[(seed + k) % rockMats.length]);
      const rx = 0.36 + ((seed + k * 7) % 5) * 0.13;
      const ry = 0.22 + ((seed + k * 3) % 4) * 0.08;
      const rz = 0.34 + ((seed + k * 5) % 5) * 0.12;
      m.scale.set(rx, ry, rz);
      m.position.set(x + (k - 0.7) * 0.48, -0.34 + ry * 0.48, z + ((k % 2) ? 0.42 : -0.36));
      m.rotation.set(seed * 0.3, seed + k * 1.4, k * 0.25);
      m.receiveShadow = true;
      group.add(m);
    }
  }

  function addReedClump(x, z, seed) {
    const rg = new THREE.Group();
    rg.position.set(x, 0.02, z);
    group.add(rg);
    reedClumps.push({ g: rg, ph: seed * 0.9 });
    for (let k = 0; k < 7; k++) {
      const a = k * 0.92 + seed;
      const r = new THREE.Mesh(reedGeo, k % 2 === 0 ? reedMatA : reedMatB);
      const h = 0.75 + ((seed + k) % 4) * 0.24;
      r.scale.set(1, h, 1);
      const rx = Math.cos(a) * 0.28, rz = Math.sin(a) * 0.28;
      r.position.set(rx, h * 0.56, rz);
      r.rotation.z = (k - 3) * 0.09;
      r.rotation.x = Math.sin(a) * 0.09;
      rg.add(r);
      if (k % 2 === 0) {
        const pl = new THREE.Mesh(plumeGeo, plumeMat);
        pl.position.set(rx - Math.sin(r.rotation.z) * h * 0.62, h * 1.15, rz + Math.sin(r.rotation.x) * h * 0.62);
        rg.add(pl);
      }
    }
  }

  for (let z = -150; z <= 145; z += 13) {
    if (Math.abs(z) < 10 || Math.abs(z + 46) < 7) continue;
    const i = Math.abs(Math.round(z));
    const side = (i % 2 === 0) ? -1 : 1;
    addRockCluster(-100 + side * 6.0, z, i);
    addReedClump(-100 - side * 8.1, z + 3, i + 3);
    if (i % 3 === 0) addReedClump(-100 + side * 8.2, z - 4, i + 7);
  }
  for (let z = 16; z <= 68; z += 8.5) addReedClump(-120.0, z, Math.round(z));

  function update(dt, t, windStrength = 1.0) {
    const amp = 0.045 * windStrength;
    for (const p of palmCrowns) {
      p.g.rotation.z = Math.sin(t * 1.45 + p.ph) * amp + Math.sin(t * 2.9 + p.ph) * (amp * 0.35);
      p.g.rotation.x = Math.cos(t * 1.15 + p.ph) * (amp * 0.7);
    }
    const rAmp = 0.07 * windStrength;
    for (const r of reedClumps) {
      r.g.rotation.z = Math.sin(t * 2.1 + r.ph) * rAmp;
    }
  }

  return { group, update };
}
