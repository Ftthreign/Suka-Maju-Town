import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import type { MaterialLib } from './materials';
import type { WeatherMode } from '@/types/atmosphere';

export interface CinematicUpdateOpts {
  hour?: number;
  nightFactor?: number;
  mistStrength?: number;
  playerPos?: { x: number; y: number; z: number };
  inInterior?: boolean;
  cinemaMode?: boolean;
  sunDir?: THREE.Vector3 | { x: number; y: number; z: number } | null;
  occluders?: THREE.Object3D[] | null;
}

export interface CinematicUpdateResult {
  rainIntensity: number;
  wetness: number;
  weatherMode: WeatherMode;
  weatherLabel: string;
  goldenAmt: number;
}

export interface CinematicPipeline {
  root: THREE.Group;
  composer: EffectComposer;
  update: (dt: number, t: number, opts?: CinematicUpdateOpts) => CinematicUpdateResult;
  render: () => void;
  resize: (w: number, h: number) => void;
  setWeatherMode: (mode: number) => WeatherMode;
  cycleWeather: () => WeatherMode;
  getWeatherLabel: () => string;
  setBloomEnabled: (enabled: boolean) => void;
  getState: () => { weatherMode: WeatherMode; rainIntensity: number; wetness: number };
  dispose: () => void;
}

