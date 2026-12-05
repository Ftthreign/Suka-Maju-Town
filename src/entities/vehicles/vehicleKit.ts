import * as THREE from "three";
import type { MaterialLib } from "@/engine/materials";
import type {
  BuiltVehicleModel,
  ScooterBuildOptions,
  VehicleKit,
} from "@/types/vehicle";

interface CockpitConfig {
  w?: number;
  floorY?: number;
  dashY?: number;
  dashZ?: number;
  roofY?: number;
  driverX?: number;
  seatZ?: number;
  rearBenchZ?: number | null;
  angkotBenches?: boolean;
}

/**
 * Shared sculpted 3D vehicle builders: Indonesian matic scooter (Vario/NMAX),
 * MPV, Pickup L300, Angkot 04, and animated riders/passengers (Dimas, NPC, companion, cat, goat).
 */
export function createVehicleKit(mats: MaterialLib | null = null): VehicleKit {
  const MC = new Map<string, THREE.MeshStandardMaterial>();
  const matOf = (
    c: string,
    rough = 0.26,
    metal = 0.26,
  ): THREE.MeshStandardMaterial => {
    const key = `${c}|${rough}|${metal}`;
    const existing = MC.get(key);
    if (existing) return existing;
    let mat: THREE.MeshStandardMaterial;
    if (
      mats &&
      (c === "#bfe6f5" ||
        c === "#9fd0e8" ||
        c === "#8cc8ee" ||
        c === "#26354d")
    ) {
      mat = mats.glass(c);
    } else if (mats) {
      mat = mats.glossy(c, rough, metal);
    } else {
      mat = new THREE.MeshStandardMaterial({
        color: c,
        roughness: rough,
        metalness: metal,
      });
    }
    MC.set(key, mat);
    return mat;
  };

  const rubberMat = new THREE.MeshStandardMaterial({
    color: "#1b1c21",
    roughness: 0.88,
    metalness: 0.04,
  });
  const rimMat = matOf("#d4dae3", 0.18, 0.84);
  const chromeMat = matOf("#e4eaf2", 0.12, 0.92);
  const trimMat = new THREE.MeshStandardMaterial({
    color: "#24272f",
    roughness: 0.62,
    metalness: 0.16,
  });
  const matteBlack = new THREE.MeshStandardMaterial({
    color: "#1c1e24",
    roughness: 0.82,
    metalness: 0.08,
  });
  const seatMat = new THREE.MeshStandardMaterial({
    color: "#26232c",
    roughness: 0.78,
  });
  const windScreenMat = new THREE.MeshStandardMaterial({
    color: "#182436",
    roughness: 0.12,
    metalness: 0.25,
    transparent: true,
    opacity: 0.72,
  });
  const woodCrateMat = mats
    ? mats.matte("#c2945c", "wood", 1, 1, 0.85)
    : new THREE.MeshStandardMaterial({ color: "#c2945c", roughness: 0.85 });
  const gallonMat = matOf("#56b8e8", 0.16, 0.1);
  const redCaliperMat = matOf("#e0342c", 0.25, 0.35);
  const dashMat = new THREE.MeshBasicMaterial({ color: "#42e8ff" });

  function makeBeamShaderMat(): THREE.ShaderMaterial {
    return new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      uniforms: {
        uColor: { value: new THREE.Color("#fff2c4") },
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
          float distFade = smoothstep(0.0, 0.72, vUv.y) * smoothstep(1.0, 0.90, vUv.y);
          float alpha = edge * distFade * uOpacity;
          gl_FragColor = vec4(uColor * alpha, alpha);
        }
      `,
    });
  }

  function makeApexConeGeo(radius: number, len: number): THREE.ConeGeometry {
    const g = new THREE.ConeGeometry(radius, len, 20, 1, true);
    g.translate(0, -len / 2, 0);
    g.rotateX(-Math.PI / 2);
    return g;
  }
  const motorBeamGeo = makeApexConeGeo(0.95, 6.2);
  const carBeamGeo = makeApexConeGeo(1.05, 7.2);

  function makePlateMat(
    text: string,
    bg = "#15171c",
    fg = "#ffffff",
  ): THREE.MeshBasicMaterial {
    const c = document.createElement("canvas");
    c.width = 160;
    c.height = 52;
    const ctx = c.getContext("2d");
    if (ctx) {
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, 160, 52);
      ctx.strokeStyle = fg;
      ctx.lineWidth = 3;
      ctx.strokeRect(3, 3, 154, 46);
      ctx.fillStyle = fg;
      ctx.font = "bold 26px Segoe UI, Arial, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(text, 80, 27);
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return new THREE.MeshBasicMaterial({ map: t });
  }
  const platePrivate = makePlateMat("B 1842 SKM", "#16181e", "#ffffff");
  const plateAngkot = makePlateMat("B 1042 UY", "#ffd23f", "#141418");
  const plateMotor = makePlateMat("B 4921 KSM", "#16181e", "#ffffff");
  const routeSignMat = makePlateMat("04 SUKAMAJU", "#1e6e3e", "#ffe670");

  const box = (
    w: number,
    h: number,
    d: number,
    m: string | THREE.Material,
    x: number,
    y: number,
    z: number,
    par: THREE.Object3D,
    rx = 0,
    ry = 0,
    rz = 0,
    cast = true,
  ) => {
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(w, h, d),
      typeof m === "string" ? matOf(m) : m,
    );
    mesh.position.set(x, y, z);
    if (rx) mesh.rotation.x = rx;
    if (ry) mesh.rotation.y = ry;
    if (rz) mesh.rotation.z = rz;
    mesh.castShadow = cast;
    mesh.receiveShadow = true;
    par.add(mesh);
    return mesh;
  };

  const cyl = (
    rt: number,
    rb: number,
    h: number,
    m: string | THREE.Material,
    x: number,
    y: number,
    z: number,
    seg: number,
    par: THREE.Object3D,
    rx = 0,
    rz = 0,
    cast = true,
  ) => {
    const mesh = new THREE.Mesh(
      new THREE.CylinderGeometry(rt, rb, h, seg),
      typeof m === "string" ? matOf(m) : m,
    );
    mesh.position.set(x, y, z);
    if (rx) mesh.rotation.x = rx;
    if (rz) mesh.rotation.z = rz;
    mesh.castShadow = cast;
    par.add(mesh);
    return mesh;
  };

  const carTireGeo = new THREE.CylinderGeometry(0.35, 0.35, 0.22, 14);
  carTireGeo.rotateZ(Math.PI / 2);
  const carRimGeo = new THREE.CylinderGeometry(0.21, 0.21, 0.24, 10);
  carRimGeo.rotateZ(Math.PI / 2);
  const carHubGeo = new THREE.CylinderGeometry(0.08, 0.08, 0.26, 8);
  carHubGeo.rotateZ(Math.PI / 2);

  const bikeTorusGeo = new THREE.TorusGeometry(0.215, 0.068, 10, 18);
  bikeTorusGeo.rotateY(Math.PI / 2);
  const bikeRimRingGeo = new THREE.TorusGeometry(0.155, 0.018, 6, 16);
  bikeRimRingGeo.rotateY(Math.PI / 2);
  const bikeHubGeo = new THREE.CylinderGeometry(0.055, 0.055, 0.095, 10);
  bikeHubGeo.rotateZ(Math.PI / 2);
  const bikeDiscGeo = new THREE.CylinderGeometry(0.115, 0.115, 0.012, 12);
  bikeDiscGeo.rotateZ(Math.PI / 2);
  const bikeSpokeGeo = new THREE.BoxGeometry(0.025, 0.28, 0.024);

  function addCarWheel(
    par: THREE.Object3D,
    x: number,
    y: number,
    z: number,
    scale = 1.0,
    steerable = false,
  ) {
    const pivot = new THREE.Group();
    pivot.position.set(x, y, z);
    par.add(pivot);
    const wg = new THREE.Group();
    wg.scale.setScalar(scale);
    const t = new THREE.Mesh(carTireGeo, rubberMat);
    t.castShadow = true;
    wg.add(t);
    wg.add(new THREE.Mesh(carRimGeo, rimMat));
    wg.add(new THREE.Mesh(carHubGeo, trimMat));
    wg.add(new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.36, 0.055), trimMat));
    wg.add(new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.055, 0.36), trimMat));
    pivot.add(wg);
    return { pivot: steerable ? pivot : null, spin: wg };
  }

  function addScooterWheel(
    par: THREE.Object3D,
    y: number,
    z: number,
    withDisc = true,
  ) {
    const wg = new THREE.Group();
    wg.position.set(0, y, z);
    const tire = new THREE.Mesh(bikeTorusGeo, rubberMat);
    tire.castShadow = true;
    wg.add(tire);
    wg.add(new THREE.Mesh(bikeRimRingGeo, rimMat));
    wg.add(new THREE.Mesh(bikeHubGeo, trimMat));
    for (let i = 0; i < 3; i++) {
      const sp = new THREE.Mesh(bikeSpokeGeo, rimMat);
      sp.rotation.x = (i / 3) * Math.PI;
      wg.add(sp);
    }
    if (withDisc) {
      const disc = new THREE.Mesh(bikeDiscGeo, chromeMat);
      disc.position.x = 0.058;
      wg.add(disc);
    }
    par.add(wg);
    return wg;
  }

  const UP_VEC = new THREE.Vector3(0, 1, 0);
  const jointGeo = new THREE.SphereGeometry(1, 10, 8);

  function limbBetween(
    par: THREE.Object3D,
    pA: readonly [number, number, number],
    pB: readonly [number, number, number],
    rA: number,
    rB: number,
    mat: THREE.Material,
    capA = true,
    capB = true,
  ) {
    const a = new THREE.Vector3(pA[0], pA[1], pA[2]);
    const b = new THREE.Vector3(pB[0], pB[1], pB[2]);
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
      sA.scale.setScalar(rA);
      sA.position.copy(a);
      par.add(sA);
    }
    if (capB) {
      const sB = new THREE.Mesh(jointGeo, mat);
      sB.scale.setScalar(rB);
      sB.position.copy(b);
      par.add(sB);
    }
  }

  function makeCartoonFaceTex(
    opts: {
      skin?: string;
      hair?: string;
      mustache?: boolean;
      smile?: boolean;
    } = {},
  ) {
    const {
      skin = "#f0bf96",
      hair = "#2b1d2a",
      mustache = false,
      smile = true,
    } = opts;
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 256;
    const x = c.getContext("2d");
    const INK = "#4b2346";
    if (x) {
      x.fillStyle = skin;
      x.fillRect(0, 0, 512, 256);
      x.fillStyle = hair;
      x.fillRect(0, 0, 512, 76);
      x.fillRect(226, 60, 286, 130);
      x.beginPath();
      x.moveTo(40, 74);
      x.quadraticCurveTo(128, 52, 216, 74);
      x.lineTo(216, 0);
      x.lineTo(40, 0);
      x.closePath();
      x.fill();

      x.fillStyle = "rgba(232,120,126,0.34)";
      x.beginPath();
      x.ellipse(82, 150, 15, 9, 0, 0, 7);
      x.fill();
      x.beginPath();
      x.ellipse(174, 150, 15, 9, 0, 0, 7);
      x.fill();

      for (const ex of [98, 158]) {
        x.fillStyle = "#ffffff";
        x.strokeStyle = INK;
        x.lineWidth = 4.5;
        x.beginPath();
        x.ellipse(ex, 124, 17, 19, 0, 0, 7);
        x.fill();
        x.stroke();
        x.fillStyle = "#26182c";
        x.beginPath();
        x.arc(ex, 126, 7.5, 0, 7);
        x.fill();
        x.fillStyle = "#ffffff";
        x.beginPath();
        x.arc(ex - 3, 122, 2.8, 0, 7);
        x.fill();
        x.strokeStyle = INK;
        x.lineWidth = 4.5;
        x.lineCap = "round";
        x.beginPath();
        x.moveTo(ex - 13, 98);
        x.quadraticCurveTo(ex, 92, ex + 13, 98);
        x.stroke();
      }

      x.strokeStyle = "#b87e5c";
      x.lineWidth = 3.5;
      x.lineCap = "round";
      x.beginPath();
      x.moveTo(128, 134);
      x.quadraticCurveTo(132, 141, 126, 144);
      x.stroke();

      if (mustache) {
        x.fillStyle = hair;
        x.beginPath();
        x.ellipse(118, 152, 14, 5, -0.15, 0, 7);
        x.fill();
        x.beginPath();
        x.ellipse(138, 152, 14, 5, 0.15, 0, 7);
        x.fill();
      }

      x.strokeStyle = INK;
      x.lineWidth = 4.5;
      x.lineCap = "round";
      x.beginPath();
      if (smile) x.arc(128, 154, 15, 0.18 * Math.PI, 0.82 * Math.PI);
      else {
        x.moveTo(116, 162);
        x.lineTo(140, 162);
      }
      x.stroke();
    }

    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }

  const dimasFaceTex = makeCartoonFaceTex({
    skin: "#f0bf96",
    hair: "#2b1d2a",
    smile: true,
  });
  const npcFaceTexA = makeCartoonFaceTex({
    skin: "#c98a5a",
    hair: "#1e1619",
    mustache: true,
    smile: true,
  });
  const npcFaceTexB = makeCartoonFaceTex({
    skin: "#d9a07a",
    hair: "#221820",
    mustache: false,
    smile: true,
  });
  const headSphereGeo = new THREE.SphereGeometry(0.205, 22, 16);
  const earGeo = new THREE.SphereGeometry(0.045, 8, 6);
  const helmetShellGeo = new THREE.SphereGeometry(
    0.228,
    20,
    14,
    0,
    Math.PI * 2,
    0,
    Math.PI * 0.54,
  );
  const helmetRimGeo = new THREE.TorusGeometry(0.226, 0.015, 7, 22);
  helmetRimGeo.rotateX(Math.PI / 2);
  const bogoVisorGeo = new THREE.SphereGeometry(
    0.236,
    16,
    8,
    Math.PI * 0.14,
    Math.PI * 0.72,
    Math.PI * 0.34,
    Math.PI * 0.18,
  );
  const clearVisorMat = new THREE.MeshStandardMaterial({
    color: "#8ad0f5",
    roughness: 0.08,
    metalness: 0.25,
    transparent: true,
    opacity: 0.45,
  });

  function buildCartoonHead(
    isDimas: boolean,
    helmetCol: string | null = null,
    altNpc = false,
  ) {
    const hg = new THREE.Group();
    const skinCol = isDimas ? "#f0bf96" : altNpc ? "#d9a07a" : "#c98a5a";
    const hairCol = isDimas ? "#2b1d2a" : "#1e1619";
    const skinMat = new THREE.MeshStandardMaterial({
      color: skinCol,
      roughness: 0.72,
    });
    const hairMat = new THREE.MeshStandardMaterial({
      color: hairCol,
      roughness: 0.85,
    });
    const faceMat = new THREE.MeshStandardMaterial({
      map: isDimas ? dimasFaceTex : altNpc ? npcFaceTexB : npcFaceTexA,
      roughness: 0.72,
    });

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
      const spikes: Array<[number, number, number, number]> = helmetCol
        ? [
            [-0.075, 0.085, 0.165, 0.45],
            [0, 0.095, 0.175, 0.4],
            [0.075, 0.085, 0.165, 0.45],
          ]
        : [
            [-0.1, 0.18, 0.09, 0.3],
            [0, 0.21, 0.1, 0.2],
            [0.1, 0.18, 0.09, 0.3],
            [-0.07, 0.2, -0.04, -0.2],
            [0.07, 0.2, -0.04, -0.2],
          ];
      for (const [sx, sy, sz, rx] of spikes) {
        const sp = new THREE.Mesh(
          new THREE.ConeGeometry(0.036, 0.075, 5),
          hairMat,
        );
        sp.position.set(sx, sy, sz);
        sp.rotation.x = rx;
        hg.add(sp);
      }
    }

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
        const pad = new THREE.Mesh(
          new THREE.BoxGeometry(0.045, 0.13, 0.12),
          hMat,
        );
        pad.position.set(s * 0.21, -0.07, -0.02);
        helmGrp.add(pad);
      }
    }
    return hg;
  }

  function buildRider(
    jacketCol: string,
    helmetCol: string,
    isDimas = false,
  ) {
    const rg = new THREE.Group();
    const shirtCol = isDimas ? "#f4b942" : jacketCol;
    const pantsCol = isDimas ? "#3d4f7c" : "#26344a";
    const skinCol = isDimas ? "#f0bf96" : "#c98a5a";
    const shoeCol = isDimas ? "#3aa0d8" : "#24262e";

    const shirtMat = new THREE.MeshStandardMaterial({
      color: shirtCol,
      roughness: 0.78,
    });
    const pocketMat = new THREE.MeshStandardMaterial({
      color: "#d9962a",
      roughness: 0.8,
    });
    const pantsMat = new THREE.MeshStandardMaterial({
      color: pantsCol,
      roughness: 0.84,
    });
    const skinMat = new THREE.MeshStandardMaterial({
      color: skinCol,
      roughness: 0.74,
    });
    const sockMat = new THREE.MeshStandardMaterial({
      color: "#f6f4ee",
      roughness: 0.82,
    });
    const shoeMat = new THREE.MeshStandardMaterial({
      color: shoeCol,
      roughness: 0.72,
    });
    const soleMat = new THREE.MeshStandardMaterial({
      color: "#f2f0ea",
      roughness: 0.85,
    });

    limbBetween(
      rg,
      [0, 0.9, -0.22],
      [0, 1.35, -0.14],
      0.155,
      0.175,
      shirtMat,
      true,
      true,
    );
    if (isDimas) {
      box(
        0.075,
        0.085,
        0.03,
        pocketMat,
        0.075,
        1.24,
        0.015,
        rg,
        0.16,
        0,
        0,
        false,
      );
    } else {
      box(0.32, 0.045, 0.03, "#e8ecf4", 0, 1.22, -0.32, rg, 0.16, 0, 0, false);
      box(0.32, 0.045, 0.03, "#e8ecf4", 0, 1.22, 0.01, rg, 0.16, 0, 0, false);
    }
    limbBetween(
      rg,
      [0, 1.38, -0.14],
      [0, 1.5, -0.12],
      0.058,
      0.054,
      skinMat,
      false,
      false,
    );

    for (const s of [-1, 1] as const) {
      const pSh = [s * 0.185, 1.33, -0.14] as const;
      const pMidArm = [s * 0.225, 1.22, -0.04] as const;
      const pElb = [s * 0.25, 1.15, 0.04] as const;
      const pGrip = [s * 0.275, 1.07, 0.34] as const;

      if (isDimas) {
        limbBetween(rg, pSh, pMidArm, 0.062, 0.056, shirtMat, true, true);
        limbBetween(rg, pMidArm, pElb, 0.048, 0.045, skinMat, false, true);
        limbBetween(rg, pElb, pGrip, 0.044, 0.038, skinMat, false, true);
      } else {
        limbBetween(rg, pSh, pElb, 0.06, 0.052, shirtMat, true, true);
        limbBetween(rg, pElb, pGrip, 0.05, 0.042, shirtMat, false, false);
        const glove = new THREE.Mesh(jointGeo, matteBlack);
        glove.scale.setScalar(0.046);
        glove.position.set(pGrip[0], pGrip[1], pGrip[2]);
        rg.add(glove);
      }

      const pHip = [s * 0.115, 0.89, -0.2] as const;
      const pMidThigh = [s * 0.155, 0.82, -0.02] as const;
      const pKnee = [s * 0.175, 0.77, 0.11] as const;
      const pSock = [s * 0.165, 0.52, 0.125] as const;
      const pAnkle = [s * 0.162, 0.45, 0.13] as const;

      if (isDimas) {
        limbBetween(rg, pHip, pMidThigh, 0.082, 0.072, pantsMat, true, true);
        limbBetween(rg, pMidThigh, pKnee, 0.058, 0.054, skinMat, false, true);
        limbBetween(rg, pKnee, pSock, 0.052, 0.044, skinMat, false, false);
        limbBetween(rg, pSock, pAnkle, 0.046, 0.044, sockMat, false, false);
      } else {
        limbBetween(rg, pHip, pKnee, 0.082, 0.068, pantsMat, true, true);
        limbBetween(rg, pKnee, pAnkle, 0.064, 0.05, pantsMat, false, true);
      }
      box(0.095, 0.062, 0.19, shoeMat, s * 0.162, 0.44, 0.17, rg, 0, 0, 0, false);
      box(0.1, 0.022, 0.2, soleMat, s * 0.162, 0.412, 0.17, rg, 0, 0, 0, false);
    }

    const head = buildCartoonHead(
      isDimas,
      helmetCol,
      !isDimas && jacketCol !== "#2f8f5b",
    );
    head.position.set(0, 1.66, -0.11);
    rg.add(head);

    return rg;
  }

  function buildCarDriver(dx: number, dy: number, dz: number) {
    const dg = new THREE.Group();
    dg.position.set(dx, dy, dz);
    const shirtMat = new THREE.MeshStandardMaterial({
      color: "#f4b942",
      roughness: 0.78,
    });
    limbBetween(
      dg,
      [0, -0.22, 0],
      [0, 0.06, 0.03],
      0.14,
      0.16,
      shirtMat,
      false,
      true,
    );
    const head = buildCartoonHead(true, null);
    head.scale.setScalar(0.86);
    head.position.set(0, 0.26, 0.02);
    dg.add(head);
    dg.visible = false;
    return dg;
  }

  function buildPillionRider() {
    const pg = new THREE.Group();
    const shirtMat = new THREE.MeshStandardMaterial({
      color: "#3b82f6",
      roughness: 0.78,
    });
    const pantsMat = new THREE.MeshStandardMaterial({
      color: "#2b364a",
      roughness: 0.84,
    });
    const skinMat = new THREE.MeshStandardMaterial({
      color: "#d9a07a",
      roughness: 0.74,
    });
    const shoeMat = new THREE.MeshStandardMaterial({
      color: "#24262e",
      roughness: 0.72,
    });
    limbBetween(
      pg,
      [0, 0.94, -0.56],
      [0, 1.38, -0.49],
      0.15,
      0.165,
      shirtMat,
      true,
      true,
    );
    limbBetween(
      pg,
      [0, 1.4, -0.49],
      [0, 1.52, -0.47],
      0.056,
      0.052,
      skinMat,
      false,
      false,
    );
    for (const s of [-1, 1] as const) {
      limbBetween(
        pg,
        [s * 0.175, 1.35, -0.49],
        [s * 0.21, 1.18, -0.35],
        0.052,
        0.044,
        shirtMat,
        true,
        true,
      );
      limbBetween(
        pg,
        [s * 0.21, 1.18, -0.35],
        [s * 0.155, 1.07, -0.22],
        0.042,
        0.036,
        skinMat,
        false,
        true,
      );
      limbBetween(
        pg,
        [s * 0.125, 0.93, -0.54],
        [s * 0.19, 0.79, -0.34],
        0.075,
        0.064,
        pantsMat,
        true,
        true,
      );
      limbBetween(
        pg,
        [s * 0.19, 0.79, -0.34],
        [s * 0.2, 0.5, -0.42],
        0.058,
        0.046,
        pantsMat,
        false,
        true,
      );
      box(0.085, 0.06, 0.17, shoeMat, s * 0.2, 0.46, -0.38, pg, 0, 0, 0, false);
    }
    const head = buildCartoonHead(false, "#2b3242", true);
    head.position.set(0, 1.66, -0.46);
    pg.add(head);
    pg.visible = false;
    pg.userData.shirtMat = shirtMat;
    return pg;
  }

  function buildCarPassenger(dx: number, dy: number, dz: number) {
    const pg = new THREE.Group();
    pg.position.set(dx, dy, dz);
    const shirtMat = new THREE.MeshStandardMaterial({
      color: "#3b82f6",
      roughness: 0.78,
    });
    limbBetween(
      pg,
      [0, -0.22, 0],
      [0, 0.06, 0.03],
      0.14,
      0.16,
      shirtMat,
      false,
      true,
    );
    const head = buildCartoonHead(false, null, true);
    head.scale.setScalar(0.86);
    head.position.set(0, 0.26, 0.02);
    pg.add(head);
    pg.visible = false;
    pg.userData.shirtMat = shirtMat;
    return pg;
  }

  function buildCatPassenger(px: number, py: number, pz: number) {
    const cg = new THREE.Group();
    cg.position.set(px, py, pz);
    const furMat = new THREE.MeshStandardMaterial({
      color: "#f0943a",
      roughness: 0.8,
    });
    const bellyMat = new THREE.MeshStandardMaterial({
      color: "#fff2dc",
      roughness: 0.85,
    });
    const pinkMat = new THREE.MeshStandardMaterial({
      color: "#f28ca0",
      roughness: 0.75,
    });
    const collarMat = new THREE.MeshStandardMaterial({
      color: "#dc2626",
      roughness: 0.5,
    });
    const bellMat = new THREE.MeshStandardMaterial({
      color: "#fbbf24",
      roughness: 0.25,
      metalness: 0.6,
    });
    const eyeWhite = new THREE.MeshBasicMaterial({ color: "#ffffff" });
    const pupilMat = new THREE.MeshBasicMaterial({ color: "#1b1420" });

    const body = new THREE.Mesh(
      new THREE.SphereGeometry(0.165, 14, 12),
      furMat,
    );
    body.scale.set(0.95, 1.15, 1.12);
    body.position.set(0, 0.16, -0.02);
    body.castShadow = true;
    cg.add(body);
    const chest = new THREE.Mesh(
      new THREE.SphereGeometry(0.11, 10, 8),
      bellyMat,
    );
    chest.position.set(0, 0.17, 0.1);
    cg.add(chest);

    const collar = new THREE.Mesh(
      new THREE.TorusGeometry(0.115, 0.02, 8, 16),
      collarMat,
    );
    collar.rotation.x = Math.PI / 2;
    collar.position.set(0, 0.3, 0.04);
    cg.add(collar);
    const bell = new THREE.Mesh(new THREE.SphereGeometry(0.032, 8, 8), bellMat);
    bell.position.set(0, 0.285, 0.155);
    cg.add(bell);

    const head = new THREE.Mesh(
      new THREE.SphereGeometry(0.155, 16, 14),
      furMat,
    );
    head.scale.set(1.06, 0.96, 0.98);
    head.position.set(0, 0.42, 0.05);
    head.castShadow = true;
    cg.add(head);
    const earGeoLocal = new THREE.ConeGeometry(0.055, 0.12, 4);
    const innerEarGeo = new THREE.ConeGeometry(0.03, 0.075, 4);
    for (const s of [-1, 1]) {
      const ear = new THREE.Mesh(earGeoLocal, furMat);
      ear.position.set(s * 0.095, 0.56, 0.04);
      ear.rotation.z = -s * 0.25;
      cg.add(ear);
      const ie = new THREE.Mesh(innerEarGeo, pinkMat);
      ie.position.set(s * 0.095, 0.55, 0.062);
      ie.rotation.z = -s * 0.25;
      cg.add(ie);
      const ew = new THREE.Mesh(
        new THREE.SphereGeometry(0.034, 10, 8),
        eyeWhite,
      );
      ew.position.set(s * 0.058, 0.44, 0.175);
      cg.add(ew);
      const ep = new THREE.Mesh(new THREE.SphereGeometry(0.02, 8, 8), pupilMat);
      ep.position.set(s * 0.058, 0.44, 0.2);
      cg.add(ep);
      const paw = new THREE.Mesh(
        new THREE.SphereGeometry(0.048, 10, 8),
        bellyMat,
      );
      paw.scale.set(0.95, 0.72, 1.2);
      paw.position.set(s * 0.078, 0.04, 0.14);
      cg.add(paw);
    }
    const nose = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 8), pinkMat);
    nose.position.set(0, 0.395, 0.198);
    cg.add(nose);

    const tailPivot = new THREE.Group();
    tailPivot.position.set(0, 0.14, -0.18);
    limbBetween(
      tailPivot,
      [0, 0, 0],
      [0, 0.22, -0.12],
      0.032,
      0.026,
      furMat,
      true,
      true,
    );
    limbBetween(
      tailPivot,
      [0, 0.22, -0.12],
      [0, 0.36, -0.06],
      0.026,
      0.022,
      bellyMat,
      false,
      true,
    );
    cg.add(tailPivot);

    cg.visible = false;
    cg.userData.furMat = furMat;
    cg.userData.tailPivot = tailPivot;
    return cg;
  }

  function buildGoatPassenger(px: number, py: number, pz: number) {
    const gg = new THREE.Group();
    gg.position.set(px, py, pz);
    const woolMat = new THREE.MeshStandardMaterial({
      color: "#f3efe6",
      roughness: 0.9,
    });
    const hornMat = new THREE.MeshStandardMaterial({
      color: "#786858",
      roughness: 0.65,
    });
    const pupilMat = new THREE.MeshBasicMaterial({ color: "#1b1420" });
    const body = new THREE.Mesh(
      new THREE.SphereGeometry(0.18, 12, 10),
      woolMat,
    );
    body.scale.set(0.92, 1.05, 1.25);
    body.position.set(0, 0.2, -0.02);
    gg.add(body);
    const head = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 0.18, 0.26),
      woolMat,
    );
    head.position.set(0, 0.44, 0.1);
    gg.add(head);
    for (const s of [-1, 1]) {
      const horn = new THREE.Mesh(
        new THREE.ConeGeometry(0.026, 0.13, 6),
        hornMat,
      );
      horn.position.set(s * 0.055, 0.57, 0.04);
      horn.rotation.set(-0.35, 0, -s * 0.22);
      gg.add(horn);
      const eye = new THREE.Mesh(
        new THREE.SphereGeometry(0.022, 8, 8),
        pupilMat,
      );
      eye.position.set(s * 0.09, 0.46, 0.16);
      gg.add(eye);
    }
    gg.visible = false;
    return gg;
  }

  function makeScooter(
    bikeCol = "#d8453a",
    opts: ScooterBuildOptions = {},
  ): BuiltVehicleModel {
    const g = new THREE.Group();
    const tiltG = new THREE.Group();
    g.add(tiltG);

    const paint = matOf(bikeCol, 0.18, 0.34);
    const accentDark = matOf("#262a34", 0.48, 0.22);
    const hlMat = new THREE.MeshBasicMaterial({ color: "#7e8592" });
    const tlMat = new THREE.MeshBasicMaterial({ color: "#4c181a" });
    const scDrlMat = new THREE.MeshBasicMaterial({ color: "#8a929e" });
    const blinkerLMat = new THREE.MeshBasicMaterial({ color: "#543410" });
    const blinkerRMat = new THREE.MeshBasicMaterial({ color: "#543410" });

    const beamMat = makeBeamShaderMat();
    const hlBeam = new THREE.Mesh(motorBeamGeo, beamMat);
    hlBeam.position.set(0, 0.81, 0.57);
    hlBeam.rotation.x = 0.08;
    hlBeam.visible = false;
    tiltG.add(hlBeam);

    const steerGroup = new THREE.Group();
    steerGroup.position.set(0, 0, 0.54);
    tiltG.add(steerGroup);

    const frontWheel = addScooterWheel(steerGroup, 0.28, 0.1, true);
    box(
      0.04,
      0.09,
      0.08,
      redCaliperMat,
      0.068,
      0.33,
      0.03,
      steerGroup,
      0,
      0,
      0,
      false,
    );

    for (const s of [-0.088, 0.088]) {
      cyl(
        0.022,
        0.024,
        0.34,
        matteBlack,
        s,
        0.4,
        0.06,
        8,
        steerGroup,
        -0.26,
        0,
        false,
      );
      cyl(
        0.017,
        0.017,
        0.36,
        chromeMat,
        s,
        0.68,
        -0.02,
        8,
        steerGroup,
        -0.26,
        0,
        false,
      );
    }
    box(0.22, 0.05, 0.08, matteBlack, 0, 0.64, 0.0, steerGroup, 0, 0, 0, false);

    const fenderCurve = new THREE.Mesh(
      new THREE.CylinderGeometry(0.315, 0.315, 0.16, 14, 1, true, 0.32, 1.38),
      paint,
    );
    fenderCurve.rotation.z = Math.PI / 2;
    fenderCurve.position.set(0, 0.28, 0.1);
    fenderCurve.castShadow = true;
    steerGroup.add(fenderCurve);

    box(0.3, 0.14, 0.22, paint, 0, 1.08, -0.14, steerGroup, -0.18);
    box(
      0.24,
      0.06,
      0.16,
      accentDark,
      0,
      1.15,
      -0.16,
      steerGroup,
      -0.22,
      0,
      0,
      false,
    );
    box(
      0.16,
      0.08,
      0.02,
      dashMat,
      0,
      1.14,
      -0.23,
      steerGroup,
      -0.55,
      0,
      0,
      false,
    );
    box(
      0.22,
      0.18,
      0.02,
      windScreenMat,
      0,
      1.24,
      -0.04,
      steerGroup,
      -0.45,
      0,
      0,
      false,
    );

    box(0.54, 0.036, 0.04, accentDark, 0, 1.07, -0.19, steerGroup, 0, 0, 0, false);
    for (const s of [-1, 1]) {
      cyl(
        0.022,
        0.022,
        0.14,
        rubberMat,
        s * 0.29,
        1.07,
        -0.2,
        8,
        steerGroup,
        0,
        Math.PI / 2,
        false,
      );
      box(
        0.11,
        0.015,
        0.02,
        chromeMat,
        s * 0.24,
        1.06,
        -0.14,
        steerGroup,
        0,
        s * 0.18,
        0,
        false,
      );
      const stalk = cyl(
        0.01,
        0.01,
        0.18,
        chromeMat,
        s * 0.22,
        1.17,
        -0.18,
        6,
        steerGroup,
        0,
        -s * 0.25,
        false,
      );
      stalk.position.x = s * 0.22;
      box(
        0.12,
        0.072,
        0.032,
        matteBlack,
        s * 0.27,
        1.26,
        -0.18,
        steerGroup,
        0,
        s * 0.15,
        0,
        false,
      );
      box(
        0.1,
        0.056,
        0.01,
        chromeMat,
        s * 0.27,
        1.26,
        -0.2,
        steerGroup,
        0,
        s * 0.15,
        0,
        false,
      );
    }

    box(0.36, 0.56, 0.18, paint, 0, 0.76, 0.45, tiltG, -0.24);
    for (const s of [-1, 1]) {
      box(0.1, 0.52, 0.22, paint, s * 0.18, 0.74, 0.42, tiltG, -0.24, s * 0.22);
      box(
        0.08,
        0.22,
        0.14,
        accentDark,
        s * 0.17,
        0.56,
        0.4,
        tiltG,
        -0.2,
        s * 0.15,
        0,
        false,
      );
      box(
        0.14,
        0.032,
        0.04,
        scDrlMat,
        s * 0.095,
        0.9,
        0.54,
        tiltG,
        -0.24,
        0,
        s * 0.28,
        false,
      );
      box(
        0.055,
        0.06,
        0.04,
        s > 0 ? blinkerLMat : blinkerRMat,
        s * 0.16,
        0.85,
        0.52,
        tiltG,
        -0.24,
        s * 0.3,
        0,
        false,
      );
    }
    box(0.24, 0.12, 0.06, matteBlack, 0, 0.81, 0.54, tiltG, -0.24, 0, 0, false);
    box(0.2, 0.085, 0.07, hlMat, 0, 0.81, 0.55, tiltG, -0.24, 0, 0, false);
    box(0.22, 0.09, 0.02, plateMotor, 0, 0.98, 0.51, tiltG, -0.24, 0, 0, false);
    box(0.34, 0.52, 0.08, accentDark, 0, 0.72, 0.35, tiltG, -0.22, 0, 0, false);

    box(0.38, 0.07, 0.54, matteBlack, 0, 0.37, 0.09, tiltG);
    box(0.14, 0.14, 0.46, accentDark, 0, 0.44, 0.1, tiltG, 0, 0, 0, false);
    box(0.34, 0.1, 0.64, paint, 0, 0.31, 0.06, tiltG, 0, 0, 0, false);

    box(0.4, 0.34, 0.62, paint, 0, 0.6, -0.28, tiltG);
    box(0.32, 0.26, 0.34, paint, 0, 0.64, -0.66, tiltG, 0.14);
    for (const s of [-1, 1]) {
      box(
        0.05,
        0.18,
        0.54,
        accentDark,
        s * 0.205,
        0.58,
        -0.34,
        tiltG,
        0.08,
        0,
        0,
        false,
      );
      box(
        0.02,
        0.04,
        0.42,
        chromeMat,
        s * 0.215,
        0.67,
        -0.3,
        tiltG,
        0.06,
        0,
        0,
        false,
      );
    }

    box(0.32, 0.1, 0.42, seatMat, 0, 0.79, -0.14, tiltG);
    box(0.3, 0.12, 0.38, seatMat, 0, 0.84, -0.5, tiltG, 0.06);
    for (const s of [-0.14, 0.14])
      box(0.035, 0.035, 0.22, rimMat, s, 0.87, -0.74, tiltG, 0.12, 0, 0, false);
    box(0.31, 0.035, 0.045, rimMat, 0, 0.88, -0.84, tiltG, 0, 0, 0, false);

    const rearWheel = addScooterWheel(tiltG, 0.28, -0.56, false);
    box(0.11, 0.16, 0.44, accentDark, -0.15, 0.31, -0.42, tiltG, 0, 0, 0, false);
    cyl(
      0.034,
      0.034,
      0.28,
      redCaliperMat,
      -0.13,
      0.44,
      -0.52,
      8,
      tiltG,
      0.25,
      0,
      false,
    );
    cyl(
      0.056,
      0.046,
      0.56,
      matteBlack,
      0.185,
      0.35,
      -0.44,
      10,
      tiltG,
      Math.PI / 2 - 0.22,
    );
    box(
      0.025,
      0.075,
      0.34,
      chromeMat,
      0.235,
      0.36,
      -0.45,
      tiltG,
      -0.22,
      0,
      0,
      false,
    );
    cyl(
      0.034,
      0.038,
      0.08,
      chromeMat,
      0.185,
      0.41,
      -0.72,
      8,
      tiltG,
      Math.PI / 2 - 0.22,
      0,
      false,
    );

    box(0.24, 0.11, 0.06, tlMat, 0, 0.74, -0.83, tiltG, 0.15, 0, 0, false);
    box(0.16, 0.28, 0.04, matteBlack, 0, 0.53, -0.82, tiltG, 0.34, 0, 0, false);
    box(0.22, 0.1, 0.02, plateMotor, 0, 0.52, -0.85, tiltG, 0.34, 0, 0, false);

    const kickstand = cyl(
      0.014,
      0.014,
      0.34,
      chromeMat,
      -0.16,
      0.2,
      -0.12,
      6,
      tiltG,
      0,
      -0.42,
      false,
    );

    let npcRider: THREE.Group | null = null;
    if (opts.npcJacket) {
      npcRider = buildRider(opts.npcJacket, opts.npcHelmet || "#1e222a", false);
      tiltG.add(npcRider);
    }
    const dimasRider = buildRider("#f4b942", "#262b38", true);
    dimasRider.visible = false;
    tiltG.add(dimasRider);
    const passengerSeat = buildPillionRider();
    tiltG.add(passengerSeat);
    const catSeat = buildCatPassenger(0, 0.9, -0.49);
    tiltG.add(catSeat);
    const goatSeat = buildGoatPassenger(0, 0.9, -0.5);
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
      kind: "motor",
      label: "Motor Matic",
      len: 1.9,
      halfW: 0.42,
      halfL: 0.92,
    };
  }

  const cabinGlassMat = new THREE.MeshStandardMaterial({
    color: "#a8d0f0",
    roughness: 0.08,
    metalness: 0.22,
    transparent: true,
    opacity: 0.22,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const interiorDashMat = new THREE.MeshStandardMaterial({
    color: "#1f232c",
    roughness: 0.85,
    metalness: 0.08,
  });
  const interiorTrimMat = new THREE.MeshStandardMaterial({
    color: "#2b303c",
    roughness: 0.82,
    metalness: 0.05,
  });
  const headlinerMat = new THREE.MeshStandardMaterial({
    color: "#d4d0c5",
    roughness: 0.92,
    metalness: 0.0,
  });
  const seatFabMat = new THREE.MeshStandardMaterial({
    color: "#333947",
    roughness: 0.88,
    metalness: 0.02,
  });
  const screenGlowMat = new THREE.MeshBasicMaterial({ color: "#2b6cb0" });

  function buildCockpitInterior(par: THREE.Object3D, cfg: CockpitConfig) {
    const {
      w = 1.62,
      floorY = 0.68,
      dashY = 1.0,
      dashZ = 0.66,
      roofY = 1.54,
      driverX = 0.38,
      seatZ = 0.16,
      rearBenchZ = null,
      angkotBenches = false,
    } = cfg;

    box(w - 0.08, 0.24, 0.34, interiorDashMat, 0, dashY, dashZ, par, 0, 0, 0, false);
    box(
      0.42,
      0.11,
      0.26,
      interiorTrimMat,
      driverX,
      dashY + 0.13,
      dashZ + 0.02,
      par,
      0,
      0,
      0,
      false,
    );
    box(
      0.32,
      0.09,
      0.02,
      dashMat,
      driverX,
      dashY + 0.1,
      dashZ - 0.13,
      par,
      -0.22,
      0,
      0,
      false,
    );
    box(
      0.26,
      0.14,
      0.03,
      screenGlowMat,
      0,
      dashY + 0.05,
      dashZ - 0.17,
      par,
      -0.15,
      0,
      0,
      false,
    );
    box(
      0.24,
      0.22,
      0.72,
      interiorTrimMat,
      0,
      floorY + 0.11,
      dashZ - 0.38,
      par,
      0,
      0,
      0,
      false,
    );
    cyl(
      0.015,
      0.015,
      0.2,
      chromeMat,
      0.02,
      floorY + 0.28,
      dashZ - 0.3,
      6,
      par,
      0.18,
      0,
      false,
    );
    const knob = new THREE.Mesh(jointGeo, matteBlack);
    knob.scale.setScalar(0.032);
    knob.position.set(0.02, floorY + 0.38, dashZ - 0.27);
    par.add(knob);

    cyl(
      0.028,
      0.032,
      0.26,
      interiorTrimMat,
      driverX,
      dashY + 0.04,
      dashZ - 0.18,
      8,
      par,
      Math.PI / 2 - 0.38,
      0,
      false,
    );
    const steerWheel = new THREE.Group();
    steerWheel.position.set(driverX, dashY + 0.09, dashZ - 0.3);
    steerWheel.rotation.x = 0.38;
    const swRim = new THREE.Mesh(
      new THREE.TorusGeometry(0.165, 0.02, 8, 22),
      matteBlack,
    );
    steerWheel.add(swRim);
    const swHub = new THREE.Mesh(
      new THREE.CylinderGeometry(0.052, 0.052, 0.035, 12),
      interiorTrimMat,
    );
    swHub.rotation.x = Math.PI / 2;
    steerWheel.add(swHub);
    for (const ang of [0, 2.35, -2.35]) {
      const sp = new THREE.Mesh(
        new THREE.BoxGeometry(0.026, 0.15, 0.018),
        trimMat,
      );
      sp.position.set(Math.sin(ang) * 0.075, -Math.cos(ang) * 0.075, 0);
      sp.rotation.z = ang;
      steerWheel.add(sp);
    }
    par.add(steerWheel);

    cyl(
      0.008,
      0.008,
      0.1,
      matteBlack,
      0,
      roofY - 0.08,
      dashZ + 0.08,
      6,
      par,
      0,
      0,
      false,
    );
    box(0.22, 0.058, 0.024, matteBlack, 0, roofY - 0.13, dashZ + 0.06, par, 0, 0, 0, false);
    box(0.2, 0.048, 0.01, chromeMat, 0, roofY - 0.13, dashZ + 0.046, par, 0, 0, 0, false);

    for (const sx of [driverX, -driverX]) {
      box(0.46, 0.1, 0.44, seatFabMat, sx, floorY + 0.1, seatZ, par, 0, 0, 0, false);
      box(
        0.44,
        0.44,
        0.1,
        seatFabMat,
        sx,
        floorY + 0.34,
        seatZ - 0.2,
        par,
        -0.14,
        0,
        0,
        false,
      );
      box(
        0.22,
        0.14,
        0.08,
        seatFabMat,
        sx,
        floorY + 0.62,
        seatZ - 0.24,
        par,
        0,
        0,
        0,
        false,
      );
    }

    if (rearBenchZ !== null) {
      box(w - 0.18, 0.1, 0.44, seatFabMat, 0, floorY + 0.1, rearBenchZ, par, 0, 0, 0, false);
      box(
        w - 0.18,
        0.44,
        0.1,
        seatFabMat,
        0,
        floorY + 0.34,
        rearBenchZ - 0.2,
        par,
        -0.12,
        0,
        0,
        false,
      );
    }
    if (angkotBenches) {
      for (const sx of [-0.66, 0.66]) {
        box(0.36, 0.1, 2.35, seatFabMat, sx, floorY + 0.12, -0.45, par, 0, 0, 0, false);
        box(
          0.08,
          0.38,
          2.35,
          seatFabMat,
          sx + Math.sign(sx) * 0.16,
          floorY + 0.34,
          -0.45,
          par,
          0,
          0,
          0,
          false,
        );
      }
    }
    return steerWheel;
  }

  function makeCar(
    color = "#3d8fd1",
    isPickup = false,
  ): BuiltVehicleModel {
    const g = new THREE.Group();
    const tiltG = new THREE.Group();
    g.add(tiltG);
    const paint = matOf(color, 0.2, 0.34);
    const hlMat = new THREE.MeshBasicMaterial({ color: "#7e8592" });
    const tlMat = new THREE.MeshBasicMaterial({ color: "#4c181a" });
    const blinkerLMat = new THREE.MeshBasicMaterial({ color: "#543410" });
    const blinkerRMat = new THREE.MeshBasicMaterial({ color: "#543410" });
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

    box(1.82, 0.56, 3.82, paint, 0, 0.64, 0, tiltG);
    box(1.86, 0.22, 0.22, trimMat, 0, 0.42, 1.92, tiltG);
    box(1.86, 0.22, 0.2, trimMat, 0, 0.42, -1.92, tiltG);
    box(1.84, 0.12, 2.35, trimMat, 0, 0.36, 0, tiltG, 0, 0, 0, false);
    box(1.02, 0.24, 0.08, trimMat, 0, 0.68, 1.92, tiltG, 0, 0, 0, false);
    box(0.96, 0.05, 0.1, chromeMat, 0, 0.72, 1.94, tiltG, 0, 0, 0, false);
    box(0.46, 0.14, 0.03, platePrivate, 0, 0.42, 2.04, tiltG, 0, 0, 0, false);
    box(0.46, 0.14, 0.03, platePrivate, 0, 0.44, -2.03, tiltG, 0, 0, 0, false);
    cyl(
      0.04,
      0.04,
      0.24,
      chromeMat,
      0.58,
      0.34,
      -1.98,
      6,
      tiltG,
      Math.PI / 2,
      0,
      false,
    );

    let steerWheel: THREE.Group | null = null;
    if (isPickup) {
      box(1.74, 0.08, 1.48, paint, 0, 1.7, 0.86, tiltG);
      box(1.66, 0.03, 1.38, headlinerMat, 0, 1.65, 0.86, tiltG, 0, 0, 0, false);
      box(1.74, 0.24, 0.08, paint, 0, 1.04, 0.14, tiltG);
      for (const s of [-0.82, 0.82]) {
        box(0.09, 0.78, 0.09, paint, s, 1.32, 1.54, tiltG, -0.18, 0, 0, false);
        box(0.09, 0.78, 0.1, paint, s, 1.32, 0.16, tiltG, 0, 0, 0, false);
        box(0.08, 0.18, 1.44, paint, s, 0.98, 0.86, tiltG, 0, 0, 0, false);
        box(0.03, 0.56, 1.24, cabinGlassMat, s, 1.35, 0.86, tiltG, 0, 0, 0, false);
      }
      box(1.58, 0.62, 0.03, cabinGlassMat, 0, 1.35, 1.56, tiltG, -0.2, 0, 0, false);
      box(1.56, 0.48, 0.03, cabinGlassMat, 0, 1.38, 0.14, tiltG, 0, 0, 0, false);
      steerWheel = buildCockpitInterior(tiltG, {
        w: 1.66,
        floorY: 0.88,
        dashY: 1.14,
        dashZ: 1.4,
        roofY: 1.65,
        driverX: 0.38,
        seatZ: 0.88,
      });

      box(1.78, 0.12, 1.95, trimMat, 0, 0.92, -0.94, tiltG);
      for (const s of [-0.85, 0.85]) {
        box(0.08, 0.48, 1.96, paint, s, 1.14, -0.94, tiltG);
        box(0.06, 0.08, 1.96, woodCrateMat, s, 1.44, -0.94, tiltG, 0, 0, 0, false);
      }
      box(1.78, 0.48, 0.08, paint, 0, 1.14, -1.9, tiltG);
      box(0.88, 0.54, 0.78, woodCrateMat, -0.28, 1.25, -0.58, tiltG);
      for (const [gx, gz] of [
        [0.42, -0.55],
        [0.42, -1.05],
        [-0.32, -1.32],
        [0.22, -1.42],
      ] as const) {
        cyl(0.15, 0.16, 0.44, gallonMat, gx, 1.18, gz, 8, tiltG, 0, 0, false);
        cyl(0.06, 0.08, 0.08, "#ffffff", gx, 1.44, gz, 6, tiltG, 0, 0, false);
      }
      for (const s of [-0.98, 0.98]) {
        box(0.14, 0.04, 0.04, trimMat, s * 0.93, 1.16, 1.38, tiltG, 0, 0, 0, false);
        box(0.09, 0.2, 0.1, trimMat, s, 1.22, 1.38, tiltG, 0, 0, 0, false);
      }
    } else {
      box(1.74, 0.18, 1.12, paint, 0, 0.93, 1.34, tiltG, 0.09);
      box(1.62, 0.08, 1.76, paint, 0, 1.56, -0.18, tiltG);
      box(1.54, 0.03, 1.66, headlinerMat, 0, 1.51, -0.18, tiltG, 0, 0, 0, false);
      for (const s of [-0.66, 0.66])
        box(0.04, 0.06, 1.42, trimMat, s, 1.62, -0.22, tiltG, 0, 0, 0, false);
      for (const s of [-0.79, 0.79]) {
        box(0.08, 0.68, 0.08, paint, s, 1.25, 0.74, tiltG, -0.36, 0, 0, false);
        box(0.08, 0.62, 0.1, trimMat, s, 1.24, -0.15, tiltG, 0, 0, 0, false);
        box(0.09, 0.66, 0.1, paint, s, 1.24, -1.06, tiltG, 0.3, 0, 0, false);
        box(0.07, 0.12, 1.92, paint, s, 0.96, -0.16, tiltG, 0, 0, 0, false);
        box(0.03, 0.5, 1.62, cabinGlassMat, s, 1.26, -0.16, tiltG, 0, 0, 0, false);
      }
      box(1.5, 0.62, 0.03, cabinGlassMat, 0, 1.25, 0.74, tiltG, -0.38, 0, 0, false);
      box(1.48, 0.56, 0.03, cabinGlassMat, 0, 1.25, -1.08, tiltG, 0.32, 0, 0, false);
      steerWheel = buildCockpitInterior(tiltG, {
        w: 1.56,
        floorY: 0.78,
        dashY: 1.02,
        dashZ: 0.62,
        roofY: 1.51,
        driverX: 0.38,
        seatZ: 0.14,
        rearBenchZ: -0.68,
      });
      for (const s of [-0.93, 0.93]) {
        box(0.04, 0.05, 0.16, chromeMat, s, 0.86, 0.18, tiltG, 0, 0, 0, false);
        box(0.04, 0.05, 0.16, chromeMat, s, 0.86, -0.64, tiltG, 0, 0, 0, false);
        box(0.16, 0.11, 0.12, paint, s * 1.04, 1.04, 0.66, tiltG, 0, 0, 0, false);
      }
    }

    for (const s of [-0.66, 0.66]) {
      box(0.32, 0.18, 0.08, hlMat, s, 0.72, 1.91, tiltG, 0, 0, 0, false);
      box(
        0.11,
        0.16,
        0.08,
        s > 0 ? blinkerLMat : blinkerRMat,
        s * 1.22,
        0.72,
        1.9,
        tiltG,
        0,
        0,
        0,
        false,
      );
      box(0.32, 0.18, 0.08, tlMat, s, 0.74, -1.91, tiltG, 0, 0, 0, false);
    }

    const wheels: THREE.Object3D[] = [];
    const steerPivots: THREE.Group[] = [];
    for (const [wx, wz, front] of [
      [-0.9, 1.18, true],
      [0.9, 1.18, true],
      [-0.9, -1.18, false],
      [0.9, -1.18, false],
    ] as const) {
      box(0.16, 0.42, 0.76, trimMat, wx * 0.96, 0.44, wz, tiltG, 0, 0, 0, false);
      const w = addCarWheel(g, wx, 0.34, wz, 0.96, front);
      wheels.push(w.spin);
      if (w.pivot) steerPivots.push(w.pivot);
    }

    const dimasRider = buildCarDriver(
      0.38,
      isPickup ? 1.14 : 1.06,
      isPickup ? 0.92 : 0.18,
    );
    tiltG.add(dimasRider);
    const passengerSeat = buildCarPassenger(
      -0.38,
      isPickup ? 1.14 : 1.06,
      isPickup ? 0.92 : 0.18,
    );
    tiltG.add(passengerSeat);
    const catSeat = buildCatPassenger(
      -0.38,
      isPickup ? 1.02 : 0.94,
      isPickup ? 0.92 : 0.18,
    );
    tiltG.add(catSeat);
    const goatSeat = buildGoatPassenger(
      -0.38,
      isPickup ? 1.0 : 0.92,
      isPickup ? 0.92 : 0.18,
    );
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
      kind: isPickup ? "pickup" : "car",
      label: isPickup ? "Pickup L300" : "Mobil MPV",
      len: 4.1,
      halfW: 0.95,
      halfL: 1.95,
    };
  }

  function makeAngkot(): BuiltVehicleModel {
    const g = new THREE.Group();
    const tiltG = new THREE.Group();
    g.add(tiltG);
    const bodyGreen = matOf("#2a9454", 0.26, 0.22);
    const roofGreen = matOf("#248048", 0.3, 0.2);
    const yellowBand = matOf("#ffd23f", 0.28, 0.16);
    const hlMat = new THREE.MeshBasicMaterial({ color: "#7e8592" });
    const tlMat = new THREE.MeshBasicMaterial({ color: "#4c181a" });
    const blinkerLMat = new THREE.MeshBasicMaterial({ color: "#543410" });
    const blinkerRMat = new THREE.MeshBasicMaterial({ color: "#543410" });
    const beamMat = makeBeamShaderMat();
    const hlBeam = new THREE.Group();
    hlBeam.position.set(0, 0.8, 2.08);
    hlBeam.rotation.x = 0.08;
    for (const bx of [-0.72, 0.72]) {
      const bm = new THREE.Mesh(carBeamGeo, beamMat);
      bm.position.set(bx, 0, 0);
      hlBeam.add(bm);
    }
    hlBeam.visible = false;
    tiltG.add(hlBeam);

    box(1.92, 0.84, 4.08, bodyGreen, 0, 0.8, 0, tiltG);
    box(1.96, 0.24, 4.12, yellowBand, 0, 0.9, 0, tiltG);
    box(1.86, 0.12, 3.84, roofGreen, 0, 1.98, -0.06, tiltG);
    box(1.76, 0.03, 3.7, headlinerMat, 0, 1.91, -0.06, tiltG, 0, 0, 0, false);
    for (const s of [-0.76, 0.76])
      box(0.05, 0.08, 3.1, trimMat, s, 2.08, -0.1, tiltG, 0, 0, 0, false);
    box(0.86, 0.22, 0.06, routeSignMat, 0, 2.04, 1.82, tiltG, 0, 0, 0, false);

    for (const s of [-0.9, 0.9]) {
      box(0.09, 0.78, 0.1, bodyGreen, s, 1.58, 1.84, tiltG, -0.16, 0, 0, false);
      for (const pz of [0.92, -0.25, -1.92]) {
        box(0.09, 0.76, 0.12, bodyGreen, s, 1.58, pz, tiltG, 0, 0, 0, false);
      }
      box(0.03, 0.62, 3.55, cabinGlassMat, s, 1.58, -0.06, tiltG, 0, 0, 0, false);
    }
    box(1.74, 0.72, 0.03, cabinGlassMat, 0, 1.58, 1.88, tiltG, -0.16, 0, 0, false);
    box(1.72, 0.6, 0.03, cabinGlassMat, 0, 1.58, -1.96, tiltG, 0, 0, 0, false);
    box(0.04, 0.05, 1.6, trimMat, -0.97, 1.12, -0.45, tiltG, 0, 0, 0, false);
    const steerWheel = buildCockpitInterior(tiltG, {
      w: 1.76,
      floorY: 1.08,
      dashY: 1.32,
      dashZ: 1.7,
      roofY: 1.91,
      driverX: 0.42,
      seatZ: 1.18,
      angkotBenches: true,
    });

    box(1.25, 0.26, 0.08, trimMat, 0, 0.78, 2.05, tiltG, 0, 0, 0, false);
    box(1.96, 0.24, 0.18, trimMat, 0, 0.44, 2.06, tiltG);
    box(1.96, 0.22, 0.16, trimMat, 0, 0.44, -2.06, tiltG);
    box(0.46, 0.14, 0.03, plateAngkot, 0, 0.45, 2.16, tiltG, 0, 0, 0, false);
    box(0.46, 0.14, 0.03, plateAngkot, 0, 0.45, -2.15, tiltG, 0, 0, 0, false);
    for (const s of [-1.06, 1.06]) {
      box(0.16, 0.04, 0.05, trimMat, s * 0.96, 1.32, 1.72, tiltG, 0, 0, 0, false);
      box(0.1, 0.22, 0.12, trimMat, s, 1.38, 1.72, tiltG, 0, 0, 0, false);
    }

    for (const s of [-0.72, 0.72]) {
      box(0.32, 0.2, 0.08, hlMat, s, 0.8, 2.05, tiltG, 0, 0, 0, false);
      box(
        0.12,
        0.18,
        0.08,
        s > 0 ? blinkerLMat : blinkerRMat,
        s * 1.18,
        0.8,
        2.04,
        tiltG,
        0,
        0,
        0,
        false,
      );
      box(0.28, 0.24, 0.08, tlMat, s, 0.78, -2.05, tiltG, 0, 0, 0, false);
    }

    const wheels: THREE.Object3D[] = [];
    const steerPivots: THREE.Group[] = [];
    for (const [wx, wz, front] of [
      [-0.95, 1.28, true],
      [0.95, 1.28, true],
      [-0.95, -1.28, false],
      [0.95, -1.28, false],
    ] as const) {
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
      passengerLocal: [-0.42, 2.2, 1.25],
      hlMat,
      tlMat,
      blinkerLMat,
      blinkerRMat,
      hlBeam,
      beamMat,
      hlOrigin: [0, 0.8, 2.08],
      beamLen: 7.2,
      kind: "angkot",
      label: "Angkot 04",
      len: 4.4,
      halfW: 1.0,
      halfL: 2.08,
    };
  }

  return { makeScooter, makeCar, makeAngkot, matOf };
}
