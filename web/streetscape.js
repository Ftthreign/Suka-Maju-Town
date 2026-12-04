// Kota Sukamaju Super-Detailed Indonesian Streetscape
// Detailed PLN concrete poles (braced cross-arms, ceramic insulators, pole-mounted transformers, fiber coils),
// Halte Angkot shelter, realistic parked matic scooters, domed sorted trash bins, bollards, fire hydrants,
// drainage gutter grates, architectural Gang Kenanga RT 04 archway, street signs, and convex alley mirror.

export function buildStreetscape(THREE, scene, mats = null, town = null) {
  const group = new THREE.Group();
  scene.add(group);

  const gloss = (c, r = 0.3, m = 0.25) =>
    mats ? mats.glossy(c, r, m) : new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: m });
  const matte = (c, k = 'stucco', rx = 1, ry = 1, r = 0.86) =>
    mats ? mats.matte(c, k, rx, ry, r, 0.03) : new THREE.MeshStandardMaterial({ color: c, roughness: r });

  const box = (par, w, h, d, m, x, y, z, rx = 0, ry = 0, rz = 0) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), typeof m === 'string' ? matte(m) : m);
    mesh.position.set(x, y, z);
    if (rx) mesh.rotation.x = rx;
    if (ry) mesh.rotation.y = ry;
    if (rz) mesh.rotation.z = rz;
    mesh.castShadow = true; mesh.receiveShadow = true;
    par.add(mesh); return mesh;
  };
  const addCol = (x, z, w, d, maxY = 99) => { if (town && town.addCol) town.addCol(x, z, w, d, maxY); };
  const cyl = (par, rt, rb, h, m, x, y, z, seg = 8, rx = 0, rz = 0) => {
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), typeof m === 'string' ? matte(m) : m);
    mesh.position.set(x, y, z);
    if (rx) mesh.rotation.x = rx;
    if (rz) mesh.rotation.z = rz;
    mesh.castShadow = true;
    par.add(mesh); return mesh;
  };

  function makeSignPlane(text, bg, fg, w, h, border = '#ffffff') {
    const c = document.createElement('canvas');
    c.width = 512; c.height = Math.max(96, Math.round(512 * h / w));
    const ctx = c.getContext('2d');
    ctx.fillStyle = bg; ctx.fillRect(0, 0, c.width, c.height);
    ctx.strokeStyle = border; ctx.lineWidth = 10; ctx.strokeRect(6, 6, c.width - 12, c.height - 12);
    let fs = c.height * 0.54;
    ctx.font = `900 ${fs}px Segoe UI, Arial, sans-serif`;
    while (ctx.measureText(text).width > c.width * 0.86 && fs > 16) {
      fs -= 2; ctx.font = `900 ${fs}px Segoe UI, Arial, sans-serif`;
    }
    ctx.fillStyle = fg; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(text, c.width / 2, c.height / 2 + 2);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ map: tex, polygonOffset: true, polygonOffsetFactor: -1 })
    );
  }
  function makeDoubleSign(text, bg, fg, w, h, border = '#ffffff') {
    const dg = new THREE.Group();
    const front = makeSignPlane(text, bg, fg, w, h, border);
    front.position.z = 0.025; dg.add(front);
    const back = makeSignPlane(text, bg, fg, w, h, border);
    back.position.z = -0.025; back.rotation.y = Math.PI; dg.add(back);
    box(dg, w, h, 0.04, '#2a3038', 0, 0, 0);
    return dg;
  }

  // ---------------- 1. Detailed PLN Concrete Utility Poles + Transformers + Fiber Coils + Catenary Wires ----------------
  const poleMat = matte('#c4c2ba', 'stone', 1, 4, 0.88);
  const crossArmMat = gloss('#5b616e', 0.42, 0.6);
  const insulMat = gloss('#eef2f6', 0.2, 0.12);
  const darkMetal = gloss('#2d313a', 0.5, 0.55);
  const trafoMat = gloss('#88929e', 0.48, 0.45);
  const yellowWarn = gloss('#ffd23f', 0.35, 0.12);
  const wireMat = new THREE.LineBasicMaterial({ color: '#1e2028', transparent: true, opacity: 0.78 });
  const poleGeo = new THREE.CylinderGeometry(0.105, 0.175, 7.6, 10);
  const collarGeo = new THREE.CylinderGeometry(0.182, 0.188, 0.34, 10);
  const coilGeo = new THREE.TorusGeometry(0.24, 0.025, 6, 14);

  function addPoleLine(points, axis, trafoIndices = new Set()) {
    const wireAnchors = [];
    points.forEach(([x, z], idx) => {
      addCol(x, z, 0.42, 0.42, 99); // solid PLN utility pole!
      const pg = new THREE.Group(); pg.position.set(x, 0, z); group.add(pg);
      const pole = new THREE.Mesh(poleGeo, poleMat);
      pole.position.y = 3.8; pole.castShadow = true; pg.add(pole);

      // Iconic yellow-black reflective safety bands near base of Indonesian PLN poles!
      const bandY = new THREE.Mesh(collarGeo, yellowWarn); bandY.position.y = 1.05; pg.add(bandY);
      const bandB = new THREE.Mesh(collarGeo, darkMetal); bandB.scale.set(0.99, 0.65, 0.99); bandB.position.y = 1.32; pg.add(bandB);

      // Galvanized steel top cross-arm (travers) + diagonal V-braces + 3 ribbed ceramic insulators
      const armW = axis === 'x' ? 0.12 : 1.5;
      const armD = axis === 'x' ? 1.5 : 0.12;
      box(pg, armW, 0.10, armD, crossArmMat, 0, 7.22, 0);
      // Diagonal brace struts under cross-arm
      for (const s of [-0.48, 0.48]) {
        const bx = axis === 'x' ? 0 : s * 0.5;
        const bz = axis === 'x' ? s * 0.5 : 0;
        box(pg, axis === 'x' ? 0.05 : 0.72, 0.05, axis === 'x' ? 0.72 : 0.05, crossArmMat, bx, 6.95, bz, axis === 'x' ? s * 1.1 : 0, 0, axis === 'x' ? 0 : -s * 1.1);
      }
      const anchors = [];
      for (const s of [-0.62, 0.62]) {
        const ix = axis === 'x' ? 0 : s;
        const iz = axis === 'x' ? s : 0;
        cyl(pg, 0.055, 0.065, 0.18, insulMat, ix, 7.36, iz, 8);
        cyl(pg, 0.08, 0.08, 0.04, insulMat, ix, 7.38, iz, 8); // ceramic insulator skirt
        anchors.push(new THREE.Vector3(x + ix, 7.42, z + iz));
      }
      // Lower telecom / WiFi fiber-optic bracket + coiled slack cable loop on alternating poles!
      box(pg, 0.28, 0.08, 0.28, darkMetal, 0, 6.18, 0);
      anchors.push(new THREE.Vector3(x, 6.18, z));
      if (idx % 2 === 1) {
        const coil = new THREE.Mesh(coilGeo, darkMetal);
        coil.position.set(axis === 'x' ? 0.16 : 0, 5.95, axis === 'x' ? 0 : 0.16);
        coil.rotation.y = axis === 'x' ? Math.PI / 2 : 0;
        pg.add(coil);
      }

      // Pole-mounted PLN Trafo Distribusi (distribution transformer with cooling fins & fuse box!)
      if (trafoIndices.has(idx)) {
        const tx = axis === 'x' ? 0 : 0.55;
        const tz = axis === 'x' ? 0.55 : 0;
        box(pg, 0.72, 0.88, 0.58, trafoMat, tx, 5.25, tz);
        // Cooling fins on transformer sides
        for (let f = -0.22; f <= 0.23; f += 0.11) {
          box(pg, 0.78, 0.72, 0.03, crossArmMat, tx, 5.25, tz + f);
        }
        // Ceramic HV bushings on top of transformer
        for (const s of [-0.18, 0, 0.18]) {
          cyl(pg, 0.035, 0.045, 0.26, insulMat, tx + s, 5.82, tz, 6);
        }
        // Lower metal meter/fuse cabinet
        box(pg, 0.42, 0.56, 0.26, trafoMat, tx * 0.55, 2.35, tz * 0.55);
      }
      wireAnchors.push(anchors);
    });

    // Gravity-sagging catenary wires
    for (let i = 0; i < wireAnchors.length - 1; i++) {
      for (let w = 0; w < 3; w++) {
        const a = wireAnchors[i][w], b = wireAnchors[i + 1][w];
        const dist = a.distanceTo(b);
        const sag = Math.min(0.88, dist * 0.022 + (w === 2 ? 0.18 : 0));
        const pts = [];
        const segs = 10;
        for (let k = 0; k <= segs; k++) {
          const u = k / segs;
          const p = new THREE.Vector3().lerpVectors(a, b, u);
          p.y -= Math.sin(u * Math.PI) * sag;
          pts.push(p);
        }
        group.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), wireMat));
      }
    }
  }

  addPoleLine([
    [-88, 6.5], [-64, 6.5], [-34, 6.5], [-10, 6.5],
    [8, 6.5], [22, 6.5], [54, 6.5], [76, 6.5], [100, 6.5], [130, 6.5],
  ], 'x', new Set([2, 6]));

  addPoleLine([
    [6.0, -94], [6.0, -70], [6.0, -44], [6.0, -18],
    [6.0, 9.0], [6.0, 32], [6.0, 58], [6.0, 80], [6.0, 102],
  ], 'z', new Set([1, 5]));

  // ---------------- 2. Halte Angkot Sukamaju (Realistic Covered Bus/Angkot Shelter on Jl. Raya!) ----------------
  function addHalte(x, z, ry = 0) {
    const hg = new THREE.Group(); hg.position.set(x, 0, z); hg.rotation.y = ry; group.add(hg);
    const blueFrame = gloss('#2456a4', 0.3, 0.45);
    const roofSheet = gloss('#d8e2ec', 0.35, 0.35);
    const glassPanel = mats ? mats.glass('#b6dcf0') : gloss('#b6dcf0', 0.12, 0.2);
    const woodBench = matte('#8c5e38', 'wood', 2, 1, 0.82);

    // Concrete platform curb
    box(hg, 5.2, 0.14, 2.2, matte('#d8d2c2', 'paving', 3, 1), 0, 0.07, 0);
    if (town && town.addSurface) {
      town.addSurface(x, z, 5.2, 2.2, 0.14);
      town.addSurface(x + 0.2, z - 0.35, 3.6, 0.56, 0.61); // jumpable Halte bench!
    }
    addCol(x, z - 0.78, 4.5, 0.24, 99); // solid Halte glass back wall!
    addCol(x + 2.95, z + 0.5, 0.26, 0.26, 99); // Halte signpost!
    // 4 tubular steel columns + sloped cantilevered roof + blue fascia
    for (const sx of [-2.2, 2.2]) {
      cyl(hg, 0.06, 0.06, 2.65, blueFrame, sx, 1.4, -0.78, 8);
      cyl(hg, 0.055, 0.055, 2.8, blueFrame, sx, 1.48, 0.65, 8);
    }
    box(hg, 5.3, 0.12, 2.35, roofSheet, 0, 2.86, -0.05, 0.10);
    box(hg, 5.34, 0.38, 0.08, blueFrame, 0, 2.95, 1.08);
    const hSign = makeSignPlane('HALTE ANGKOT SUKAMAJU', '#2456a4', '#ffd23f', 4.6, 0.32, '#ffffff');
    hSign.position.set(0, 2.95, 1.14); hg.add(hSign);
    // Back glass windbreak + route board + wooden bench
    box(hg, 4.3, 1.85, 0.05, glassPanel, 0, 1.45, -0.78);
    box(hg, 1.25, 0.85, 0.07, '#f5f2e8', -1.2, 1.65, -0.74);
    const rtBoard = makeSignPlane('RUTE 04 • PASAR - KAMPUS', '#2f8f5b', '#ffffff', 1.15, 0.36, '#ffd23f');
    rtBoard.position.set(-1.2, 1.82, -0.69); hg.add(rtBoard);
    box(hg, 3.6, 0.10, 0.52, woodBench, 0.2, 0.56, -0.35);
    box(hg, 3.6, 0.34, 0.08, woodBench, 0.2, 0.84, -0.60);
    for (const bx of [-1.2, 0.2, 1.6]) box(hg, 0.08, 0.42, 0.46, darkMetal, bx, 0.32, -0.35);
    // Yellow-blue Halte signpost on the east end
    cyl(hg, 0.04, 0.045, 2.8, darkMetal, 2.95, 1.4, 0.5, 8);
    const pSign = makeDoubleSign('HALTE', '#2456a4', '#ffd23f', 0.72, 0.42);
    pSign.position.set(2.95, 2.55, 0.5); hg.add(pSign);
  }
  addHalte(22.5, -8.8, 0); // Right beside Alun-Alun entrance facing Jl. Raya!

  // ---------------- 3. Detailed Plang Nama Jalan Hijau Khas Indonesia ----------------
  const metalPole = gloss('#5b616e', 0.38, 0.58);
  const plinthMat = matte('#b8b4a8', 'stone', 1, 1, 0.9);
  function addStreetSign(x, z, textA, ryA, textB = null, ryB = 0) {
    addCol(x, z, 0.34, 0.34, 99);
    const sg = new THREE.Group(); sg.position.set(x, 0, z); group.add(sg);
    cyl(sg, 0.14, 0.17, 0.24, plinthMat, 0, 0.12, 0, 8); // concrete footing collar
    cyl(sg, 0.042, 0.05, 3.05, metalPole, 0, 1.54, 0, 8);
    cyl(sg, 0.06, 0.06, 0.08, darkMetal, 0, 3.06, 0, 8); // pole rain cap
    const pA = makeDoubleSign(textA, '#1f7a4c', '#ffffff', 1.48, 0.34);
    pA.position.set(0, 2.76, 0); pA.rotation.y = ryA; sg.add(pA);
    if (textB) {
      const pB = makeDoubleSign(textB, '#1f7a4c', '#ffffff', 1.48, 0.34);
      pB.position.set(0, 2.38, 0); pB.rotation.y = ryB; sg.add(pB);
    }
  }
  addStreetSign(-6.8, -6.8, 'JL. RAYA SUKAMAJU', 0, 'JL. MERDEKA', Math.PI / 2);
  addStreetSign(59.5, -6.8, 'JL. RAYA SUKAMAJU', 0, 'JL. PASAR', Math.PI / 2);
  addStreetSign(59.5, -43.5, 'JL. STASIUN', 0, 'JL. PASAR', Math.PI / 2);
  addStreetSign(-6.8, -76.5, 'JL. KAMPUS', 0, 'JL. MERDEKA', Math.PI / 2);
  addStreetSign(6.5, 65.2, 'JL. SEKOLAH', 0, 'JL. MERDEKA', Math.PI / 2);
  addStreetSign(-55.2, 42.6, 'GANG KENANGA', 0, 'GANG MELATI', Math.PI / 2);
  addStreetSign(-6.8, -43.0, 'JL. MAKAM', 0);
  addStreetSign(-111.5, 4.8, 'JL. DESA BARAT', Math.PI / 2);

  // ---------------- 4. Architectural Gapura "GANG KENANGA • RT 04" ----------------
  const gk = new THREE.Group(); gk.position.set(-7.6, 0, 40); group.add(gk);
  const redGloss = gloss('#d23e34', 0.34, 0.16);
  const whiteMat = matte('#f6f3ea', 'stucco', 1, 2, 0.82);
  const goldTrim = gloss('#ffd23f', 0.24, 0.65);
  const globeLamp = new THREE.MeshStandardMaterial({ color: '#fff6d8', emissive: '#ffcf6a', emissiveIntensity: 0.45, roughness: 0.2 });
  for (const s of [-1, 1]) {
    addCol(-7.6, 40 + s * 2.45, 0.80, 0.80, 99); // solid Gapura Gang Kenanga pillars!
    box(gk, 0.78, 0.42, 0.78, redGloss, 0, 0.21, s * 2.45);  // stepped plinth
    box(gk, 0.64, 0.28, 0.64, whiteMat, 0, 0.56, s * 2.45);
    box(gk, 0.52, 3.15, 0.52, whiteMat, 0, 2.25, s * 2.45);
    box(gk, 0.68, 0.22, 0.68, redGloss, 0, 3.85, s * 2.45);  // capital cornice
    // Decorative warm gate pillar lamp globe
    const gl = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 8), globeLamp);
    gl.position.set(0, 4.16, s * 2.45); gk.add(gl);
  }
  box(gk, 0.48, 0.90, 5.5, redGloss, 0, 3.42, 0);
  box(gk, 0.66, 0.16, 5.7, goldTrim, 0, 3.92, 0);
  // Small decorative tiled roof crest over the Gang Kenanga gate
  box(gk, 0.85, 0.26, 5.6, matte('#b5523b', 'roof', 3, 1, 0.84), 0, 4.10, 0);
  const gkFront = makeSignPlane('GANG KENANGA • RT 04', '#d23e34', '#ffffff', 4.8, 0.72, '#ffd23f');
  gkFront.position.set(0.25, 3.42, 0); gkFront.rotation.y = Math.PI / 2; gk.add(gkFront);
  const gkBack = makeSignPlane('GANG KENANGA • RT 04', '#d23e34', '#ffffff', 4.8, 0.72, '#ffd23f');
  gkBack.position.set(-0.25, 3.42, 0); gkBack.rotation.y = -Math.PI / 2; gk.add(gkBack);

  // ---------------- 5. Parked Matic Scooters are now spawned as live drivable vehicles in vehicles.js! ----------------
  const chromeMat = gloss('#d8dfe8', 0.16, 0.86);

  // ---------------- 6. Detailed Domed Sorted Trash Bin Stations (Organik & Anorganik) ----------------
  const binGreen = gloss('#2a8a56', 0.32, 0.12);
  const binYellow = gloss('#f0b636', 0.32, 0.12);
  const binLidG = gloss('#1d633d', 0.3, 0.12);
  const binLidY = gloss('#c48e1a', 0.3, 0.12);
  const domeLidGeo = new THREE.SphereGeometry(0.20, 10, 7, 0, Math.PI * 2, 0, Math.PI / 2);

  function addTrashBins(x, z, ry = 0) {
    const rot = Math.abs(Math.sin(ry)) > 0.5;
    addCol(x, z, rot ? 0.52 : 1.08, rot ? 1.08 : 0.52, 0.92);
    const tg = new THREE.Group(); tg.position.set(x, 0, z); tg.rotation.y = ry; group.add(tg);
    box(tg, 1.05, 0.06, 0.44, plinthMat, 0, 0.03, 0);
    for (const s of [-0.46, 0.46]) cyl(tg, 0.028, 0.03, 0.86, metalPole, s, 0.44, 0, 6);
    box(tg, 0.96, 0.045, 0.05, metalPole, 0, 0.72, 0);
    for (const [bx, bodyM, lidM] of [[-0.22, binGreen, binLidG], [0.22, binYellow, binLidY]]) {
      cyl(tg, 0.20, 0.16, 0.54, bodyM, bx, 0.44, 0, 12);
      const dm = new THREE.Mesh(domeLidGeo, lidM);
      dm.position.set(bx, 0.71, 0); dm.castShadow = true; tg.add(dm);
      box(tg, 0.18, 0.11, 0.04, darkMetal, bx, 0.78, 0.18); // swing-flap trash slot!
    }
  }
  addTrashBins(30.5, -13.5, 0);
  addTrashBins(42.5, 65.5, 0);
  addTrashBins(-22.5, -17.5, 0);
  addTrashBins(44.5, 8.2, Math.PI);
  addTrashBins(-7.8, -98.8, 0);

  // ---------------- 7. Sidewalk Steel Bollards, Fire Hydrants, & Storm-Drain Grates ----------------
  const bollardGeo = new THREE.CylinderGeometry(0.065, 0.075, 0.72, 8);
  const bollardCapGeo = new THREE.SphereGeometry(0.066, 8, 6);
  const bollardSpots = [
    // Protect central (0,0) intersection corners & Alun-Alun entrance!
    [-6.6, -7.8], [-7.8, -6.6], [6.6, -7.8], [7.8, -6.6],
    [-6.6, 7.8], [-7.8, 6.6], [6.6, 7.8], [7.8, 6.6],
    [33.4, -6.2], [38.6, -6.2],
  ];
  for (const [bx, bz] of bollardSpots) {
    addCol(bx, bz, 0.22, 0.22, 0.82);
    const bm = new THREE.Mesh(bollardGeo, darkMetal);
    bm.position.set(bx, 0.44, bz); bm.castShadow = true; group.add(bm);
    const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.072, 0.12, 8), yellowWarn);
    ring.position.set(bx, 0.64, bz); group.add(ring);
    const cap = new THREE.Mesh(bollardCapGeo, darkMetal);
    cap.position.set(bx, 0.80, bz); group.add(cap);
  }

  // Classic Red Cast-Iron Fire Hydrants
  function addHydrant(x, z) {
    addCol(x, z, 0.34, 0.34, 0.82);
    const hg = new THREE.Group(); hg.position.set(x, 0.16, z); group.add(hg);
    cyl(hg, 0.13, 0.16, 0.12, redGloss, 0, 0.06, 0, 8);
    cyl(hg, 0.11, 0.12, 0.48, redGloss, 0, 0.34, 0, 10);
    cyl(hg, 0.14, 0.14, 0.08, redGloss, 0, 0.58, 0, 10);
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), redGloss);
    cap.position.y = 0.62; hg.add(cap);
    cyl(hg, 0.045, 0.045, 0.34, chromeMat, 0, 0.42, 0, 6, 0, Math.PI / 2); // side nozzle caps
  }
  addHydrant(-15.5, -6.4);
  addHydrant(30.2, 6.4);

  // Metallic Storm-Drain Gutter Grates (Grill Selokan) along Jl. Raya & Jl. Merdeka curbs!
  const grateMat = (() => {
    const c = document.createElement('canvas'); c.width = 64; c.height = 64;
    const x = c.getContext('2d'); x.fillStyle = '#181a1f'; x.fillRect(0, 0, 64, 64);
    x.fillStyle = '#5c626d';
    for (let i = 0; i < 64; i += 10) x.fillRect(0, i, 64, 4);
    x.strokeStyle = '#6c727e'; x.lineWidth = 6; x.strokeRect(3, 3, 58, 58);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    return new THREE.MeshStandardMaterial({ map: t, roughness: 0.5, metalness: 0.65 });
  })();
  const grateGeo = new THREE.PlaneGeometry(0.85, 0.48); grateGeo.rotateX(-Math.PI / 2);
  for (let gx = -76; gx <= 116; gx += 24) {
    if (Math.abs(gx) < 12 || Math.abs(gx - 65) < 10) continue;
    for (const gz of [-5.2, 5.2]) {
      const gm = new THREE.Mesh(grateGeo, grateMat);
      gm.position.set(gx, 0.084, gz); group.add(gm);
    }
  }

  // ---------------- 8. Rambu Lalu Lintas & Cermin Cembung Tikungan ----------------
  function addTrafficSign(x, z, ry, label) {
    addCol(x, z, 0.32, 0.32, 99);
    const rg = new THREE.Group(); rg.position.set(x, 0, z); rg.rotation.y = ry; group.add(rg);
    cyl(rg, 0.12, 0.15, 0.20, plinthMat, 0, 0.10, 0, 8);
    cyl(rg, 0.038, 0.044, 2.55, metalPole, 0, 1.28, 0, 8);
    const dm = makeSignPlane(label, '#ffd23f', '#1a1420', 0.64, 0.64, '#1a1420');
    dm.position.set(0, 2.55, 0.05); dm.rotation.z = Math.PI / 4; rg.add(dm);
    const back = box(rg, 0.64, 0.64, 0.03, metalPole, 0, 2.55, 0.02, 0, 0, Math.PI / 4);
    back.castShadow = true;
  }
  addTrafficSign(6.6, -7.2, Math.PI, 'HATI-HATI');
  addTrafficSign(26.5, 65.8, Math.PI / 2, 'SEKOLAH');

  // Placed on SW corner (-60.6, 42.8) facing NE (Math.PI * 0.75) diagonally across Gang Kenanga x Gang Melati!
  const mir = new THREE.Group(); mir.position.set(-60.6, 0, 42.8); mir.rotation.y = Math.PI * 0.75; group.add(mir);
  addCol(-60.6, 42.8, 0.32, 0.32, 99);
  cyl(mir, 0.12, 0.15, 0.2, plinthMat, 0, 0.1, 0, 8);
  cyl(mir, 0.042, 0.048, 2.75, metalPole, 0, 1.38, 0, 8);
  const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.11, 18), gloss('#ff7f11', 0.28, 0.16));
  rim.rotation.x = Math.PI / 2; rim.position.set(0, 2.72, 0); mir.add(rim);
  // Protective top sun-hood visor over the convex mirror!
  const hood = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.44, 0.22, 16, 1, true, -Math.PI * 0.35, Math.PI * 0.7), gloss('#ff7f11', 0.3, 0.16));
  hood.rotation.z = Math.PI / 2; hood.rotation.y = Math.PI / 2; hood.position.set(0, 2.72, 0.10); mir.add(hood);
  const face = new THREE.Mesh(new THREE.SphereGeometry(0.37, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.45), gloss('#e2eef8', 0.05, 0.94));
  face.rotation.x = Math.PI / 2; face.position.set(0, 2.72, 0.04); mir.add(face);

  // Skip shadow-map pass on tiny hardware details (< 0.7m) for high FPS while keeping crisp shadows on poles, Halte, bikes, & gapura!
  group.traverse(obj => {
    if (!obj.isMesh || !obj.castShadow || !obj.geometry) return;
    if (!obj.geometry.boundingBox) obj.geometry.computeBoundingBox();
    const sz = new THREE.Vector3();
    obj.geometry.boundingBox.getSize(sz);
    sz.multiply(obj.scale);
    const maxDim = Math.max(sz.x, sz.y, sz.z);
    const minDim = Math.min(sz.x, sz.y, sz.z);
    if (maxDim < 0.7 || (minDim < 0.12 && maxDim < 2.0)) obj.castShadow = false;
  });

  return { group };
}
