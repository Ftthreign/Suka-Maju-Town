// Kota Sukamaju explorer: walk around the town as Dimas (desktop + mobile touch controls), minimap, place list + info cards.
import * as THREE from 'three';
import { buildTown, PLACES, ROADS, TOWN_NAME } from './town.js';
import { buildNPCs } from './npcs.js';
import { buildVehicles } from './vehicles.js';
import { buildTraffic } from './traffic.js';
import { buildAtmosphere, getWibTime } from './atmosphere.js';
import { buildNature } from './nature.js';
import { buildStreetscape } from './streetscape.js';
import { buildInteriors, INTERIOR_PLACES } from './interiors.js';
import { createMaterialLib } from './materials.js';
import { createAmbienceAudio } from './audio.js';
import { buildCinematic } from './cinematic.js';
import { drawChar } from './cast.js';

const isTouchDevice = () =>
  window.matchMedia('(pointer: coarse)').matches ||
  'ontouchstart' in window ||
  window.innerWidth <= 860 ||
  window.innerHeight <= 540;

const isMobilePerf = window.matchMedia('(pointer: coarse)').matches || Math.min(innerWidth, innerHeight) <= 560;

const canvas = document.getElementById('c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: !isMobilePerf, powerPreference: 'high-performance' });
// Cap DPR to 1.5 desktop / 1.25 mobile: cuts fragment shader load ~44% on HiDPI screens with razor-sharp visuals!
renderer.setPixelRatio(Math.min(isMobilePerf ? 1.25 : 1.5, devicePixelRatio || 1));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();
const mats = createMaterialLib(THREE, renderer);
const skyEnv = mats.buildSkyEnvMap();
if (skyEnv) scene.environment = skyEnv;

const camera = new THREE.PerspectiveCamera(56, 1, 0.15, 290);
const hemi = new THREE.HemisphereLight('#d6ecff', '#a8946e', 1.0); scene.add(hemi);
const sun = new THREE.DirectionalLight('#fff1d6', 2.0);
sun.castShadow = true;
const shadowRes = isMobilePerf ? 1024 : 1536;
const shadowSpan = isMobilePerf ? 46 : 60;
sun.shadow.mapSize.set(shadowRes, shadowRes);
sun.shadow.bias = -0.0005;
sun.shadow.normalBias = 0.06;
Object.assign(sun.shadow.camera, { left: -shadowSpan, right: shadowSpan, top: shadowSpan, bottom: -shadowSpan, near: 1, far: 220 });
scene.add(sun); scene.add(sun.target);
const playerLight = new THREE.PointLight('#ffd9a0', 0, 24, 1.2); scene.add(playerLight);

const town = buildTown(THREE, scene, { mats });
const nature = buildNature(THREE, scene, town, mats);
const streetscape = buildStreetscape(THREE, scene, mats, town);
if (town.mergeStaticChunks && streetscape.group) town.mergeStaticChunks(streetscape.group, 65);
const audio = createAmbienceAudio();
const npcs = buildNPCs(THREE, scene, town, expr => {
  if (expr === 'happy' || expr === 'happy2' || expr === 'smile' || expr === 'smile2' || expr === 'kiss') {
    audio.playSfx('npc_happy', 0.58);
  } else if (expr === 'angry' || expr === 'angry2' || expr === 'disgust' || expr === 'puff') {
    audio.playSfx('npc_angry', 0.62);
  } else if (expr === 'fear' || expr === 'fear2' || expr === 'shocked' || expr === 'surprised' || expr === 'surprised2') {
    audio.playSfx('npc_scared', 0.64);
  }
});
const vehicles = buildVehicles(THREE, scene, town, mats);
const traffic = buildTraffic(THREE, scene, town, mats, vehicles.kit);
vehicles.registerTrafficVehicles(traffic.vehicles);
const atmosphere = buildAtmosphere(THREE, scene, town, mats);
const interiors = buildInteriors(THREE, scene, mats);
const cinematic = buildCinematic(THREE, renderer, scene, camera, town, mats, isMobilePerf);

// Dimas sprite card — True 1:1 Indonesian human scale (1.68m tall, eye level ~1.50m!)
const DC = document.createElement('canvas'); DC.width = 600; DC.height = 1000; const dctx = DC.getContext('2d');
const dtex = new THREE.CanvasTexture(DC); dtex.colorSpace = THREE.SRGBColorSpace;
const DIMAS_H = 1.68, DIMAS_W = 1.01;
const dimas = new THREE.Mesh(new THREE.PlaneGeometry(DIMAS_W, DIMAS_H), new THREE.MeshBasicMaterial({ map: dtex, transparent: true, alphaTest: 0.05, side: THREE.DoubleSide }));
dimas.geometry.translate(0, DIMAS_H * (1000 - 975) / 1000 * -1 + DIMAS_H / 2, 0);
scene.add(dimas);
// Soft dynamic ground shadow disc beneath Dimas (stays on ground surface & shrinks while jumping!)
const dimasShadowGeo = new THREE.CircleGeometry(0.36, 14); dimasShadowGeo.rotateX(-Math.PI / 2);
const dimasShadow = new THREE.Mesh(dimasShadowGeo, new THREE.MeshBasicMaterial({ color: '#1a2216', transparent: true, opacity: 0.30, depthWrite: false }));
scene.add(dimasShadow);

let lastPose = '';
let greetWaveTimer = 0;
function drawDimas(walking, t, jumping = false, waving = false) {
  const sw = walking ? Math.sin(t * 9) : 0;
  const key = jumping ? 'jump' : (waving ? 'wave' : (walking ? Math.round(sw * 4) : 'idle'));
  if (key === lastPose) return;
  lastPose = key;
  dctx.clearRect(0, 0, 600, 1000);
  const pose = jumping
    ? { armL: [135, 148], armR: [135, 148], eyes: 'happy', mouth: 'smile', lean: 2 }
    : waving
      ? { armL: [14, 8], armR: [148, 168], eyes: 'happy', mouth: 'grin', lean: -2 }
      : (walking
        ? { armL: [25 + 25 * sw, 20], armR: [25 - 25 * sw, 20], eyes: 'happy', mouth: 'smile', lean: 4 }
        : { armL: [10, 4], armR: [10, 4], eyes: 'open', mouth: 'smile' });
  drawChar(dctx, 'dimas', pose);
  dtex.needsUpdate = true;
}

// Player state & input (with full 3D elevation + jump physics!)
const me = { x: -36, y: 0, vy: 0, z: 40, yaw: 0, pitch: -0.04, fp: false, grounded: true };
let pinnedPlace = null, pinX = 0, pinZ = 0;
let dismissedPlaceId = null;
let overrideCam = null;
let currentInterior = null;
let savedOutdoor = null;
let availableDoorId = null;

// UI elements
const mapPanel = document.getElementById('map');
const listPanel = document.getElementById('list');
const btnCam = document.getElementById('btnCam');
const btnAudio = document.getElementById('btnAudio');
const audioIco = document.getElementById('audioIco');
const btnMap = document.getElementById('btnMap');
const btnList = document.getElementById('btnList');
const btnWeather = document.getElementById('btnWeather');
const weatherLbl = document.getElementById('weatherLbl');
const btnCinema = document.getElementById('btnCinema');
const cinemaToast = document.getElementById('cinema-toast');
const btnHelp = document.getElementById('btnHelp');
const btnCloseList = document.getElementById('btnCloseList');
const btnCloseInfo = document.getElementById('btnCloseInfo');
const btnSprint = document.getElementById('btnSprint');
const btnJump = document.getElementById('btnJump');
const joyEl = document.getElementById('joy');
const joyKnob = document.getElementById('joy-knob');
const wibIconEl = document.getElementById('wibIcon');
const wibTimeEl = document.getElementById('wibTime');
const wibPhaseEl = document.getElementById('wibPhase');
const zoneTagEl = document.getElementById('zoneTag');
const btnDoor = document.getElementById('btnDoor');
const btnExitTop = document.getElementById('btnExitTop');
const btnRide = document.getElementById('btnRide');
const btnGreet = document.getElementById('btnGreet');
const btnInvite = document.getElementById('btnInvite');
const compDialogEl = document.getElementById('comp-dialog');
const cdNameEl = document.getElementById('cdName');
const cdTagEl = document.getElementById('cdTag');
const cdTextEl = document.getElementById('cdText');
const cdOpt1El = document.getElementById('cdOpt1');
const cdOpt1Lbl = document.getElementById('cdOpt1Lbl');
const cdOpt2El = document.getElementById('cdOpt2');
const cdOpt2Lbl = document.getElementById('cdOpt2Lbl');
const cdOpt3El = document.getElementById('cdOpt3');
const cdOpt3Lbl = document.getElementById('cdOpt3Lbl');
const subtitleBarEl = document.getElementById('subtitle-bar');
const subNameEl = document.getElementById('subName');
const subTextEl = document.getElementById('subText');
const btnHorn = document.getElementById('btnHorn');
const btnExitRide = document.getElementById('btnExitRide');
const spValEl = document.getElementById('spVal');
const spArcEl = document.getElementById('spArc');
const spNameEl = document.getElementById('spName');
const spTagEl = document.getElementById('spTag');
const hintEl = document.getElementById('hint');
const hintBodyEl = document.getElementById('hint-body');
const fadeEl = document.getElementById('fade');
let nearVehicle = null;
let nearNpc = null;
let touchDrift = false;
let camOrbitOffset = 0; // player manual look-around offset while driving!
let vehEventCd = 0;
let cinemaMode = false;
let cinemaToastTimer = null;
let camShake = 0;
let baseFov = 58;
let curFov = 58;
let lastRainIntensity = 0;

function syncTouchMode() {
  document.body.classList.toggle('touch-mode', isTouchDevice());
  const compact = window.innerWidth <= 860 || window.innerHeight <= 540;
  btnMap.classList.toggle('on', compact ? mapPanel.classList.contains('open') : !mapPanel.classList.contains('hidden'));
}
syncTouchMode();

function toggleFP() {
  me.fp = !me.fp;
  btnCam.classList.toggle('on', me.fp);
  const lbl = btnCam.querySelector('.lbl');
  if (lbl) lbl.textContent = me.fp ? 'Mata' : 'Kamera';
}

// Real-time WIB (UTC+7) clock; optional QA override via window.setTestHour(hourOrNull)
let testHour = null;
let lastClockText = '';
window.setTestHour = h => { testHour = (h === null || h === undefined) ? null : Number(h); };

// Toolbar buttons
const SVG_AUDIO_OFF = '<svg viewBox="0 0 24 24"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>';
const SVG_AUDIO_ON  = '<svg viewBox="0 0 24 24"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>';

const syncDrawerState = () => document.body.classList.toggle('drawer-open', mapPanel.classList.contains('open') || listPanel.classList.contains('open') || (hintEl && hintEl.classList.contains('open')));
function toggleAudio() {
  const on = audio.toggle();
  btnAudio.classList.toggle('on', on);
  if (audioIco) audioIco.innerHTML = on ? SVG_AUDIO_ON : SVG_AUDIO_OFF;
}
function setWeather(mode) {
  const m = cinematic.setWeatherMode(mode);
  if (btnWeather) btnWeather.classList.toggle('on', m > 0);
  if (weatherLbl) weatherLbl.textContent = cinematic.getWeatherLabel();
  return m;
}
function cycleWeather() {
  return setWeather(cinematic.getState().weatherMode + 1);
}
function toggleCinema(forceVal) {
  cinemaMode = (typeof forceVal === 'boolean') ? forceVal : !cinemaMode;
  document.body.classList.toggle('cinema-mode', cinemaMode);
  if (btnCinema) btnCinema.classList.toggle('on', cinemaMode);
  if (cinemaToast) {
    clearTimeout(cinemaToastTimer);
    if (cinemaMode) {
      cinemaToast.classList.add('show');
      cinemaToastTimer = setTimeout(() => cinemaToast.classList.remove('show'), 2600);
    } else {
      cinemaToast.classList.remove('show');
    }
  }
  return cinemaMode;
}
function toggleMapPanel() {
  if (window.innerWidth <= 860 || window.innerHeight <= 540) {
    const open = mapPanel.classList.toggle('open');
    btnMap.classList.toggle('on', open);
    if (open) {
      listPanel.classList.remove('open'); btnList.classList.remove('on');
      if (hintEl) hintEl.classList.remove('open');
      if (btnHelp) btnHelp.classList.remove('on');
    }
    syncDrawerState();
  } else {
    const hidden = mapPanel.classList.toggle('hidden');
    btnMap.classList.toggle('on', !hidden);
  }
}
function toggleListPanel() {
  const open = listPanel.classList.toggle('open');
  btnList.classList.toggle('on', open);
  if (open) {
    mapPanel.classList.remove('open');
    if (window.innerWidth <= 860 || window.innerHeight <= 540) btnMap.classList.remove('on');
    if (hintEl) hintEl.classList.remove('open');
    if (btnHelp) btnHelp.classList.remove('on');
  }
  syncDrawerState();
}
function toggleHelpPanel() {
  if (!hintEl) return;
  const open = hintEl.classList.toggle('open');
  if (btnHelp) btnHelp.classList.toggle('on', open);
  if (open) {
    listPanel.classList.remove('open'); btnList.classList.remove('on');
    syncDrawerState();
  }
}
btnCam.addEventListener('click', toggleFP);
btnAudio.addEventListener('click', toggleAudio);
if (btnWeather) btnWeather.addEventListener('click', cycleWeather);
if (btnCinema) btnCinema.addEventListener('click', () => toggleCinema());
btnMap.addEventListener('click', toggleMapPanel);
btnList.addEventListener('click', toggleListPanel);
if (btnHelp) btnHelp.addEventListener('click', toggleHelpPanel);
btnCloseList.addEventListener('click', () => {
  listPanel.classList.remove('open');
  btnList.classList.remove('on');
  syncDrawerState();
});
btnCloseInfo.addEventListener('click', () => {
  if (lastActiveId) dismissedPlaceId = lastActiveId;
  pinnedPlace = null;
  info.style.display = 'none';
});

// Enter / Exit Interior Rooms
function runFade(fn) {
  fadeEl.classList.add('on');
  setTimeout(() => {
    fn();
    requestAnimationFrame(() => fadeEl.classList.remove('on'));
  }, 130);
}

function enterInterior(id, instant = false) {
  const room = interiors.rooms[id];
  if (!room || currentInterior === room) return;
  const go = () => {
    if (!currentInterior) savedOutdoor = { x: me.x, z: me.z, yaw: me.yaw, pitch: me.pitch };
    else currentInterior.group.visible = false;
    currentInterior = room;
    town.root.visible = false;
    nature.group.visible = false;
    streetscape.group.visible = false;
    npcs.group.visible = false;
    vehicles.root.visible = false;
    traffic.root.visible = false;
    atmosphere.root.visible = false;
    labels.forEach(l => l.visible = false);
    room.group.visible = true;
    sun.visible = false;
    hemi.visible = false;
    playerLight.intensity = 0;
    scene.fog = null;
    scene.background = new THREE.Color(room.bgColor || '#201a28');
    me.x = room.spawn.x; me.y = 0; me.vy = 0; me.grounded = true; me.z = room.spawn.z; me.yaw = room.spawn.yaw; me.pitch = room.spawn.pitch;
    dismissedPlaceId = null;
    overrideCam = null;
    closeCompDialog();
    document.body.classList.add('in-interior');
    mapPanel.classList.remove('open'); btnMap.classList.remove('on');
    listPanel.classList.remove('open'); btnList.classList.remove('on');
    syncDrawerState();
  };
  if (instant) go(); else { audio.playSfx('door', 0.62); runFade(go); }
}

function exitInterior(instant = false) {
  if (!currentInterior) return;
  const go = () => {
    currentInterior.group.visible = false;
    currentInterior = null;
    town.root.visible = true;
    nature.group.visible = true;
    streetscape.group.visible = true;
    npcs.group.visible = true;
    vehicles.root.visible = true;
    traffic.root.visible = true;
    atmosphere.root.visible = true;
    sun.visible = true;
    hemi.visible = true;
    if (savedOutdoor) {
      me.x = savedOutdoor.x; me.z = savedOutdoor.z; me.yaw = savedOutdoor.yaw; me.pitch = savedOutdoor.pitch;
      me.y = town.getSurfaceY(me.x, me.z, 3.0); me.vy = 0; me.grounded = true;
    }
    dismissedPlaceId = null;
    overrideCam = null;
    document.body.classList.remove('in-interior');
  };
  if (instant) go(); else { audio.playSfx('door', 0.62); runFade(go); }
}

btnDoor.addEventListener('click', () => {
  if (currentInterior) exitInterior();
  else if (availableDoorId) enterInterior(availableDoorId);
});
btnExitTop.addEventListener('click', () => exitInterior());

// Fast ground surface classifier for realistic footsteps ('asphalt' | 'grass' | 'indoor')
const GRASS_ZONES = new Set(['alun', 'sawah', 'tpu', 'bambu', 'lapangan']);
function getSurfaceType(x, z) {
  if (currentInterior) return 'indoor';
  for (const [, x1, z1, x2, z2, w, k] of ROADS) {
    if (k === 'tanah') continue;
    const minX = Math.min(x1, x2) - w * 0.65, maxX = Math.max(x1, x2) + w * 0.65;
    const minZ = Math.min(z1, z2) - w * 0.65, maxZ = Math.max(z1, z2) + w * 0.65;
    if (x >= minX && x <= maxX && z >= minZ && z <= maxZ) return 'asphalt';
  }
  for (const p of PLACES) {
    if (GRASS_ZONES.has(p.kind)) continue;
    const hw = ((p._wx || p.w) * 0.5) + 4.5, hd = ((p._wz || p.d) * 0.5) + 4.5;
    if (Math.abs(x - p.x) <= hw && Math.abs(z - p.z) <= hd) return 'asphalt';
  }
  return 'grass';
}
let lastWetness = 0;
const camLookVec = new THREE.Vector3();

// Jump action (Space bar on desktop + #btnJump on touch devices; doubles as Handbrake Drift while driving!)
const GRAVITY = 22.0;
const JUMP_VY = 7.4;
function triggerJump() {
  if (vehicles.getActive()) return;
  if (!me.grounded) return;
  me.vy = JUMP_VY;
  me.grounded = false;
  audio.playJump(getSurfaceType(me.x, me.z), lastWetness);
  if (!currentInterior) npcs.triggerEvent('jump', { x: me.x, z: me.z });
}
function triggerGreet() {
  if (currentInterior || vehicles.getActive()) return null;
  greetWaveTimer = 1.05;
  audio.playSfx('greet', 0.58);
  return npcs.triggerEvent('greet', { x: me.x, z: me.z });
}
if (btnGreet) btnGreet.addEventListener('click', triggerGreet);
if (btnJump) {
  btnJump.addEventListener('pointerdown', e => {
    e.preventDefault();
    e.stopPropagation();
    if (vehicles.getActive()) touchDrift = true;
    else triggerJump();
  });
  const endDrift = () => { touchDrift = false; };
  btnJump.addEventListener('pointerup', endDrift);
  btnJump.addEventListener('pointercancel', endDrift);
  btnJump.addEventListener('pointerleave', endDrift);
}

// Enter / Exit nearest vehicle (Motor, Mobil, Pickup, Angkot)
const FOOT_HINT =
  '<span><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd></span><span>Jalan kaki</span>' +
  '<span><kbd>Shift</kbd></span><span>Lari cepat</span>' +
  '<span><kbd>Space</kbd></span><span>Lompat</span>' +
  '<span><kbd>G</kbd></span><span>Sapa warga terdekat</span>' +
  '<span><kbd>F</kbd></span><span>Naik kendaraan</span>' +
  '<span><kbd>E</kbd></span><span>Masuk / keluar bangunan</span>' +
  '<span><kbd>V</kbd> / <kbd>M</kbd></span><span>Kamera / Suara kota</span>' +
  '<span><kbd>L</kbd> / <kbd>P</kbd></span><span>Lokasi / Radar peta</span>';
const DRIVE_HINT =
  '<span><kbd>W</kbd> / <kbd>S</kbd></span><span>Gas / Rem &amp; Mundur</span>' +
  '<span><kbd>A</kbd> / <kbd>D</kbd></span><span>Belok kiri / kanan</span>' +
  '<span><kbd>Space</kbd></span><span>Rem tangan &amp; Drift</span>' +
  '<span><kbd>H</kbd></span><span>Klakson (reaksi warga!)</span>' +
  '<span><kbd>F</kbd></span><span>Turun kendaraan</span>' +
  '<span><kbd>V</kbd></span><span>Kamera kokpit / kejar</span>';
const syncDriveUI = () => {
  const act = vehicles.getActive();
  document.body.classList.toggle('driving', !!act);
  if (hintBodyEl) hintBodyEl.innerHTML = act ? DRIVE_HINT : FOOT_HINT;
  if (btnJump) {
    btnJump.innerHTML = act ? '<span class="ico">🛑</span><span>DRIFT</span>' : '<span class="ico">▲</span><span>LOMPAT</span>';
  }
};
// Companion Interactive Dialog Controller (Invite NPC / Idle 3s Check-in Stay-or-Leave!)
let compDialogState = null; // { mode: 'invite' | 'idle', npc, isHorror }
function openCompDialog(cfg) {
  compDialogState = cfg;
  if (!compDialogEl) return;
  if (cfg.mode === 'invite') {
    const isAnimal = cfg.npc.cfg.who === 'kucing' || cfg.npc.cfg.who === 'kambing';
    cdNameEl.textContent = `Ajak ${cfg.npc.cfg.name} Jalan`;
    cdTagEl.textContent = isAnimal ? '🐾 Teman Hewan' : 'Undang Teman';
    cdTagEl.classList.remove('scared');
    cdTextEl.textContent = isAnimal
      ? `"Psst ${cfg.npc.cfg.name}, ikut jalan-jalan keliling Sukamaju yuk! Bisa ikut naik motor juga lho!"`
      : `"Eh ${cfg.npc.cfg.name}, ikut aku yuk jalan-jalan keliling Kota Sukamaju! Mau jalan kaki atau boncengan kendaraan juga bisa!"`;
    cdOpt1Lbl.textContent = `Ajak ${cfg.npc.cfg.name} ikut sekarang`;
    cdOpt2Lbl.textContent = 'Nggak jadi deh';
    if (cdOpt3El) cdOpt3El.style.display = 'none';
  } else {
    const isWaiting = !!(cfg.npc && cfg.npc.aiState === 'wait_here');
    cdNameEl.textContent = cfg.name || (cfg.npc ? cfg.npc.cfg.name : 'Teman');
    cdTagEl.textContent = isWaiting ? (cfg.isHorror ? '😰 Nunggu (Takut!)' : '⏳ Menunggu') : (cfg.isHorror ? '😰 Ketakutan' : 'Teman Jalan');
    cdTagEl.classList.toggle('scared', !!cfg.isHorror);
    cdTextEl.textContent = cfg.question || 'Eh Dim, kok berhenti? Ada apa nih? Apa aku balik pulang duluan aja?';
    cdOpt1Lbl.textContent = isWaiting ? 'Ayo ikut aku lagi!' : (cfg.isHorror ? 'Tetap di deket aku ya!' : 'Tetap ikut aku dulu');
    cdOpt2Lbl.textContent = isWaiting ? 'Tetap diem di situ dulu' : 'Diem / tunggu di sini dulu!';
    if (cdOpt3El) {
      cdOpt3El.style.display = 'inline-flex';
      cdOpt3Lbl.textContent = 'Yaudah, kamu boleh pulang';
    }
  }
  compDialogEl.classList.add('open');
}
function closeCompDialog() {
  compDialogState = null;
  if (compDialogEl) compDialogEl.classList.remove('open');
}
function pickCompOption(opt) {
  if (!compDialogState) return;
  const st = compDialogState;
  closeCompDialog();
  if (st.mode === 'invite') {
    if (opt === 1 && st.npc) {
      audio.playSfx('greet', 0.58);
      npcs.inviteCompanion(st.npc);
    }
  } else {
    if (opt === 1) {
      npcs.companionStay(!!st.isHorror);
    } else if (opt === 2) {
      vehicles.setPassenger(null);
      npcs.companionWaitHere(!!st.isHorror, { x: me.x + 1.1, z: me.z + 0.6 });
    } else if (opt === 3) {
      vehicles.setPassenger(null);
      npcs.dismissCompanion(false, { x: me.x + 1.1, z: me.z + 0.6 });
    }
  }
}
function triggerInviteOrDialog() {
  if (currentInterior) return;
  if (compDialogState) { closeCompDialog(); return; }
  const curComp = npcs.getCompanion();
  if (curComp) {
    const hNow = getWibTime(testHour).hour;
    const isN = hNow >= 18.0 || hNow < 5.8;
    const isH = isN && (audio.getHorrorProx(curComp.mesh.position.x, curComp.mesh.position.z) > 0.18 || (curComp.scareLevel || 0) > 0.32);
    const isWait = curComp.aiState === 'wait_here';
    openCompDialog({
      mode: 'idle',
      npc: curComp,
      name: curComp.cfg.name,
      isHorror: isH,
      question: isWait
        ? (isH
          ? 'D-Dim... aku masih disuruh diem di sini nih?! Merinding banget, boleh ikut lagi atau pulang sekarang nggak?!'
          : 'Aku masih nunggu di sini nih, Dim! Mau ajak aku jalan lagi atau udah boleh pulang?')
        : (isH
          ? 'D-Dim... kamu masih mau di sini?! Ada apa sih? Aku balik pulang duluan aja ya?!'
          : 'Iya Dim, ada apa? Mau lanjut jalan bareng, suruh tunggu di sini, atau aku boleh pulang?'),
    });
    return;
  }
  const cand = npcs.getNearestNPC(me.x, me.z, 5.8);
  if (cand) openCompDialog({ mode: 'invite', npc: cand });
}
if (btnInvite) btnInvite.addEventListener('click', triggerInviteOrDialog);
if (cdOpt1El) cdOpt1El.addEventListener('click', () => pickCompOption(1));
if (cdOpt2El) cdOpt2El.addEventListener('click', () => pickCompOption(2));
if (cdOpt3El) cdOpt3El.addEventListener('click', () => pickCompOption(3));

function toggleRide() {
  if (currentInterior) return;
  const act = vehicles.getActive();
  if (act) {
    const out = vehicles.exitVehicle((x, z, fy) => blocked(x, z, fy));
    if (out) { me.x = out.x; me.y = out.y; me.z = out.z; me.yaw = out.yaw; me.vy = 0; me.grounded = true; }
    const hNow = getWibTime(testHour).hour;
    const isN = hNow >= 18.0 || hNow < 5.8;
    npcs.onPlayerExitVehicle(out || me, isN && audio.getHorrorProx(me.x, me.z) > 0.18);
    camOrbitOffset = 0;
    syncDriveUI();
    return;
  }
  const cand = vehicles.findNearest(me.x, me.z, 3.8);
  if (cand && vehicles.enterVehicle(cand)) {
    audio.playVehicleStart(cand.kind);
    npcs.onPlayerBoardVehicle(cand);
    npcs.triggerEvent(cand.source === 'traffic' ? 'steal_vehicle' : 'mount_parked', { x: me.x, z: me.z });
    camOrbitOffset = 0;
    me.pitch = -0.06;
    pinnedPlace = null;
    syncDriveUI();
  }
}
if (btnRide) btnRide.addEventListener('click', toggleRide);
if (btnExitRide) btnExitRide.addEventListener('click', toggleRide);
const fireHorn = () => {
  const a = vehicles.getActive();
  if (!a) return;
  audio.playHorn(a.kind);
  npcs.triggerEvent('horn', { x: me.x, z: me.z, kind: a.kind });
};
if (btnHorn) btnHorn.addEventListener('click', fireHorn);

// Keyboard controls
const keys = {};
addEventListener('keydown', e => {
  keys[e.code] = true;
  if (e.code === 'Space') { e.preventDefault(); if (!vehicles.getActive()) triggerJump(); }
  if (e.code === 'KeyG') triggerGreet();
  if (e.code === 'KeyT') triggerInviteOrDialog();
  if (e.code === 'Digit1' && compDialogState) pickCompOption(1);
  if (e.code === 'Digit2' && compDialogState) pickCompOption(2);
  if (e.code === 'Digit3' && compDialogState && compDialogState.mode !== 'invite') pickCompOption(3);
  if (e.code === 'KeyF') toggleRide();
  if (e.code === 'KeyH') fireHorn();
  if (e.code === 'KeyV') toggleFP();
  if (e.code === 'KeyM') toggleAudio();
  if (e.code === 'KeyR') cycleWeather();
  if (e.code === 'KeyC') toggleCinema();
  if (e.code === 'KeyL') toggleListPanel();
  if (e.code === 'KeyP') toggleMapPanel();
  if (e.code === 'KeyK') toggleHelpPanel();
  if (e.code === 'Escape') {
    closeCompDialog();
    if (cinemaMode) toggleCinema(false);
    listPanel.classList.remove('open'); btnList.classList.remove('on');
    if (hintEl) hintEl.classList.remove('open');
    if (btnHelp) btnHelp.classList.remove('on');
    syncDrawerState();
  }
  if (e.code === 'KeyE') {
    if (vehicles.getActive()) return;
    if (currentInterior) exitInterior();
    else if (availableDoorId) enterInterior(availableDoorId);
  }
});
addEventListener('keyup', e => keys[e.code] = false);

// Multi-touch Virtual Joystick (left thumb)
let joyPointerId = null, joyX = 0, joyY = 0;
let joyCenter = { x: 0, y: 0, maxR: 38 };
function updateJoyFromPointer(clientX, clientY) {
  let dx = clientX - joyCenter.x;
  let dy = clientY - joyCenter.y;
  const dist = Math.hypot(dx, dy);
  if (dist > joyCenter.maxR) {
    dx = dx / dist * joyCenter.maxR;
    dy = dy / dist * joyCenter.maxR;
  }
  joyX = dx / joyCenter.maxR;
  joyY = dy / joyCenter.maxR;
  joyKnob.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
}
function resetJoy() {
  joyPointerId = null; joyX = 0; joyY = 0;
  joyKnob.style.transform = 'translate(0px, 0px)';
}
joyEl.addEventListener('pointerdown', e => {
  e.preventDefault();
  e.stopPropagation();
  if (joyPointerId !== null) return;
  joyPointerId = e.pointerId;
  joyEl.setPointerCapture(e.pointerId);
  const r = joyEl.getBoundingClientRect();
  joyCenter = { x: r.left + r.width / 2, y: r.top + r.height / 2, maxR: r.width * 0.34 };
  updateJoyFromPointer(e.clientX, e.clientY);
});
joyEl.addEventListener('pointermove', e => {
  if (e.pointerId !== joyPointerId) return;
  e.preventDefault();
  updateJoyFromPointer(e.clientX, e.clientY);
});
joyEl.addEventListener('pointerup', e => { if (e.pointerId === joyPointerId) resetJoy(); });
joyEl.addEventListener('pointercancel', e => { if (e.pointerId === joyPointerId) resetJoy(); });

// Touch Sprint Toggle Button
let touchSprint = false;
btnSprint.addEventListener('click', e => {
  e.stopPropagation();
  touchSprint = !touchSprint;
  btnSprint.classList.toggle('on', touchSprint);
});

// Independent Camera Drag on Canvas (works simultaneously with left joystick!)
let camPointerId = null, camLast = null;
canvas.addEventListener('pointerdown', e => {
  if (e.pointerId === joyPointerId || camPointerId !== null) return;
  camPointerId = e.pointerId;
  camLast = [e.clientX, e.clientY];
  canvas.setPointerCapture(e.pointerId);
});
canvas.addEventListener('pointermove', e => {
  if (e.pointerId !== camPointerId || !camLast) return;
  const sens = e.pointerType === 'touch' ? 0.0065 : 0.005;
  if (vehicles.getActive()) {
    camOrbitOffset -= (e.clientX - camLast[0]) * sens;
  } else {
    me.yaw -= (e.clientX - camLast[0]) * sens;
  }
  me.pitch = Math.max(-1.05, Math.min(0.6, me.pitch - (e.clientY - camLast[1]) * (sens * 0.8)));
  camLast = [e.clientX, e.clientY];
});
const endCam = e => { if (e.pointerId === camPointerId) { camPointerId = null; camLast = null; } };
canvas.addEventListener('pointerup', endCam);
canvas.addEventListener('pointercancel', endCam);

// Collisions (outdoor solid walls/poles/trees/fences + height-aware raised platform step-up check, OR indoor room walls!)
const blockedWall = (x, z, footY = me.y, forCam = false) => {
  if (currentInterior) {
    const b = currentInterior.bounds;
    if (x < b.minX || x > b.maxX || z < b.minZ || z > b.maxZ) return true;
    return currentInterior.colliders.some(([a, bb, c, d]) => x > a - 0.35 && x < c + 0.35 && z > bb - 0.35 && z < d + 0.35);
  }
  const pad = forCam ? 0.25 : 0.30;
  return x < -190 || x > 175 || z < -170 || z > 170 || town.colliders.some(([a, b, c, d, maxY, minY]) => {
    const top = maxY === undefined ? 99 : maxY;
    const bot = minY === undefined ? -99 : minY;
    if (forCam && (top <= 1.5 || bot > 0.5)) return false; // low fences & thin upper railings never jerk 3rd-person camera!
    if (!forCam && (footY >= top || footY + 1.55 <= bot)) return false; // jumping high enough clears low bollards; walking under elevated railings is free!
    return x > a - pad && x < c + pad && z > b - pad && z < d + pad;
  });
};
const blocked = (x, z, footY = me.y) => {
  if (blockedWall(x, z, footY, false)) return true;
  if (!currentInterior && town.hasHighStep(x, z, footY, 0.40)) return true;
  if (!currentInterior && vehicles.isBlockedByParked(x, z, footY)) return true;
  return false;
};

window.me = me;
window.town = town;
window.renderer = renderer;
window._blocked = blocked;
window.jump = triggerJump;
window.greetNearest = triggerGreet;
window.npcs = npcs;
window.vehicles = vehicles;
window.traffic = traffic;
window.cinematic = cinematic;
window.atmosphere = atmosphere;
window.audio = audio;
window.setWeather = setWeather;
window.triggerLightning = () => {
  camera.getWorldDirection(camLookVec);
  return atmosphere.triggerLightning(me, camLookVec);
};
window.toggleCinema = toggleCinema;
window.toggleRide = toggleRide;
window.setDroneCam = cfg => { overrideCam = cfg; };
window.setTrainAt = (z, dir) => traffic.setTrainAt(z, dir);
window.enterInterior = enterInterior;
window.exitInterior = exitInterior;
window.teleport = id => {
  if (vehicles.getActive()) toggleRide();
  if (currentInterior) exitInterior(true);
  overrideCam = null;
  const p = PLACES.find(q => q.id === id);
  if (!p) return;
  if (p._view) {
    me.x = p._view.x;
    me.z = p._view.z;
    me.yaw = Math.atan2(me.x - p._view.lookX, me.z - p._view.lookZ);
    me.pitch = p._view.pitch !== undefined ? p._view.pitch : -0.03;
  } else {
    me.x = p.x;
    me.z = p.z + (p._wz || p.d) / 2 + 8;
    me.yaw = 0;
    me.pitch = -0.04;
  }
  me.y = town.getSurfaceY(me.x, me.z, 3.0);
  me.vy = 0;
  me.grounded = true;
  pinnedPlace = p;
  dismissedPlaceId = null;
  pinX = me.x;
  pinZ = me.z;
  // Auto-close mobile teleport drawer after selecting a place
  listPanel.classList.remove('open');
  btnList.classList.remove('on');
  syncDrawerState();
};

// Place list sidebar
const list = document.getElementById('places');
const placeButtons = new Map();
for (const p of PLACES) {
  const b = document.createElement('button');
  b.className = 'place-btn';
  b.textContent = p.name;
  b.onclick = () => window.teleport(p.id);
  list.appendChild(b);
  placeButtons.set(p.id, b);
}
const info = document.getElementById('info');

// Modern Dark-Slate Tactical Radar Minimap
const mini = document.getElementById('mini'), mx = mini.getContext('2d');
const MAPX = [-195, 180], MAPZ = [-175, 170];
const toMap = (x, z) => [(x - MAPX[0]) / (MAPX[1] - MAPX[0]) * 270, (z - MAPZ[0]) / (MAPZ[1] - MAPZ[0]) * 270];
const COLS = {
  alun: '#244838', masjid: '#1e6e4e', gereja: '#7a4b52', kampus: '#3a5784',
  pasar: '#7c5d3f', sungai: '#1d5678', sawah: '#213c2a', tpu: '#333b44',
  rumahtua: '#3c344a', bambu: '#1f3626', lapangan: '#27513a', terminal: '#24664a',
  stasiun: '#6c4237', spbu: '#9e3838', ronda: '#6d523a', menara: '#9e3838',
};
const ZONES = new Set(['sawah', 'alun', 'tpu', 'lapangan', 'bambu']);

function drawPlaceRect(p, near) {
  const wx = p._wx || p.w, wz = p._wz || p.d;
  const [a, b] = toMap(p.x - wx / 2, p.z - wz / 2), [c, d] = toMap(p.x + wx / 2, p.z + wz / 2);
  const rw = Math.max(4, c - a), rh = Math.max(4, d - b);
  mx.fillStyle = COLS[p.kind] || '#4c5769';
  mx.beginPath();
  mx.roundRect(a, b, rw, rh, 2);
  mx.fill();
  if (p === near) {
    mx.strokeStyle = '#f5c451'; mx.lineWidth = 2.2;
    mx.strokeRect(a - 1, b - 1, rw + 2, rh + 2);
  }
}

function drawMini(near) {
  if (mapPanel.classList.contains('hidden')) return;
  if ((window.innerWidth <= 860 || window.innerHeight <= 540) && !mapPanel.classList.contains('open')) return;
  mx.fillStyle = '#141c24'; mx.fillRect(0, 0, 270, 270);
  // Subtle tactical grid lines
  mx.strokeStyle = 'rgba(255,255,255,0.035)'; mx.lineWidth = 1;
  for (let g = 27; g < 270; g += 27) {
    mx.beginPath(); mx.moveTo(g, 0); mx.lineTo(g, 270); mx.stroke();
    mx.beginPath(); mx.moveTo(0, g); mx.lineTo(270, g); mx.stroke();
  }
  const sungai = PLACES.find(p => p.kind === 'sungai');
  if (sungai) drawPlaceRect(sungai, near);
  const [rx1, rz1] = toMap(142, -175), [rx2, rz2] = toMap(142, 170);
  mx.save(); mx.strokeStyle = '#64748b'; mx.lineWidth = 2; mx.setLineDash([4, 4]);
  mx.beginPath(); mx.moveTo(rx1, rz1); mx.lineTo(rx2, rz2); mx.stroke(); mx.restore();
  for (const p of PLACES) if (ZONES.has(p.kind)) drawPlaceRect(p, near);
  for (const [, x1, z1, x2, z2, w, k] of ROADS) {
    const [a, b] = toMap(x1, z1), [c, d] = toMap(x2, z2);
    mx.strokeStyle = k === 'tanah' ? '#6b5b4a' : k === 'gang' ? '#3d4758' : '#536075';
    mx.lineWidth = Math.max(1.8, w * 0.56);
    mx.lineCap = 'round';
    mx.beginPath(); mx.moveTo(a, b); mx.lineTo(c, d); mx.stroke();
  }
  for (const [bz, bw, bc] of [[0, 5.2, '#e05252'], [-46, 2.8, '#8a7258']]) {
    const [a, b] = toMap(-109, bz), [c, d] = toMap(-91, bz);
    mx.strokeStyle = bc; mx.lineWidth = bw; mx.beginPath(); mx.moveTo(a, b); mx.lineTo(c, d); mx.stroke();
  }
  for (const p of PLACES) if (p.kind !== 'sungai' && !ZONES.has(p.kind)) drawPlaceRect(p, near);
  const [px, pz] = toMap(me.x, me.z);
  mx.save(); mx.translate(px, pz); mx.rotate(-me.yaw + Math.PI);
  // Subtle radar view cone
  const cone = mx.createRadialGradient(0, 0, 2, 0, -18, 28);
  cone.addColorStop(0, 'rgba(245, 196, 81, 0.36)');
  cone.addColorStop(1, 'rgba(245, 196, 81, 0)');
  mx.fillStyle = cone;
  mx.beginPath(); mx.moveTo(0, 0); mx.lineTo(-16, -28); mx.lineTo(16, -28); mx.closePath(); mx.fill();
  // Crisp player chevron
  mx.fillStyle = '#f5c451'; mx.strokeStyle = '#0c1118'; mx.lineWidth = 2.2;
  mx.beginPath(); mx.moveTo(0, -9); mx.lineTo(6.5, 6.5); mx.lineTo(0, 3); mx.lineTo(-6.5, 6.5); mx.closePath();
  mx.fill(); mx.stroke(); mx.restore();
}

// Floating labels (sprites) over each place
const labels = [];
for (const p of PLACES) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 96; const x = c.getContext('2d');
  x.fillStyle = 'rgba(20,16,30,.82)'; x.beginPath(); x.roundRect(4, 4, 504, 88, 26); x.fill();
  x.fillStyle = '#ffd23f'; let s = 42; x.font = `bold ${s}px Segoe UI`;
  while (x.measureText(p.name).width > 468) { s -= 2; x.font = `bold ${s}px Segoe UI`; }
  x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(p.name, 256, 50);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthTest: true, transparent: true }));
  sp.scale.set(7.5, 1.4, 1);
  const ly = p.kind === 'menara' ? 35 : p.kind === 'kampus' ? 16 : p.kind === 'masjid' ? 21 : p.kind === 'gereja' ? 21 : p.kind === 'stasiun' ? 10.6 : p.kind === 'sungai' ? 5.5 : (p.h ? p.h * 1.15 + 4.2 : 8.5);
  sp.position.set(p.x, ly, p.kind === 'sungai' ? 0 : p.z);
  sp.renderOrder = 10;
  labels.push(sp);
  scene.add(sp);
}

