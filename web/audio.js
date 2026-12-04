// Kota Sukamaju Natural Spatial & Hybrid MP3/Procedural Web Audio Engine
// - True 3D HRTF/Inverse-Distance Spatial Audio (PannerNode) anchored to world objects:
//   * KRL Commuter Train (train pass.mp3 + train honk mau berangkat.mp3) -> natural dB falloff from faint whisper afar to roaring pass up close!
//   * Railway Crossing Bell (suara palang kereta.mp3) anchored at (142, 3.2, 0)
//   * Kali Sukamaju River (river.mp3) anchored along x = -100
//   * Night Horror Zones (Rumah Kosong Tua, TPU Kuburan, Kebun Bambu):
//       - hollow wind.mp3 continuous eerie breeze
//       - whispering lady / crying lady / ghost breath laugh -> subliminal barely-audible 3D spatial whispers
//       - crack branch.mp3 -> crisp, clear, truly random infrequent 3D twig snap
//   * Morning Rooster (04:30-08:30) + Rare Midnight Rooster Omen (23:00-03:30) -> brief eerie hollow wind swell!
//   * Heavy Rain + Synchronized Spectacular Thunder Clap (thunder clap.mp3 + sub-bass boom)
//   * Realistic Surface-Aware Procedural Foley for Footsteps (asphalt/grass/wet), Jump Takeoff, & Landing Impact!

// Map user-friendly filenames in web/assets/sfx/ to canonical audio keys
const FILE_ALIASES = {
  'motor engine': 'engine_motor',
  'motor ngegas': 'engine_motor_rev',
  'motor-engine-start-1.5scond': 'start_motor',
  'angkot engine idle': 'engine_angkot',
  'angkot engine start': 'start_angkot',
  'angkot honk': 'horn_angkot',
  'mobil akselerasi': 'engine_car',
  'car-engine-start-1scond': 'start_car',
  'car engine start': 'start_car_alt',
  'car drift': 'drift',
  'lampu per kedipan': 'lamp_flicker',
  'light rain': 'rain_light',
  'heavy rain with thunder': 'rain_heavy',
  'thunder clap': 'thunder_clap',
  'river': 'river',
  'jangkrik-malam': 'ambience_night',
  'hollow wind': 'hollow_wind',
  'train pass': 'train_pass',
  'train honk mau berangkat': 'train_honk',
  'suara palang kereta': 'rail_bell',
  'ayam-kokok': 'rooster',
  'burung-pagi': 'birds',
  'burung-hantu': 'owl',
  'kucing-meong': 'cat',
  'whispering lady': 'whispering_lady',
  'crying lady': 'crying_lady',
  'ghost breath laugh': 'ghost_laugh',
  'crack branch': 'crack_branch',
  'door': 'door',
  'greetings': 'greet',
};

const LOOP_KEYS = new Set([
  'ambience_day', 'ambience_night', 'river',
  'rain_light', 'rain_heavy', 'fan_indoor',
  'train_pass', 'rail_bell', 'hollow_wind',
  'engine_motor', 'engine_motor_rev', 'engine_car', 'engine_angkot', 'drift',
]);

const MUFFLE_KEYS = new Set(['ambience_day', 'ambience_night', 'rain_light', 'rain_heavy', 'hollow_wind']);

// Spooky night horror zones (exact coordinates from town.js PLACES)
const HORROR_ZONES = [
  { name: 'tpu',      x: -146, z: -64,  radius: 44 }, // TPU Sukamaju (Kuburan)
  { name: 'rumahtua', x: -78,  z: -78,  radius: 36 }, // Rumah Kosong Tua
  { name: 'bambu',    x: -136, z: -106, radius: 40 }, // Kebun Bambu (Hutan Bambu)
];