export function buildCinematic(
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene,
  camera: THREE.PerspectiveCamera,
  town: { getSurfaceY?: (x: number, z: number, curY?: number) => number } | null,
  mats: MaterialLib | null,
  isMobilePerf = false
): CinematicPipeline {
  const root = new THREE.Group();
  scene.add(root);

  const composer = new EffectComposer(renderer);
  const renderPass = new RenderPass(scene, camera);
  composer.addPass(renderPass);

  const bloomScale = isMobilePerf ? 0.5 : 0.65;
  const bloomPass = new UnrealBloomPass(
    new THREE.Vector2(
      Math.max(2, Math.floor(window.innerWidth * bloomScale)),
      Math.max(2, Math.floor(window.innerHeight * bloomScale))
    ),
    0.24,
    0.48,
    1.1
  );
  composer.addPass(bloomPass);

  const FilmGradeShader = {
    uniforms: {
      tDiffuse: { value: null },
      uGolden: { value: 0.0 },
      uNight: { value: 0.0 },
      uRain: { value: 0.0 },
      uVignette: { value: 0.24 },
      uSunGlare: { value: 0.0 },
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform sampler2D tDiffuse;
      uniform float uGolden;
      uniform float uNight;
      uniform float uRain;
      uniform float uVignette;
      uniform float uSunGlare;
      varying vec2 vUv;
      void main() {
        vec4 tex = texture2D(tDiffuse, vUv);
        vec3 col = tex.rgb;

        vec3 goldenTint = vec3(1.06, 0.99, 0.90);
        vec3 nightShadow = vec3(0.91, 0.96, 1.08);
        float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
        col *= mix(vec3(1.0), goldenTint, uGolden * 0.65);
        col *= mix(vec3(1.0), nightShadow, uNight * (1.0 - smoothstep(0.15, 0.75, lum)) * 0.55);

        vec3 gray = vec3(lum);
        col = mix(col, gray * vec3(0.94, 0.98, 1.06), uRain * 0.22);

        col = mix(col, smoothstep(0.0, 1.0, col), 0.10);

        if (uSunGlare > 0.005) {
          float radial = 1.0 - length(vUv - vec2(0.5, 0.42));
          col += vec3(1.0, 0.76, 0.44) * max(0.0, radial) * uSunGlare * 0.09;
        }

        vec2 d = (vUv - 0.5) * vec2(1.12, 1.0);
        float vig = smoothstep(0.32, 0.96, length(d));
        col *= 1.0 - vig * uVignette;

        gl_FragColor = vec4(max(col, vec3(0.0)), tex.a);
      }
    `,
  };
  const gradePass = new ShaderPass(FilmGradeShader);
  composer.addPass(gradePass);
  composer.addPass(new OutputPass());

  const RAIN_COUNT = isMobilePerf ? 550 : 1100;
  const rainPos = new Float32Array(RAIN_COUNT * 6);
  const rainData = new Float32Array(RAIN_COUNT * 4);
  const RAIN_SPAN = 38;
  const RAIN_HALF = 19;
  const RAIN_H = 22;
  let rainInitialized = false;
  for (let i = 0; i < RAIN_COUNT; i++) {
    rainData[i * 4 + 0] = (Math.random() - 0.5) * RAIN_SPAN;
    rainData[i * 4 + 1] = Math.random() * RAIN_H;
    rainData[i * 4 + 2] = (Math.random() - 0.5) * RAIN_SPAN;
    rainData[i * 4 + 3] = 17 + Math.random() * 7;
  }
  const rainGeo = new THREE.BufferGeometry();
  rainGeo.setAttribute('position', new THREE.BufferAttribute(rainPos, 3));
  const rainMat = new THREE.LineBasicMaterial({
    color: '#cde4ff',
    transparent: true,
    opacity: 0,
    depthWrite: false,
  });
  const rainLines = new THREE.LineSegments(rainGeo, rainMat);
  rainLines.frustumCulled = false;
  rainLines.visible = false;
  root.add(rainLines);

  const SPLASH_COUNT = isMobilePerf ? 28 : 56;
  const splashGeo = new THREE.RingGeometry(0.032, 0.056, 10);
  splashGeo.rotateX(-Math.PI / 2);
  const splashMat = new THREE.MeshBasicMaterial({
    color: '#c8e0f8',
    transparent: true,
    opacity: 0.28,
    depthWrite: false,
  });
  const splashes: Array<{
    mesh: THREE.Mesh;
    wx: number;
    wz: number;
    wy: number;
    life: number;
    spd: number;
  }> = [];
  const splashGroup = new THREE.Group();
  splashGroup.visible = false;
  root.add(splashGroup);
  for (let i = 0; i < SPLASH_COUNT; i++) {
    const m = new THREE.Mesh(splashGeo, splashMat);
    splashGroup.add(m);
    splashes.push({
      mesh: m,
      wx: (Math.random() - 0.5) * 26,
      wz: (Math.random() - 0.5) * 26,
      wy: 0.08,
      life: Math.random(),
      spd: 2.2 + Math.random() * 1.6,
    });
  }

  let weatherMode: WeatherMode = 0;
  let rainIntensity = 0;
  let wetness = 0;
  let allowBloom = true;

  function setWeatherMode(mode: number): WeatherMode {
    weatherMode = (((mode % 3) + 3) % 3) as WeatherMode;
    return weatherMode;
  }

  function cycleWeather(): WeatherMode {
    return setWeatherMode(weatherMode + 1);
  }

  function getWeatherLabel(): string {
    return weatherMode === 2 ? 'Hujan Deras' : weatherMode === 1 ? 'Gerimis' : 'Cerah';
  }

  function setBloomEnabled(enabled: boolean): void {
    allowBloom = enabled;
    if (!enabled) bloomPass.enabled = false;
  }

  function makeSoftDiscTex(col0: string, col1: string): THREE.CanvasTexture {
    const c = document.createElement('canvas');
    c.width = 64;
    c.height = 64;
    const ctx = c.getContext('2d');
    if (ctx) {
      const g = ctx.createRadialGradient(32, 32, 3, 32, 32, 30);
      g.addColorStop(0, col0);
      g.addColorStop(1, col1);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 64, 64);
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }

  const steamTex = makeSoftDiscTex('rgba(255,252,245,0.48)', 'rgba(255,252,245,0)');
  const steamSources = [
    { x: 24.4, y: 1.55, z: -18.5 },
    { x: -19.8, y: 1.85, z: 35.2 },
  ];
  const steamPuffs: Array<{
    sp: THREE.Sprite;
    src: { x: number; y: number; z: number };
    phase: number;
    drift: number;
  }> = [];
  for (const src of steamSources) {
    for (let i = 0; i < 6; i++) {
      const sp = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: steamTex,
          transparent: true,
          opacity: 0.3,
          depthWrite: false,
        })
      );
      root.add(sp);
      steamPuffs.push({ sp, src, phase: i / 6, drift: (Math.random() - 0.5) * 0.45 });
    }
  }

  const LEAF_COUNT = 26;
  const leafGeo = new THREE.PlaneGeometry(0.16, 0.09);
  const leafMat = new THREE.MeshBasicMaterial({
    color: '#78b848',
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.82,
  });
  const leaves: Array<{
    mesh: THREE.Mesh;
    cx: number;
    cz: number;
    y: number;
    ph: number;
    spd: number;
  }> = [];
  const leafZones = [
    { cx: 34, cz: -28, r: 18 },
    { cx: -30, cz: -29, r: 14 },
    { cx: 46, cz: -98, r: 12 },
  ];
  for (let i = 0; i < LEAF_COUNT; i++) {
    const z = leafZones[i % leafZones.length];
    const m = new THREE.Mesh(leafGeo, leafMat);
    root.add(m);
    leaves.push({
      mesh: m,
      cx: z.cx + (Math.random() - 0.5) * z.r * 2,
      cz: z.cz + (Math.random() - 0.5) * z.r * 2,
      y: 0.8 + Math.random() * 5.2,
      ph: Math.random() * 10,
      spd: 0.42 + Math.random() * 0.35,
    });
  }

  const envMaps = mats?.buildTimeEnvMaps ? mats.buildTimeEnvMaps() : null;
  let activeEnvKey: 'day' | 'golden' | 'night' = 'day';
  if (envMaps) scene.environment = envMaps.day;

  const camDir = new THREE.Vector3();
  const sunVec = new THREE.Vector3();
  const sunRay = new THREE.Raycaster();
  sunRay.far = 160;
  let sunVisSmooth = 1.0;
  let sunOcclTick = 0;

  function resize(w: number, h: number): void {
    composer.setSize(w, h);
    bloomPass.resolution.set(
      Math.max(2, Math.floor(w * bloomScale)),
      Math.max(2, Math.floor(h * bloomScale))
    );
  }

  function update(dt: number, t: number, opts: CinematicUpdateOpts = {}): CinematicUpdateResult {
    const {
      hour = 10.5,
      nightFactor = 0,
      mistStrength = 0,
      playerPos = { x: 0, y: 0, z: 0 },
      inInterior = false,
      cinemaMode = false,
      sunDir = null,
      occluders = null,
    } = opts;

    const goldenAmt =
      hour >= 5.5 && hour <= 7.4
        ? 1 - Math.abs(hour - 6.4) / 1.0
        : hour >= 16.0 && hour <= 18.35
          ? 1 - Math.abs(hour - 17.3) / 1.15
          : 0;
    const goldenClamped = Math.max(0, Math.min(1, goldenAmt));

    if (envMaps && !inInterior) {
      const wantEnv: 'day' | 'golden' | 'night' =
        nightFactor > 0.58 ? 'night' : goldenClamped > 0.35 ? 'golden' : 'day';
      if (wantEnv !== activeEnvKey) {
        activeEnvKey = wantEnv;
        scene.environment = envMaps[wantEnv];
      }
    }

    const targetRain = weatherMode === 2 ? 1.0 : weatherMode === 1 ? 0.45 : 0.0;
    rainIntensity += (targetRain - rainIntensity) * Math.min(1, dt * 1.4);
    const targetWet = targetRain > 0 ? Math.min(1, targetRain * 1.15) : 0;
    wetness += (targetWet - wetness) * Math.min(1, dt * (targetWet > wetness ? 0.55 : 0.25));
    if (mats?.setWetness) mats.setWetness(wetness);

    const showRain = !inInterior && rainIntensity > 0.02;
    rainLines.visible = showRain;
    splashGroup.visible = showRain;
    if (showRain) {
      const groundAt = (x: number, z: number) =>
        town?.getSurfaceY ? town.getSurfaceY(x, z, 2.0) : 0.08;
      if (!rainInitialized) {
        rainInitialized = true;
        for (let i = 0; i < RAIN_COUNT; i++) {
          rainData[i * 4 + 0] = playerPos.x + (Math.random() - 0.5) * RAIN_SPAN;
          rainData[i * 4 + 2] = playerPos.z + (Math.random() - 0.5) * RAIN_SPAN;
        }
        for (const s of splashes) {
          s.wx = playerPos.x + (Math.random() - 0.5) * 26;
          s.wz = playerPos.z + (Math.random() - 0.5) * 26;
          s.wy = groundAt(s.wx, s.wz) + 0.025;
        }
      }
      const windX = 2.4 + rainIntensity * 2.8;
      const dropLen = 0.42 + rainIntensity * 0.34;
      const arr = rainGeo.attributes.position.array as Float32Array;
      const activeCount = Math.floor(RAIN_COUNT * (0.35 + rainIntensity * 0.65));
      for (let i = 0; i < RAIN_COUNT; i++) {
        if (i >= activeCount) {
          arr[i * 6 + 1] = -99;
          arr[i * 6 + 4] = -99;
          continue;
        }
        let wx = rainData[i * 4 + 0];
        let wy = rainData[i * 4 + 1];
        let wz = rainData[i * 4 + 2];
        const spd = rainData[i * 4 + 3] * (0.85 + rainIntensity * 0.35);
        wy -= spd * dt;
        wx += windX * dt;
        if (wy < 0.05) wy += RAIN_H;
        const dx = wx - playerPos.x;
        const dz = wz - playerPos.z;
        if (dx > RAIN_HALF) wx -= Math.ceil((dx - RAIN_HALF) / RAIN_SPAN) * RAIN_SPAN;
        else if (dx < -RAIN_HALF) wx += Math.ceil((-dx - RAIN_HALF) / RAIN_SPAN) * RAIN_SPAN;
        if (dz > RAIN_HALF) wz -= Math.ceil((dz - RAIN_HALF) / RAIN_SPAN) * RAIN_SPAN;
        else if (dz < -RAIN_HALF) wz += Math.ceil((-dz - RAIN_HALF) / RAIN_SPAN) * RAIN_SPAN;

        rainData[i * 4 + 0] = wx;
        rainData[i * 4 + 1] = wy;
        rainData[i * 4 + 2] = wz;
        arr[i * 6 + 0] = wx;
        arr[i * 6 + 1] = wy;
        arr[i * 6 + 2] = wz;
        arr[i * 6 + 3] = wx - windX * 0.025;
        arr[i * 6 + 4] = wy + dropLen;
        arr[i * 6 + 5] = wz;
      }
      rainGeo.attributes.position.needsUpdate = true;
      rainMat.opacity = Math.min(0.62, rainIntensity * 0.55);
      rainMat.color.set(nightFactor > 0.5 ? '#8fb2d9' : '#d6e6f8');

      splashMat.opacity = rainIntensity * 0.26;
      for (const s of splashes) {
        s.life += dt * s.spd;
        if (
          s.life >= 1 ||
          Math.abs(s.wx - playerPos.x) > 16 ||
          Math.abs(s.wz - playerPos.z) > 16
        ) {
          s.life = 0;
          s.wx = playerPos.x + (Math.random() - 0.5) * 26;
          s.wz = playerPos.z + (Math.random() - 0.5) * 26;
          s.wy = groundAt(s.wx, s.wz) + 0.025;
        }
        s.mesh.position.set(s.wx, s.wy, s.wz);
        const sc = 0.5 + s.life * 2.2;
        s.mesh.scale.set(sc, sc, 1);
      }
    } else {
      rainInitialized = false;
    }

    root.visible = !inInterior;
    if (!inInterior) {
      for (const p of steamPuffs) {
        const u = (p.phase + t * 0.28) % 1;
        p.sp.position.set(
          p.src.x + Math.sin(t * 1.4 + p.phase * 6) * 0.14 + p.drift * u,
          p.src.y + u * 1.55,
          p.src.z + Math.cos(t * 1.2 + p.phase * 5) * 0.12
        );
        const sc = 0.35 + u * 0.85;
        p.sp.scale.set(sc, sc, 1);
        p.sp.material.opacity = Math.sin(u * Math.PI) * 0.38 * (1 - rainIntensity * 0.5);
      }
      const leafWind = 0.8 + rainIntensity * 1.8;
      for (const lf of leaves) {
        lf.y -= lf.spd * dt;
        if (lf.y < 0.1) lf.y = 4.5 + Math.random() * 2.2;
        lf.mesh.position.set(
          lf.cx + Math.sin(t * 1.1 + lf.ph) * 1.6 * leafWind,
          lf.y,
          lf.cz + Math.cos(t * 0.9 + lf.ph) * 1.4
        );
        lf.mesh.rotation.set(t * 1.8 + lf.ph, t * 1.3 + lf.ph, Math.sin(t * 2 + lf.ph));
      }
    }

    if (inInterior) {
      bloomPass.enabled = allowBloom;
      bloomPass.strength = 0.14;
      gradePass.uniforms.uGolden.value = 0.08;
      gradePass.uniforms.uNight.value = 0.0;
      gradePass.uniforms.uRain.value = 0.0;
      gradePass.uniforms.uVignette.value = cinemaMode ? 0.4 : 0.18;
      gradePass.uniforms.uSunGlare.value = 0.0;
    } else {
      const needBloom =
        allowBloom && (nightFactor > 0.05 || goldenClamped > 0.18 || mistStrength > 0.25);
      bloomPass.enabled = needBloom;
      if (needBloom) {
        bloomPass.strength = 0.12 + goldenClamped * 0.14 + nightFactor * 0.22 + mistStrength * 0.06;
      }
      gradePass.uniforms.uGolden.value = goldenClamped * (1 - rainIntensity * 0.8) * 0.65;
      gradePass.uniforms.uNight.value = nightFactor;
      gradePass.uniforms.uRain.value = rainIntensity;
      gradePass.uniforms.uVignette.value = cinemaMode
        ? 0.42
        : 0.16 + nightFactor * 0.08 + rainIntensity * 0.06;

      let glare = 0;
      if (sunDir && nightFactor < 0.4 && rainIntensity < 0.35) {
        camera.getWorldDirection(camDir);
        sunVec.set(sunDir.x, sunDir.y, sunDir.z).normalize();
        const align = Math.max(0, camDir.dot(sunVec));
        if (align > 0.45) {
          if (occluders && ++sunOcclTick % 12 === 0) {
            sunRay.set(camera.position, sunVec);
            const hits = sunRay.intersectObjects(occluders, true);
            const blocked = hits.some((h) => h.distance > 0.4 && h.object.visible);
            sunVisSmooth += ((blocked ? 0 : 1) - sunVisSmooth) * Math.min(1, dt * 18);
          }
          glare =
            Math.pow(align, 5.0) *
            (0.25 + goldenClamped * 0.65) *
            (1 - rainIntensity * 2.5) *
            sunVisSmooth;
        }
      }
      gradePass.uniforms.uSunGlare.value = Math.max(0, glare);
    }

    return {
      rainIntensity,
      wetness,
      weatherMode,
      weatherLabel: getWeatherLabel(),
      goldenAmt: goldenClamped,
    };
  }

  function render(): void {
    composer.render();
  }

  function dispose(): void {
    composer.dispose();
    rainGeo.dispose();
    rainMat.dispose();
    splashGeo.dispose();
    splashMat.dispose();
    steamTex.dispose();
    for (const p of steamPuffs) p.sp.material.dispose();
    leafGeo.dispose();
    leafMat.dispose();
    scene.remove(root);
  }

  return {
    root,
    composer,
    update,
    render,
    resize,
    setWeatherMode,
    cycleWeather,
    getWeatherLabel,
    setBloomEnabled,
    getState: () => ({ weatherMode, rainIntensity, wetness }),
    dispose,
  };
}