// Responsive resize & portrait FOV boost (prevents cramped horizontal crop on tall phones!)
const clock = new THREE.Clock(); let t = 0, lastActiveId = null;
function resize() {
  const w = innerWidth, h = innerHeight;
  const aspect = w / Math.max(1, h);
  renderer.setSize(w, h, false);
  cinematic.resize(w, h);
  camera.aspect = aspect;
  baseFov = aspect < 0.85 ? 70 : (aspect < 1.1 ? 64 : 58);
  curFov = baseFov;
  camera.fov = curFov;
  camera.updateProjectionMatrix();
  syncTouchMode();
}
addEventListener('resize', resize);
addEventListener('orientationchange', () => setTimeout(resize, 120));
resize();

function frame() {
  const dt = Math.min(0.05, clock.getDelta()); t += dt;
  const drivingVeh = !currentInterior ? vehicles.getActive() : null;
  let vehState = null;
  let driveThrottle = 0;
  let fx = -Math.sin(me.yaw), fz = -Math.cos(me.yaw);
  let footWalking = false, footSprinting = false;
  if (greetWaveTimer > 0) greetWaveTimer -= dt;
  if (vehEventCd > 0) vehEventCd -= dt;

  if (drivingVeh) {
    // ---- DRIVING MODE (Motor / Mobil / Pickup / Angkot Physics!) ----
    let throttle = 0, steerIn = 0;
    if (keys.KeyW || keys.ArrowUp) throttle += 1;
    if (keys.KeyS || keys.ArrowDown) throttle -= 1;
    if (keys.KeyA || keys.ArrowLeft) steerIn += 1;
    if (keys.KeyD || keys.ArrowRight) steerIn -= 1;
    if (Math.abs(joyY) > 0.08) throttle += -joyY;
    if (Math.abs(joyX) > 0.08) steerIn += -joyX;
    throttle = Math.max(-1, Math.min(1, throttle));
    driveThrottle = throttle;
    steerIn = Math.max(-1, Math.min(1, steerIn));
    const handbrake = !!keys.Space || touchDrift;

    const wibH = getWibTime(testHour).hour;
    const wibNight = (wibH >= 18.0 || wibH < 5.8) || lastRainIntensity > 0.55;
    vehState = vehicles.update(dt, t, { throttle, steer: steerIn, handbrake, isFp: me.fp }, wibNight, lastRainIntensity);
    if (vehState) {
      me.x = vehState.x; me.y = vehState.y; me.z = vehState.z;
      me.yaw = vehState.yaw + Math.PI;
      fx = Math.sin(vehState.yaw); fz = Math.cos(vehState.yaw);
      // Smoothly recenter manual camera orbit while driving forward
      if (Math.abs(vehState.spd) > 1.5 && camPointerId === null) {
        camOrbitOffset *= Math.exp(-2.8 * dt);
      }
      // Update live digital speedometer HUD + SVG radial gauge!
      if (spValEl) spValEl.textContent = String(vehState.kmh);
      if (spArcEl) {
        const pct = Math.min(1, vehState.kmh / 60);
        spArcEl.style.strokeDashoffset = (150 - pct * 150).toFixed(1);
        spArcEl.style.stroke = vehState.drifting ? '#fb923c' : (pct > 0.85 ? '#f87171' : '#f5c451');
      }
      if (spNameEl) {
        const ico = vehState.kind === 'motor' ? '🏍️' : vehState.kind === 'angkot' ? '🚐' : vehState.kind === 'pickup' ? '🛻' : '🚗';
        spNameEl.textContent = `${ico} ${vehState.label}`;
      }
      if (spTagEl) {
        const leanDeg = Math.round(Math.abs(vehState.roll * 180 / Math.PI));
        if (vehState.drifting) { spTagEl.textContent = '🔥 DRIFT!'; spTagEl.classList.add('drift'); }
        else if (vehState.spd < -0.4) { spTagEl.textContent = 'R • Mundur'; spTagEl.classList.remove('drift'); }
        else if (vehState.kind === 'motor' && leanDeg >= 4) { spTagEl.textContent = `D • Miring ${leanDeg}°`; spTagEl.classList.remove('drift'); }
        else { spTagEl.textContent = vehState.braking ? '🛑 REM' : 'D • Stabil'; spTagEl.classList.remove('drift'); }
      }
      // Emit driving cause-and-effect events to nearby NPCs (Drift / Speeding / Polite Slow Pass!)
      if (vehEventCd <= 0) {
        if (vehState.drifting) {
          npcs.triggerEvent('drift', { x: me.x, z: me.z });
          vehEventCd = 1.6;
        } else if (vehState.kmh > 42) {
          npcs.triggerEvent('speeding', { x: me.x, z: me.z });
          vehEventCd = 1.8;
        } else if (vehState.kmh >= 2 && vehState.kmh <= 11) {
          npcs.triggerEvent('slow_car', { x: me.x, z: me.z });
          vehEventCd = 3.2;
        }
      }
    }
    dimas.visible = false;
    dimasShadow.visible = false;

    if (overrideCam) {
      camera.position.set(...overrideCam.pos);
      camera.lookAt(...overrideCam.look);
    } else if (vehState) {
      const P = vehState.profile;
      const vYaw = vehState.yaw + camOrbitOffset;
      const vFx = Math.sin(vYaw), vFz = Math.cos(vYaw);
      if (me.fp) {
        // 1st-Person Handlebar / Cockpit View!
        const [ex, ey, ez] = P.fpEye;
        const c = Math.cos(vehState.yaw), sn = Math.sin(vehState.yaw);
        const wx = vehState.x + ex * c + ez * sn;
        const wz = vehState.z - ex * sn + ez * c;
        camera.position.set(wx, vehState.y + ey, wz);
        camera.lookAt(wx + Math.sin(vehState.yaw + camOrbitOffset) * 14, vehState.y + ey + Math.sin(me.pitch) * 6, wz + Math.cos(vehState.yaw + camOrbitOffset) * 14);
      } else {
        const targetDist = P.camDist + Math.min(1.6, Math.abs(vehState.spd) * 0.05);
        let d = 1.6;
        while (d < targetDist && !blockedWall(vehState.x - vFx * (d + 0.4), vehState.z - vFz * (d + 0.4), vehState.y + 1.5, true)) d += 0.3;
        const cx = vehState.x - vFx * d * Math.cos(me.pitch * 0.5);
        const cz = vehState.z - vFz * d * Math.cos(me.pitch * 0.5);
        const camY = vehState.y + P.camY - Math.sin(me.pitch) * 3.6;
        camera.position.set(cx, camY, cz);
        camera.lookAt(vehState.x + vFx * 3.5, vehState.y + 1.25 + Math.sin(me.pitch) * 2.0, vehState.z + vFz * 3.5);
      }
    }
  } else {
    // ---- ON-FOOT MODE (Walk, Sprint, Jump, Stairs!) ----
    const sprinting = keys.ShiftLeft || keys.ShiftRight || touchSprint;
    const sp = (sprinting ? 11 : 4.5) * dt;

    let f = 0, s = 0;
    if (keys.KeyW || keys.ArrowUp) f += 1;
    if (keys.KeyS || keys.ArrowDown) f -= 1;
    if (keys.KeyA) s -= 1;
    if (keys.KeyD) s += 1;
    if (Math.abs(joyY) > 0.08) f += -joyY;
    if (Math.abs(joyX) > 0.08) s += joyX;
    const mag = Math.hypot(f, s);
    if (mag > 1) { f /= mag; s /= mag; }

    if (keys.ArrowLeft) me.yaw += 1.8 * dt;
    if (keys.ArrowRight) me.yaw -= 1.8 * dt;

    fx = -Math.sin(me.yaw); fz = -Math.cos(me.yaw);
    const rx = Math.cos(me.yaw), rz = -Math.sin(me.yaw);
    const nx = me.x + (fx * f + rx * s) * sp, nz = me.z + (fz * f + rz * s) * sp;
    if (!blocked(nx, me.z, me.y)) me.x = nx;
    if (!blocked(me.x, nz, me.y)) me.z = nz;
    if (pinnedPlace && Math.hypot(me.x - pinX, me.z - pinZ) > 3.5) pinnedPlace = null;

    // 3D Elevation, Step-Up, Gravity, & Jump Landing!
    const supportY = currentInterior
      ? (currentInterior.getSurfaceY ? currentInterior.getSurfaceY(me.x, me.z, me.y + (me.grounded ? 0.42 : 0.14)) : 0)
      : town.getSurfaceY(me.x, me.z, me.y + (me.grounded ? 0.42 : 0.14));
    if (me.grounded) {
      if (me.y - supportY > 0.42) {
        me.grounded = false;
        me.vy = 0;
      } else {
        me.y += (supportY - me.y) * Math.min(1, dt * 22);
        if (Math.abs(me.y - supportY) < 0.005) me.y = supportY;
      }
    }
    if (!me.grounded) {
      me.vy -= GRAVITY * dt;
      me.y += me.vy * dt;
      const maxJumpY = currentInterior ? (currentInterior.maxJumpY || 1.25) : 99;
      if (currentInterior && me.y > maxJumpY) { me.y = maxJumpY; if (me.vy > 0) me.vy = 0; }
      const landY = currentInterior
        ? (currentInterior.getSurfaceY ? currentInterior.getSurfaceY(me.x, me.z, Math.max(me.y, supportY) + 0.14) : 0)
        : town.getSurfaceY(me.x, me.z, Math.max(me.y, supportY) + 0.14);
      if (me.vy <= 0 && me.y <= landY) {
        const impactVy = Math.abs(me.vy);
        if (impactVy > 5.0) camShake = Math.max(camShake, 0.085); // subtle landing thud!
        if (impactVy > 2.2) audio.playLand(impactVy, getSurfaceType(me.x, me.z), lastWetness);
        me.y = landY;
        me.vy = 0;
        me.grounded = true;
      }
    }

    const walking = me.grounded && (Math.abs(f) > 0.06 || Math.abs(s) > 0.06);
    footWalking = walking;
    footSprinting = sprinting && walking;
    drawDimas(walking, t, !me.grounded, greetWaveTimer > 0);
    const bob = walking ? Math.abs(Math.sin(t * (sprinting ? 12 : 9))) * 0.06 : 0;
    dimas.position.set(me.x, me.y + bob, me.z);
    dimas.visible = !me.fp && !overrideCam;
    const shadowY = currentInterior ? 0.015 : town.getSurfaceY(me.x, me.z, me.y + 0.05) + 0.016;
    dimasShadow.position.set(me.x, shadowY, me.z);
    const hAbove = Math.max(0, me.y - shadowY);
    const shScale = Math.max(0.45, 1 - hAbove * 0.32);
    dimasShadow.scale.setScalar(shScale);
    dimasShadow.visible = dimas.visible;

    if (overrideCam) {
      camera.position.set(...overrideCam.pos);
      camera.lookAt(...overrideCam.look);
    } else {
      // Close GTA-style 1:1 Over-The-Shoulder 3rd-Person POV (grounded right behind Dimas!)
      const eye = new THREE.Vector3(me.x, me.y + 1.48 + bob * 0.5, me.z);
      if (me.fp) {
        camera.position.copy(eye);
        camera.lookAt(eye.x + fx * Math.cos(me.pitch), eye.y + Math.sin(me.pitch), eye.z + fz * Math.cos(me.pitch));
      } else {
        const targetDist = currentInterior ? 2.9 : (camera.aspect < 0.85 ? 4.1 : 3.45);
        const shoulderOff = currentInterior ? 0.18 : 0.36; // GTA right-shoulder framing!
        let d = 0.65;
        while (d < targetDist && !blockedWall(me.x - fx * (d + 0.35) + rx * shoulderOff, me.z - fz * (d + 0.35) + rz * shoulderOff, me.y + 0.5, true)) d += 0.2;
        const cx = me.x - fx * d * Math.cos(me.pitch * 0.55) + rx * shoulderOff * (d / targetDist);
        const cz = me.z - fz * d * Math.cos(me.pitch * 0.55) + rz * shoulderOff * (d / targetDist);
        const camY = currentInterior
          ? Math.min(currentInterior.maxCamY || 3.2, me.y + 1.68 + (targetDist - d) * 0.08 - Math.sin(me.pitch) * 1.8)
          : me.y + 1.72 + (targetDist - d) * 0.10 - Math.sin(me.pitch) * 2.5;
        camera.position.set(cx, camY, cz);
        camera.lookAt(me.x + fx * 4.5 + rx * (shoulderOff * 0.65), me.y + 1.38 + Math.sin(me.pitch) * 2.4, me.z + fz * 4.5 + rz * (shoulderOff * 0.65));
      }
      dimas.lookAt(camera.position.x, dimas.position.y, camera.position.z);
    }
  }

  // Dynamic Cinematic FOV (widens smoothly on speed/drift, narrows softly when greeting or in Cinema Mode!)
  let targetFov = baseFov;
  if (cinemaMode) targetFov -= 4.0;
  if (vehState) {
    targetFov += Math.min(11.0, (vehState.kmh / 55) * 9.5 + (vehState.drifting ? 3.5 : 0));
    if (vehState.drifting) camShake = Math.max(camShake, 0.05);
  } else if (greetWaveTimer > 0) {
    targetFov -= 3.5;
  }
  curFov += (targetFov - curFov) * Math.min(1, dt * 4.5);
  if (Math.abs(camera.fov - curFov) > 0.04) {
    camera.fov = curFov;
    camera.updateProjectionMatrix();
  }

  // Micro Camera Shake (KAI train rumble nearby + drift + jump landing!) + Cinema subtle breathing
  if (!currentInterior && traffic.train && traffic.train.spd > 2.5) {
    const trainDist = Math.hypot(me.x - 142, me.z - traffic.train.z);
    if (trainDist < 34) {
      const rumble = (1 - trainDist / 34) * 0.075;
      camShake = Math.max(camShake, rumble);
    }
  }
  if (!overrideCam && (camShake > 0.002 || cinemaMode)) {
    const breathY = cinemaMode ? Math.sin(t * 1.15) * 0.025 : 0;
    const breathX = cinemaMode ? Math.cos(t * 0.72) * 0.022 : 0;
    camera.position.x += breathX + (Math.sin(t * 53) * camShake);
    camera.position.y += breathY + (Math.cos(t * 61) * camShake * 0.8);
    camShake *= Math.exp(-8.5 * dt);
  }

  // Real-time WIB (UTC+7) clock
  const wib = getWibTime(testHour);
  if (wib.clockStr !== lastClockText) {
    lastClockText = wib.clockStr;
    wibIconEl.textContent = wib.icon;
    wibTimeEl.textContent = wib.clockStr;
    wibPhaseEl.textContent = '• ' + wib.label;
  }

  if (currentInterior) {
    // Compute WIB sky color for bedroom windows without touching indoor background/fog
    const nf = (wib.hour >= 18.5 || wib.hour < 5.3) ? 1 : (wib.hour >= 17.3 ? (wib.hour - 17.3) / 1.2 : (wib.hour < 6.5 ? 1 - (wib.hour - 5.3) / 1.2 : 0));
    const winSky = new THREE.Color(nf > 0.65 ? '#18224a' : (wib.hour >= 16.8 || wib.hour < 6.8 ? '#f2a26e' : '#8cc8f0'));
    currentInterior.update(dt, t, me, camera.position, winSky, nf);
    const cinState = cinematic.update(dt, t, { hour: wib.hour, nightFactor: nf, mistStrength: 0, playerPos: me, inInterior: true, cinemaMode });
    lastRainIntensity = cinState.rainIntensity;
    lastWetness = cinState.wetness;
    camera.getWorldDirection(camLookVec);
    audio.update(dt, t, {
      x: me.x, y: me.y + 1.5, z: me.z,
      lookX: camLookVec.x, lookY: camLookVec.y, lookZ: camLookVec.z,
      hour: wib.hour, nightFactor: nf, gateProg: 0, inInterior: true,
      rainIntensity: cinState.rainIntensity, wetness: cinState.wetness,
      trainX: 142, trainZ: traffic.train ? traffic.train.z : -245,
      trainSpd: traffic.train ? Math.abs(traffic.train.spd || 0) : 0,
      trainActive: !!(traffic.train && traffic.train.active),
      walking: footWalking, sprinting: footSprinting, surface: 'indoor',
    });
    if (subtitleBarEl) subtitleBarEl.classList.remove('show');
    availableDoorId = null;
    if (zoneTagEl) { zoneTagEl.textContent = currentInterior.name; zoneTagEl.classList.add('show'); }
    if (dismissedPlaceId !== currentInterior.id) {
      info.style.display = 'block';
      document.getElementById('iname').textContent = currentInterior.name;
      document.getElementById('idesc').textContent = currentInterior.desc;
      document.getElementById('iide').textContent = '💡 Ide video: ' + currentInterior.ide;
      btnDoor.style.display = 'inline-block';
      btnDoor.textContent = '🚪 Keluar ke Kota';
    } else {
      info.style.display = 'none';
    }
  } else {
    camera.getWorldDirection(camLookVec);
    const skyState = atmosphere.update(dt, t, wib.hour, {
      sun, hemi, playerLight, playerPos: me, lookDir: camLookVec, rainIntensity: lastRainIntensity,
    });
    if (skyState.thunderEvent) {
      audio.playThunderClap(skyState.thunderEvent.intensity, skyState.thunderEvent, false);
      camShake = Math.max(camShake, 0.14 * skyState.thunderEvent.intensity);
      npcs.notifyCompanionAudioEvent('thunder_clap', true);
    }
    if (skyState.tpuFlickerEvent) {
      const tf = skyState.tpuFlickerEvent;
      audio.playLampFlicker(tf.x, tf.y, tf.z);
      if (Math.hypot(me.x - tf.x, me.z - tf.z) < 28) {
        npcs.notifyCompanionAudioEvent('tpu_lamp_flicker', skyState.isNight);
      }
    }
    const cinState = cinematic.update(dt, t, {
      hour: wib.hour,
      nightFactor: skyState.nightFactor,
      mistStrength: skyState.mistStrength,
      playerPos: me,
      inInterior: false,
      cinemaMode,
      sunDir: skyState.sunDir,
      occluders: [town.root],
    });
    lastRainIntensity = cinState.rainIntensity;
    lastWetness = cinState.wetness;
    town.setNight(skyState.nightFactor);
    if (town.updateProximityLights) town.updateProximityLights(me.x, me.z, skyState.nightFactor);
    mats.update(dt);
    nature.update(dt, t, 1.0 + cinState.rainIntensity * 2.2);
    mats.riverWaterMat.envMapIntensity = 1.5 - skyState.nightFactor * 0.85 + cinState.wetness * 0.35;
    playerLight.position.set(me.x, 4, me.z);

    // Nearest place info
    let near = pinnedPlace, nd = pinnedPlace ? 0 : 1e9;
    if (!near) {
      let bestScore = 1e9;
      for (const p of PLACES) {
        const wx = p._wx || p.w, wz = p._wz || p.d;
        const pz = p.kind === 'sungai' ? 0 : p.z;
        const dx = Math.max(0, Math.abs(me.x - p.x) - wx / 2);
        const dz = p.kind === 'sungai' ? Math.max(0, Math.abs(me.z) - 12) : Math.max(0, Math.abs(me.z - pz) - wz / 2);
        const dd = Math.hypot(dx, dz);
        if (dd > 18) continue;
        const tx = p.x - me.x, tz = pz - me.z, tl = Math.hypot(tx, tz) || 1;
        const dot = (tx * fx + tz * fz) / tl;
        const score = dd * (dot > 0.35 ? 0.58 : 1.0);
        if (score < bestScore) { bestScore = score; nd = dd; near = p; }
      }
    }
    const active = (near && nd < 16) ? near : null;
    if ((active?.id || null) !== lastActiveId) {
      if (lastActiveId && placeButtons.has(lastActiveId)) placeButtons.get(lastActiveId).classList.remove('active');
      lastActiveId = active?.id || null;
      if (lastActiveId && placeButtons.has(lastActiveId)) placeButtons.get(lastActiveId).classList.add('active');
      if (active && active.id !== dismissedPlaceId) dismissedPlaceId = null;
    }
    availableDoorId = (active && INTERIOR_PLACES.has(active.id)) ? active.id : null;
    if (zoneTagEl) {
      zoneTagEl.textContent = active ? active.name : 'Jalanan Kota';
      zoneTagEl.classList.add('show');
    }
    if (active && active.id !== dismissedPlaceId) {
      info.style.display = 'block';
      document.getElementById('iname').textContent = active.name;
      document.getElementById('idesc').textContent = active.desc;
      document.getElementById('iide').textContent = '💡 Ide video: ' + active.ide;
      if (availableDoorId) {
        btnDoor.style.display = 'inline-block';
        btnDoor.textContent = '🚪 Masuk ' + active.name;
      } else {
        btnDoor.style.display = 'none';
      }
    } else {
      info.style.display = 'none';
    }

    // Show floating "Sapa Warga (G)" & "Naik Motor / Mobil / Angkot (F)" pills when standing nearby!
    if (!drivingVeh) {
      vehicles.update(dt, t, {}, skyState.isNight || cinState.rainIntensity > 0.55, skyState.mistStrength);
      nearVehicle = vehicles.findNearest(me.x, me.z, 3.8);
      if (btnRide) {
        if (nearVehicle && !overrideCam) {
          const lbl = btnRide.querySelector('.prompt-lbl');
          if (lbl) lbl.textContent = `Naik ${nearVehicle.label}`;
          btnRide.style.display = 'inline-flex';
        } else {
          btnRide.style.display = 'none';
        }
      }
      nearNpc = npcs.getNearestNPC(me.x, me.z, 5.8);
      const curComp = npcs.getCompanion();
      if (btnGreet) {
        if (nearNpc && nearNpc !== curComp && !overrideCam) {
          const lbl = btnGreet.querySelector('.prompt-lbl');
          if (lbl) lbl.textContent = `Sapa ${nearNpc.cfg.name}`;
          btnGreet.style.display = 'inline-flex';
        } else {
          btnGreet.style.display = 'none';
        }
      }
      if (btnInvite) {
        if (!overrideCam && (curComp || nearNpc)) {
          const lbl = btnInvite.querySelector('.prompt-lbl');
          if (lbl) lbl.textContent = curComp
            ? (curComp.aiState === 'wait_here' ? `${curComp.cfg.name} (Menunggu)` : `Obrol ${curComp.cfg.name}`)
            : `Ajak ${nearNpc.cfg.name} Jalan`;
          btnInvite.style.display = 'inline-flex';
        } else {
          btnInvite.style.display = 'none';
        }
      }
    } else if (btnInvite) {
      const curComp = npcs.getCompanion();
      if (curComp && !overrideCam) {
        const lbl = btnInvite.querySelector('.prompt-lbl');
        if (lbl) lbl.textContent = curComp.aiState === 'wait_here' ? `${curComp.cfg.name} (Menunggu)` : `Obrol ${curComp.cfg.name}`;
        btnInvite.style.display = 'inline-flex';
      } else {
        btnInvite.style.display = 'none';
      }
    }

    const horrorProxNow = skyState.isNight ? audio.getHorrorProx(me.x, me.z) : 0;
    labels.forEach(l => l.visible = !overrideCam && !cinemaMode && Math.hypot(l.position.x - me.x, l.position.z - me.z) < 52);
    const npcRes = npcs.update(dt, t, me, camera.position, skyState.isNight, !!overrideCam || cinemaMode, wib.hour, {
      driving: !!drivingVeh,
      walking: footWalking,
      sprinting: footSprinting,
      vehSpd: vehState ? vehState.spd : 0,
      vehDrifting: vehState ? vehState.drifting : false,
      passengerWorldPos: drivingVeh ? vehicles.getPassengerWorldPos() : null,
      horrorProx: horrorProxNow,
      nearPlaceId: active ? active.id : '',
      weatherMode: cinState.weatherMode,
      dialogOpen: !!compDialogState,
    });
    if (npcRes && npcRes.companionBoardedNow && drivingVeh) {
      vehicles.setPassenger(npcs.getCompanionShirtColor(), npcs.getCompanionWho());
      audio.playSfx('door', 0.45);
    }
    if (subtitleBarEl) {
      const sub = npcRes && npcRes.activeSubtitle;
      if (sub) {
        subNameEl.textContent = `${sub.name}${sub.emoji ? ' ' + sub.emoji : ''}:`;
        subTextEl.textContent = sub.text;
        subtitleBarEl.classList.toggle('scared', !!sub.scared);
        subtitleBarEl.classList.add('show');
      } else {
        subtitleBarEl.classList.remove('show');
      }
    }
    if (npcRes && npcRes.idleCheckIn && !compDialogState && !cinemaMode && !overrideCam) {
      openCompDialog({ mode: 'idle', ...npcRes.idleCheckIn });
    }
    traffic.update(
      dt, t, me, skyState.isNight || cinState.rainIntensity > 0.55, wib.hour, skyState.mistStrength,
      (tx, tz, tdir) => audio.playTrainHorn(tx, tz, tdir)
    );
    const trainSpd = traffic.train ? Math.abs(traffic.train.spd || 0) : 0;
    const audioRes = audio.update(dt, t, {
      x: me.x, y: me.y + 1.5, z: me.z,
      lookX: camLookVec.x, lookY: camLookVec.y, lookZ: camLookVec.z,
      hour: wib.hour, nightFactor: skyState.nightFactor, gateProg: traffic.getGateProg(),
      inInterior: false, vehicle: vehState, throttle: driveThrottle,
      rainIntensity: cinState.rainIntensity, wetness: cinState.wetness,
      trainX: 142, trainZ: traffic.train ? traffic.train.z : -245, trainSpd,
      trainActive: !!(traffic.train && traffic.train.active),
      npcVehicles: traffic.vehicles,
      walking: footWalking, sprinting: footSprinting, surface: getSurfaceType(me.x, me.z),
    });
    if (audioRes && audioRes.horrorEvent) {
      npcs.notifyCompanionAudioEvent(audioRes.horrorEvent, skyState.isNight);
    }
    drawMini(active);
  }
  cinematic.render();
  window.ready = true;
  requestAnimationFrame(frame);
}

window.teleport('kos');
renderer.compile(scene, camera);
frame();
document.title = TOWN_NAME + ' — Jelajah bareng Dimas';