export function createAmbienceAudio() {
  let ctx = null;
  let master = null;
  let noiseBuf = null;
  let shortNoiseBuf = null;

  // Procedural bed nodes
  let breezeGain = null;
  let breezeFilter = null;
  let riverGain = null;
  let rainGain = null;
  let rainFilter = null;
  let fanGain = null;
  let engOsc = null;
  let engSub = null;
  let engFilter = null;
  let engGain = null;

  // 3D Spatial PannerNodes for persistent world-anchored objects
  let trainPanner = null;
  let railBellPanner = null;
  let riverPanner = null;
  const NPC_AUDIO_SLOTS = 3;
  const npcAudioSlots = []; // [{ key, src, filter, gain, panner }]

  let enabled = false;
  let customLoadStarted = false;
  let stepTimer = 0.08;
  let stepFoot = 0;

  // Ambient timers
  let birdTimer = 2.5 + Math.random() * 4;
  let cricketTimer = 0.6;
  let bellSynthTimer = 0;
  let roosterMorningTimer = 9 + Math.random() * 14;
  let roosterMidnightTimer = 20 + Math.random() * 32;
  let omenWindTimer = 0;       // brief hollow wind duration triggered by midnight rooster!
  let owlTimer = 14 + Math.random() * 20;
  let catTimer = 18 + Math.random() * 28;
  let ghostVoiceTimer = 9 + Math.random() * 11;
  let lastGhostPick = '';
  let branchCrackTimer = 14 + Math.random() * 22;

  const buffers = new Map();     // canonical key -> AudioBuffer
  const loopTracks = new Map();  // canonical key -> { src, gain, filter, panner }

  function makeNoiseBuffer(ac, seconds = 2.5, white = false) {
    const len = Math.floor(ac.sampleRate * seconds);
    const buf = ac.createBuffer(1, len, ac.sampleRate);
    const data = buf.getChannelData(0);
    if (white) {
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      return buf;
    }
    // Warm pink-ish noise
    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < len; i++) {
      const w = Math.random() * 2 - 1;
      b0 = 0.997 * b0 + w * 0.029;
      b1 = 0.985 * b1 + w * 0.032;
      b2 = 0.950 * b2 + w * 0.048;
      data[i] = Math.max(-1, Math.min(1, (b0 + b1 + b2 + w * 0.04) * 1.4));
    }
    return buf;
  }

  function createPanner(ac, refDist = 10, maxDist = 260, rolloff = 1.45) {
    const p = ac.createPanner();
    p.panningModel = 'HRTF';
    p.distanceModel = 'inverse';
    p.refDistance = refDist;
    p.maxDistance = maxDist;
    p.rolloffFactor = rolloff;
    p.coneInnerAngle = 360;
    p.coneOuterAngle = 360;
    p.coneOuterGain = 1;
    return p;
  }

  function setPannerPos(panner, x, y, z) {
    if (!panner || !ctx) return;
    const now = ctx.currentTime;
    if (panner.positionX) {
      panner.positionX.setTargetAtTime(x, now, 0.04);
      panner.positionY.setTargetAtTime(y, now, 0.04);
      panner.positionZ.setTargetAtTime(z, now, 0.04);
    } else if (panner.setPosition) {
      panner.setPosition(x, y, z);
    }
  }

  function updateListener(x, y, z, fx, fy, fz) {
    if (!ctx || !ctx.listener) return;
    const l = ctx.listener;
    const now = ctx.currentTime;
    if (l.positionX) {
      l.positionX.setTargetAtTime(x, now, 0.03);
      l.positionY.setTargetAtTime(y, now, 0.03);
      l.positionZ.setTargetAtTime(z, now, 0.03);
      l.forwardX.setTargetAtTime(fx, now, 0.03);
      l.forwardY.setTargetAtTime(fy, now, 0.03);
      l.forwardZ.setTargetAtTime(fz, now, 0.03);
      l.upX.setValueAtTime(0, now);
      l.upY.setValueAtTime(1, now);
      l.upZ.setValueAtTime(0, now);
    } else if (l.setPosition) {
      l.setPosition(x, y, z);
      l.setOrientation(fx, fy, fz, 0, 1, 0);
    }
  }

  function startLoopTrack(key, buf) {
    if (!ctx || !master || loopTracks.has(key)) return;
    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;
    const gain = ctx.createGain();
    gain.gain.value = 0.0001;
    let filter = null;
    let panner = null;

    if (key === 'train_pass') {
      // Truly anchored on the 3D KRL Commuter train object! Natural inverse-distance dB attenuation!
      trainPanner = trainPanner || createPanner(ctx, 11, 280, 1.55);
      panner = trainPanner;
      filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 18000;
      src.connect(filter).connect(gain).connect(panner).connect(master);
    } else if (key === 'rail_bell') {
      railBellPanner = railBellPanner || createPanner(ctx, 7, 145, 1.75);
      panner = railBellPanner;
      filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 16000;
      setPannerPos(panner, 142, 3.2, 0);
      src.connect(filter).connect(gain).connect(panner).connect(master);
    } else if (key === 'river') {
      riverPanner = riverPanner || createPanner(ctx, 9, 95, 1.35);
      panner = riverPanner;
      src.connect(gain).connect(panner).connect(master);
    } else if (MUFFLE_KEYS.has(key)) {
      filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 18000;
      src.connect(filter).connect(gain).connect(master);
    } else {
      src.connect(gain).connect(master);
    }
    src.start();
    loopTracks.set(key, { src, gain, filter, panner });
  }

  async function loadCustomSfx() {
    if (!ctx || customLoadStarted) return;
    customLoadStarted = true;
    let files = [];
    try {
      const res = await fetch('/api/sfx-list', { cache: 'no-store' });
      if (res.ok) {
        const list = await res.json();
        if (Array.isArray(list)) files = list;
      }
    } catch {
      try {
        const res = await fetch('/web/assets/sfx/manifest.json', { cache: 'no-store' });
        if (res.ok) {
          const list = await res.json();
          if (Array.isArray(list)) files = list;
        }
      } catch { /* no custom files */ }
    }

    for (const file of files) {
      if (typeof file !== 'string') continue;
      const raw = file.replace(/\.[^.]+$/, '').toLowerCase().trim();
      const key = FILE_ALIASES[raw] || raw;
      if (!key || buffers.has(key)) continue;
      try {
        const res = await fetch(`/web/assets/sfx/${encodeURIComponent(file)}`, { cache: 'no-store' });
        if (!res.ok) continue;
        const arr = await res.arrayBuffer();
        const decoded = await ctx.decodeAudioData(arr);
        buffers.set(key, decoded);
        if (LOOP_KEYS.has(key)) startLoopTrack(key, decoded);
      } catch {
        // Ignore unreadable audio file silently
      }
    }
  }

  function init() {
    if (ctx) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ctx = new AC();

    master = ctx.createGain();
    master.gain.value = 0.0001;
    master.connect(ctx.destination);

    noiseBuf = makeNoiseBuffer(ctx, 3.0, false);
    shortNoiseBuf = makeNoiseBuffer(ctx, 0.5, true);

    // 1. Soft tropical breeze bed
    const breezeSrc = ctx.createBufferSource();
    breezeSrc.buffer = noiseBuf;
    breezeSrc.loop = true;
    breezeFilter = ctx.createBiquadFilter();
    breezeFilter.type = 'lowpass';
    breezeFilter.frequency.value = 420;
    breezeFilter.Q.value = 0.8;
    breezeGain = ctx.createGain();
    breezeGain.gain.value = 0.05;
    breezeSrc.connect(breezeFilter).connect(breezeGain).connect(master);
    breezeSrc.start();

    // 2. Procedural river fallback
    const riverSrc = ctx.createBufferSource();
    riverSrc.buffer = noiseBuf;
    riverSrc.loop = true;
    const riverFilter = ctx.createBiquadFilter();
    riverFilter.type = 'bandpass';
    riverFilter.frequency.value = 680;
    riverFilter.Q.value = 0.7;
    riverGain = ctx.createGain();
    riverGain.gain.value = 0.0001;
    riverSrc.connect(riverFilter).connect(riverGain).connect(master);
    riverSrc.start();

    // 3. Cozy indoor standing-fan hum
    const fanSrc = ctx.createBufferSource();
    fanSrc.buffer = noiseBuf;
    fanSrc.loop = true;
    const fanFilter = ctx.createBiquadFilter();
    fanFilter.type = 'lowpass';
    fanFilter.frequency.value = 210;
    fanGain = ctx.createGain();
    fanGain.gain.value = 0.0001;
    fanSrc.connect(fanFilter).connect(fanGain).connect(master);
    fanSrc.start();

    // 3b. Procedural rain fallback
    const rainSrc = ctx.createBufferSource();
    rainSrc.buffer = noiseBuf;
    rainSrc.loop = true;
    rainFilter = ctx.createBiquadFilter();
    rainFilter.type = 'bandpass';
    rainFilter.frequency.value = 1450;
    rainFilter.Q.value = 0.45;
    rainGain = ctx.createGain();
    rainGain.gain.value = 0.0001;
    rainSrc.connect(rainFilter).connect(rainGain).connect(master);
    rainSrc.start();

    // 4. Procedural Vehicle Engine Fallback (for MPV / Pickup if engine_car.mp3 not present)
    engOsc = ctx.createOscillator();
    engOsc.type = 'sawtooth';
    engOsc.frequency.value = 65;
    engSub = ctx.createOscillator();
    engSub.type = 'triangle';
    engSub.frequency.value = 32;
    engFilter = ctx.createBiquadFilter();
    engFilter.type = 'lowpass';
    engFilter.frequency.value = 220;
    engFilter.Q.value = 1.6;
    engGain = ctx.createGain();
    engGain.gain.value = 0.0001;
    engOsc.connect(engFilter);
    engSub.connect(engFilter);
    engFilter.connect(engGain).connect(master);
    engOsc.start();
    engSub.start();

    // 4b. Pre-build 3 persistent 3D spatial NPC vehicle audio channels (roars as NPC motors/cars/angkots pass by!)
    for (let i = 0; i < NPC_AUDIO_SLOTS; i++) {
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 14000;
      const gain = ctx.createGain();
      gain.gain.value = 0.0001;
      const panner = createPanner(ctx, 6.5, 85, 1.65);
      filter.connect(gain).connect(panner).connect(master);
      npcAudioSlots.push({ key: null, src: null, filter, gain, panner });
    }

    loadCustomSfx();
  }

  // Play a one-shot MP3 buffer (optionally 3D spatialized at world pos {x,y,z} + optional lowpass)
  function playSfx(name, vol = 0.65, rate = 1.0, opts = {}) {
    const key = String(name || '').toLowerCase();
    const { bypassMute = false, pos = null, refDist = 10, maxDist = 200, rolloff = 1.35, lowpass = 0 } = opts;
    if (!ctx) {
      if (!bypassMute) return false;
      init();
    }
    if (!ctx) return false;
    if (!enabled && !bypassMute) return false;
    const buf = buffers.get(key);
    if (!buf) return false;
    if (ctx.state === 'suspended') ctx.resume();

    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.playbackRate.value = Math.max(0.4, Math.min(2.2, rate));
    const g = ctx.createGain();
    g.gain.value = Math.max(0.001, Math.min(2.2, vol));

    let chain = src;
    if (lowpass > 0) {
      const flt = ctx.createBiquadFilter();
      flt.type = 'lowpass';
      flt.frequency.value = lowpass;
      chain.connect(flt);
      chain = flt;
    }
    chain.connect(g);

    const dest = bypassMute ? ctx.destination : master;
    if (pos) {
      const panner = createPanner(ctx, refDist, maxDist, rolloff);
      setPannerPos(panner, pos.x, pos.y !== undefined ? pos.y : 1.5, pos.z);
      g.connect(panner).connect(dest);
    } else {
      g.connect(dest);
    }
    src.start();
    return true;
  }

  // ============================================================================
  // REALISTIC PROCEDURAL PLAYER FOLEY (Footsteps, Jump Takeoff, & Landing Thud)
  // ============================================================================
  function playFootstep(surface = 'asphalt', sprinting = false, wetness = 0) {
    if (!ctx || !enabled || !shortNoiseBuf) return;
    if (buffers.has('footstep')) {
      playSfx('footstep', sprinting ? 0.36 : 0.24, 0.92 + Math.random() * 0.16);
      return;
    }
    const now = ctx.currentTime;
    stepFoot ^= 1;
    const footPitch = (stepFoot ? 1.04 : 0.96) * (0.95 + Math.random() * 0.10);
    const vel = sprinting ? 1.32 : 0.92;
    const isGrass = surface === 'grass';
    const isIndoor = surface === 'indoor';

    // Layer 1: Muted rubber-sole heel thud (weight transfer)
    const osc = ctx.createOscillator();
    const og = ctx.createGain();
    osc.type = 'triangle';
    const fStart = (isGrass ? 88 : (isIndoor ? 115 : 132)) * footPitch;
    const fEnd = isGrass ? 38 : 48;
    osc.frequency.setValueAtTime(fStart, now);
    osc.frequency.exponentialRampToValueAtTime(fEnd, now + 0.048);
    og.gain.setValueAtTime(0.0001, now);
    og.gain.linearRampToValueAtTime((isGrass ? 0.085 : 0.12) * vel, now + 0.006);
    og.gain.exponentialRampToValueAtTime(0.0001, now + (isGrass ? 0.068 : 0.055));
    osc.connect(og).connect(master);
    osc.start(now);
    osc.stop(now + 0.08);

    // Layer 2: Surface texture grit / grass rustle contact
    const n1 = ctx.createBufferSource();
    n1.buffer = shortNoiseBuf;
    const f1 = ctx.createBiquadFilter();
    f1.type = 'bandpass';
    f1.frequency.value = (isGrass ? 2350 : (isIndoor ? 1450 : 1780)) * footPitch;
    f1.Q.value = isGrass ? 0.85 : 1.35;
    const g1 = ctx.createGain();
    const dur1 = isGrass ? 0.075 : 0.036;
    g1.gain.setValueAtTime(0.0001, now);
    g1.gain.linearRampToValueAtTime((isGrass ? 0.068 : 0.056) * vel, now + 0.004);
    g1.gain.exponentialRampToValueAtTime(0.0001, now + dur1);
    n1.connect(f1).connect(g1).connect(master);
    n1.start(now, Math.random() * 0.25, dur1 + 0.02);

    // Layer 3: Subtle toe-off scuff (+42ms later)
    const tToe = now + (sprinting ? 0.032 : 0.044);
    const n2 = ctx.createBufferSource();
    n2.buffer = shortNoiseBuf;
    const f2 = ctx.createBiquadFilter();
    f2.type = 'bandpass';
    f2.frequency.value = (isGrass ? 3100 : 2650) * footPitch;
    f2.Q.value = 1.6;
    const g2 = ctx.createGain();
    g2.gain.setValueAtTime(0.0001, tToe);
    g2.gain.linearRampToValueAtTime(0.024 * vel, tToe + 0.005);
    g2.gain.exponentialRampToValueAtTime(0.0001, tToe + 0.032);
    n2.connect(f2).connect(g2).connect(master);
    n2.start(tToe, Math.random() * 0.25, 0.04);

    // Layer 4: Wet asphalt / puddle splash during rain!
    if (wetness > 0.25 && !isIndoor) {
      const nw = ctx.createBufferSource();
      nw.buffer = shortNoiseBuf;
      const fw = ctx.createBiquadFilter();
      fw.type = 'highpass';
      fw.frequency.value = 2600;
      const gw = ctx.createGain();
      const wAmp = 0.042 * Math.min(1, wetness) * vel;
      gw.gain.setValueAtTime(0.0001, now + 0.005);
      gw.gain.linearRampToValueAtTime(wAmp, now + 0.015);
      gw.gain.exponentialRampToValueAtTime(0.0001, now + 0.095);
      nw.connect(fw).connect(gw).connect(master);
      nw.start(now + 0.005, Math.random() * 0.2, 0.11);
    }
  }

  function playJump(surface = 'asphalt', wetness = 0) {
    if (!ctx || !enabled || !shortNoiseBuf) return;
    if (buffers.has('jump')) {
      playSfx('jump', 0.55);
      return;
    }
    const now = ctx.currentTime;
    // Sneaker push-off crunch on ground
    const nPush = ctx.createBufferSource();
    nPush.buffer = shortNoiseBuf;
    const fPush = ctx.createBiquadFilter();
    fPush.type = 'bandpass';
    fPush.frequency.setValueAtTime(surface === 'grass' ? 2100 : 1650, now);
    fPush.frequency.exponentialRampToValueAtTime(850, now + 0.07);
    fPush.Q.value = 1.1;
    const gPush = ctx.createGain();
    gPush.gain.setValueAtTime(0.0001, now);
    gPush.gain.linearRampToValueAtTime(0.095, now + 0.008);
    gPush.gain.exponentialRampToValueAtTime(0.0001, now + 0.075);
    nPush.connect(fPush).connect(gPush).connect(master);
    nPush.start(now, Math.random() * 0.2, 0.09);

    // Subtle upward cloth / air whoosh (natural athletic spring, zero cartoon boing!)
    const nAir = ctx.createBufferSource();
    nAir.buffer = noiseBuf;
    const fAir = ctx.createBiquadFilter();
    fAir.type = 'bandpass';
    fAir.frequency.setValueAtTime(220, now + 0.01);
    fAir.frequency.exponentialRampToValueAtTime(480, now + 0.13);
    fAir.Q.value = 1.2;
    const gAir = ctx.createGain();
    gAir.gain.setValueAtTime(0.0001, now + 0.01);
    gAir.gain.linearRampToValueAtTime(0.055, now + 0.045);
    gAir.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
    nAir.connect(fAir).connect(gAir).connect(master);
    nAir.start(now + 0.01, Math.random() * 1.5, 0.18);

    if (wetness > 0.25 && surface !== 'indoor') {
      const nw = ctx.createBufferSource();
      nw.buffer = shortNoiseBuf;
      const fw = ctx.createBiquadFilter();
      fw.type = 'highpass';
      fw.frequency.value = 2800;
      const gw = ctx.createGain();
      gw.gain.setValueAtTime(0.0001, now);
      gw.gain.linearRampToValueAtTime(0.05 * wetness, now + 0.012);
      gw.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);
      nw.connect(fw).connect(gw).connect(master);
      nw.start(now, Math.random() * 0.2, 0.11);
    }
  }

  function playLand(impactVel = 6.5, surface = 'asphalt', wetness = 0) {
    if (!ctx || !enabled || !shortNoiseBuf) return;
    const now = ctx.currentTime;
    const force = Math.max(0.45, Math.min(1.6, Math.abs(impactVel) / 7.5));
    const isGrass = surface === 'grass';

    // Low dual-foot landing thump (slight 18ms stagger between left & right shoe!)
    for (let k = 0; k < 2; k++) {
      const st = now + k * 0.018;
      const osc = ctx.createOscillator();
      const og = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime((isGrass ? 78 : 108) - k * 12, st);
      osc.frequency.exponentialRampToValueAtTime(34, st + 0.085);
      og.gain.setValueAtTime(0.0001, st);
      og.gain.linearRampToValueAtTime((k === 0 ? 0.22 : 0.14) * force, st + 0.007);
      og.gain.exponentialRampToValueAtTime(0.0001, st + 0.095);
      osc.connect(og).connect(master);
      osc.start(st);
      osc.stop(st + 0.11);
    }

    // Crisp sole slap / gravel impact
    const nImp = ctx.createBufferSource();
    nImp.buffer = shortNoiseBuf;
    const fImp = ctx.createBiquadFilter();
    fImp.type = 'bandpass';
    fImp.frequency.value = isGrass ? 1950 : 1420;
    fImp.Q.value = 0.95;
    const gImp = ctx.createGain();
    gImp.gain.setValueAtTime(0.0001, now);
    gImp.gain.linearRampToValueAtTime(0.11 * force, now + 0.006);
    gImp.gain.exponentialRampToValueAtTime(0.0001, now + 0.085);
    nImp.connect(fImp).connect(gImp).connect(master);
    nImp.start(now, Math.random() * 0.2, 0.1);

    if (wetness > 0.25 && surface !== 'indoor') {
      const nw = ctx.createBufferSource();
      nw.buffer = shortNoiseBuf;
      const fw = ctx.createBiquadFilter();
      fw.type = 'highpass';
      fw.frequency.value = 2300;
      const gw = ctx.createGain();
      gw.gain.setValueAtTime(0.0001, now + 0.006);
      gw.gain.linearRampToValueAtTime(0.085 * wetness * force, now + 0.018);
      gw.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
      nw.connect(fw).connect(gw).connect(master);
      nw.start(now + 0.006, Math.random() * 0.2, 0.16);
    }
  }

  // 3D Spatial TPU Flickering Streetlamp Electric Buzz (lampu per kedipan.mp3)
  function playLampFlicker(lx, ly, lz) {
    if (!ctx || !enabled) return false;
    return playSfx('lamp_flicker', 0.85, 0.94 + Math.random() * 0.14, {
      pos: { x: lx, y: ly, z: lz },
      refDist: 5.5,
      maxDist: 56,
      rolloff: 1.65,
    });
  }

  // Play engine starter ignition sound when boarding a vehicle!
  function playVehicleStart(kind = 'motor') {
    if (!ctx || !enabled) return;
    if (kind === 'motor') playSfx('start_motor', 0.82);
    else if (kind === 'angkot') playSfx('start_angkot', 0.85);
    else {
      if (!playSfx('start_car', 0.84)) playSfx('start_car_alt', 0.84);
    }
  }

  // 3D Spatial KRL Departure Horn (train honk mau berangkat.mp3) anchored on front of train!
  function playTrainHorn(trainX = 142, trainZ = -50, trainDir = 1) {
    if (!ctx || !enabled) return;
    playSfx('train_honk', 1.15, 1.0, {
      pos: { x: trainX, y: 3.2, z: trainZ + trainDir * 18 },
      refDist: 16,
      maxDist: 320,
      rolloff: 1.25,
    });
  }

  // Spectacular Loud Thunder Clap synchronized with branching sky lightning!
  function playThunderClap(intensity = 1.0, boltPos = null, inInterior = false) {
    if (!ctx || !enabled) return;
    const vol = (inInterior ? 0.58 : 1.18) * Math.max(0.75, Math.min(1.35, intensity));
    const lp = inInterior ? 780 : 0;
    const played = playSfx('thunder_clap', vol, 0.92 + Math.random() * 0.14, {
      pos: boltPos ? { x: boltPos.x, y: Math.min(35, boltPos.y || 25), z: boltPos.z } : null,
      refDist: 55,
      maxDist: 420,
      rolloff: 0.65,
      lowpass: lp,
    });

    // Always reinforce with a deep cinematic sub-bass shockwave rumble (42->24 Hz) so thunder feels massive!
    const now = ctx.currentTime;
    const sub = ctx.createOscillator();
    const sg = ctx.createGain();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(56, now);
    sub.frequency.exponentialRampToValueAtTime(24, now + 1.6);
    sg.gain.setValueAtTime(0.0001, now);
    sg.gain.linearRampToValueAtTime((played ? 0.22 : 0.42) * (inInterior ? 0.6 : 1.0) * intensity, now + 0.05);
    sg.gain.exponentialRampToValueAtTime(0.0001, now + 1.9);
    sub.connect(sg).connect(master);
    sub.start(now);
    sub.stop(now + 2.0);
  }

  // Distinct Indonesian Vehicle Horns (prefers angkot honk.mp3 for angkot!)
  function playHorn(kind = 'motor') {
    if (!ctx) init();
    if (!ctx) return;
    if (ctx.state === 'suspended') ctx.resume();

    const key = kind === 'motor' ? 'horn_motor' : (kind === 'angkot' ? 'horn_angkot' : 'horn_car');
    if (playSfx(key, 0.78, 1.0, { bypassMute: true })) return;

    const now = ctx.currentTime;
    const out = ctx.destination;
    const beep = (freq1, freq2, startOff, dur, vol) => {
      for (const f of [freq1, freq2]) {
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = kind === 'motor' ? 'square' : 'sawtooth';
        const flt = ctx.createBiquadFilter();
        flt.type = 'lowpass'; flt.frequency.value = kind === 'motor' ? 1600 : 1100;
        o.frequency.setValueAtTime(f, now + startOff);
        g.gain.setValueAtTime(0.0001, now + startOff);
        g.gain.linearRampToValueAtTime(vol, now + startOff + 0.015);
        g.gain.setValueAtTime(vol, now + startOff + dur - 0.03);
        g.gain.exponentialRampToValueAtTime(0.0001, now + startOff + dur);
        o.connect(flt).connect(g).connect(out);
        o.start(now + startOff);
        o.stop(now + startOff + dur + 0.02);
      }
    };
    if (kind === 'motor') {
      beep(520, 660, 0, 0.11, 0.07);
      beep(520, 660, 0.15, 0.12, 0.07);
    } else if (kind === 'angkot') {
      beep(370, 466, 0, 0.14, 0.085);
      beep(440, 554, 0.17, 0.26, 0.09);
    } else {
      beep(340, 428, 0, 0.30, 0.09);
    }
  }

  function playBirdChirp() {
    if (!ctx || !enabled) return;
    if (playSfx('birds', 0.30, 0.95 + Math.random() * 0.10)) return;
    const now = ctx.currentTime;
    const base = 2400 + Math.random() * 1100;
    const notes = Math.random() > 0.4 ? 2 : 3;
    for (let i = 0; i < notes; i++) {
      const st = now + i * 0.13;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(base * (i % 2 === 0 ? 1.0 : 1.16), st);
      osc.frequency.exponentialRampToValueAtTime(base * (i % 2 === 0 ? 1.28 : 0.92), st + 0.09);
      g.gain.setValueAtTime(0.0001, st);
      g.gain.linearRampToValueAtTime(0.022, st + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, st + 0.1);
      osc.connect(g).connect(master);
      osc.start(st);
      osc.stop(st + 0.11);
    }
  }

  function playCricket(intensity) {
    if (!ctx || !enabled) return;
    const now = ctx.currentTime;
    const freq = 4250 + Math.random() * 480;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);
    const pulses = 3 + Math.floor(Math.random() * 3);
    const vol = 0.014 * intensity;
    for (let i = 0; i < pulses; i++) {
      const p = now + i * 0.065;
      g.gain.setValueAtTime(0.0001, p);
      g.gain.linearRampToValueAtTime(vol, p + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, p + 0.05);
    }
    osc.connect(g).connect(master);
    osc.start(now);
    osc.stop(now + pulses * 0.068 + 0.02);
  }

  function playCrossingBellSynth(vol) {
    if (!ctx || !enabled) return;
    const now = ctx.currentTime;
    for (const [f, amp] of [[1480, 0.055], [2960, 0.022]]) {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(amp * vol, now + 0.006);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);
      osc.connect(g).connect(master);
      osc.start(now);
      osc.stop(now + 0.26);
    }
  }

  function setEnabled(on) {
    enabled = !!on;
    if (enabled) {
      init();
      if (ctx && ctx.state === 'suspended') ctx.resume();
    }
    if (ctx && master) {
      const now = ctx.currentTime;
      master.gain.cancelScheduledValues(now);
      master.gain.setTargetAtTime(enabled ? 0.88 : 0.0001, now, 0.14);
    }
    return enabled;
  }

  function toggle() {
    return setEnabled(!enabled);
  }

  function computeHorrorProx(x, z) {
    let best = 0;
    for (const hz of HORROR_ZONES) {
      const d = Math.hypot(x - hz.x, z - hz.z);
      if (d < hz.radius) {
        const p = Math.pow(1 - d / hz.radius, 0.85);
        if (p > best) best = p;
      }
    }
    return best;
  }

  function update(dt, t, state) {
    if (!enabled || !ctx || ctx.state !== 'running') return null;
    const {
      x = 0, y = 1.5, z = 0,
      lookX = 0, lookY = 0, lookZ = -1,
      hour = 10.5,
      nightFactor = 0,
      gateProg = 0,
      inInterior = false,
      vehicle = null,
      throttle = 0,
      rainIntensity = 0,
      wetness = 0,
      trainX = 142,
      trainZ = -165,
      trainSpd = 0,
      trainActive = false,
      npcVehicles = null,
      walking = false,
      sprinting = false,
      surface = 'asphalt',
    } = state || {};
    const now = ctx.currentTime;
    const h = ((hour % 24) + 24) % 24;
    let horrorEvent = null;

    // 0. Sync 3D AudioListener to player's exact world position & camera facing vector!
    updateListener(x, y, z, lookX, lookY, lookZ);

    // 1. Tropical Rain Ambience (light rain.mp3 / heavy rain with thunder.mp3, muffled warmly indoors!)
    const trRainL = loopTracks.get('rain_light');
    const trRainH = loopTracks.get('rain_heavy');
    if (trRainL || trRainH) {
      const muffleFreq = inInterior ? 650 : 18000;
      const indoorsScale = inInterior ? 0.42 : 1.0;
      if (trRainL && trRainH) {
        const heavyMix = Math.max(0, Math.min(1, (rainIntensity - 0.44) / 0.42));
        const lightAmt = rainIntensity > 0.02 ? Math.min(1, rainIntensity * 2.2) * (1 - heavyMix * 0.90) : 0;
        const heavyAmt = rainIntensity > 0.02 ? heavyMix : 0;
        trRainL.gain.gain.setTargetAtTime(Math.max(0.0001, lightAmt * 0.45 * indoorsScale), now, 0.3);
        trRainH.gain.gain.setTargetAtTime(Math.max(0.0001, heavyAmt * 0.56 * indoorsScale), now, 0.3);
        if (trRainL.filter) trRainL.filter.frequency.setTargetAtTime(muffleFreq, now, 0.25);
        if (trRainH.filter) trRainH.filter.frequency.setTargetAtTime(muffleFreq, now, 0.25);
      } else {
        const tr = trRainH || trRainL;
        const rAmt = rainIntensity > 0.02 ? Math.min(1, rainIntensity) * 0.52 * indoorsScale : 0.0001;
        tr.gain.gain.setTargetAtTime(Math.max(0.0001, rAmt), now, 0.3);
        if (tr.filter) tr.filter.frequency.setTargetAtTime(muffleFreq, now, 0.25);
      }
      if (rainGain) rainGain.gain.setTargetAtTime(0.0001, now, 0.2);
    } else if (rainGain && rainFilter) {
      const rVol = rainIntensity > 0.02 ? (inInterior ? rainIntensity * 0.065 : rainIntensity * 0.16) : 0.0001;
      rainGain.gain.setTargetAtTime(rVol, now, 0.25);
      rainFilter.frequency.setTargetAtTime(inInterior ? 520 : (1150 + rainIntensity * 650), now, 0.25);
    }

    // 2. Player Vehicle Engine (Natural street-level dB: Motor idle + ngegas / Mobil akselerasi / Angkot idle!)
    const activeEngKey = (vehicle && !inInterior)
      ? (vehicle.kind === 'motor' ? 'engine_motor' : (vehicle.kind === 'angkot' ? 'engine_angkot' : 'engine_car'))
      : null;
    const trMotorIdle = loopTracks.get('engine_motor');
    const trMotorRev = loopTracks.get('engine_motor_rev');
    if (activeEngKey === 'engine_motor' && trMotorIdle) {
      const sp = Math.abs(vehicle.spd || 0);
      const revBlend = trMotorRev ? Math.max(0, Math.min(1, (throttle > 0.1 ? 0.60 : 0) + sp / 18)) : 0;
      const baseRate = 0.85 + Math.min(0.88, sp * 0.044);
      trMotorIdle.src.playbackRate.setTargetAtTime(baseRate, now, 0.08);
      trMotorIdle.gain.gain.setTargetAtTime(Math.max(0.0001, (0.50 + Math.min(0.28, sp * 0.015)) * (1 - revBlend * 0.50)), now, 0.09);
      if (trMotorRev) {
        trMotorRev.src.playbackRate.setTargetAtTime(0.82 + Math.min(0.88, sp * 0.048), now, 0.08);
        trMotorRev.gain.gain.setTargetAtTime(Math.max(0.0001, revBlend * 0.82), now, 0.09);
      }
    } else {
      if (trMotorIdle) trMotorIdle.gain.gain.setTargetAtTime(0.0001, now, 0.12);
      if (trMotorRev) trMotorRev.gain.gain.setTargetAtTime(0.0001, now, 0.12);
    }

    for (const k of ['engine_car', 'engine_angkot']) {
      const tr = loopTracks.get(k);
      if (!tr) continue;
      if (k === activeEngKey) {
        const sp = Math.abs(vehicle.spd || 0);
        const gasBoost = throttle > 0.1 ? 0.22 : 0;
        tr.src.playbackRate.setTargetAtTime(0.78 + Math.min(1.08, sp * 0.046 + gasBoost * 0.35), now, 0.08);
        tr.gain.gain.setTargetAtTime(0.48 + Math.min(0.38, sp * 0.018 + gasBoost), now, 0.09);
      } else {
        tr.gain.gain.setTargetAtTime(0.0001, now, 0.12);
      }
    }
    if (engGain) {
      if (activeEngKey && !loopTracks.has(activeEngKey)) {
        const sp = Math.abs(vehicle.spd || 0);
        const isMotor = vehicle.kind === 'motor';
        const isAngkot = vehicle.kind === 'angkot';
        const baseFreq = isMotor ? 74 + sp * 7.8 : (isAngkot ? 46 + sp * 4.2 : 52 + sp * 4.8);
        engOsc.frequency.setTargetAtTime(baseFreq, now, 0.06);
        engSub.frequency.setTargetAtTime(baseFreq * 0.5, now, 0.06);
        engFilter.frequency.setTargetAtTime((isMotor ? 320 : 210) + sp * 28, now, 0.08);
        engGain.gain.setTargetAtTime(0.065 + Math.min(0.075, sp * 0.004), now, 0.08);
      } else {
        engGain.gain.setTargetAtTime(0.0001, now, 0.12);
      }
    }

    // 2a. 3D-Spatial NPC Traffic Vehicles (3 closest active NPC motors/cars/angkots pass by with real 3D stereo + distance dB!)
    if (npcAudioSlots.length) {
      const nearNpcs = [];
      if (!inInterior && Array.isArray(npcVehicles)) {
        for (const nv of npcVehicles) {
          if (nv.taken || !nv.activeNow || !nv.g.visible) continue;
          const d = Math.hypot(nv.x - x, nv.z - z);
          if (d < 70) nearNpcs.push({ nv, d });
        }
        nearNpcs.sort((a, b) => a.d - b.d);
      }
      for (let i = 0; i < npcAudioSlots.length; i++) {
        const slot = npcAudioSlots[i];
        const cand = nearNpcs[i];
        if (!cand) {
          slot.gain.gain.setTargetAtTime(0.0001, now, 0.16);
          continue;
        }
        const { nv, d } = cand;
        const wantKey = nv.kind === 'motor' ? 'engine_motor' : (nv.kind === 'angkot' ? 'engine_angkot' : 'engine_car');
        const buf = buffers.get(wantKey) || buffers.get('engine_motor');
        if (!buf) {
          slot.gain.gain.setTargetAtTime(0.0001, now, 0.16);
          continue;
        }
        if (slot.key !== wantKey || !slot.src) {
          if (slot.src) { try { slot.src.stop(); } catch {} }
          const src = ctx.createBufferSource();
          src.buffer = buf;
          src.loop = true;
          src.connect(slot.filter);
          src.start(0, Math.random() * Math.max(0.1, buf.duration * 0.8));
          slot.src = src;
          slot.key = wantKey;
        }
        setPannerPos(slot.panner, nv.x, 0.9, nv.z);
        const sp = Math.abs(nv.spd || 0);
        const edgeFade = d <= 52 ? 1.0 : Math.max(0, 1 - (d - 52) / 18);
        const vol = Math.max(0.0001, (0.36 + Math.min(0.56, sp * 0.055)) * edgeFade);
        slot.gain.gain.setTargetAtTime(vol, now, 0.10);
        slot.src.playbackRate.setTargetAtTime(0.76 + Math.min(0.85, sp * 0.052), now, 0.10);
        slot.filter.frequency.setTargetAtTime(Math.max(850, 15000 - d * 190), now, 0.12);
      }
    }

    // 2b. Tire Drift Screech (car drift.mp3)
    const trDrift = loopTracks.get('drift');
    if (trDrift) {
      const drifting = !!(vehicle && !inInterior && vehicle.drifting);
      trDrift.gain.gain.setTargetAtTime(drifting ? 0.65 : 0.0001, now, 0.07);
    }

    // 3. TRUE 3D Object-Anchored KRL Commuter Train (train pass.mp3 — silent during 3-minute cooldown!)
    const trTrain = loopTracks.get('train_pass');
    if (trTrain) {
      if (!trainActive) {
        trTrain.gain.gain.setTargetAtTime(0.0001, now, 0.25);
      } else {
        setPannerPos(trTrain.panner, trainX, 2.2, trainZ);
        const spdNorm = Math.min(1, Math.abs(trainSpd) / 22);
        const dTrain = Math.hypot(x - trainX, z - trainZ);
        const farFade = dTrain > 220 ? Math.max(0, 1 - (dTrain - 220) / 60) : 1.0;
        const trainVol = Math.max(0.0001, (0.08 + spdNorm * 1.05) * farFade * (inInterior ? 0.35 : 1.0));
        trTrain.gain.gain.setTargetAtTime(trainVol, now, 0.15);
        trTrain.src.playbackRate.setTargetAtTime(0.76 + spdNorm * 0.34, now, 0.15);
        const airCut = inInterior ? 580 : Math.max(550, 16000 - dTrain * 78);
        if (trTrain.filter) trTrain.filter.frequency.setTargetAtTime(airCut, now, 0.18);
      }
    }

    // 4. Spatial Railway Crossing Bell (suara palang kereta.mp3 anchored at (142, 3.2, 0) with natural 3D falloff!)
    const trBell = loopTracks.get('rail_bell');
    if (trBell) {
      const bellOn = gateProg > 0.12 && trainActive;
      const dBell = Math.hypot(x - 142, z);
      const bellFarFade = dBell < 120 ? 1.0 : Math.max(0, 1 - (dBell - 120) / 35);
      trBell.gain.gain.setTargetAtTime(bellOn ? Math.max(0.0001, (inInterior ? 0.18 : 0.92) * bellFarFade) : 0.0001, now, 0.15);
      if (trBell.filter) trBell.filter.frequency.setTargetAtTime(inInterior ? 650 : Math.max(950, 16000 - dBell * 115), now, 0.18);
    } else if (!inInterior && gateProg > 0.12 && trainActive) {
      const railDist = Math.hypot(x - 142, z);
      if (railDist < 68) {
        bellSynthTimer -= dt;
        if (bellSynthTimer <= 0) {
          playCrossingBellSynth(Math.max(0.15, 1 - railDist / 68));
          bellSynthTimer = 0.44;
        }
      }
    } else {
      bellSynthTimer = 0;
    }

    // 5. Night Crickets (jangkrik-malam.mp3), Breeze, & Eerie Hollow Wind (hollow wind.mp3)
    const trNight = loopTracks.get('ambience_night');
    const ambMuffle = inInterior ? 600 : 18000;
    if (trNight) {
      const rainDamp = 1 - rainIntensity * 0.55; // crickets quiet down during heavy rain!
      trNight.gain.gain.setTargetAtTime(Math.max(0.0001, (inInterior ? 0.06 : 0.28) * nightFactor * rainDamp), now, 0.35);
      if (trNight.filter) trNight.filter.frequency.setTargetAtTime(ambMuffle, now, 0.25);
    }
    const breezeScale = trNight ? Math.max(0.25, 1 - nightFactor * 0.7) : 1.0;
    const breezeTarget = Math.max(0.0001, (inInterior ? 0.010 : (0.040 + Math.sin(t * 0.42) * 0.014)) * breezeScale);
    breezeGain.gain.setTargetAtTime(breezeTarget, now, 0.25);
    breezeFilter.frequency.setTargetAtTime(inInterior ? 260 : (380 + Math.sin(t * 0.31) * 140), now, 0.3);

    // 5b. Hollow Wind (driven by EITHER night horror zones OR brief midnight-rooster omen!)
    if (omenWindTimer > 0) omenWindTimer = Math.max(0, omenWindTimer - dt);
    const horrorProx = (!inInterior && nightFactor > 0.50) ? computeHorrorProx(x, z) : 0;
    const omenAmt = omenWindTimer > 0 ? Math.min(1, omenWindTimer / 2.2) * Math.min(1, (10.5 - omenWindTimer) / 1.4 + 0.15) : 0;
    const hollowAmt = Math.max(horrorProx * 0.40, omenAmt * (inInterior ? 0.14 : 0.34));
    const trHollow = loopTracks.get('hollow_wind');
    if (trHollow) {
      trHollow.gain.gain.setTargetAtTime(Math.max(0.0001, hollowAmt), now, 0.55);
      if (trHollow.filter) trHollow.filter.frequency.setTargetAtTime(inInterior ? 580 : 14000, now, 0.3);
    }

    // 6. 3D Spatial Kali Sukamaju River (river.mp3 anchored on closest point of river x = -100!)
    const trRiver = loopTracks.get('river');
    if (trRiver) {
      setPannerPos(trRiver.panner, -100, 0.2, z);
      trRiver.gain.gain.setTargetAtTime(inInterior ? 0.0001 : 0.65, now, 0.22);
      riverGain.gain.setTargetAtTime(0.0001, now, 0.2);
    } else {
      const riverProx = inInterior ? 0 : Math.max(0, 1 - Math.abs(x + 100) / 48);
      riverGain.gain.setTargetAtTime(Math.max(0.0001, riverProx * riverProx * 0.14), now, 0.2);
    }

    // 7. Indoor Standing Fan
    fanGain.gain.setTargetAtTime(inInterior ? 0.052 : 0.0001, now, 0.25);

    // 8. Realistic Procedural Surface-Aware Footsteps!
    if (walking && !vehicle) {
      stepTimer -= dt;
      if (stepTimer <= 0) {
        playFootstep(inInterior ? 'indoor' : surface, sprinting, wetness);
        stepTimer = sprinting ? 0.29 : 0.45;
      }
    } else {
      stepTimer = 0.08;
    }

    if (inInterior) return;

    // 9. Daytime Morning Birds (burung-pagi.mp3)
    if (nightFactor < 0.40 && rainIntensity < 0.55) {
      birdTimer -= dt;
      if (birdTimer <= 0) {
        playBirdChirp();
        birdTimer = 6.5 + Math.random() * 10.5;
      }
    }

    // 10. Morning Kampung Rooster (04:30 - 08:30 WIB) vs Eerie Midnight Rooster Omen (23:00 - 03:30 WIB)!
    const isMorningRooster = h >= 4.5 && h <= 8.5;
    const isMidnightOmen = (h >= 23.0 || h <= 3.5);
    if (isMorningRooster && rainIntensity < 0.65) {
      roosterMorningTimer -= dt;
      if (roosterMorningTimer <= 0) {
        const ang = Math.random() * Math.PI * 2;
        playSfx('rooster', 0.36, 0.96 + Math.random() * 0.08, {
          pos: { x: x + Math.cos(ang) * 28, y: 1.5, z: z + Math.sin(ang) * 28 },
          refDist: 16, maxDist: 140, rolloff: 1.1,
        });
        roosterMorningTimer = 20 + Math.random() * 24;
      }
    } else if (isMidnightOmen) {
      // Rare spooky midnight rooster crow -> immediately brings a brief chilling hollow wind gust!
      roosterMidnightTimer -= dt;
      if (roosterMidnightTimer <= 0) {
        const ang = Math.random() * Math.PI * 2;
        playSfx('rooster', 0.32, 0.92 + Math.random() * 0.06, {
          pos: { x: x + Math.cos(ang) * 32, y: 1.5, z: z + Math.sin(ang) * 32 },
          refDist: 18, maxDist: 160, rolloff: 1.0,
        });
        omenWindTimer = 10.5; // brief eerie hollow wind swell (~10s)!
        roosterMidnightTimer = 52 + Math.random() * 48;
      }
    }

    // 11. Night Crickets synth fallback (skipped when jangkrik-malam.mp3 is loaded)
    if (nightFactor > 0.45 && !trNight) {
      cricketTimer -= dt;
      if (cricketTimer <= 0) {
        const natureBonus = (x < -70 || z < -70 || z > 65) ? 1.35 : 0.75;
        playCricket(((nightFactor - 0.45) / 0.55) * natureBonus);
        cricketTimer = 0.75 + Math.random() * 1.15;
      }
    }

    // 12. Night Owl (burung-hantu.mp3) & Kampung Cat (kucing-meong.mp3)
    if (nightFactor > 0.55 && rainIntensity < 0.65) {
      owlTimer -= dt;
      if (owlTimer <= 0) {
        if (x < -40 || z < -55 || horrorProx > 0.1) {
          const ang = Math.random() * Math.PI * 2;
          playSfx('owl', 0.28, 0.95 + Math.random() * 0.08, {
            pos: { x: x + Math.cos(ang) * 26, y: 7, z: z + Math.sin(ang) * 26 },
            refDist: 16, maxDist: 140, rolloff: 1.1,
          });
          if (horrorProx > 0.18) horrorEvent = 'owl';
        }
        owlTimer = 24 + Math.random() * 26;
      }
    }
    if (rainIntensity < 0.50) {
      catTimer -= dt;
      if (catTimer <= 0) {
        if (horrorProx < 0.35 && Math.hypot(x + 36, z - 45) < 75) {
          const ang = Math.random() * Math.PI * 2;
          playSfx('cat', 0.25, 0.94 + Math.random() * 0.12, {
            pos: { x: x + Math.cos(ang) * 16, y: 0.6, z: z + Math.sin(ang) * 16 },
            refDist: 10, maxDist: 80, rolloff: 1.3,
          });
        }
        catTimer = 30 + Math.random() * 38;
      }
    }

    // 13. NIGHT HORROR ZONES (Rumah Kosong Tua, TPU Kuburan, Kebun Bambu):
    //     - Gently audible eerie lady whispers/crying/ghost breath laugh (3D panned) + emits horrorEvent for companion!
    //     - Clear, startling, truly random infrequent branch snap (crack branch.mp3)
    if (horrorProx > 0.18 && nightFactor > 0.52) {
      ghostVoiceTimer -= dt;
      if (ghostVoiceTimer <= 0) {
        const pool = ['whispering_lady', 'crying_lady', 'ghost_laugh'].filter(k => buffers.has(k));
        if (pool.length) {
          const choices = pool.length > 1 ? pool.filter(k => k !== lastGhostPick) : pool;
          const pick = choices[Math.floor(Math.random() * choices.length)];
          lastGhostPick = pick;
          // Boosted gently so all 3 eerie horror voices are clearly felt (lirih tapi jelas kerasa!)
          const cfg = pick === 'whispering_lady'
            ? { baseVol: 0.36, lp: 6500 }
            : (pick === 'crying_lady' ? { baseVol: 0.32, lp: 5400 } : { baseVol: 0.17, lp: 4200 });
          const ang = Math.random() * Math.PI * 2;
          const dist = 6.5 + Math.random() * 4.5;
          const faintVol = cfg.baseVol * (0.90 + Math.random() * 0.20) * Math.max(0.68, horrorProx);
          playSfx(pick, faintVol, 0.94 + Math.random() * 0.09, {
            pos: { x: x + Math.cos(ang) * dist, y: 1.6, z: z + Math.sin(ang) * dist },
            refDist: 8.5, maxDist: 52, rolloff: 1.05, lowpass: cfg.lp,
          });
          horrorEvent = pick;
        }
        ghostVoiceTimer = 11 + Math.random() * 14;
      }

      branchCrackTimer -= dt;
      if (branchCrackTimer <= 0) {
        const ang = Math.random() * Math.PI * 2;
        const dist = 4.5 + Math.random() * 6.0;
        playSfx('crack_branch', 0.72 + Math.random() * 0.14, 0.92 + Math.random() * 0.18, {
          pos: { x: x + Math.cos(ang) * dist, y: 0.4, z: z + Math.sin(ang) * dist },
          refDist: 7, maxDist: 48, rolloff: 1.2,
        });
        horrorEvent = 'crack_branch';
        branchCrackTimer = 13 + Math.random() * Math.random() * 32;
      }
    }
    return { horrorEvent, horrorProx };
  }

  return {
    toggle,
    setEnabled,
    isEnabled: () => enabled,
    playHorn,
    playSfx,
    playFootstep,
    playJump,
    playLand,
    playLampFlicker,
    playVehicleStart,
    playTrainHorn,
    playThunderClap,
    getLoadedFiles: () => Array.from(buffers.keys()),
    getHorrorProx: computeHorrorProx,
    update,
  };
}
