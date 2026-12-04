// Kota Sukamaju Vehicle Models & Differentiated Driving Physics Engine
// - Ultra-detailed sculpted Indonesian Matic Scooter (Vario/NMAX style), MPV, Pickup L300, & Angkot 04
// - Real differentiated physics:
//   * Motor: single-track lean-inward cornering (±26°), turning front fork/handlebar, brake nose-dive, narrow alley agility
//   * Mobil / Pickup: 4-wheel Ackermann front wheel steer, outward body roll, Spacebar Handbrake Drift + tire smoke!
//   * Angkot: high-CG soft-suspension body roll + springy suspension bounce, wider turning radius

export function createVehicleKit(THREE, mats = null) {
  const MC = new Map();
  const matOf = (c, rough = 0.26, metal = 0.26) => {
    const key = `${c}|${rough}|${metal}`;
    if (!MC.has(key)) {
      if (mats && (c === '#bfe6f5' || c === '#9fd0e8' || c === '#8cc8ee' || c === '#26354d')) {
        MC.set(key, mats.glass(c));
      } else if (mats) {
        MC.set(key, mats.glossy(c, rough, metal));
      } else {
        MC.set(key, new THREE.MeshStandardMaterial({ color: c, roughness: rough, metalness: metal }));
      }
    }
    return MC.get(key);
  };

  const rubberMat = new THREE.MeshStandardMaterial({ color: '#1b1c21', roughness: 0.88, metalness: 0.04 });
  const rimMat = matOf('#d4dae3', 0.18, 0.84);
  const chromeMat = matOf('#e4eaf2', 0.12, 0.92);
  const trimMat = new THREE.MeshStandardMaterial({ color: '#24272f', roughness: 0.62, metalness: 0.16 });
  const matteBlack = new THREE.MeshStandardMaterial({ color: '#1c1e24', roughness: 0.82, metalness: 0.08 });
  const seatMat = new THREE.MeshStandardMaterial({ color: '#26232c', roughness: 0.78 });
  const glassDark = mats ? mats.glass('#24364e') : new THREE.MeshStandardMaterial({ color: '#24364e', roughness: 0.1, metalness: 0.25 });
  const windScreenMat = new THREE.MeshStandardMaterial({ color: '#182436', roughness: 0.12, metalness: 0.25, transparent: true, opacity: 0.72 });
  const woodCrateMat = mats ? mats.matte('#c2945c', 'wood', 1, 1, 0.85) : new THREE.MeshStandardMaterial({ color: '#c2945c', roughness: 0.85 });
  const gallonMat = matOf('#56b8e8', 0.16, 0.1);
  const redCaliperMat = matOf('#e0342c', 0.25, 0.35);
  const drlMat = new THREE.MeshBasicMaterial({ color: '#eefaff' });
  const dashMat = new THREE.MeshBasicMaterial({ color: '#42e8ff' });
  const blinkerMat = new THREE.MeshStandardMaterial({ color: '#ff9624', roughness: 0.22, metalness: 0.12 });
  // Soft Fresnel-edge Volumetric Headlight Beam Shader (apex at (0,0,0), extends along +Z, zero hard edges!)
  function makeBeamShaderMat() {
    return new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      uniforms: {
        uColor: { value: new THREE.Color('#fff2c4') },
        uOpacity: { value: 0.0 },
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
          float edge = pow(abs(dot(normalize(vNormalV), normalize(vViewDir))), 1.85);
          // vUv.y = 1 at headlamp apex -> fades out smoothly toward vUv.y = 0 far tip!
          float distFade = smoothstep(0.0, 0.72, vUv.y) * smoothstep(1.0, 0.90, vUv.y);
          float alpha = edge * distFade * uOpacity;
          gl_FragColor = vec4(uColor * alpha, alpha);
        }
      `,
    });
  }
  function makeApexConeGeo(radius, len) {
    const g = new THREE.ConeGeometry(radius, len, 20, 1, true);
    g.translate(0, -len / 2, 0); // apex at (0,0,0)
    g.rotateX(-Math.PI / 2);     // extends straight along +Z (0 .. +len)
    return g;
  }
  const motorBeamGeo = makeApexConeGeo(0.95, 6.2);
  const carBeamGeo = makeApexConeGeo(1.05, 7.2);

  function makePlateMat(text, bg = '#15171c', fg = '#ffffff') {
    const c = document.createElement('canvas'); c.width = 160; c.height = 52;
    const ctx = c.getContext('2d');
    ctx.fillStyle = bg; ctx.fillRect(0, 0, 160, 52);
    ctx.strokeStyle = fg; ctx.lineWidth = 3; ctx.strokeRect(3, 3, 154, 46);
    ctx.fillStyle = fg; ctx.font = 'bold 26px Segoe UI, Arial, sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(text, 80, 27);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    return new THREE.MeshBasicMaterial({ map: t });
  }
  const platePrivate = makePlateMat('B 1842 SKM', '#16181e', '#ffffff');
  const plateAngkot = makePlateMat('B 1042 UY', '#ffd23f', '#141418');
  const plateMotor = makePlateMat('B 4921 KSM', '#16181e', '#ffffff');
  const routeSignMat = makePlateMat('04 SUKAMAJU', '#1e6e3e', '#ffe670');

  const box = (w, h, d, m, x, y, z, par, rx = 0, ry = 0, rz = 0, cast = true) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), typeof m === 'string' ? matOf(m) : m);
    mesh.position.set(x, y, z);
    if (rx) mesh.rotation.x = rx;
    if (ry) mesh.rotation.y = ry;
    if (rz) mesh.rotation.z = rz;
    mesh.castShadow = cast; mesh.receiveShadow = true;
    par.add(mesh); return mesh;
  };
  const cyl = (rt, rb, h, m, x, y, z, seg, par, rx = 0, rz = 0, cast = true) => {
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), typeof m === 'string' ? matOf(m) : m);
    mesh.position.set(x, y, z);
    if (rx) mesh.rotation.x = rx;
    if (rz) mesh.rotation.z = rz;
    mesh.castShadow = cast;
    par.add(mesh); return mesh;
  };

  // Shared detailed wheels: rounded torus tire + 5-spoke star alloy rim + brake rotor!
  const carTireGeo = new THREE.CylinderGeometry(0.35, 0.35, 0.22, 14); carTireGeo.rotateZ(Math.PI / 2);
  const carRimGeo = new THREE.CylinderGeometry(0.21, 0.21, 0.24, 10); carRimGeo.rotateZ(Math.PI / 2);
  const carHubGeo = new THREE.CylinderGeometry(0.08, 0.08, 0.26, 8); carHubGeo.rotateZ(Math.PI / 2);

  const bikeTorusGeo = new THREE.TorusGeometry(0.215, 0.068, 10, 18); bikeTorusGeo.rotateY(Math.PI / 2);
  const bikeRimRingGeo = new THREE.TorusGeometry(0.155, 0.018, 6, 16); bikeRimRingGeo.rotateY(Math.PI / 2);
  const bikeHubGeo = new THREE.CylinderGeometry(0.055, 0.055, 0.095, 10); bikeHubGeo.rotateZ(Math.PI / 2);
  const bikeDiscGeo = new THREE.CylinderGeometry(0.115, 0.115, 0.012, 12); bikeDiscGeo.rotateZ(Math.PI / 2);
  const bikeSpokeGeo = new THREE.BoxGeometry(0.025, 0.28, 0.024);

  function addCarWheel(par, x, y, z, scale = 1.0, steerable = false) {
    const pivot = new THREE.Group();
    pivot.position.set(x, y, z);
    par.add(pivot);
    const wg = new THREE.Group();
    wg.scale.setScalar(scale);
    const t = new THREE.Mesh(carTireGeo, rubberMat); t.castShadow = true; wg.add(t);
    wg.add(new THREE.Mesh(carRimGeo, rimMat));
    wg.add(new THREE.Mesh(carHubGeo, trimMat));
    wg.add(new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.36, 0.055), trimMat));
    wg.add(new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.055, 0.36), trimMat));
    pivot.add(wg);
    return { pivot: steerable ? pivot : null, spin: wg };
  }

  function addScooterWheel(par, y, z, withDisc = true) {
    const wg = new THREE.Group();
    wg.position.set(0, y, z);
    const tire = new THREE.Mesh(bikeTorusGeo, rubberMat); tire.castShadow = true; wg.add(tire);
    wg.add(new THREE.Mesh(bikeRimRingGeo, rimMat));
    wg.add(new THREE.Mesh(bikeHubGeo, trimMat));
    // 5-spoke star alloy wheel!
    for (let i = 0; i < 3; i++) {
      const sp = new THREE.Mesh(bikeSpokeGeo, rimMat);
      sp.rotation.x = (i / 3) * Math.PI;
      wg.add(sp);
    }
    if (withDisc) {
      const disc = new THREE.Mesh(bikeDiscGeo, chromeMat);
      disc.position.x = 0.058; wg.add(disc);
    }
    par.add(wg);
    return wg;
  }

  // ---------------- Anatomically Connected 3D Cartoon Riders (Exact Dimas & NPC Styles from cast.js!) ----------------
  const UP_VEC = new THREE.Vector3(0, 1, 0);
  const jointGeo = new THREE.SphereGeometry(1, 10, 8);

  // Connects any two 3D points [ax,ay,az] -> [bx,by,bz] with zero gaps + smooth rounded joint spheres!
  function limbBetween(par, pA, pB, rA, rB, mat, capA = true, capB = true) {
    const a = new THREE.Vector3(...pA), b = new THREE.Vector3(...pB);
    const dir = new THREE.Vector3().subVectors(b, a);
    const len = dir.length();
    if (len < 0.001) return;
    const mid = new THREE.Vector3().addVectors(a, b).multiplyScalar(0.5);
    const geo = new THREE.CylinderGeometry(rB, rA, len, 10);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.copy(mid);
    mesh.quaternion.setFromUnitVectors(UP_VEC, dir.clone().normalize());
    mesh.castShadow = true;
    par.add(mesh);
    if (capA) {
      const sA = new THREE.Mesh(jointGeo, mat);
      sA.scale.setScalar(rA); sA.position.copy(a); par.add(sA);
    }
    if (capB) {
      const sB = new THREE.Mesh(jointGeo, mat);
      sB.scale.setScalar(rB); sB.position.copy(b); par.add(sB);
    }
  }

  // Paint crisp Aja Aja Ada cartoon face texture (centered at u = 0.25 -> +Z front of SphereGeometry!)
  function makeCartoonFaceTex(opts = {}) {
    const { skin = '#f0bf96', hair = '#2b1d2a', mustache = false, smile = true } = opts;
    const c = document.createElement('canvas'); c.width = 512; c.height = 256;
    const x = c.getContext('2d');
    const INK = '#4b2346';

    x.fillStyle = skin; x.fillRect(0, 0, 512, 256);
    x.fillStyle = hair;
    x.fillRect(0, 0, 512, 76);
    x.fillRect(226, 60, 286, 130);
    x.beginPath();
    x.moveTo(40, 74); x.quadraticCurveTo(128, 52, 216, 74);
    x.lineTo(216, 0); x.lineTo(40, 0); x.closePath();
    x.fill();

    // Rosy cartoon cheeks
    x.fillStyle = 'rgba(232,120,126,0.34)';
    x.beginPath(); x.ellipse(82, 150, 15, 9, 0, 0, 7); x.fill();
    x.beginPath(); x.ellipse(174, 150, 15, 9, 0, 0, 7); x.fill();

    // Big expressive Dimas cartoon eyes (white sclera + dark ink rim + pupil + sparkle!)
    for (const ex of [98, 158]) {
      x.fillStyle = '#ffffff';
      x.strokeStyle = INK; x.lineWidth = 4.5;
      x.beginPath(); x.ellipse(ex, 124, 17, 19, 0, 0, 7); x.fill(); x.stroke();
      x.fillStyle = '#26182c';
      x.beginPath(); x.arc(ex, 126, 7.5, 0, 7); x.fill();
      x.fillStyle = '#ffffff';
      x.beginPath(); x.arc(ex - 3, 122, 2.8, 0, 7); x.fill();
      x.strokeStyle = INK; x.lineWidth = 4.5; x.lineCap = 'round';
      x.beginPath(); x.moveTo(ex - 13, 98); x.quadraticCurveTo(ex, 92, ex + 13, 98); x.stroke();
    }

    // Little cute nose
    x.strokeStyle = '#b87e5c'; x.lineWidth = 3.5; x.lineCap = 'round';
    x.beginPath(); x.moveTo(128, 134); x.quadraticCurveTo(132, 141, 126, 144); x.stroke();

    if (mustache) {
      x.fillStyle = hair;
      x.beginPath(); x.ellipse(118, 152, 14, 5, -0.15, 0, 7); x.fill();
      x.beginPath(); x.ellipse(138, 152, 14, 5, 0.15, 0, 7); x.fill();
    }

    // Cheerful Dimas smile!
    x.strokeStyle = INK; x.lineWidth = 4.5; x.lineCap = 'round';
    x.beginPath();
    if (smile) x.arc(128, 154, 15, 0.18 * Math.PI, 0.82 * Math.PI);
    else { x.moveTo(116, 162); x.lineTo(140, 162); }
    x.stroke();

    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }

  const dimasFaceTex = makeCartoonFaceTex({ skin: '#f0bf96', hair: '#2b1d2a', smile: true });
  const npcFaceTexA = makeCartoonFaceTex({ skin: '#c98a5a', hair: '#1e1619', mustache: true, smile: true });
  const npcFaceTexB = makeCartoonFaceTex({ skin: '#d9a07a', hair: '#221820', mustache: false, smile: true });
  const headSphereGeo = new THREE.SphereGeometry(0.205, 22, 16);
  const earGeo = new THREE.SphereGeometry(0.045, 8, 6);
  const helmetShellGeo = new THREE.SphereGeometry(0.228, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.54);
  const helmetRimGeo = new THREE.TorusGeometry(0.226, 0.015, 7, 22); helmetRimGeo.rotateX(Math.PI / 2);
  const bogoVisorGeo = new THREE.SphereGeometry(0.236, 16, 8, Math.PI * 0.14, Math.PI * 0.72, Math.PI * 0.34, Math.PI * 0.18);
  const clearVisorMat = new THREE.MeshStandardMaterial({ color: '#8ad0f5', roughness: 0.08, metalness: 0.25, transparent: true, opacity: 0.45 });

  // Reusable expressive 3D Head (Dimas with spiky hair + optional half-face helmet, or NPC rider!)
  function buildCartoonHead(isDimas, helmetCol = null, altNpc = false) {
    const hg = new THREE.Group();
    const skinCol = isDimas ? '#f0bf96' : (altNpc ? '#d9a07a' : '#c98a5a');
    const hairCol = isDimas ? '#2b1d2a' : '#1e1619';
    const skinMat = new THREE.MeshStandardMaterial({ color: skinCol, roughness: 0.72 });
    const hairMat = new THREE.MeshStandardMaterial({ color: hairCol, roughness: 0.85 });
    const faceMat = new THREE.MeshStandardMaterial({ map: isDimas ? dimasFaceTex : (altNpc ? npcFaceTexB : npcFaceTexA), roughness: 0.72 });

    const headMesh = new THREE.Mesh(headSphereGeo, faceMat);
    headMesh.scale.set(1.03, 1.0, 0.98);
    headMesh.castShadow = true;
    hg.add(headMesh);

    for (const s of [-1, 1]) {
      const ear = new THREE.Mesh(earGeo, skinMat);
      ear.position.set(s * 0.205, -0.01, -0.01);
      hg.add(ear);
    }

    if (isDimas) {
      const spikes = helmetCol
        ? [[-0.075, 0.085, 0.165, 0.45], [0, 0.095, 0.175, 0.4], [0.075, 0.085, 0.165, 0.45]]
        : [[-0.10, 0.18, 0.09, 0.3], [0, 0.21, 0.10, 0.2], [0.10, 0.18, 0.09, 0.3], [-0.07, 0.20, -0.04, -0.2], [0.07, 0.20, -0.04, -0.2]];
      for (const [sx, sy, sz, rx] of spikes) {
        const sp = new THREE.Mesh(new THREE.ConeGeometry(0.036, 0.075, 5), hairMat);
        sp.position.set(sx, sy, sz); sp.rotation.x = rx; hg.add(sp);
      }
    }

    // Sleek Indonesian Half-Face Helmet (Bogo / KYOTO style — leaves entire eyes & face 100% clear & recognizable!)
    if (helmetCol) {
      const helmGrp = new THREE.Group();
      helmGrp.rotation.x = -0.36;
      helmGrp.position.y = 0.02;
      hg.add(helmGrp);
      const hMat = matOf(helmetCol, 0.18, 0.26);
      const shell = new THREE.Mesh(helmetShellGeo, hMat);
      shell.castShadow = true;
      helmGrp.add(shell);
      const rim = new THREE.Mesh(helmetRimGeo, matteBlack);
      rim.position.y = -0.025;
      helmGrp.add(rim);
      const visor = new THREE.Mesh(bogoVisorGeo, clearVisorMat);
      visor.rotation.x = 0.16;
      helmGrp.add(visor);
      for (const s of [-1, 1]) {
        const pad = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.13, 0.12), hMat);
        pad.position.set(s * 0.21, -0.07, -0.02);
        helmGrp.add(pad);
      }
    }
    return hg;
  }

  function buildRider(jacketCol, helmetCol, isDimas = false) {
    const rg = new THREE.Group();
    const shirtCol = isDimas ? '#f4b942' : jacketCol;
    const pantsCol = isDimas ? '#3d4f7c' : '#26344a';
    const skinCol = isDimas ? '#f0bf96' : '#c98a5a';
    const shoeCol = isDimas ? '#3aa0d8' : '#24262e';

    const shirtMat = new THREE.MeshStandardMaterial({ color: shirtCol, roughness: 0.78 });
    const pocketMat = new THREE.MeshStandardMaterial({ color: '#d9962a', roughness: 0.8 });
    const pantsMat = new THREE.MeshStandardMaterial({ color: pantsCol, roughness: 0.84 });
    const skinMat = new THREE.MeshStandardMaterial({ color: skinCol, roughness: 0.74 });
    const sockMat = new THREE.MeshStandardMaterial({ color: '#f6f4ee', roughness: 0.82 });
    const shoeMat = new THREE.MeshStandardMaterial({ color: shoeCol, roughness: 0.72 });
    const soleMat = new THREE.MeshStandardMaterial({ color: '#f2f0ea', roughness: 0.85 });

    // Smooth rounded torso leaning naturally forward from hips [0, 0.90, -0.22] to neck [0, 1.35, -0.14]
    limbBetween(rg, [0, 0.90, -0.22], [0, 1.35, -0.14], 0.155, 0.175, shirtMat, true, true);
    if (isDimas) {
      box(0.075, 0.085, 0.03, pocketMat, 0.075, 1.24, 0.015, rg, 0.16, 0, 0, false);
    } else {
      box(0.32, 0.045, 0.03, '#e8ecf4', 0, 1.22, -0.32, rg, 0.16, 0, 0, false);
      box(0.32, 0.045, 0.03, '#e8ecf4', 0, 1.22, 0.01, rg, 0.16, 0, 0, false);
    }
    limbBetween(rg, [0, 1.38, -0.14], [0, 1.50, -0.12], 0.058, 0.054, skinMat, false, false);

    // Anatomically connected arms (Shoulder -> Elbow -> Handgrip) & legs (Hip -> Knee -> Ankle -> Flat Shoe)!
    for (const s of [-1, 1]) {
      const pSh = [s * 0.185, 1.33, -0.14];
      const pMidArm = [s * 0.225, 1.22, -0.04];
      const pElb = [s * 0.25, 1.15, 0.04];
      const pGrip = [s * 0.275, 1.07, 0.34];

      if (isDimas) {
        limbBetween(rg, pSh, pMidArm, 0.062, 0.056, shirtMat, true, true);
        limbBetween(rg, pMidArm, pElb, 0.048, 0.045, skinMat, false, true);
        limbBetween(rg, pElb, pGrip, 0.044, 0.038, skinMat, false, true);
      } else {
        limbBetween(rg, pSh, pElb, 0.060, 0.052, shirtMat, true, true);
        limbBetween(rg, pElb, pGrip, 0.050, 0.042, shirtMat, false, false);
        const glove = new THREE.Mesh(jointGeo, matteBlack);
        glove.scale.setScalar(0.046); glove.position.set(...pGrip); rg.add(glove);
      }

      const pHip = [s * 0.115, 0.89, -0.20];
      const pMidThigh = [s * 0.155, 0.82, -0.02];
      const pKnee = [s * 0.175, 0.77, 0.11];
      const pSock = [s * 0.165, 0.52, 0.125];
      const pAnkle = [s * 0.162, 0.45, 0.13];

      if (isDimas) {
        limbBetween(rg, pHip, pMidThigh, 0.082, 0.072, pantsMat, true, true);
        limbBetween(rg, pMidThigh, pKnee, 0.058, 0.054, skinMat, false, true);
        limbBetween(rg, pKnee, pSock, 0.052, 0.044, skinMat, false, false);
        limbBetween(rg, pSock, pAnkle, 0.046, 0.044, sockMat, false, false);
      } else {
        limbBetween(rg, pHip, pKnee, 0.082, 0.068, pantsMat, true, true);
        limbBetween(rg, pKnee, pAnkle, 0.064, 0.050, pantsMat, false, true);
      }
      box(0.095, 0.062, 0.19, shoeMat, s * 0.162, 0.44, 0.17, rg, 0, 0, 0, false);
      box(0.100, 0.022, 0.20, soleMat, s * 0.162, 0.412, 0.17, rg, 0, 0, 0, false);
    }

    const head = buildCartoonHead(isDimas, helmetCol, !isDimas && jacketCol !== '#2f8f5b');
    head.position.set(0, 1.66, -0.11);
    rg.add(head);

    return rg;
  }

  // Visible Dimas driver seated inside Mobil MPV / Pickup L300 / Angkot 04 (Indonesian right-hand drive!)
  function buildCarDriver(dx, dy, dz) {
    const dg = new THREE.Group();
    dg.position.set(dx, dy, dz);
    const shirtMat = new THREE.MeshStandardMaterial({ color: '#f4b942', roughness: 0.78 });
    limbBetween(dg, [0, -0.22, 0], [0, 0.06, 0.03], 0.14, 0.16, shirtMat, false, true);
    const head = buildCartoonHead(true, null);
    head.scale.setScalar(0.86);
    head.position.set(0, 0.26, 0.02);
    dg.add(head);
    dg.visible = false;
    return dg;
  }

  // Companion 3D Passenger seated on rear pillion seat (boncengan motor!)
  function buildPillionRider() {
    const pg = new THREE.Group();
    const shirtMat = new THREE.MeshStandardMaterial({ color: '#3b82f6', roughness: 0.78 });
    const pantsMat = new THREE.MeshStandardMaterial({ color: '#2b364a', roughness: 0.84 });
    const skinMat = new THREE.MeshStandardMaterial({ color: '#d9a07a', roughness: 0.74 });
    const shoeMat = new THREE.MeshStandardMaterial({ color: '#24262e', roughness: 0.72 });
    limbBetween(pg, [0, 0.94, -0.56], [0, 1.38, -0.49], 0.15, 0.165, shirtMat, true, true);
    limbBetween(pg, [0, 1.40, -0.49], [0, 1.52, -0.47], 0.056, 0.052, skinMat, false, false);
    for (const s of [-1, 1]) {
      limbBetween(pg, [s * 0.175, 1.35, -0.49], [s * 0.21, 1.18, -0.35], 0.052, 0.044, shirtMat, true, true);
      limbBetween(pg, [s * 0.21, 1.18, -0.35], [s * 0.155, 1.07, -0.22], 0.042, 0.036, skinMat, false, true);
      limbBetween(pg, [s * 0.125, 0.93, -0.54], [s * 0.19, 0.79, -0.34], 0.075, 0.064, pantsMat, true, true);
      limbBetween(pg, [s * 0.19, 0.79, -0.34], [s * 0.20, 0.50, -0.42], 0.058, 0.046, pantsMat, false, true);
      box(0.085, 0.06, 0.17, shoeMat, s * 0.20, 0.46, -0.38, pg, 0, 0, 0, false);
    }
    const head = buildCartoonHead(false, '#2b3242', true);
    head.position.set(0, 1.66, -0.46);
    pg.add(head);
    pg.visible = false;
    pg.userData.shirtMat = shirtMat;
    return pg;
  }

  // Companion 3D Passenger seated in front-left seat of Car / Pickup / Angkot!
  function buildCarPassenger(dx, dy, dz) {
    const pg = new THREE.Group();
    pg.position.set(dx, dy, dz);
    const shirtMat = new THREE.MeshStandardMaterial({ color: '#3b82f6', roughness: 0.78 });
    limbBetween(pg, [0, -0.22, 0], [0, 0.06, 0.03], 0.14, 0.16, shirtMat, false, true);
    const head = buildCartoonHead(false, null, true);
    head.scale.setScalar(0.86);
    head.position.set(0, 0.26, 0.02);
    pg.add(head);
    pg.visible = false;
    pg.userData.shirtMat = shirtMat;
    return pg;
  }

  // Adorable 3D Seated Cartoon Cat Passenger ("Kocheng Naik Motor / Mobil!")
  function buildCatPassenger(px, py, pz) {
    const cg = new THREE.Group();
    cg.position.set(px, py, pz);
    const furMat = new THREE.MeshStandardMaterial({ color: '#f0943a', roughness: 0.80 });
    const bellyMat = new THREE.MeshStandardMaterial({ color: '#fff2dc', roughness: 0.85 });
    const pinkMat = new THREE.MeshStandardMaterial({ color: '#f28ca0', roughness: 0.75 });
    const collarMat = new THREE.MeshStandardMaterial({ color: '#dc2626', roughness: 0.5 });
    const bellMat = new THREE.MeshStandardMaterial({ color: '#fbbf24', roughness: 0.25, metalness: 0.6 });
    const eyeWhite = new THREE.MeshBasicMaterial({ color: '#ffffff' });
    const pupilMat = new THREE.MeshBasicMaterial({ color: '#1b1420' });

    // Seated plump cat body + cream chest
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.165, 14, 12), furMat);
    body.scale.set(0.95, 1.15, 1.12);
    body.position.set(0, 0.16, -0.02);
    body.castShadow = true;
    cg.add(body);
    const chest = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), bellyMat);
    chest.position.set(0, 0.17, 0.10);
    cg.add(chest);

    // Cute red collar + tiny gold bell
    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.115, 0.02, 8, 16), collarMat);
    collar.rotation.x = Math.PI / 2;
    collar.position.set(0, 0.30, 0.04);
    cg.add(collar);
    const bell = new THREE.Mesh(new THREE.SphereGeometry(0.032, 8, 8), bellMat);
    bell.position.set(0, 0.285, 0.155);
    cg.add(bell);

    // Round cartoon cat head + pointed ears + expressive eyes + pink nose
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.155, 16, 14), furMat);
    head.scale.set(1.06, 0.96, 0.98);
    head.position.set(0, 0.42, 0.05);
    head.castShadow = true;
    cg.add(head);
    const earGeo = new THREE.ConeGeometry(0.055, 0.12, 4);
    const innerEarGeo = new THREE.ConeGeometry(0.03, 0.075, 4);
    for (const s of [-1, 1]) {
      const ear = new THREE.Mesh(earGeo, furMat);
      ear.position.set(s * 0.095, 0.56, 0.04);
      ear.rotation.z = -s * 0.25;
      cg.add(ear);
      const ie = new THREE.Mesh(innerEarGeo, pinkMat);
      ie.position.set(s * 0.095, 0.55, 0.062);
      ie.rotation.z = -s * 0.25;
      cg.add(ie);
      // Big expressive cartoon eyes
      const ew = new THREE.Mesh(new THREE.SphereGeometry(0.034, 10, 8), eyeWhite);
      ew.position.set(s * 0.058, 0.44, 0.175);
      cg.add(ew);
      const ep = new THREE.Mesh(new THREE.SphereGeometry(0.020, 8, 8), pupilMat);
      ep.position.set(s * 0.058, 0.44, 0.200);
      cg.add(ep);
      // Little paws perched forward!
      const paw = new THREE.Mesh(new THREE.SphereGeometry(0.048, 10, 8), bellyMat);
      paw.scale.set(0.95, 0.72, 1.2);
      paw.position.set(s * 0.078, 0.04, 0.14);
      cg.add(paw);
    }
    const nose = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 8), pinkMat);
    nose.position.set(0, 0.395, 0.198);
    cg.add(nose);

    // Upright playful tail (animated sway while riding!)
    const tailPivot = new THREE.Group();
    tailPivot.position.set(0, 0.14, -0.18);
    limbBetween(tailPivot, [0, 0, 0], [0, 0.22, -0.12], 0.032, 0.026, furMat, true, true);
    limbBetween(tailPivot, [0, 0.22, -0.12], [0, 0.36, -0.06], 0.026, 0.022, bellyMat, false, true);
    cg.add(tailPivot);

    cg.visible = false;
    cg.userData.furMat = furMat;
    cg.userData.tailPivot = tailPivot;
    return cg;
  }

  // Cute 3D Goat Passenger (just in case Dimas invites Kambing Lepas onto a motor!)
  function buildGoatPassenger(px, py, pz) {
    const gg = new THREE.Group();
    gg.position.set(px, py, pz);
    const woolMat = new THREE.MeshStandardMaterial({ color: '#f3efe6', roughness: 0.9 });
    const hornMat = new THREE.MeshStandardMaterial({ color: '#786858', roughness: 0.65 });
    const pupilMat = new THREE.MeshBasicMaterial({ color: '#1b1420' });
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 10), woolMat);
    body.scale.set(0.92, 1.05, 1.25);
    body.position.set(0, 0.20, -0.02);
    gg.add(body);
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.18, 0.26), woolMat);
    head.position.set(0, 0.44, 0.10);
    gg.add(head);
    for (const s of [-1, 1]) {
      const horn = new THREE.Mesh(new THREE.ConeGeometry(0.026, 0.13, 6), hornMat);
      horn.position.set(s * 0.055, 0.57, 0.04);
      horn.rotation.set(-0.35, 0, -s * 0.22);
      gg.add(horn);
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 8), pupilMat);
      eye.position.set(s * 0.09, 0.46, 0.16);
      gg.add(eye);
    }
    gg.visible = false;
    return gg;
  }

  // ---------------- 1. ULTRA-DETAILED SCULPTED INDONESIAN MATIC SCOOTER (Vario / NMAX Style) ----------------
  function makeScooter(bikeCol = '#d8453a', opts = {}) {
    const g = new THREE.Group();     // world position & yaw
    const tiltG = new THREE.Group(); // roll (lean into corners or kickstand tilt) + pitch (dive/squat)
    g.add(tiltG);

    const paint = matOf(bikeCol, 0.18, 0.34);
    const accentDark = matOf('#262a34', 0.48, 0.22);
    const hlMat = new THREE.MeshBasicMaterial({ color: '#7e8592' });
    const tlMat = new THREE.MeshBasicMaterial({ color: '#4c181a' });
    const scDrlMat = new THREE.MeshBasicMaterial({ color: '#8a929e' });
    const blinkerLMat = new THREE.MeshBasicMaterial({ color: '#543410' });
    const blinkerRMat = new THREE.MeshBasicMaterial({ color: '#543410' });

    // Volumetric Headlight Beam anchored DIRECTLY on headlamp lens (0, 0.81, 0.57), pitched gently down (+0.08 rad) matching SpotLight!
    const beamMat = makeBeamShaderMat();
    const hlBeam = new THREE.Mesh(motorBeamGeo, beamMat);
    hlBeam.position.set(0, 0.81, 0.57);
    hlBeam.rotation.x = 0.08;
    hlBeam.visible = false;
    tiltG.add(hlBeam);

    // --- STEERING ASSEMBLY (front wheel + forks + fender + handlebars + LCD dash + mirrors — rotates when turning!) ---
    const steerGroup = new THREE.Group();
    steerGroup.position.set(0, 0, 0.54);
    tiltG.add(steerGroup);

    const frontWheel = addScooterWheel(steerGroup, 0.28, 0.10, true);
    // Red brake caliper hugging front brake rotor
    box(0.04, 0.09, 0.08, redCaliperMat, 0.068, 0.33, 0.03, steerGroup, 0, 0, 0, false);

    // Dual front telescopic forks (chrome upper stanchions + black lower fork sliders + triple clamp)
    for (const s of [-0.088, 0.088]) {
      cyl(0.022, 0.024, 0.34, matteBlack, s, 0.40, 0.06, 8, steerGroup, -0.26, 0, false);
      cyl(0.017, 0.017, 0.36, chromeMat, s, 0.68, -0.02, 8, steerGroup, -0.26, 0, false);
    }
    box(0.22, 0.05, 0.08, matteBlack, 0, 0.64, 0.0, steerGroup, 0, 0, 0, false); // fork crown

    // Curved front mudguard hugging strictly OVER the TOP-FRONT arc of the front tire!
    const fenderCurve = new THREE.Mesh(
      new THREE.CylinderGeometry(0.315, 0.315, 0.16, 14, 1, true, 0.32, 1.38),
      paint
    );
    fenderCurve.rotation.z = Math.PI / 2;
    fenderCurve.position.set(0, 0.28, 0.10);
    fenderCurve.castShadow = true;
    steerGroup.add(fenderCurve);

    // Sculpted Handlebar Head Cowl + Curved Tinted Mini Windscreen + Glowing Digital LCD Speedometer!
    box(0.30, 0.14, 0.22, paint, 0, 1.08, -0.14, steerGroup, -0.18);
    box(0.24, 0.06, 0.16, accentDark, 0, 1.15, -0.16, steerGroup, -0.22, 0, 0, false);
    box(0.16, 0.08, 0.02, dashMat, 0, 1.14, -0.23, steerGroup, -0.55, 0, 0, false); // glowing LCD speedo!
    box(0.22, 0.18, 0.02, windScreenMat, 0, 1.24, -0.04, steerGroup, -0.45, 0, 0, false); // sporty windscreen!

    // Tapered Handlebars + Rubber Grips + Metallic Brake Levers + Aerodynamic Teardrop Mirrors!
    box(0.54, 0.036, 0.04, accentDark, 0, 1.07, -0.19, steerGroup, 0, 0, 0, false);
    for (const s of [-1, 1]) {
      cyl(0.022, 0.022, 0.14, rubberMat, s * 0.29, 1.07, -0.20, 8, steerGroup, 0, Math.PI / 2, false); // rubber grip
      box(0.11, 0.015, 0.02, chromeMat, s * 0.24, 1.06, -0.14, steerGroup, 0, s * 0.18, 0, false); // brake lever
      const stalk = cyl(0.010, 0.010, 0.18, chromeMat, s * 0.22, 1.17, -0.18, 6, steerGroup, 0, -s * 0.25, false);
      stalk.position.x = s * 0.22;
      box(0.12, 0.072, 0.032, matteBlack, s * 0.27, 1.26, -0.18, steerGroup, 0, s * 0.15, 0, false);
      box(0.10, 0.056, 0.01, chromeMat, s * 0.27, 1.26, -0.20, steerGroup, 0, s * 0.15, 0, false);
    }

    // --- MAIN SCULPTED AERODYNAMIC BODY CHASSIS ---
    // Multi-angled sculpted front V-apron (tapered fairing nose + side cheeks + inner leg shield!)
    box(0.36, 0.56, 0.18, paint, 0, 0.76, 0.45, tiltG, -0.24);
    for (const s of [-1, 1]) {
      box(0.10, 0.52, 0.22, paint, s * 0.18, 0.74, 0.42, tiltG, -0.24, s * 0.22); // sculpted fairing side cheeks!
      box(0.08, 0.22, 0.14, accentDark, s * 0.17, 0.56, 0.40, tiltG, -0.20, s * 0.15, 0, false);
      // V-shaped LED DRL Eyebrows + Left/Right Animated Amber Turn Signals!
      box(0.14, 0.032, 0.04, scDrlMat, s * 0.095, 0.90, 0.54, tiltG, -0.24, 0, s * 0.28, false);
      box(0.055, 0.06, 0.04, s > 0 ? blinkerLMat : blinkerRMat, s * 0.16, 0.85, 0.52, tiltG, -0.24, s * 0.3, 0, false);
    }
    // Dual recessed projector headlights + front license plate
    box(0.24, 0.12, 0.06, matteBlack, 0, 0.81, 0.54, tiltG, -0.24, 0, 0, false);
    box(0.20, 0.085, 0.07, hlMat, 0, 0.81, 0.55, tiltG, -0.24, 0, 0, false);
    box(0.22, 0.09, 0.02, plateMotor, 0, 0.98, 0.51, tiltG, -0.24, 0, 0, false);
    // Inner dark leg shield + utility glove hook
    box(0.34, 0.52, 0.08, accentDark, 0, 0.72, 0.35, tiltG, -0.22, 0, 0, false);

    // Step-through rubberized floorboard + sleek center spine + underbelly fairing
    box(0.38, 0.07, 0.54, matteBlack, 0, 0.37, 0.09, tiltG);
    box(0.14, 0.14, 0.46, accentDark, 0, 0.44, 0.10, tiltG, 0, 0, 0, false);
    box(0.34, 0.10, 0.64, paint, 0, 0.31, 0.06, tiltG, 0, 0, 0, false); // lower side rocker skirt

    // Sculpted Tapered Rear Fairing Body (wide mid-hip tapering sleekly toward the tail!)
    box(0.40, 0.34, 0.62, paint, 0, 0.60, -0.28, tiltG);
    box(0.32, 0.26, 0.34, paint, 0, 0.64, -0.66, tiltG, 0.14); // sporty upswept tail!
    for (const s of [-1, 1]) {
      box(0.05, 0.18, 0.54, accentDark, s * 0.205, 0.58, -0.34, tiltG, 0.08, 0, 0, false); // sporty side intake accent
      box(0.02, 0.04, 0.42, chromeMat, s * 0.215, 0.67, -0.30, tiltG, 0.06, 0, 0, false);  // silver body decal stripe!
    }

    // Ergonomic 2-Level Contoured Stitched Seat + Aluminum Rear Grab Rail (Behel)
    box(0.32, 0.10, 0.42, seatMat, 0, 0.79, -0.14, tiltG);         // rider lower scoop
    box(0.30, 0.12, 0.38, seatMat, 0, 0.84, -0.50, tiltG, 0.06);   // pillion raised pad
    // Rear aluminum grab rail (behel)
    for (const s of [-0.14, 0.14]) box(0.035, 0.035, 0.22, rimMat, s, 0.87, -0.74, tiltG, 0.12, 0, 0, false);
    box(0.31, 0.035, 0.045, rimMat, 0, 0.88, -0.84, tiltG, 0, 0, 0, false);

    // Rear Wheel + CVT Engine Crankcase (left) + Red Rear Shock Spring + Sporty Angled Muffler w/ Silver Heat Shield (right)!
    const rearWheel = addScooterWheel(tiltG, 0.28, -0.56, false);
    box(0.11, 0.16, 0.44, accentDark, -0.15, 0.31, -0.42, tiltG, 0, 0, 0, false); // CVT crankcase cover
    cyl(0.034, 0.034, 0.28, redCaliperMat, -0.13, 0.44, -0.52, 8, tiltG, 0.25, 0, false); // red coil shock!
    // Sporty angled muffler + brushed aluminum heat-shield + chrome end-tip!
    cyl(0.056, 0.046, 0.56, matteBlack, 0.185, 0.35, -0.44, 10, tiltG, Math.PI / 2 - 0.22);
    box(0.025, 0.075, 0.34, chromeMat, 0.235, 0.36, -0.45, tiltG, -0.22, 0, 0, false);
    cyl(0.034, 0.038, 0.08, chromeMat, 0.185, 0.41, -0.72, 8, tiltG, Math.PI / 2 - 0.22, 0, false);

    // Rear Mudguard + Sculpted Red LED Taillight + Rear Plate
    box(0.24, 0.11, 0.06, tlMat, 0, 0.74, -0.83, tiltG, 0.15, 0, 0, false);
    box(0.16, 0.28, 0.04, matteBlack, 0, 0.53, -0.82, tiltG, 0.34, 0, 0, false);
    box(0.22, 0.10, 0.02, plateMotor, 0, 0.52, -0.85, tiltG, 0.34, 0, 0, false);

    // Retractable Side Kickstand (tilts down when parked, tucks up when ridden!)
    const kickstand = cyl(0.014, 0.014, 0.34, chromeMat, -0.16, 0.20, -0.12, 6, tiltG, 0, -0.42, false);

    // Optional riders: NPC rider (for traffic) OR Dimas rider (toggled visible when Dimas drives!)
    let npcRider = null;
    if (opts.npcJacket) {
      npcRider = buildRider(opts.npcJacket, opts.npcHelmet || '#1e222a', false);
      tiltG.add(npcRider);
    }
    const dimasRider = buildRider('#f4b942', '#262b38', true);
    dimasRider.visible = false;
    tiltG.add(dimasRider);
    const passengerSeat = buildPillionRider();
    tiltG.add(passengerSeat);
    const catSeat = buildCatPassenger(0, 0.90, -0.49);
    tiltG.add(catSeat);
    const goatSeat = buildGoatPassenger(0, 0.90, -0.50);
    tiltG.add(goatSeat);

    return {
      g,
      tiltG,
      steerGroup,
      steerPivots: [],
      wheels: [frontWheel, rearWheel],
      kickstand,
      npcRider,
      dimasRider,
      passengerSeat,
      catSeat,
      goatSeat,
      passengerLocal: [0, 1.85, -0.52],
      hlMat,
      tlMat,
      drlMat: scDrlMat,
      blinkerLMat,
      blinkerRMat,
      hlBeam,
      beamMat,
      hlOrigin: [0, 0.81, 0.57],
      beamLen: 6.2,
      kind: 'motor',
      label: 'Motor Matic',
      len: 1.9,
      halfW: 0.42,
      halfL: 0.92,
    };
  }

  // Clear tinted automotive glass (glossy from outside, crystal-clear see-through from inside cockpit!)
  const cabinGlassMat = new THREE.MeshStandardMaterial({
    color: '#a8d0f0',
    roughness: 0.08,
    metalness: 0.22,
    transparent: true,
    opacity: 0.22,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const interiorDashMat = new THREE.MeshStandardMaterial({ color: '#1f232c', roughness: 0.85, metalness: 0.08 });
  const interiorTrimMat = new THREE.MeshStandardMaterial({ color: '#2b303c', roughness: 0.82, metalness: 0.05 });
  const headlinerMat = new THREE.MeshStandardMaterial({ color: '#d4d0c5', roughness: 0.92, metalness: 0.0 });
  const seatFabMat = new THREE.MeshStandardMaterial({ color: '#333947', roughness: 0.88, metalness: 0.02 });
  const screenGlowMat = new THREE.MeshBasicMaterial({ color: '#2b6cb0' });

  // Reusable Indonesian Right-Hand-Drive 3D Cockpit Interior (Dashboard, Gauges, Turning Steering Wheel, Seats, Mirror!)
  function buildCockpitInterior(par, cfg) {
    const {
      w = 1.62, floorY = 0.68, dashY = 1.00, dashZ = 0.66, roofY = 1.54,
      driverX = 0.38, seatZ = 0.16, rearBenchZ = null, angkotBenches = false,
    } = cfg;

    // Dashboard body + top cowl + recessed glowing digital instrument cluster
    box(w - 0.08, 0.24, 0.34, interiorDashMat, 0, dashY, dashZ, par, 0, 0, 0, false);
    box(0.42, 0.11, 0.26, interiorTrimMat, driverX, dashY + 0.13, dashZ + 0.02, par, 0, 0, 0, false);
    box(0.32, 0.09, 0.02, dashMat, driverX, dashY + 0.10, dashZ - 0.13, par, -0.22, 0, 0, false);
    // Center head-unit screen + center console + gearshift stick
    box(0.26, 0.14, 0.03, screenGlowMat, 0, dashY + 0.05, dashZ - 0.17, par, -0.15, 0, 0, false);
    box(0.24, 0.22, 0.72, interiorTrimMat, 0, floorY + 0.11, dashZ - 0.38, par, 0, 0, 0, false);
    cyl(0.015, 0.015, 0.20, chromeMat, 0.02, floorY + 0.28, dashZ - 0.30, 6, par, 0.18, 0, false);
    const knob = new THREE.Mesh(jointGeo, matteBlack);
    knob.scale.setScalar(0.032); knob.position.set(0.02, floorY + 0.38, dashZ - 0.27); par.add(knob);

    // Steering Column + Animated Turning 3D Steering Wheel (Right-Hand Drive!)
    cyl(0.028, 0.032, 0.26, interiorTrimMat, driverX, dashY + 0.04, dashZ - 0.18, 8, par, Math.PI / 2 - 0.38, 0, false);
    const steerWheel = new THREE.Group();
    steerWheel.position.set(driverX, dashY + 0.09, dashZ - 0.30);
    steerWheel.rotation.x = 0.38;
    const swRim = new THREE.Mesh(new THREE.TorusGeometry(0.165, 0.020, 8, 22), matteBlack);
    steerWheel.add(swRim);
    const swHub = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, 0.035, 12), interiorTrimMat);
    swHub.rotation.x = Math.PI / 2;
    steerWheel.add(swHub);
    for (const ang of [0, 2.35, -2.35]) {
      const sp = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.15, 0.018), trimMat);
      sp.position.set(Math.sin(ang) * 0.075, -Math.cos(ang) * 0.075, 0);
      sp.rotation.z = ang;
      steerWheel.add(sp);
    }
    par.add(steerWheel);

    // Rearview mirror hanging from top center of windshield
    cyl(0.008, 0.008, 0.10, matteBlack, 0, roofY - 0.08, dashZ + 0.08, 6, par, 0, 0, false);
    box(0.22, 0.058, 0.024, matteBlack, 0, roofY - 0.13, dashZ + 0.06, par, 0, 0, 0, false);
    box(0.20, 0.048, 0.01, chromeMat, 0, roofY - 0.13, dashZ + 0.046, par, 0, 0, 0, false);

    // Front Driver & Passenger Bucket Seats + Headrests
    for (const sx of [driverX, -driverX]) {
      box(0.46, 0.10, 0.44, seatFabMat, sx, floorY + 0.10, seatZ, par, 0, 0, 0, false);
      box(0.44, 0.44, 0.10, seatFabMat, sx, floorY + 0.34, seatZ - 0.20, par, -0.14, 0, 0, false);
      box(0.22, 0.14, 0.08, seatFabMat, sx, floorY + 0.62, seatZ - 0.24, par, 0, 0, 0, false);
    }

    // Optional MPV Rear Bench OR Authentic Facing-Inward Angkot Side Benches!
    if (rearBenchZ !== null) {
      box(w - 0.18, 0.10, 0.44, seatFabMat, 0, floorY + 0.10, rearBenchZ, par, 0, 0, 0, false);
      box(w - 0.18, 0.44, 0.10, seatFabMat, 0, floorY + 0.34, rearBenchZ - 0.20, par, -0.12, 0, 0, false);
    }
    if (angkotBenches) {
      for (const sx of [-0.66, 0.66]) {
        box(0.36, 0.10, 2.35, seatFabMat, sx, floorY + 0.12, -0.45, par, 0, 0, 0, false);
        box(0.08, 0.38, 2.35, seatFabMat, sx + Math.sign(sx) * 0.16, floorY + 0.34, -0.45, par, 0, 0, 0, false);
      }
    }
    return steerWheel;
  }

  // ---------------- 2. DETAILED INDONESIAN MPV / PICKUP L300 (Hollow 3D Cockpit + Steerable Wheels!) ----------------
  function makeCar(color = '#3d8fd1', isPickup = false) {
    const g = new THREE.Group();
    const tiltG = new THREE.Group();
    g.add(tiltG);
    const paint = matOf(color, 0.20, 0.34);
    const hlMat = new THREE.MeshBasicMaterial({ color: '#7e8592' });
    const tlMat = new THREE.MeshBasicMaterial({ color: '#4c181a' });
    const blinkerLMat = new THREE.MeshBasicMaterial({ color: '#543410' });
    const blinkerRMat = new THREE.MeshBasicMaterial({ color: '#543410' });
    const beamMat = makeBeamShaderMat();
    const hlBeam = new THREE.Group();
    hlBeam.position.set(0, 0.72, 1.94);
    hlBeam.rotation.x = 0.075;
    for (const bx of [-0.66, 0.66]) {
      const bm = new THREE.Mesh(carBeamGeo, beamMat);
      bm.position.set(bx, 0, 0);
      hlBeam.add(bm);
    }
    hlBeam.visible = false;
    tiltG.add(hlBeam);

    // Lower chassis + bumpers + side rocker skirt + grille + plates + exhaust
    box(1.82, 0.56, 3.82, paint, 0, 0.64, 0, tiltG);
    box(1.86, 0.22, 0.22, trimMat, 0, 0.42, 1.92, tiltG);
    box(1.86, 0.22, 0.20, trimMat, 0, 0.42, -1.92, tiltG);
    box(1.84, 0.12, 2.35, trimMat, 0, 0.36, 0, tiltG, 0, 0, 0, false);
    box(1.02, 0.24, 0.08, trimMat, 0, 0.68, 1.92, tiltG, 0, 0, 0, false);
    box(0.96, 0.05, 0.10, chromeMat, 0, 0.72, 1.94, tiltG, 0, 0, 0, false);
    box(0.46, 0.14, 0.03, platePrivate, 0, 0.42, 2.04, tiltG, 0, 0, 0, false);
    box(0.46, 0.14, 0.03, platePrivate, 0, 0.44, -2.03, tiltG, 0, 0, 0, false);
    cyl(0.04, 0.04, 0.24, chromeMat, 0.58, 0.34, -1.98, 6, tiltG, Math.PI / 2, 0, false);

    let steerWheel = null;
    if (isPickup) {
      // Hollow Pickup L300 Cab: slender A/B pillars + roof + headliner + clear tinted glass + full 3D cockpit!
      box(1.74, 0.08, 1.48, paint, 0, 1.70, 0.86, tiltG);
      box(1.66, 0.03, 1.38, headlinerMat, 0, 1.65, 0.86, tiltG, 0, 0, 0, false);
      box(1.74, 0.24, 0.08, paint, 0, 1.04, 0.14, tiltG);
      for (const s of [-0.82, 0.82]) {
        box(0.09, 0.78, 0.09, paint, s, 1.32, 1.54, tiltG, -0.18, 0, 0, false);
        box(0.09, 0.78, 0.10, paint, s, 1.32, 0.16, tiltG, 0, 0, 0, false);
        box(0.08, 0.18, 1.44, paint, s, 0.98, 0.86, tiltG, 0, 0, 0, false);
        box(0.03, 0.56, 1.24, cabinGlassMat, s, 1.35, 0.86, tiltG, 0, 0, 0, false);
      }
      box(1.58, 0.62, 0.03, cabinGlassMat, 0, 1.35, 1.56, tiltG, -0.20, 0, 0, false);
      box(1.56, 0.48, 0.03, cabinGlassMat, 0, 1.38, 0.14, tiltG, 0, 0, 0, false);
      steerWheel = buildCockpitInterior(tiltG, {
        w: 1.66, floorY: 0.88, dashY: 1.14, dashZ: 1.40, roofY: 1.65, driverX: 0.38, seatZ: 0.88,
      });

      box(1.78, 0.12, 1.95, trimMat, 0, 0.92, -0.94, tiltG);
      for (const s of [-0.85, 0.85]) {
        box(0.08, 0.48, 1.96, paint, s, 1.14, -0.94, tiltG);
        box(0.06, 0.08, 1.96, woodCrateMat, s, 1.44, -0.94, tiltG, 0, 0, 0, false);
      }
      box(1.78, 0.48, 0.08, paint, 0, 1.14, -1.90, tiltG);
      box(0.88, 0.54, 0.78, woodCrateMat, -0.28, 1.25, -0.58, tiltG);
      for (const [gx, gz] of [[0.42, -0.55], [0.42, -1.05], [-0.32, -1.32], [0.22, -1.42]]) {
        cyl(0.15, 0.16, 0.44, gallonMat, gx, 1.18, gz, 8, tiltG, 0, 0, false);
        cyl(0.06, 0.08, 0.08, '#ffffff', gx, 1.44, gz, 6, tiltG, 0, 0, false);
      }
      for (const s of [-0.98, 0.98]) {
        box(0.14, 0.04, 0.04, trimMat, s * 0.93, 1.16, 1.38, tiltG, 0, 0, 0, false);
        box(0.09, 0.20, 0.10, trimMat, s, 1.22, 1.38, tiltG, 0, 0, 0, false);
      }
    } else {
      // Hollow MPV Cabin: sculpted hood + roof + A/B/C pillars + clear tinted glass + full 3D cockpit!
      box(1.74, 0.18, 1.12, paint, 0, 0.93, 1.34, tiltG, 0.09);
      box(1.62, 0.08, 1.76, paint, 0, 1.56, -0.18, tiltG);
      box(1.54, 0.03, 1.66, headlinerMat, 0, 1.51, -0.18, tiltG, 0, 0, 0, false);
      for (const s of [-0.66, 0.66]) box(0.04, 0.06, 1.42, trimMat, s, 1.62, -0.22, tiltG, 0, 0, 0, false);
      for (const s of [-0.79, 0.79]) {
        box(0.08, 0.68, 0.08, paint, s, 1.25, 0.74, tiltG, -0.36, 0, 0, false);
        box(0.08, 0.62, 0.10, trimMat, s, 1.24, -0.15, tiltG, 0, 0, 0, false);
        box(0.09, 0.66, 0.10, paint, s, 1.24, -1.06, tiltG, 0.30, 0, 0, false);
        box(0.07, 0.12, 1.92, paint, s, 0.96, -0.16, tiltG, 0, 0, 0, false);
        box(0.03, 0.50, 1.62, cabinGlassMat, s, 1.26, -0.16, tiltG, 0, 0, 0, false);
      }
      box(1.50, 0.62, 0.03, cabinGlassMat, 0, 1.25, 0.74, tiltG, -0.38, 0, 0, false);
      box(1.48, 0.56, 0.03, cabinGlassMat, 0, 1.25, -1.08, tiltG, 0.32, 0, 0, false);
      steerWheel = buildCockpitInterior(tiltG, {
        w: 1.56, floorY: 0.78, dashY: 1.02, dashZ: 0.62, roofY: 1.51, driverX: 0.38, seatZ: 0.14, rearBenchZ: -0.68,
      });
      for (const s of [-0.93, 0.93]) {
        box(0.04, 0.05, 0.16, chromeMat, s, 0.86, 0.18, tiltG, 0, 0, 0, false);
        box(0.04, 0.05, 0.16, chromeMat, s, 0.86, -0.64, tiltG, 0, 0, 0, false);
        box(0.16, 0.11, 0.12, paint, s * 1.04, 1.04, 0.66, tiltG, 0, 0, 0, false);
      }
    }

    for (const s of [-0.66, 0.66]) {
      box(0.32, 0.18, 0.08, hlMat, s, 0.72, 1.91, tiltG, 0, 0, 0, false);
      box(0.11, 0.16, 0.08, s > 0 ? blinkerLMat : blinkerRMat, s * 1.22, 0.72, 1.90, tiltG, 0, 0, 0, false);
      box(0.32, 0.18, 0.08, tlMat, s, 0.74, -1.91, tiltG, 0, 0, 0, false);
    }

    const wheels = [], steerPivots = [];
    for (const [wx, wz, front] of [[-0.90, 1.18, true], [0.90, 1.18, true], [-0.90, -1.18, false], [0.90, -1.18, false]]) {
      box(0.16, 0.42, 0.76, trimMat, wx * 0.96, 0.44, wz, tiltG, 0, 0, 0, false);
      const w = addCarWheel(g, wx, 0.34, wz, 0.96, front);
      wheels.push(w.spin);
      if (w.pivot) steerPivots.push(w.pivot);
    }

    const dimasRider = buildCarDriver(0.38, isPickup ? 1.14 : 1.06, isPickup ? 0.92 : 0.18);
    tiltG.add(dimasRider);
    const passengerSeat = buildCarPassenger(-0.38, isPickup ? 1.14 : 1.06, isPickup ? 0.92 : 0.18);
    tiltG.add(passengerSeat);
    const catSeat = buildCatPassenger(-0.38, isPickup ? 1.02 : 0.94, isPickup ? 0.92 : 0.18);
    tiltG.add(catSeat);
    const goatSeat = buildGoatPassenger(-0.38, isPickup ? 1.00 : 0.92, isPickup ? 0.92 : 0.18);
    tiltG.add(goatSeat);

    return {
      g,
      tiltG,
      steerGroup: null,
      steerWheel,
      steerPivots,
      wheels,
      kickstand: null,
      npcRider: null,
      dimasRider,
      passengerSeat,
      catSeat,
      goatSeat,
      passengerLocal: [-0.38, isPickup ? 1.95 : 1.85, isPickup ? 0.92 : 0.18],
      hlMat,
      tlMat,
      blinkerLMat,
      blinkerRMat,
      hlBeam,
      beamMat,
      hlOrigin: [0, 0.72, 1.94],
      beamLen: 7.2,
      kind: isPickup ? 'pickup' : 'car',
      label: isPickup ? 'Pickup L300' : 'Mobil MPV',
      len: 4.1,
      halfW: 0.95,
      halfL: 1.95,
    };
  }

  // ---------------- 3. DETAILED INDONESIAN ANGKOT 04 (Carry / GranMax) ----------------
  function makeAngkot() {
    const g = new THREE.Group();
    const tiltG = new THREE.Group();
    g.add(tiltG);
    const bodyGreen = matOf('#2a9454', 0.26, 0.22);
    const roofGreen = matOf('#248048', 0.30, 0.20);
    const yellowBand = matOf('#ffd23f', 0.28, 0.16);
    const hlMat = new THREE.MeshBasicMaterial({ color: '#7e8592' });
    const tlMat = new THREE.MeshBasicMaterial({ color: '#4c181a' });
    const blinkerLMat = new THREE.MeshBasicMaterial({ color: '#543410' });
    const blinkerRMat = new THREE.MeshBasicMaterial({ color: '#543410' });
    const beamMat = makeBeamShaderMat();
    const hlBeam = new THREE.Group();
    hlBeam.position.set(0, 0.80, 2.08);
    hlBeam.rotation.x = 0.08;
    for (const bx of [-0.72, 0.72]) {
      const bm = new THREE.Mesh(carBeamGeo, beamMat);
      bm.position.set(bx, 0, 0);
      hlBeam.add(bm);
    }
    hlBeam.visible = false;
    tiltG.add(hlBeam);

    // Lower Angkot body + yellow waist stripe (hollow upper cabin with real pillars, clear glass, & side benches!)
    box(1.92, 0.84, 4.08, bodyGreen, 0, 0.80, 0, tiltG);
    box(1.96, 0.24, 4.12, yellowBand, 0, 0.90, 0, tiltG);
    box(1.86, 0.12, 3.84, roofGreen, 0, 1.98, -0.06, tiltG);
    box(1.76, 0.03, 3.70, headlinerMat, 0, 1.91, -0.06, tiltG, 0, 0, 0, false);
    for (const s of [-0.76, 0.76]) box(0.05, 0.08, 3.1, trimMat, s, 2.08, -0.1, tiltG, 0, 0, 0, false);
    box(0.86, 0.22, 0.06, routeSignMat, 0, 2.04, 1.82, tiltG, 0, 0, 0, false);

    for (const s of [-0.90, 0.90]) {
      box(0.09, 0.78, 0.10, bodyGreen, s, 1.58, 1.84, tiltG, -0.16, 0, 0, false);
      for (const pz of [0.92, -0.25, -1.92]) {
        box(0.09, 0.76, 0.12, bodyGreen, s, 1.58, pz, tiltG, 0, 0, 0, false);
      }
      box(0.03, 0.62, 3.55, cabinGlassMat, s, 1.58, -0.06, tiltG, 0, 0, 0, false);
    }
    box(1.74, 0.72, 0.03, cabinGlassMat, 0, 1.58, 1.88, tiltG, -0.16, 0, 0, false);
    box(1.72, 0.60, 0.03, cabinGlassMat, 0, 1.58, -1.96, tiltG, 0, 0, 0, false);
    box(0.04, 0.05, 1.6, trimMat, -0.97, 1.12, -0.45, tiltG, 0, 0, 0, false);
    const steerWheel = buildCockpitInterior(tiltG, {
      w: 1.76, floorY: 1.08, dashY: 1.32, dashZ: 1.70, roofY: 1.91, driverX: 0.42, seatZ: 1.18, angkotBenches: true,
    });

    box(1.25, 0.26, 0.08, trimMat, 0, 0.78, 2.05, tiltG, 0, 0, 0, false);
    box(1.96, 0.24, 0.18, trimMat, 0, 0.44, 2.06, tiltG);
    box(1.96, 0.22, 0.16, trimMat, 0, 0.44, -2.06, tiltG);
    box(0.46, 0.14, 0.03, plateAngkot, 0, 0.45, 2.16, tiltG, 0, 0, 0, false);
    box(0.46, 0.14, 0.03, plateAngkot, 0, 0.45, -2.15, tiltG, 0, 0, 0, false);
    for (const s of [-1.06, 1.06]) {
      box(0.16, 0.04, 0.05, trimMat, s * 0.96, 1.32, 1.72, tiltG, 0, 0, 0, false);
      box(0.10, 0.22, 0.12, trimMat, s, 1.38, 1.72, tiltG, 0, 0, 0, false);
    }

    for (const s of [-0.72, 0.72]) {
      box(0.32, 0.20, 0.08, hlMat, s, 0.80, 2.05, tiltG, 0, 0, 0, false);
      box(0.12, 0.18, 0.08, s > 0 ? blinkerLMat : blinkerRMat, s * 1.18, 0.80, 2.04, tiltG, 0, 0, 0, false);
      box(0.28, 0.24, 0.08, tlMat, s, 0.78, -2.05, tiltG, 0, 0, 0, false);
    }

    const wheels = [], steerPivots = [];
    for (const [wx, wz, front] of [[-0.95, 1.28, true], [0.95, 1.28, true], [-0.95, -1.28, false], [0.95, -1.28, false]]) {
      box(0.18, 0.45, 0.82, trimMat, wx * 0.96, 0.46, wz, tiltG, 0, 0, 0, false);
      const w = addCarWheel(g, wx, 0.36, wz, 1.02, front);
      wheels.push(w.spin);
      if (w.pivot) steerPivots.push(w.pivot);
    }

    const dimasRider = buildCarDriver(0.42, 1.38, 1.25);
    tiltG.add(dimasRider);
    const passengerSeat = buildCarPassenger(-0.42, 1.38, 1.25);
    tiltG.add(passengerSeat);
    const catSeat = buildCatPassenger(-0.42, 1.26, 1.25);
    tiltG.add(catSeat);
    const goatSeat = buildGoatPassenger(-0.42, 1.24, 1.25);
    tiltG.add(goatSeat);

    return {
      g,
      tiltG,
      steerGroup: null,
      steerWheel,
      steerPivots,
      wheels,
      kickstand: null,
      npcRider: null,
      dimasRider,
      passengerSeat,
      catSeat,
      goatSeat,
      passengerLocal: [-0.42, 2.20, 1.25],
      hlMat,
      tlMat,
      blinkerLMat,
      blinkerRMat,
      hlBeam,
      beamMat,
      hlOrigin: [0, 0.80, 2.08],
      beamLen: 7.2,
      kind: 'angkot',
      label: 'Angkot 04',
      len: 4.4,
      halfW: 1.0,
      halfL: 2.08,
    };
  }

  return { makeScooter, makeCar, makeAngkot, matOf };
}

// ============================================================================
// DIFFERENTIATED REAL-WORLD VEHICLE PHYSICS ENGINE (Motor vs Mobil vs Angkot!)
// ============================================================================
const PROFILES = {
  motor: {
    maxFwd: 16.66,   // exact 60 km/h cap (realistic Indonesian city matic!)
    maxRev: 2.6,     // gentle foot-push backward
    accel: 6.2,      // smooth, controllable progressive CVT acceleration (no wild twitch!)
    brake: 14.5,     // smooth disc brakes
    drag: 2.8,
    maxSteer: 0.48,
    steerSpd: 3.6,
    wheelbase: 1.28,
    grip: 11.5,
    driftGrip: 4.8,
    rollGain: 0.42,  // smooth natural inward corner lean
    maxRoll: 0.34,
    pitchAccel: -0.036,
    pitchBrake: 0.068,
    suspBounce: 0.010,
    radius: 0.56,
    camDist: 3.55,
    camY: 1.82,
    fpEye: [0, 1.58, -0.05],
  },
  car: {
    maxFwd: 16.66,   // exact 60 km/h cap
    maxRev: 6.2,
    accel: 5.8,
    brake: 14.0,
    drag: 2.2,
    maxSteer: 0.46,
    steerSpd: 3.2,
    wheelbase: 2.38,
    grip: 8.6,
    driftGrip: 2.3,  // Spacebar handbrake drift!
    rollGain: -0.22, // NEGATIVE = car body rolls OUTWARD on turns!
    maxRoll: 0.14,
    pitchAccel: -0.028,
    pitchBrake: 0.048,
    suspBounce: 0.014,
    radius: 1.20,
    camDist: 5.5,
    camY: 2.32,
    fpEye: [0.38, 1.32, -0.02], // Indonesian right-hand drive — full view of steering wheel, gauges, windshield & passenger!
  },
  pickup: {
    maxFwd: 15.8,    // ~57 km/h cap
    maxRev: 5.8,
    accel: 5.2,
    brake: 13.0,
    drag: 2.3,
    maxSteer: 0.44,
    steerSpd: 3.0,
    wheelbase: 2.42,
    grip: 8.0,
    driftGrip: 2.1,
    rollGain: -0.24,
    maxRoll: 0.15,
    pitchAccel: -0.032,
    pitchBrake: 0.052,
    suspBounce: 0.018,
    radius: 1.22,
    camDist: 5.8,
    camY: 2.42,
    fpEye: [0.38, 1.41, 0.72],
  },
  angkot: {
    maxFwd: 14.4,    // ~52 km/h cap
    maxRev: 5.2,
    accel: 4.8,
    brake: 11.8,
    drag: 2.4,
    maxSteer: 0.42,
    steerSpd: 2.8,
    wheelbase: 2.58,
    grip: 7.4,
    driftGrip: 3.0,
    rollGain: -0.34, // High-CG soft-suspension outward minibus roll!
    maxRoll: 0.18,
    pitchAccel: -0.036,
    pitchBrake: 0.062,
    suspBounce: 0.030, // noticeably bouncier minibus suspension!
    radius: 1.28,
    camDist: 6.3,
    camY: 2.70,
    fpEye: [0.42, 1.63, 1.02],
  },
};

export function buildVehicles(THREE, scene, town, mats = null, kit = null) {
  const vkit = kit || createVehicleKit(THREE, mats);
  const root = new THREE.Group();
  scene.add(root);

  const list = [];

  function registerVehicle(built, x, z, yaw, source = 'parked', trafficRef = null) {
    const y = town && town.getSurfaceY ? town.getSurfaceY(x, z, 2.5) : 0.05;
    built.g.position.set(x, y, z);
    built.g.rotation.y = yaw;
    if (source === 'parked') root.add(built.g);
    const entry = {
      ...built,
      x, y, z, yaw,
      vx: 0, vz: 0,
      spd: 0,
      steer: 0,
      roll: built.kind === 'motor' && source === 'parked' ? 0.12 : 0,
      pitch: 0,
      drifting: false,
      braking: false,
      source,      // 'parked' | 'traffic' | 'taken'
      trafficRef,  // link to traffic.js vehicle if boarded from live traffic
      driven: false,
      profile: PROFILES[built.kind] || PROFILES.car,
    };
    if (entry.kind === 'motor' && source === 'parked') {
      entry.tiltG.rotation.z = 0.12;
      if (entry.kickstand) entry.kickstand.visible = true;
    }
    list.push(entry);
    return entry;
  }

  // ---------------- Spawn 19 Ready-to-Drive Parked Vehicles across Kota Sukamaju! ----------------
  // 14 Ultra-Detailed Parked Matic Scooters (right outside Kos Bu Ratmi, Warteg, Warnet, Minimarket, Supermarket, Bengkel)
  const parkedBikes = [
    [-39.8, 42.7, 0.3, '#2f4fa8'], [-41.0, 42.7, 0.18, '#d8453a'], // Kos Bu Ratmi (clear of balcony pillars!)
    [-22.6, 37.1, 2.8, '#22242c'], [-21.4, 37.1, 3.0, '#f3efe4'],  // Warteg Bahagia (clear of porch wing walls!)
    [-77.2, 43.8, 0.15, '#d8453a'], [-75.9, 43.8, -0.1, '#2f9e5a'], [-70.8, 43.8, 0.25, '#2f4fa8'], // Warnet
    [-17.4, 7.6, 0.18, '#f3efe4'], [-18.8, 7.6, -0.15, '#d8453a'], // Minimarket 24 Jam (right in front of store entrance!)
    [25.2, 7.5, 0.15, '#22242c'], [26.6, 7.5, 0.1, '#2f4fa8'], [28.0, 7.5, -0.12, '#f4b942'], // Supermarket (clear of glass wall, bush & hydrant!)
    [-49.5, -6.7, 2.9, '#2f9e5a'], [-43.0, -6.7, 3.1, '#d8453a'],  // Bengkel & Pangkalan Ojek (clear of facade!)
  ];
  for (const [x, z, ry, col] of parkedBikes) {
    registerVehicle(vkit.makeScooter(col), x, z, ry, 'parked');
  }

  // 3 Drivable Green Angkots parked neatly in the angled boarding bays of Terminal Bus & Angkot (x = 96, z = 25)!
  for (let i = 0; i < 3; i++) {
    registerVehicle(vkit.makeAngkot(), 101.0 + i * 5.8, 28.4, Math.PI + 0.48, 'parked');
  }

  // 2 Drivable Parked Cars: Blue MPV centered inside marked parking bay east of Supermarket + White Pickup L300 on Pasar apron!
  registerVehicle(vkit.makeCar('#2f78c4', false), 51.8, 11.8, Math.PI, 'parked');
  registerVehicle(vkit.makeCar('#f3efe4', true), 72.6, -14.5, Math.PI, 'parked');

  // Lightweight tire-smoke particle pool for handbrake drifts (24 sprites, 0 allocations per frame!)
  const smokeTex = (() => {
    const c = document.createElement('canvas'); c.width = 64; c.height = 64;
    const x = c.getContext('2d');
    const g = x.createRadialGradient(32, 32, 4, 32, 32, 30);
    g.addColorStop(0, 'rgba(235,238,244,0.65)');
    g.addColorStop(1, 'rgba(235,238,244,0)');
    x.fillStyle = g; x.fillRect(0, 0, 64, 64);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    return t;
  })();
  const smokePool = [];
  for (let i = 0; i < 24; i++) {
    const sm = new THREE.Sprite(new THREE.SpriteMaterial({ map: smokeTex, transparent: true, opacity: 0, depthWrite: false }));
    sm.visible = false;
    root.add(sm);
    smokePool.push({ sp: sm, life: 0, vx: 0, vy: 0, vz: 0 });
  }
  let smokeIdx = 0, smokeTimer = 0;
  function spawnSmoke(x, y, z) {
    const p = smokePool[smokeIdx++ % smokePool.length];
    p.sp.position.set(x, y + 0.18, z);
    p.sp.scale.set(0.55, 0.55, 1);
    p.sp.material.opacity = 0.55;
    p.sp.visible = true;
    p.life = 0.55;
    p.vx = (Math.random() - 0.5) * 0.6;
    p.vy = 0.7 + Math.random() * 0.4;
    p.vz = (Math.random() - 0.5) * 0.6;
  }

  let active = null; // currently driven vehicle entry

  // Register live traffic vehicles so Dimas can also board ANY traffic vehicle!
  function registerTrafficVehicles(trafficList) {
    for (const tv of trafficList) {
      if (!tv.built) continue;
      registerVehicle(tv.built, tv.g.position.x, tv.g.position.z, tv.g.rotation.y, 'traffic', tv);
    }
  }

  // Sync unoccupied traffic entries with their live traffic positions
  function syncTrafficPositions() {
    for (const v of list) {
      if (v.source === 'traffic' && v.trafficRef && !v.driven) {
        v.x = v.trafficRef.g.position.x;
        v.y = v.trafficRef.g.position.y;
        v.z = v.trafficRef.g.position.z;
        v.yaw = v.trafficRef.g.rotation.y;
        v.spd = v.trafficRef.spd * v.trafficRef.dir;
      }
    }
  }

  function findNearest(x, z, maxDist = 3.8) {
    syncTrafficPositions();
    let best = null, bd = maxDist;
    for (const v of list) {
      if (v === active) continue;
      if (v.source === 'traffic' && v.trafficRef && !v.trafficRef.activeNow) continue;
      const d = Math.hypot(v.x - x, v.z - z) - (v.kind === 'motor' ? 0.2 : 0.8);
      if (d < bd) { bd = d; best = v; }
    }
    return best;
  }

  // Dynamic foot collision against unoccupied parked vehicles (so Dimas never walks through parked bikes/cars/angkots!)
  function isBlockedByParked(x, z, footY = 0) {
    if (footY > 1.05) return false;
    for (const v of list) {
      if (v === active || v.source === 'traffic') continue;
      const dx = x - v.x, dz = z - v.z;
      if (Math.abs(dx) > 2.8 || Math.abs(dz) > 2.8) continue;
      const c = Math.cos(-v.yaw), s = Math.sin(-v.yaw);
      const lx = dx * c + dz * s;
      const lz = -dx * s + dz * c;
      if (Math.abs(lx) < v.halfW + 0.25 && Math.abs(lz) < v.halfL + 0.25) return true;
    }
    return false;
  }

  function enterVehicle(v) {
    if (!v || active) return false;
    syncTrafficPositions();
    // If hijacking/borrowing a live traffic vehicle, detach it cleanly from AI lane loop!
    if (v.source === 'traffic' && v.trafficRef) {
      v.trafficRef.taken = true;
      v.source = 'taken';
      v.spd = 0; v.vx = 0; v.vz = 0;
      if (v.npcRider) v.npcRider.visible = false;
    }
    active = v;
    v.driven = true;
    v.vx = 0; v.vz = 0; v.spd = 0; v.steer = 0;
    if (v.kickstand) v.kickstand.visible = false;
    if (v.dimasRider) v.dimasRider.visible = true;
    return true;
  }

  function exitVehicle(blockedFn) {
    if (!active) return null;
    const v = active;
    v.driven = false;
    v.spd = 0; v.vx = 0; v.vz = 0; v.drifting = false; v.braking = false;
    if (v.dimasRider) v.dimasRider.visible = false;
    if (v.passengerSeat) v.passengerSeat.visible = false;
    if (v.catSeat) v.catSeat.visible = false;
    if (v.goatSeat) v.goatSeat.visible = false;
    if (v.kind === 'motor') {
      v.roll = 0.12;
      v.pitch = 0;
      v.tiltG.rotation.set(0, 0, 0.12);
      if (v.kickstand) v.kickstand.visible = true;
    } else {
      v.roll = 0; v.pitch = 0;
      v.tiltG.rotation.set(0, 0, 0);
    }
    active = null;
    // Find clean dismount spot to the left or right of the vehicle (Indonesian left curb first!)
    const sideDist = v.halfW + 1.05;
    const candidates = [
      [v.x + Math.cos(v.yaw) * sideDist, v.z - Math.sin(v.yaw) * sideDist],
      [v.x - Math.cos(v.yaw) * sideDist, v.z + Math.sin(v.yaw) * sideDist],
      [v.x - Math.sin(v.yaw) * (v.halfL + 1.0), v.z - Math.cos(v.yaw) * (v.halfL + 1.0)],
      [v.x, v.z],
    ];
    for (const [ex, ez] of candidates) {
      if (!blockedFn || !blockedFn(ex, ez, v.y)) {
        return { x: ex, y: town ? town.getSurfaceY(ex, ez, v.y + 0.6) : v.y, z: ez, yaw: v.yaw + Math.PI };
      }
    }
    return { x: v.x, y: v.y, z: v.z, yaw: v.yaw + Math.PI };
  }

  // Vehicle world collision check (checks front & rear bumper circles against solid town colliders!)
  function vehicleBlocked(nx, nz, yaw, v) {
    if (nx < -184 || nx > 168 || nz < -164 || nz > 164) return true;
    const sinY = Math.sin(yaw), cosY = Math.cos(yaw);
    const r = v.profile.radius * 0.78;
    const checks = v.kind === 'motor'
      ? [[nx + sinY * 0.66, nz + cosY * 0.66], [nx - sinY * 0.56, nz - cosY * 0.56]]
      : [[nx + sinY * 1.18, nz + cosY * 1.18], [nx, nz], [nx - sinY * 1.15, nz - cosY * 1.15]];
    for (const [cx, cz] of checks) {
      // Block against all solid town walls/poles/trees/rivers (except low ground curbs)
      for (let i = 0; i < town.colliders.length; i++) {
        const [a, b, c, d, maxY] = town.colliders[i];
        if (maxY !== undefined && maxY < 0.4) continue;
        if (cx > a - r && cx < c + r && cz > b - r && cz < d + r) return true;
      }
      // Also prevent driving straight into high vertical cliffs (e.g. Stasiun 0.90m peron or Masjid 0.60m terrace!)
      if (town.hasHighStep && town.hasHighStep(cx, cz, v.y, 0.36)) return true;
      // Avoid clipping into other unoccupied parked vehicles
      for (const o of list) {
        if (o === v || o.source === 'traffic') continue;
        if (Math.hypot(cx - o.x, cz - o.z) < r + o.halfW * 0.85) return true;
      }
    }
    return false;
  }

  // Dynamic real SpotLight aligned 100% identically with the driven vehicle's headlamp lens & downward low-beam angle!
  const headSpot = new THREE.SpotLight('#fff0c4', 0, 28, Math.PI / 4.8, 0.70, 1.45);
  scene.add(headSpot);
  scene.add(headSpot.target);

  // Fast 2D wall-clipping ray for volumetric headlight beams (stops cleanly at buildings/walls, never pokes through!)
  function measureBeamClip(ox, oz, dx, dz, maxLen) {
    if (!town || !town.colliders) return maxLen;
    for (let d = 0.4; d <= maxLen; d += 0.35) {
      const px = ox + dx * d, pz = oz + dz * d;
      for (const [a, b, c, dd, maxY] of town.colliders) {
        if ((maxY === undefined ? 99 : maxY) < 0.8) continue;
        if (px > a && px < c && pz > b && pz < dd) return Math.max(0.25, d - 0.1);
      }
    }
    return maxLen;
  }

  function update(dt, t, input, isNight, mistStrength = 0) {
    // Update tire-smoke drift puffs
    for (const p of smokePool) {
      if (p.life <= 0) continue;
      p.life -= dt;
      if (p.life <= 0) { p.sp.visible = false; continue; }
      p.sp.position.x += p.vx * dt;
      p.sp.position.y += p.vy * dt;
      p.sp.position.z += p.vz * dt;
      const sc = 0.55 + (0.55 - p.life) * 2.2;
      p.sp.scale.set(sc, sc, 1);
      p.sp.material.opacity = (p.life / 0.55) * 0.45;
    }

    const blinkOn = Math.floor(t * 5.2) % 2 === 0;
    const beamOpacity = isNight ? (0.14 + mistStrength * 0.14) : 0;

    // REALISTIC LIGHT LOGIC: Parked/unused vehicles keep ALL lights OFF; only turn on when driven!
    for (const v of list) {
      if (v.source === 'traffic' && !v.driven) continue;
      if (v.driven) {
        if (v.hlMat) {
          if (isNight) v.hlMat.color.setRGB(1.65, 1.52, 1.15);
          else v.hlMat.color.set('#e2ddc4');
        }
        if (v.drlMat) v.drlMat.color.set(isNight ? '#eefaff' : '#d2dde6');
        if (v.tlMat) {
          if (v.braking) v.tlMat.color.setRGB(1.85, 0.18, 0.16);
          else if (isNight) v.tlMat.color.setRGB(1.25, 0.16, 0.15);
          else v.tlMat.color.set('#7a2426');
        }
        if (v.hlBeam) {
          const showBeam = isNight;
          v.hlBeam.visible = showBeam;
          if (showBeam && v.beamMat && v.beamMat.uniforms) {
            v.beamMat.uniforms.uOpacity.value = beamOpacity;
            const fwdX = Math.sin(v.yaw), fwdZ = Math.cos(v.yaw);
            const [, , hlZ] = v.hlOrigin || [0, 0.78, v.halfL];
            const clip = measureBeamClip(v.x + fwdX * hlZ, v.z + fwdZ * hlZ, fwdX, fwdZ, v.beamLen || 6.2);
            v.hlBeam.scale.z = Math.max(0.06, clip / (v.beamLen || 6.2));
          }
        }
        if (v.blinkerLMat && v.blinkerRMat) {
          const leftOn = v.steer > 0.08 && blinkOn;
          const rightOn = v.steer < -0.08 && blinkOn;
          v.blinkerLMat.color.setRGB(leftOn ? 1.9 : 0.35, leftOn ? 1.15 : 0.22, leftOn ? 0.08 : 0.06);
          v.blinkerRMat.color.setRGB(rightOn ? 1.9 : 0.35, rightOn ? 1.15 : 0.22, rightOn ? 0.08 : 0.06);
        }
      } else {
        // Parked & unoccupied -> ALL lights OFF!
        if (v.hlMat) v.hlMat.color.set('#767d8a');
        if (v.drlMat) v.drlMat.color.set('#6d7480');
        if (v.tlMat) v.tlMat.color.set('#4c181a');
        if (v.hlBeam) v.hlBeam.visible = false;
        if (v.blinkerLMat) v.blinkerLMat.color.set('#543410');
        if (v.blinkerRMat) v.blinkerRMat.color.set('#543410');
      }
    }

    if (!active) {
      headSpot.intensity = 0;
      return null;
    }

    const v = active;
    const P = v.profile;
    const rawThrottle = input.throttle || 0; // +1 gas, -1 brake/reverse
    const steerIn = input.steer || 0;        // +1 left, -1 right
    const handbrake = !!input.handbrake;
    // Smooth progressive throttle ramp (eliminates twitchy wild launch on motor!)
    if (v.smoothThr === undefined) v.smoothThr = 0;
    const thrRate = rawThrottle > 0.05 ? 3.8 : 9.0;
    v.smoothThr += (rawThrottle - v.smoothThr) * Math.min(1, dt * thrRate);
    const throttle = Math.abs(rawThrottle) < 0.05 && Math.abs(v.smoothThr) < 0.04 ? 0 : v.smoothThr;

    // 1. Steering angle with speed-sensitive stability (tighter at low speed, steady at high speed!)
    const speedMag = Math.hypot(v.vx, v.vz);
    const speedFactor = 1 / (1 + speedMag * (v.kind === 'motor' ? 0.045 : 0.055));
    const targetSteer = steerIn * P.maxSteer * speedFactor;
    v.steer += (targetSteer - v.steer) * Math.min(1, dt * (steerIn ? P.steerSpd : P.steerSpd * 1.9));

    // Decompose velocity into vehicle forward (+sin(yaw), +cos(yaw)) & right (+cos(yaw), -sin(yaw))
    const fwdX = Math.sin(v.yaw), fwdZ = Math.cos(v.yaw);
    const rightX = Math.cos(v.yaw), rightZ = -Math.sin(v.yaw);
    let vFwd = v.vx * fwdX + v.vz * fwdZ;
    let vLat = v.vx * rightX + v.vz * rightZ;

    // 2. Longitudinal acceleration, braking, reverse, & engine drag
    let accelCmd = 0;
    v.braking = false;
    if (handbrake && Math.abs(vFwd) > 0.5) {
      v.braking = true;
      accelCmd = -Math.sign(vFwd) * P.brake * (v.kind === 'motor' ? 0.85 : 0.52);
    } else if (throttle > 0.05) {
      if (vFwd < -0.5) { v.braking = true; accelCmd = P.brake; }
      else accelCmd = throttle * P.accel * (1 - Math.max(0, vFwd) / (P.maxFwd * 1.15));
    } else if (throttle < -0.05) {
      if (vFwd > 0.5) { v.braking = true; accelCmd = -P.brake; }
      else accelCmd = throttle * (P.accel * 0.65);
    } else {
      // Natural rolling + engine braking drag
      const dragDecel = Math.sign(vFwd) * Math.min(Math.abs(vFwd), P.drag * dt);
      vFwd -= dragDecel;
    }

    vFwd += accelCmd * dt;
    vFwd = Math.max(-P.maxRev, Math.min(P.maxFwd, vFwd));
    if (Math.abs(vFwd) < 0.06 && Math.abs(throttle) < 0.05) vFwd = 0;

    // 3. Differentiated Lateral Grip & Yaw Rate (Ackermann Bicycle Model + Drift!)
    const isDrifting = handbrake && Math.abs(vFwd) > 5.5 && Math.abs(steerIn) > 0.15;
    v.drifting = isDrifting;
    const latGrip = isDrifting ? P.driftGrip : P.grip;
    const yawRate = (vFwd / P.wheelbase) * Math.tan(v.steer) * (isDrifting ? 1.42 : 1.0);
    v.yaw += yawRate * dt;

    // Recompute basis after yaw update & apply lateral tire friction (preserves slip during drift!)
    const nFwdX = Math.sin(v.yaw), nFwdZ = Math.cos(v.yaw);
    const nRightX = Math.cos(v.yaw), nRightZ = -Math.sin(v.yaw);
    vLat += -vFwd * yawRate * (isDrifting ? 0.38 : 0.06) * dt;
    vLat *= Math.exp(-latGrip * dt);

    v.vx = nFwdX * vFwd + nRightX * vLat;
    v.vz = nFwdZ * vFwd + nRightZ * vLat;
    v.spd = vFwd;

    // 4. Move with smooth wall-sliding collision response!
    const nx = v.x + v.vx * dt;
    const nz = v.z + v.vz * dt;
    if (!vehicleBlocked(nx, nz, v.yaw, v)) {
      v.x = nx; v.z = nz;
    } else if (!vehicleBlocked(nx, v.z, v.yaw, v)) {
      v.x = nx; v.vz *= -0.15; v.vx *= 0.72;
    } else if (!vehicleBlocked(v.x, nz, v.yaw, v)) {
      v.z = nz; v.vx *= -0.15; v.vz *= 0.72;
    } else {
      v.vx *= -0.22; v.vz *= -0.22; v.spd *= -0.22;
    }

    // 5. Terrain Elevation + Front/Rear Axle Slope Pitch (tilts climbing Kali Sukamaju bridge!)
    const halfWB = P.wheelbase * 0.5;
    const yFront = town ? town.getSurfaceY(v.x + nFwdX * halfWB, v.z + nFwdZ * halfWB, v.y + 0.55) : 0.07;
    const yRear = town ? town.getSurfaceY(v.x - nFwdX * halfWB, v.z - nFwdZ * halfWB, v.y + 0.55) : 0.07;
    const targetY = (yFront + yRear) * 0.5;
    v.y += (targetY - v.y) * Math.min(1, dt * 18);
    const slopePitch = Math.atan2(yRear - yFront, P.wheelbase);

    // 6. Differentiated Body Dynamics:
    //    - Motor: INWARD lean into corners (rollGain > 0) + handlebar rotation + brake nose-dive!
    //    - Mobil / Angkot: OUTWARD body roll (rollGain < 0) + suspension bounce + Ackermann wheel steering!
    const latAccel = vFwd * yawRate;
    const targetRoll = Math.max(-P.maxRoll, Math.min(P.maxRoll, -latAccel * P.rollGain * 0.055));
    v.roll += (targetRoll - v.roll) * Math.min(1, dt * (v.kind === 'motor' ? 8.5 : 6.0));

    const dynPitch = v.braking ? P.pitchBrake * Math.min(1, Math.abs(vFwd) / 8)
      : (throttle > 0.1 ? P.pitchAccel * Math.min(1, Math.abs(vFwd) / 10 + 0.3) : 0);
    v.pitch += ((slopePitch + dynPitch) - v.pitch) * Math.min(1, dt * 10);
    const bounceY = Math.sin(t * (10 + speedMag * 0.8)) * P.suspBounce * Math.min(1, speedMag / 10);

    // Apply transforms!
    v.g.position.set(v.x, v.y, v.z);
    v.g.rotation.y = v.yaw;
    v.tiltG.position.y = Math.max(0, bounceY);
    v.tiltG.rotation.z = v.roll;
    v.tiltG.rotation.x = v.pitch;

    // Spin wheels, hide driver head in 1st-person cockpit view, & turn handlebars/steering wheel/Ackermann wheels!
    if (v.dimasRider) v.dimasRider.visible = !input.isFp;
    const wheelRadius = v.kind === 'motor' ? 0.28 : 0.35;
    for (const wh of v.wheels) wh.rotation.x += (vFwd / wheelRadius) * dt;
    if (v.steerGroup) v.steerGroup.rotation.y = v.steer * 0.95;
    if (v.steerWheel) v.steerWheel.rotation.z = v.steer * 2.4;
    for (const pv of v.steerPivots) pv.rotation.y = v.steer;

    // Animate cute seated cat tail sway while riding!
    if (v.catSeat && v.catSeat.visible && v.catSeat.userData && v.catSeat.userData.tailPivot) {
      v.catSeat.userData.tailPivot.rotation.z = Math.sin(t * 5.2) * 0.28;
    }

    // Tire smoke puffs when drifting!
    if (isDrifting) {
      smokeTimer -= dt;
      if (smokeTimer <= 0) {
        smokeTimer = 0.045;
        const rx = v.x - nFwdX * (v.halfL * 0.72), rz = v.z - nFwdZ * (v.halfL * 0.72);
        if (v.kind === 'motor') {
          spawnSmoke(rx, v.y, rz);
        } else {
          spawnSmoke(rx + nRightX * 0.75, v.y, rz + nRightZ * 0.75);
          spawnSmoke(rx - nRightX * 0.75, v.y, rz - nRightZ * 0.75);
        }
      }
    }

    // Aim real dynamic SpotLight along the EXACT SAME headlamp lens origin & downward pitch (+0.08 rad) as hlBeam!
    if (isNight) {
      const [, hlY, hlZ] = v.hlOrigin || [0, 0.80, v.halfL];
      const ox = v.x + nFwdX * hlZ;
      const oy = v.y + hlY;
      const oz = v.z + nFwdZ * hlZ;
      const beamDist = 11.0;
      const pitchDown = 0.08;
      headSpot.intensity = 12.5;
      headSpot.position.set(ox, oy, oz);
      headSpot.target.position.set(ox + nFwdX * beamDist, oy - beamDist * Math.sin(pitchDown), oz + nFwdZ * beamDist);
    } else {
      headSpot.intensity = 0;
    }

    return {
      x: v.x, y: v.y, z: v.z, yaw: v.yaw,
      spd: v.spd,
      kmh: Math.min(60, Math.round(Math.abs(v.spd) * 3.6)),
      kind: v.kind,
      label: v.label,
      drifting: v.drifting,
      braking: v.braking,
      roll: v.roll,
      steer: v.steer,
      profile: P,
    };
  }

  function setPassenger(shirtCol = null, who = 'human') {
    if (!active) return false;
    if (active.passengerSeat) active.passengerSeat.visible = false;
    if (active.catSeat) active.catSeat.visible = false;
    if (active.goatSeat) active.goatSeat.visible = false;
    if (!shirtCol) return true;
    if (who === 'kucing' && active.catSeat) {
      active.catSeat.visible = true;
      if (active.catSeat.userData && active.catSeat.userData.furMat) {
        active.catSeat.userData.furMat.color.set(shirtCol);
      }
      return true;
    }
    if (who === 'kambing' && active.goatSeat) {
      active.goatSeat.visible = true;
      return true;
    }
    if (active.passengerSeat) {
      active.passengerSeat.visible = true;
      if (active.passengerSeat.userData && active.passengerSeat.userData.shirtMat) {
        active.passengerSeat.userData.shirtMat.color.set(shirtCol);
      }
    }
    return true;
  }

  function getPassengerWorldPos() {
    if (!active) return null;
    const [lx, ly, lz] = active.passengerLocal || [0, 1.85, -0.5];
    const c = Math.cos(active.yaw), s = Math.sin(active.yaw);
    return {
      x: active.x + lx * c + lz * s,
      y: active.y + ly,
      z: active.z - lx * s + lz * c,
    };
  }

  return {
    root,
    list,
    kit: vkit,
    registerTrafficVehicles,
    findNearest,
    isBlockedByParked,
    enterVehicle,
    exitVehicle,
    setPassenger,
    getPassengerWorldPos,
    getActive: () => active,
    update,
  };
}
