// KOTA SUKAMAJU — the shared town for Aja Aja Ada videos (Dimas & Bayu universe).
// Pure data (ROADS, PLACES) + buildTown(THREE, scene, opts) which builds the 3D town. Used by explore.html now and by the
// video engines later (call buildTown with an x/z offset). Units: metres. +x = east (timur), -z = north (utara).
export const TOWN_NAME = 'Kota Sukamaju';

// roads: [name, x1, z1, x2, z2, width, kind]  kind: raya | jalan | gang | tanah
export const ROADS = [
  ['Jl. Raya Sukamaju', -92, 0, 156, 0, 10, 'raya'],
  ['Jl. Raya Sukamaju (barat)', -176, 0, -108, 0, 7, 'tanah'],
  ['Jl. Merdeka', 0, -100, 0, 108, 9, 'raya'],
  ['Jl. Kampus', -66, -82, 68.5, -82, 7, 'jalan'],
  ['Jl. Pasar', 65, -85.5, 65, 73, 7, 'jalan'],
  ['Jl. Stasiun', 65, -48, 123, -48, 6, 'jalan'],
  ['Jl. Sekolah', 0, 70, 96, 70, 6, 'jalan'],
  ['Gang Kenanga', -91, 40, 0, 40, 4.0, 'gang'],
  ['Gang Melati', -58, 0, -58, 90, 4.0, 'gang'],
  ['Gang Mawar', -60, 88, 46, 88, 4.0, 'gang'],
  ['Jl. Makam (barat)', -172, -46, -107, -46, 4.4, 'tanah'],
  ['Jl. Makam (timur)', -93, -46, 0, -46, 4.4, 'gang'],
  ['Jl. Desa Barat', -114, -108, -114, 72, 4.4, 'tanah'],
];

// places: id, name, kind, x, z, w (facade width along local X), d (depth along local Z), h, face (optional rotY), ...
export const PLACES = [
  { id: 'alun', name: 'Alun-Alun Sukamaju', kind: 'alun', x: 36, z: -40, w: 46, d: 46, desc: 'Alun-Alun kota modern skala 1:1 yang lega dengan kanopi daun hijau raksasa di atas air mancur, kubah kaca geodesik, kios UMKM, dinding panjat tebing, beringin rindang, dan gerobak bakso.', ide: 'Pasar malam, lomba 17-an, kencan pertama Raka & Nisa, mitos beringin kembar (horor).' },
  { id: 'masjid', name: 'Masjid Agung Al-Ikhlas', kind: 'masjid', x: -30, z: -29, w: 22, d: 18, desc: 'Masjid besar berkubah hijau dengan menara. Tangganya selalu penuh sandal tiap Jumat.', ide: 'Sandal Jepit, Jumatan, bukber Ramadan, kultum yang kepanjangan.' },
  { id: 'gereja', name: 'Gereja Kasih Sukamaju', kind: 'gereja', x: 46, z: -102, w: 22, d: 22, desc: 'Gereja modern beratap A-Frame tinggi dengan menara lonceng 4 tingkat bersalib di samping, kaca patri hangat, dan interior katedral megah yang bisa dimasuki.', ide: 'Toleransi warga Sukamaju, kerja bakti bareng, paduan suara sore, suasana khidmat katedral.' },
  { id: 'kelurahan', name: 'Kantor Kelurahan', kind: 'kelurahan', x: -71, z: -26, w: 26, d: 18, desc: 'Kantor Kelurahan Sukamaju 2 lantai berbentuk L dengan dinding krem-persik, lis atap merah, beranda gapura batu gelap bertuliskan emas, taman sudut, dan tiang bendera.', ide: 'Kota Terang (Pak Lurah), antre bikin KTP, lomba desa.' },
  { id: 'kampus', name: 'Universitas Suka Maju', kind: 'kampus', x: 0, z: -125, w: 62, d: 24, desc: 'Kampus modern Dimas & Bayu dengan fasad pita geometris putih, menara sirip vertikal berlogo USM emas, gerbang cincin emas ikonik, dan Pos Satpam Pak Satpam.', ide: 'Kelas jam 7, ospek, skripsi, kantin kampus, Pak Satpam.' },
  { id: 'pasar', name: 'Pasar Sukamaju', kind: 'pasar', x: 92, z: -24, w: 32, d: 28, desc: 'Pasar modern beratap baja putih terbuka dengan 3 lorong los pedagang, gantungan pasar, jalur rumput tengah, dan area duduk kuliner teduh.', ide: 'Jatah 100 Kata, tawar-menawar, pedagang kocak, maling ayam.' },
  { id: 'supermarket', name: 'Supermarket Hemat', kind: 'bldg', x: 36, z: 16, w: 24, d: 14, h: 6, face: Math.PI, color: '#fbfbf7', roof: 'flat', sign: 'SUPERMARKET HEMAT', signColor: '#d8453a', glassFront: true, awningColor: '#d8453a', apronToZ: 5.0, desc: 'Supermarket dari Ep 2 dengan pintu otomatis, piramida kaleng, dan stan tester yang legendaris.', ide: 'Ep 2, jebakan diskon, tester gratis, antre kasir.' },
  { id: 'minimarket', name: 'Minimarket 24 Jam', kind: 'minimarket', x: -22, z: 14.0, w: 13.0, d: 9.0, face: Math.PI, desc: 'Minimarket modern merah-putih buka 24 jam lengkap dengan kanopi seng bergelombang, area duduk kafe beratap lengkung, banner promo, dan AC dingin.', ide: 'Nongkrong jam 2 pagi, horor minimarket malam, kembalian permen.' },
  { id: 'apotek', name: 'Apotek Sehat', kind: 'bldg', x: 13, z: 13, w: 8, d: 7, h: 4.0, face: Math.PI, color: '#e8f6ee', roof: 'flat', sign: 'APOTEK SEHAT', signColor: '#2f8f5b', cross: true, crossColor: '#2f8f5b', apronToZ: 6.8, desc: 'Apotek kecil dengan apoteker berkumis putih.', ide: 'Salah beli obat, konsultasi gratis yang kepanjangan.' },
  { id: 'bank', name: 'Bank & ATM', kind: 'bank', x: 13.5, z: -14.5, w: 11.5, d: 10.5, face: 0, desc: 'Bank megah bergaya klasik marmer putih dengan 4 pilar tinggi, atap segitiga beremblem koin emas, dinding kaca gelap 2 lantai, tangga lebar, dan bilik ATM.', ide: 'Tanggal tua, ATM nelen kartu, rentenir (Kampung Lunas).' },
  { id: 'pos', name: 'Kantor Pos', kind: 'pos', x: -12.5, z: -14.5, w: 10.5, d: 9.0, face: 0, desc: 'Kantor Pos Indonesia 2 lantai ikonik berwarna oranye-putih-hitam dengan papan logo burung pos, pagar besi rendah, dan kotak surat oranye di depan.', ide: 'Surat nyasar 20 tahun, kurir paket kocak.' },
  { id: 'spbu', name: 'SPBU Sukamaju', kind: 'spbu', x: -76, z: 16, w: 18, d: 14, desc: 'Pom bensin dengan antrean motor dan toilet umum Rp2.000.', ide: 'Mogok kehabisan bensin, motor didorong, toilet SPBU (horor kocak).' },
  { id: 'bengkel', name: 'Bengkel & Pangkalan Ojek', kind: 'bengkel', x: -47, z: -13.5, w: 9.5, d: 10.5, face: 0, desc: 'Bengkel motor modern kuning-hitam terbuka dengan area servis, konter customer service, rak alat, serta pangkalan ojek di samping.', ide: 'Ban bocor (Ep 2), gosip pangkalan ojek, info sesat.' },
  { id: 'kos', name: 'Kos Bu Ratmi', kind: 'bldg', x: -36, z: 50, w: 14, d: 10, h: 6.6, face: Math.PI, color: '#f0c9b0', roof: 'gable', roofColor: '#b5523b', sign: 'KOS BU RATMI', signColor: '#2f9e94', floors: 2, kosDetail: true, apronToZ: 42.0, desc: 'Kos-kosan tempat Dimas & Bayu tinggal. Bu Ratmi galak tapi perhatian, ember di atas pintu masih jadi legenda.', ide: 'Semua episode Sehari Bareng Dimas, Kocheng, tanggal tua anak kos.' },
  { id: 'warteg', name: 'Warteg Bahagia', kind: 'warteg', x: -20, z: 31.0, w: 10.6, d: 7.2, desc: 'Warteg klasik kuning-hijau langganan anak kos dengan 8 roster angin, pintu ganda terbuka, etalase kaca penuh lauk, toples kerupuk, dan menu spesial Soto Ayam.', ide: 'Kerupuk Terakhir (POV), utang di warteg, porsi kuli.' },
  { id: 'ronda', name: 'Pos Ronda', kind: 'ronda', x: -64, z: 34, w: 4, d: 3, desc: 'Pos ronda kayu dengan kentongan, papan catur, dan kopi sachet. Pusat informasi tidak resmi.', ide: 'Ronda malam (horor), gosip bapak-bapak, maling sandal.' },
  { id: 'warnet', name: 'Warnet & Rental PS', kind: 'warnet', x: -74, z: 50, w: 12.6, d: 8.6, h: 6.9, face: Math.PI, desc: 'Warnet & Rental PS 2 lantai bernuansa neon gaming — ada balkon terang di atas, 3 AC bertumpuk, dan mesin arcade menyala di luar!', ide: 'Turnamen PS, begadang, Bayu kalah taruhan.' },
  { id: 'sekolah', name: 'SD Negeri 1 Sukamaju', kind: 'sekolah', x: 42.5, z: 47, w: 32, d: 34, desc: 'SD modern 3 lantai berbentuk U beratap genteng oranye, boks kisi-kisi kayu coklat ikonik, 2 lapangan bulu tangkis, tiang bendera, kanopi parkir, dan gerobak cilok di depan.', ide: 'Sekolah Kebalik (guru ngerjain PR), kenangan SD, upacara Senin.' },
  { id: 'puskesmas', name: 'Klinik & Puskesmas Sukamaju', kind: 'puskesmas', x: 17.5, z: 42, w: 28, d: 11.5, face: -Math.PI / 2, desc: 'Klinik & Puskesmas modern bertingkat dengan menara palang merah serta kanopi IGD / EMERGENCY ber-zebra cross.', ide: 'Desa Tanpa Sakit, antre BPJS, mitos obat.' },
  { id: 'lapangan', name: 'Lapangan Bola', kind: 'lapangan', x: 72, z: 92, w: 42, d: 26, desc: 'Lapangan bola tanah-rumput untuk tarkam, layangan, dan lomba 17-an.', ide: 'Tarkam, lomba panjat pinang, layangan putus.' },
  { id: 'terminal', name: 'Terminal Bus & Angkot', kind: 'terminal', x: 96, z: 25, w: 50, d: 30, desc: 'Terminal modern beratap pita hijau limau melengkung dengan skylight kaca dan angkot hijau yang siap tancap gas.', ide: 'Ngejar angkot (Ep 1), ngetem lama, penumpang ajaib.' },
  { id: 'stasiun', name: 'Stasiun Sukamaju', kind: 'stasiun', x: 130, z: -50, w: 14, d: 30, desc: 'Stasiun kecil dengan satu peron dan jam besar yang selalu telat lima menit.', ide: 'Mudik, ketinggalan kereta, kereta terakhir (horor).' },
  { id: 'sungai', name: 'Kali Sukamaju & Jembatan', kind: 'sungai', x: -100, z: 0, w: 14, d: 340, desc: 'Sungai yang membelah kota di barat, dengan jembatan Jl. Raya. Mitosnya: jangan mancing pas maghrib.', ide: 'Mancing, banjir, mitos penunggu kali (horor), lomba perahu.' },
  { id: 'sawah', name: 'Sawah & Gubuk', kind: 'sawah', x: -146, z: 42, w: 50, d: 56, desc: 'Sawah di pinggir barat kota dengan gubuk bambu dan orang-orangan sawah.', ide: 'Orang-orangan sawah (horor), panen, layangan, kambing lepas.' },
  { id: 'tpu', name: 'TPU Sukamaju', kind: 'tpu', x: -146, z: -64, w: 36, d: 26, desc: 'Pemakaman umum dengan pohon kamboja dan gerbang tua. Lampunya cuma satu, dan sering mati.', ide: 'Pilar horor: uji nyali, ronda lewat makam, mitos vs sains.' },
  { id: 'rumahtua', name: 'Rumah Kosong Tua', kind: 'rumahtua', x: -78, z: -78, w: 12, d: 10, desc: 'Rumah Belanda tua yang kosong puluhan tahun. Jendela pecah, rumput setinggi pinggang.', ide: 'Horor utama: konten rumah angker, uji nyali, ternyata cuma kucing.' },
  { id: 'bambu', name: 'Kebun Bambu', kind: 'bambu', x: -136, z: -106, w: 30, d: 24, desc: 'Rumpun bambu lebat yang berderit kalau angin. Jalan pintas yang nggak ada yang mau lewat malam-malam.', ide: 'Suara bambu (horor + sains), jalan pintas tersesat.' },
  { id: 'menara', name: 'Menara BTS', kind: 'menara', x: -46, z: -98, w: 8, d: 8, desc: 'Menara sinyal tertinggi di kota. Satu-satunya tempat sinyal 4G penuh.', ide: 'Hari Tanpa Sinyal, nyari sinyal di atas bukit.' },
];

// ---------------------------------------------------------------- builder
export function buildTown(THREE, scene, opts = {}) {
  const OX = opts.x || 0, OZ = opts.z || 0;
  const mats = opts.mats || null;
  const root = new THREE.Group(); root.position.set(OX, 0, OZ); scene.add(root);

  const grad = (() => {
    const d = new Uint8Array([95, 175, 255]);
    const t = new THREE.DataTexture(d, 3, 1, THREE.RedFormat);
    t.minFilter = t.magFilter = THREE.NearestFilter;
    t.needsUpdate = true;
    return t;
  })();
  const MC = new Map();
  // Smart material picker: upgrades flat colors to crisp textured PBR when mats library is supplied!
  const toon = c => {
    if (!MC.has(c)) {
      MC.set(c, mats
        ? new THREE.MeshStandardMaterial({ color: c, map: mats.baseTex.stucco, bumpMap: mats.baseTex.stuccoBump, bumpScale: 0.03, roughness: 0.88, metalness: 0.02, envMapIntensity: 0.5 })
        : new THREE.MeshToonMaterial({ color: c, gradientMap: grad }));
    }
    return MC.get(c);
  };
  const texMat = (c, kind, rx = 2, ry = 2, rough = 0.86, metal = 0.03) =>
    mats ? mats.matte(c, kind, rx, ry, rough, metal) : toon(c);
  const glossMat = (c, rough = 0.28, metal = 0.22) =>
    mats ? mats.glossy(c, rough, metal) : toon(c);
  const basic = (c, map) => new THREE.MeshBasicMaterial({ color: c, map: map || null, transparent: !!map });

  // Shared porch sconce bulb material (single proxy pushed to lampBulbs turns ALL building porch lamps on at night!)
  const porchBulbMat = new THREE.MeshBasicMaterial({ color: '#e8e4d4' });
  let porchBulbRegistered = false;
  const registerPorchBulb = (mesh) => {
    if (!porchBulbRegistered) {
      lampBulbs.push(mesh);
      porchBulbRegistered = true;
    }
  };

  const box = (w, h, d, c, x, y, z, par = root, ry = 0, cast = true) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), typeof c === 'string' ? toon(c) : c);
    m.position.set(x, y, z); m.rotation.y = ry;
    m.castShadow = cast; m.receiveShadow = true;
    par.add(m); return m;
  };
  const cyl = (rt, rb, h, c, x, y, z, seg = 12, par = root, cast = true) => {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), typeof c === 'string' ? toon(c) : c);
    m.position.set(x, y, z); m.castShadow = cast; m.receiveShadow = true;
    par.add(m); return m;
  };
  const sph = (r, c, x, y, z, par = root) => {
    const m = new THREE.Mesh(new THREE.SphereGeometry(r, 14, 10), typeof c === 'string' ? toon(c) : c);
    m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true;
    par.add(m); return m;
  };
  const cone = (r, h, c, x, y, z, seg = 4, ry = Math.PI / 4, par = root) => {
    const m = new THREE.Mesh(new THREE.ConeGeometry(r, h, seg), typeof c === 'string' ? toon(c) : c);
    m.position.set(x, y, z); m.rotation.y = ry; m.castShadow = true; m.receiveShadow = true;
    par.add(m); return m;
  };
  // Shared organic bumpy foliage cluster geometry (replaces smooth plastic spheres on all trees!)
  const leafCrownGeo = (() => {
    const g = new THREE.IcosahedronGeometry(1, 1);
    const pos = g.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
      const n = Math.sin(x * 4.1 + y * 3.3) * Math.cos(z * 4.5 - x * 2.1) * 0.16
              + Math.sin(y * 7.3 + z * 5.7) * 0.06;
      const s = 1 + n;
      pos.setXYZ(i, x * s, y * s, z * s);
    }
    g.computeVertexNormals();
    return g;
  })();

  // Proper overhanging rectangular hip roof with terracotta genteng tiles, white fascia board (lisplang), & ridge cap!
  const hipRoof = (w, d, h, c, yBase, par = root, overhang = 0.9) => {
    const g = new THREE.ConeGeometry(1 / Math.SQRT2, h, 4);
    g.rotateY(Math.PI / 4);
    const rx = Math.max(2, Math.round((w + d) / 4));
    const mat = typeof c === 'string' ? texMat(c, 'roof', rx, 2, 0.76, 0.05) : c;
    const rf = new THREE.Mesh(g, mat);
    rf.position.set(0, yBase + h / 2, 0);
    rf.scale.set(w + overhang, 1, d + overhang);
    rf.castShadow = true; rf.receiveShadow = true;
    par.add(rf);
    // Crisp Indonesian white fascia trim board (lisplang) framing the eaves!
    const ew = w + overhang + 0.04, ed = d + overhang + 0.04;
    const fasciaMat = toon('#f4f1e6');
    const f1 = new THREE.Mesh(new THREE.BoxGeometry(ew, 0.14, 0.08), fasciaMat);
    f1.position.set(0, yBase - 0.02, ed / 2); par.add(f1);
    const f2 = new THREE.Mesh(new THREE.BoxGeometry(ew, 0.14, 0.08), fasciaMat);
    f2.position.set(0, yBase - 0.02, -ed / 2); par.add(f2);
    const f3 = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.14, ed), fasciaMat);
    f3.position.set(ew / 2, yBase - 0.02, 0); par.add(f3);
    const f4 = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.14, ed), fasciaMat);
    f4.position.set(-ew / 2, yBase - 0.02, 0); par.add(f4);
    // Terracotta ridge finial cap (wuwungan) at roof apex
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.22, 0.22, 4), mat);
    cap.rotation.y = Math.PI / 4; cap.position.set(0, yBase + h + 0.06, 0); par.add(cap);
    return rf;
  };

  const signTex = (text, bg, fg, w = 1024, h = 220) => {
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const x = c.getContext('2d');
    x.fillStyle = bg; x.fillRect(0, 0, w, h);
    x.strokeStyle = 'rgba(0,0,0,.35)'; x.lineWidth = 14; x.strokeRect(7, 7, w - 14, h - 14);
    let s = h * 0.62; x.font = `900 ${s}px Arial Black, Arial`;
    while (x.measureText(text).width > w * 0.88 && s > 20) { s -= 4; x.font = `900 ${s}px Arial Black, Arial`; }
    x.fillStyle = fg; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.fillText(text, w / 2, h / 2 + 4);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    return t;
  };
  const sign = (text, bg, fg, w, h, x, y, z, ry = 0, par = root) => {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ color: '#fff', map: signTex(text, bg, fg, 1024, Math.max(96, Math.round(1024 * h / w))), polygonOffset: true, polygonOffsetFactor: -1 })
    );
    m.position.set(x, y, z); m.rotation.y = ry;
    par.add(m); return m;
  };

  const colliders = [];
  // [x1, z1, x2, z2, maxY, minY] — maxY = 99 for full-height walls/poles/trees; minY for elevated balcony railings!
  const addCol = (x, z, w, d, maxY = 99, minY = -99) => colliders.push([OX + x - w / 2, OZ + z - d / 2, OX + x + w / 2, OZ + z + d / 2, maxY, minY]);
  // Helper to place a rotated local collider or surface around an object at (cx, cz) with rotation ry
  const toWorld = (cx, cz, ry, lx, lz) => {
    const c = Math.cos(ry), s = Math.sin(ry);
    return [cx + lx * c + lz * s, cz - lx * s + lz * c];
  };
  const addLocalCol = (cx, cz, ry, lx, lz, w, d, maxY = 99, minY = -99) => {
    const [wx, wz] = toWorld(cx, cz, ry, lx, lz);
    const rot = Math.abs(Math.sin(ry)) > 0.5;
    addCol(wx, wz, rot ? d : w, rot ? w : d, maxY, minY);
  };
  const addLocalSurface = (cx, cz, ry, lx, lz, w, d, topY) => {
    const [wx, wz] = toWorld(cx, cz, ry, lx, lz);
    const rot = Math.abs(Math.sin(ry)) > 0.5;
    addSurface(wx, wz, rot ? d : w, rot ? w : d, topY);
  };

  // Walkable 3D elevation surfaces (roads, sidewalks, stairs, raised plazas, bridges, platforms, benches, decks!)
  const surfaces = [];
  const addSurface = (x, z, w, d, topY, extra = null) => {
    const x1 = OX + x - w / 2, x2 = OX + x + w / 2;
    const z1 = OZ + z - d / 2, z2 = OZ + z + d / 2;
    surfaces.push({ x1, z1, x2, z2, y: topY, ...(extra || {}) });
  };
  const addRamp = (x1, z1, x2, z2, y1, y2, axis = 'x') => {
    surfaces.push({
      x1: OX + Math.min(x1, x2), x2: OX + Math.max(x1, x2),
      z1: OZ + Math.min(z1, z2), z2: OZ + Math.max(z1, z2),
      y: Math.max(y1, y2),
      ramp: { axis, a: axis === 'x' ? OX + x1 : OZ + z1, b: axis === 'x' ? OX + x2 : OZ + z2, y1, y2 },
    });
  };
  const evalSurfY = (s, x, z) => {
    if (!s.ramp) return s.y;
    const v = s.ramp.axis === 'x' ? x : z;
    const u = Math.max(0, Math.min(1, (v - s.ramp.a) / ((s.ramp.b - s.ramp.a) || 1)));
    return s.ramp.y1 + (s.ramp.y2 - s.ramp.y1) * u;
  };
  // Highest walkable ground/platform Y at (x, z) that is reachable from maxY
  const getSurfaceY = (x, z, maxY = 999) => {
    let best = 0;
    for (let i = 0; i < surfaces.length; i++) {
      const s = surfaces[i];
      if (x >= s.x1 && x <= s.x2 && z >= s.z1 && z <= s.z2) {
        const sy = evalSurfY(s, x, z);
        if (sy <= maxY && sy > best) best = sy;
      }
    }
    return best;
  };
  // True if moving horizontally to (x, z) at height footY hits a raised platform/object taller than stepMax (overhead bridges >= 1.85m above feet never block!)
  const hasHighStep = (x, z, footY, stepMax = 0.38) => {
    const pad = 0.24;
    let blockedTall = false;
    for (let i = 0; i < surfaces.length; i++) {
      const s = surfaces[i];
      if (x + pad > s.x1 && x - pad < s.x2 && z + pad > s.z1 && z - pad < s.z2) {
        const sy = evalSurfY(s, x, z);
        if (sy > footY + stepMax && sy < footY + 1.85) blockedTall = true;
      }
    }
    if (!blockedTall) return false;
    // Allow if the player's exact center is supported by a stair/ramp step within stepMax
    const centerY = getSurfaceY(x, z, footY + stepMax);
    const highestAtCenter = getSurfaceY(x, z, footY + 1.85);
    if (highestAtCenter <= footY + stepMax) return false;
    if (centerY > footY + 0.08 && highestAtCenter - centerY <= stepMax) return false;
    return true;
  };

  // Soft ground contact ambient-occlusion skirt so buildings sit naturally grounded in the terrain!
  const aoTex = (() => {
    const c = document.createElement('canvas'); c.width = 128; c.height = 128;
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(64, 64, 24, 64, 64, 62);
    g.addColorStop(0, 'rgba(18,22,16,0.44)');
    g.addColorStop(0.68, 'rgba(18,22,16,0.22)');
    g.addColorStop(1, 'rgba(18,22,16,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, 128, 128);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    return t;
  })();
  const aoMat = new THREE.MeshBasicMaterial({ map: aoTex, transparent: true, depthWrite: false });
  const addContactAO = (x, z, w, d, par = root, y = 0.022) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w + 1.8, d + 1.8), aoMat);
    m.rotation.x = -Math.PI / 2; m.position.set(x, y, z);
    par.add(m);
  };

  // Occupancy registry to guarantee zero overlaps for filler houses, trees, and lamps
  const usedBoxes = [];
  const reserve = (x1, z1, x2, z2) => usedBoxes.push([Math.min(x1, x2), Math.min(z1, z2), Math.max(x1, x2), Math.max(z1, z2)]);
  const overlapsAny = (x1, z1, x2, z2) => usedBoxes.some(([a, b, c, d]) => x1 < c && x2 > a && z1 < d && z2 > b);

  const windowsMats = [];
  let _sharedWinMat = null;
  const winMat = () => {
    if (!_sharedWinMat) {
      _sharedWinMat = mats
        ? mats.glass('#283450', '#ffcf6a')
        : new THREE.MeshToonMaterial({ color: '#2c3550', gradientMap: grad, emissive: new THREE.Color('#ffcf6a'), emissiveIntensity: 0 });
      windowsMats.push(_sharedWinMat);
    }
    return _sharedWinMat;
  };
  const lampBulbs = [];
  const lampInfos = [];
  const neonMats = [];
  const nightLights = [];
  const waterStreaks = [];
  const crossingGates = [];
  const crossingLights = [];
  const makeNeonMat = (col, dayI = 0.42, nightI = 1.45, tex = null) => {
    const m = new THREE.MeshStandardMaterial({
      color: tex ? '#ffffff' : col,
      map: tex || null,
      emissive: new THREE.Color(tex ? '#ffffff' : col),
      emissiveMap: tex || null,
      emissiveIntensity: dayI,
      roughness: 0.28,
      metalness: 0.1,
    });
    neonMats.push({ mat: m, dayI, nightI });
    return m;
  };
  const makeNeonSignTex = (drawFn, w = 512, h = 160) => {
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const ctx = c.getContext('2d');
    drawFn(ctx, w, h);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    return t;
  };

  // Super-detailed organic branching shade tree (root buttresses + 3 fork branches + 7 bumpy leaf clusters!)
  const barkTreeMat = texMat('#704c2f', 'wood', 1, 2, 0.92);
  const tree = (x, z, s = 1, col = '#5a9942') => {
    const gp = new THREE.Group();
    gp.position.set(x, 0, z);
    const seed = Math.abs(Math.sin(x * 12.9898 + z * 78.233)) * 6.283;
    gp.rotation.y = seed;
    root.add(gp);

    const leafMain = texMat(col, 'foliage', 2, 2, 0.88, 0.02);
    const leafDark = texMat(col === '#4a6a3a' ? '#364f2a' : '#3e742e', 'foliage', 2, 2, 0.9, 0.02);
    const leafLight = texMat(col === '#4a6a3a' ? '#5e7e4a' : '#76b454', 'foliage', 2, 2, 0.86, 0.02);

    // Flared root buttresses gripping the earth
    for (let r = 0; r < 3; r++) {
      const ra = r * 2.094;
      const rt = cyl(0.08 * s, 0.17 * s, 0.72 * s, barkTreeMat, Math.cos(ra) * 0.24 * s, 0.24 * s, Math.sin(ra) * 0.24 * s, 6, gp);
      rt.rotation.z = -Math.cos(ra) * 0.48;
      rt.rotation.x = Math.sin(ra) * 0.48;
    }
    // Tapered slightly-leaning trunk + 3 upper fork branches + solid trunk collider!
    addCol(x, z, 0.56 * s, 0.56 * s, 99);
    const trunk = cyl(0.15 * s, 0.28 * s, 2.75 * s, barkTreeMat, 0, 1.38 * s, 0, 8, gp);
    trunk.rotation.z = 0.05;
    for (const [bx, bz, rz, rx] of [[0.34, 0.16, -0.45, 0.18], [-0.30, -0.18, 0.42, -0.22], [0.04, -0.32, 0.08, -0.46]]) {
      const br = cyl(0.065 * s, 0.12 * s, 1.35 * s, barkTreeMat, bx * s, 2.48 * s, bz * s, 6, gp);
      br.rotation.z = rz; br.rotation.x = rx;
    }
    // 7 asymmetric bumpy organic foliage clusters (zero smooth lollipop spheres!)
    const puffs = [
      [0, 3.38, 0, 1.32, 0.98, 1.28, leafMain],
      [-0.92, 2.92, 0.48, 0.98, 0.72, 0.94, leafDark],
      [0.95, 3.02, -0.38, 1.02, 0.76, 0.98, leafDark],
      [0.24, 4.02, 0.34, 0.96, 0.76, 0.94, leafLight],
      [-0.42, 3.74, -0.68, 0.88, 0.70, 0.88, leafMain],
      [0.58, 3.55, 0.76, 0.80, 0.64, 0.78, leafLight],
      [-0.78, 3.32, -0.42, 0.78, 0.62, 0.76, leafDark],
    ];
    puffs.forEach(([px, py, pz, sx, sy, sz, mat], idx) => {
      const m = new THREE.Mesh(leafCrownGeo, mat);
      m.position.set(px * s, py * s, pz * s);
      m.scale.set(sx * s, sy * s, sz * s);
      m.rotation.set(idx * 0.7, seed + idx * 1.1, idx * 0.5);
      m.castShadow = true; m.receiveShadow = true;
      gp.add(m);
    });
  };
  // Detailed Indonesian PJU Streetlamp (concrete plinth + tapered pole + curved gooseneck arm + LED cobra-head!)
  const lampPoleMat = glossMat('#5e6470', 0.38, 0.62);
  const lampHeadMat = glossMat('#2f3540', 0.35, 0.55);
  const lampPlinthMat = texMat('#b8b4a8', 'stone', 1, 1, 0.9);
  const lamp = (x, z, ry = 0, isTpu = false) => {
    const gp = new THREE.Group(); gp.position.set(x, 0, z); gp.rotation.y = ry; root.add(gp);
    addCol(x, z, 0.40, 0.40, 99); // solid streetlamp pole plinth!
    cyl(0.16, 0.21, 0.42, lampPlinthMat, 0, 0.21, 0, 8, gp); // concrete base pedestal
    cyl(0.085, 0.125, 1.5, lampPoleMat, 0, 1.15, 0, 8, gp);  // lower thicker steel shaft
    cyl(0.06, 0.085, 3.45, lampPoleMat, 0, 3.55, 0, 8, gp);  // upper tapered shaft
    // Curved 2-segment gooseneck arm arching gracefully over the road (+X)
    const arm1 = cyl(0.042, 0.048, 0.65, lampPoleMat, 0.22, 5.26, 0, 6, gp);
    arm1.rotation.z = -0.85;
    const arm2 = cyl(0.036, 0.042, 0.68, lampPoleMat, 0.72, 5.44, 0, 6, gp);
    arm2.rotation.z = -1.42;
    // Sculpted LED cobra-head luminaire housing + bright diffuser lens
    box(0.56, 0.11, 0.24, lampHeadMat, 1.08, 5.42, 0, gp);
    box(0.46, 0.06, 0.20, lampHeadMat, 1.12, 5.48, 0, gp);
    const b = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.06, 0.18), new THREE.MeshBasicMaterial({ color: '#f2edd8' }));
    b.position.set(1.08, 5.34, 0);
    gp.add(b);
    lampBulbs.push(b);
    lampInfos.push({
      x: OX + x + Math.cos(ry) * 1.08,
      y: 5.30,
      z: OZ + z - Math.sin(ry) * 1.08,
      bulb: b,
      isTpu,
    });
  };

  // ---------------------------------------------------------------- GROUND (textured grass split around Kali Sukamaju x = -100, w = 14)
  const gEast = new THREE.Mesh(new THREE.PlaneGeometry(310, 380), texMat('#ffffff', 'grass', 38, 46, 0.92, 0.0));
  gEast.rotation.x = -Math.PI / 2; gEast.position.set(62, -0.01, 0); gEast.receiveShadow = true; root.add(gEast);
  const gWest = new THREE.Mesh(new THREE.PlaneGeometry(120, 380), texMat('#f6f8f0', 'grass', 15, 46, 0.92, 0.0));
  gWest.rotation.x = -Math.PI / 2; gWest.position.set(-167, -0.01, 0); gWest.receiveShadow = true; root.add(gWest);

  // Reserve river and railway corridors
  const RAIL_X = 142;
  reserve(-109, -190, -91, 190);
  reserve(RAIL_X - 4.5, -190, RAIL_X + 4.5, 190);

  // ---------------------------------------------------------------- ROADS (layered heights, segmented sidewalks, clean intersections)
  const roadTopY = { tanah: 0.035, gang: 0.05, jalan: 0.062, raya: 0.074 };
  // Sidewalk cut-out zones for driveways (SPBU, Terminal, Puskesmas, Kampus gate, Alun entrance, Kelurahan, Masjid)
  const drivewayCuts = [
    // [roadIndexOrAxis, coordAlongRoad, halfWidth, side]  (handled via axis & box check below)
    [-85, 4, -67, 10],       // SPBU north driveway onto Jl. Raya (exact width 18m)
    [71, 4, 134, 10],        // Terminal Bus & Angkot wide north driveway & east bus turnaround loop onto Jl. Raya!
    [-84, -10, -57, -4],     // Kantor Kelurahan wide forecourt driveway onto Jl. Raya (exact width 27m)
    [-38, -10, -22, -4],     // Masjid plaza onto Jl. Raya (exact width 16m)
    [33.2, -10, 38.8, -4],   // Alun-alun south promenade onto Jl. Raya (exact width 5.6m — zero grass gap!)
    [24, 4, 48, 10],         // Supermarket parking apron onto Jl. Raya (exact width 24m)
    [4, 34, 11, 55],         // Klinik / Puskesmas wide ambulance entrance onto Jl. Merdeka (exact width 21m)
    [36.5, 63, 48.5, 68],    // SD Negeri wide front gate driveway onto Jl. Sekolah (exact width 12m — zero grass gap!)
    [-11, -104, 11, -97],    // Kampus gate at Jl. Merdeka north end
    [39.05, -89, 52.95, -84],// Gereja Kasih Sukamaju courtyard onto Jl. Kampus (exact width 13.9m)
    [RAIL_X - 3.5, -8, RAIL_X + 3.5, 8], // Railway crossing on Jl. Raya
  ];

  const isHoriz = ([, x1, z1, x2, z2]) => Math.abs(z1 - z2) < 0.1;
  const roadInfos = ROADS.map(r => {
    const [name, x1, z1, x2, z2, wd, kind] = r;
    const h = isHoriz(r);
    const minX = Math.min(x1, x2), maxX = Math.max(x1, x2);
    const minZ = Math.min(z1, z2), maxZ = Math.max(z1, z2);
    return { name, x1, z1, x2, z2, wd, kind, h, minX, maxX, minZ, maxZ };
  });

  // Reserve all road boxes (with sidewalks + 1.5m setback) for filler/tree placement
  for (const r of roadInfos) {
    const sw = (r.kind === 'raya' || r.kind === 'jalan') ? 1.8 : 0.4;
    if (r.h) reserve(r.minX - 1, r.z1 - r.wd / 2 - sw - 1.2, r.maxX + 1, r.z1 + r.wd / 2 + sw + 1.2);
    else reserve(r.x1 - r.wd / 2 - sw - 1.2, r.minZ - 1, r.x1 + r.wd / 2 + sw + 1.2, r.maxZ + 1);
  }

  // Subtract intervals from [a, b]
  const cutIntervals = (a, b, cuts) => {
    let segs = [[a, b]];
    for (const [c1, c2] of cuts) {
      const next = [];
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
    const len = r.h ? (r.maxX - r.minX) : (r.maxZ - r.minZ);
    const cx = (r.minX + r.maxX) / 2, cz = (r.minZ + r.maxZ) / 2;
    // Slight deterministic offset between E-W and N-S roads of same kind so zero Z-fighting
    const topY = roadTopY[r.kind] + (r.h ? 0.004 : 0);
    // Always orient BoxGeometry along local X (length = len, width = wd) and rotate PI/2 for N-S roads
    // so tire-wear tracks & wheel ruts ALWAYS run strictly ALONG every road's driving direction!
    const repAlong = Math.max(2, Math.round(len / 8));
    const roadMat = r.kind === 'tanah'
      ? texMat('#ffffff', 'dirt', repAlong, 1, 0.94, 0.0)
      : r.kind === 'gang'
        ? texMat('#b4b6be', 'paving', Math.max(2, Math.round(len / 3)), 1, 0.88, 0.02)
        : texMat('#ffffff', 'asphalt', repAlong, 1, 0.76, 0.06);
    const roadMesh = box(len, topY, r.wd, roadMat, cx, topY / 2, cz, root, r.h ? 0 : Math.PI / 2, false);
    roadMesh.castShadow = false;
    addSurface(cx, cz, r.h ? len : r.wd, r.h ? r.wd : len, topY);

    if (r.kind === 'raya' || r.kind === 'jalan') {
      // Collect perpendicular crossings for center-line dashes & sidewalks
      const crossCuts = [];
      for (const o of roadInfos) {
        if (o === r || o.h === r.h) continue;
        if (r.h) {
          if (o.x1 >= r.minX - 2 && o.x1 <= r.maxX + 2 && o.minZ <= r.z1 + r.wd / 2 + 2 && o.maxZ >= r.z1 - r.wd / 2 - 2) {
            crossCuts.push([o.x1 - o.wd / 2 - 2.2, o.x1 + o.wd / 2 + 2.2, o]);
          }
        } else {
          if (o.z1 >= r.minZ - 2 && o.z1 <= r.maxZ + 2 && o.minX <= r.x1 + r.wd / 2 + 2 && o.maxX >= r.x1 - r.wd / 2 - 2) {
            crossCuts.push([o.z1 - o.wd / 2 - 2.2, o.z1 + o.wd / 2 + 2.2, o]);
          }
        }
      }
      // Also cut dashes at railway crossing
      if (r.h && Math.abs(r.z1) < 1) crossCuts.push([RAIL_X - 4, RAIL_X + 4, null]);

      // Dashed white center line (skipping intersections)
      const start = r.h ? r.minX + 2 : r.minZ + 2;
      const end = r.h ? r.maxX - 2 : r.maxZ - 2;
      for (let t = start; t < end; t += 6) {
        const inCut = crossCuts.some(([c1, c2]) => t + 1.3 > c1 && t - 1.3 < c2);
        if (inCut) continue;
        if (r.h) box(2.6, 0.012, 0.18, '#f3efe4', t, topY + 0.006, r.z1, root, 0, false);
        else box(0.18, 0.012, 2.6, '#f3efe4', r.x1, topY + 0.006, t, root, 0, false);
      }

      // Segmented sidewalks on both sides (-1 and +1), cut cleanly at perpendicular streets & driveways
      for (const side of [-1, 1]) {
        const swPos = (r.h ? r.z1 : r.x1) + side * (r.wd / 2 + 0.9);
        const cuts = [];
        for (const o of roadInfos) {
          if (o === r || o.h === r.h) continue;
          const oSw = (o.kind === 'raya' || o.kind === 'jalan') ? 1.8 : 0.0;
          if (r.h) {
            // Only cut this side's sidewalk if perpendicular road o actually penetrates into swPos!
            const crossesSide = side < 0
              ? (o.minZ < swPos + 0.4 && o.maxZ > swPos - 0.9)
              : (o.maxZ > swPos - 0.4 && o.minZ < swPos + 0.9);
            if (crossesSide && o.x1 >= r.minX - 1 && o.x1 <= r.maxX + 1) {
              cuts.push([o.x1 - o.wd / 2 - oSw, o.x1 + o.wd / 2 + oSw]);
            }
          } else {
            const crossesSide = side < 0
              ? (o.minX < swPos + 0.4 && o.maxX > swPos - 0.9)
              : (o.maxX > swPos - 0.4 && o.minX < swPos + 0.9);
            if (crossesSide && o.z1 >= r.minZ - 1 && o.z1 <= r.maxZ + 1) {
              cuts.push([o.z1 - o.wd / 2 - oSw, o.z1 + o.wd / 2 + oSw]);
            }
          }
        }
        // Cut sidewalk at driveway boxes
        for (const [dx1, dz1, dx2, dz2] of drivewayCuts) {
          if (r.h) {
            if (swPos + 0.9 > dz1 && swPos - 0.9 < dz2) cuts.push([dx1, dx2]);
          } else {
            if (swPos + 0.9 > dx1 && swPos - 0.9 < dx2) cuts.push([dz1, dz2]);
          }
        }
        const segs = cutIntervals(r.h ? r.minX : r.minZ, r.h ? r.maxX : r.maxZ, cuts);
        for (const [s1, s2] of segs) {
          const slen = s2 - s1; if (slen < 0.8) continue;
          const sc = (s1 + s2) / 2;
          const swRep = Math.max(1, Math.round(slen / 2.8));
          const kerbRep = Math.max(1, Math.round(slen / 2.4));
          const topMat = texMat('#ffffff', 'paving', r.h ? swRep : 1, r.h ? 1 : swRep, 0.86, 0.02);
          const kerbMat = texMat('#ffffff', 'kerb', kerbRep, 1, 0.82, 0.04);
          const plainSide = texMat('#cfc8b8', 'paving', 1, 1, 0.88, 0.02);
          // Black-and-white painted kerb ONLY faces the asphalt side (outer grass edge stays natural concrete!)
          const swMats = r.h
            ? [plainSide, plainSide, topMat, topMat, side < 0 ? kerbMat : plainSide, side > 0 ? kerbMat : plainSide]
            : [side < 0 ? kerbMat : plainSide, side > 0 ? kerbMat : plainSide, topMat, topMat, plainSide, plainSide];
          const swMesh = new THREE.Mesh(new THREE.BoxGeometry(r.h ? slen : 1.8, 0.16, r.h ? 1.8 : slen), swMats);
          swMesh.position.set(r.h ? sc : swPos, 0.08, r.h ? swPos : sc);
          swMesh.receiveShadow = true;
          root.add(swMesh);
          addSurface(r.h ? sc : swPos, r.h ? swPos : sc, r.h ? slen : 1.8, r.h ? 1.8 : slen, 0.16);
        }
      }

      // Properly oriented streetlamps along main avenues (raya), only on clear sidewalk segments & never blocking signs
      if (r.kind === 'raya') {
        const side = -1; // north sidewalk of Jl. Raya (arm points +Z south), west sidewalk of Jl. Merdeka (arm points +X east)
        const swEdge = (r.h ? r.z1 : r.x1) + side * (r.wd / 2 + 1.35);
        const lampRot = r.h ? -Math.PI / 2 : 0; // local +X rotated -PI/2 points +Z (over Jl. Raya); 0 points +X (over Jl. Merdeka)
        const startL = (r.h ? r.minX : r.minZ) + 12;
        const endL = (r.h ? r.maxX : r.maxZ) - 10;
        for (let t = startL; t < endL; t += 24) {
          const lx = r.h ? t : swEdge;
          const lz = r.h ? swEdge : t;
          // Skip near intersections, driveways, railway, or right in front of Masjid/Bank/Pos center signs
          const nearCross = crossCuts.some(([c1, c2]) => t > c1 - 4 && t < c2 + 4);
          const nearDrive = drivewayCuts.some(([dx1, dz1, dx2, dz2]) => lx > dx1 - 1.5 && lx < dx2 + 1.5 && lz > dz1 - 1.5 && lz < dz2 + 1.5);
          const nearSign = PLACES.some(p => Math.abs(p.x - lx) < 5 && Math.abs(p.z - lz) < 22 && r.h);
          if (nearCross || nearDrive || nearSign) continue;
          lamp(lx, lz, lampRot);
        }
      }
    }
  }

  // Seamless intersection asphalt pads (eliminates 90-deg directional tire-track seam!) + flush corner sidewalk caps!
  const plainRoadMat = texMat('#ffffff', 'asphaltPlain', 2, 2, 0.76, 0.06);
  const cornerPaveMat = texMat('#ffffff', 'paving', 1, 1, 0.86, 0.02);
  const plainEdgeMat = texMat('#cfc8b8', 'paving', 1, 1, 0.88, 0.02);
  const cornerKerbMat = texMat('#ffffff', 'kerb', 1, 1, 0.82, 0.04);
  for (const hRoad of roadInfos) {
    if (!hRoad.h || (hRoad.kind !== 'raya' && hRoad.kind !== 'jalan')) continue;
    for (const vRoad of roadInfos) {
      if (vRoad.h || (vRoad.kind !== 'raya' && vRoad.kind !== 'jalan')) continue;
      if (vRoad.x1 < hRoad.minX - 0.5 || vRoad.x1 > hRoad.maxX + 0.5) continue;
      if (hRoad.z1 < vRoad.minZ - 0.5 || hRoad.z1 > vRoad.maxZ + 0.5) continue;
      // Seamless plain-asphalt intersection square matching exact road widths (zero overhang past outer L-corner!)
      const padY = Math.max(roadTopY[hRoad.kind] + 0.004, roadTopY[vRoad.kind]) + 0.004;
      const pad = box(vRoad.wd, 0.012, hRoad.wd, plainRoadMat, vRoad.x1, padY, hRoad.z1, root, 0, false);
      pad.castShadow = false;
      // Fill inner corners (both roads continue) AND outer L-corners (neither road continues), skipping T-junction straight backs!
      for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
          const hExtends = sx < 0 ? (hRoad.minX < vRoad.x1 - vRoad.wd / 2 - 0.5) : (hRoad.maxX > vRoad.x1 + vRoad.wd / 2 + 0.5);
          const vExtends = sz < 0 ? (vRoad.minZ < hRoad.z1 - hRoad.wd / 2 - 0.5) : (vRoad.maxZ > hRoad.z1 + hRoad.wd / 2 + 0.5);
          if (hExtends !== vExtends) continue; // T-junction straight back already covered by continuous sidewalk!
          const cx = vRoad.x1 + sx * (vRoad.wd / 2 + 0.9);
          const cz = hRoad.z1 + sz * (hRoad.wd / 2 + 0.9);
          const onRoad = roadInfos.some(o =>
            o.h
              ? (cx > o.minX + 0.1 && cx < o.maxX - 0.1 && Math.abs(cz - o.z1) < o.wd / 2 + 0.1)
              : (cz > o.minZ + 0.1 && cz < o.maxZ - 0.1 && Math.abs(cx - o.x1) < o.wd / 2 + 0.1)
          );
          const inDriveway = drivewayCuts.some(([dx1, dz1, dx2, dz2]) => cx > dx1 && cx < dx2 && cz > dz1 && cz < dz2);
          if (onRoad || inDriveway) continue;
          const isInner = hExtends && vExtends;
          const cMats = isInner
            ? [
                sx < 0 ? cornerKerbMat : plainEdgeMat,
                sx > 0 ? cornerKerbMat : plainEdgeMat,
                cornerPaveMat, cornerPaveMat,
                sz < 0 ? cornerKerbMat : plainEdgeMat,
                sz > 0 ? cornerKerbMat : plainEdgeMat,
              ]
            : [plainEdgeMat, plainEdgeMat, cornerPaveMat, cornerPaveMat, plainEdgeMat, plainEdgeMat];
          const cap = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.16, 1.8), cMats);
          cap.position.set(cx, 0.08, cz); cap.receiveShadow = true; root.add(cap);
          addSurface(cx, cz, 1.8, 1.8, 0.16);
        }
      }
    }
  }

  // Zebra crossings at main central intersection (Jl. Raya x Jl. Merdeka)
  for (let i = -3; i <= 3; i++) {
    box(0.55, 0.012, 2.2, '#f5f2e8', i * 1.1, 0.09, -6.2, root, 0, false);
    box(0.55, 0.012, 2.2, '#f5f2e8', i * 1.1, 0.09, 6.2, root, 0, false);
    box(2.2, 0.012, 0.55, '#f5f2e8', -6.2, 0.09, i * 1.1, root, 0, false);
    box(2.2, 0.012, 0.55, '#f5f2e8', 6.2, 0.09, i * 1.1, root, 0, false);
  }

  // ---------------------------------------------------------------- HYPER-DETAIL ARCHITECTURAL HELPERS
  // Authentic Indonesian concrete ventilation roster block (lubang angin / roster beton)
  const addRoster = (w, x, y, z, ry, par) => {
    const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; par.add(g);
    box(w, 0.28, 0.07, '#dcd6c6', 0, 0, 0, g, 0, false);
    box(w - 0.10, 0.18, 0.08, '#282c34', 0, 0, 0.01, g, 0, false);
    const slots = Math.max(2, Math.floor((w - 0.12) / 0.24));
    for (let i = 1; i < slots; i++) {
      box(0.045, 0.20, 0.09, '#d4cebe', -w / 2 + 0.06 + i * ((w - 0.12) / slots), 0, 0.015, g, 0, false);
    }
  };
  // Indonesian PLN kWh electric meter box + black PVC conduit pipe
  const addPlnBox = (x, y, z, ry, hTop, par) => {
    const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; par.add(g);
    box(0.28, 0.38, 0.14, '#dfe3e8', 0, 0, 0.07, g, 0, false);
    box(0.16, 0.12, 0.03, '#222b36', 0, 0.06, 0.14, g, 0, false); // digital kWh screen
    box(0.14, 0.06, 0.03, '#2d78c8', 0, -0.10, 0.14, g, 0, false); // blue PLN badge
    const pipeH = Math.max(0.4, hTop - y - 0.18);
    cyl(0.018, 0.018, pipeH, '#2c3038', 0, 0.18 + pipeH / 2, 0.04, 5, g, false);
  };
  // Outdoor wall-mounted porch sconce lamp (lights up warmly at dusk!)
  const addPorchLight = (x, y, z, ry, par) => {
    const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; par.add(g);
    box(0.12, 0.16, 0.06, '#343842', 0, 0.04, 0.03, g, 0, false);
    box(0.16, 0.04, 0.16, '#343842', 0, 0.11, 0.09, g, 0, false);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.068, 8, 6), porchBulbMat);
    bulb.position.set(0, 0.01, 0.10);
    g.add(bulb);
    registerPorchBulb(bulb);
  };
  // Recessed framed side/rear window with projecting sill, rain hood (topi-topi), & muntins
  const addFramedWindow = (x, y, z, ry, par, ww = 1.24, wh = 1.08) => {
    const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; par.add(g);
    box(ww + 0.18, wh + 0.18, 0.07, '#ece6d8', 0, 0, 0.02, g, 0, false);
    box(ww + 0.34, 0.09, 0.20, '#d2cbb8', 0, -wh / 2 - 0.10, 0.08, g, 0, false); // sill
    box(ww + 0.38, 0.09, 0.26, '#e2dccb', 0, wh / 2 + 0.11, 0.11, g, 0, false); // rain hood
    const wm = new THREE.Mesh(new THREE.PlaneGeometry(ww, wh), winMat());
    wm.position.set(0, 0, 0.062); g.add(wm);
    box(0.045, wh, 0.035, '#e6e1d3', 0, 0, 0.072, g, 0, false);
    box(ww, 0.045, 0.035, '#e6e1d3', 0, 0.05, 0.072, g, 0, false);
  };
  // Moss/vine overlay disabled (clean moss-free architecture per user preference)
  const addVinePatch = () => {};

  // ---------------------------------------------------------------- GENERIC BUILDING BUILDER
  // p.w is ALWAYS facade width (local X), p.d is ALWAYS depth (local Z); gp.rotation.y = ry rotates the building cleanly.
  const bldg = p => {
    const ry = p.face !== undefined ? p.face : 0;
    const rotated = Math.abs(Math.sin(ry)) > 0.5;
    p._ry = ry;
    p._wx = rotated ? p.d : p.w;
    p._wz = rotated ? p.w : p.d;

    const gp = new THREE.Group(); gp.position.set(p.x, 0, p.z); gp.rotation.y = ry; root.add(gp);
    const h = (p.h || 4) * 1.15, floors = p.floors || 1;
    const fz = p.d / 2 + 0.04;
    const isAged = (p.id === 'bengkel' || p.id === 'pos' || p.id === 'warnet');
    const wallKind = isAged ? 'stuccoAged' : 'stucco';
    // ry = 1 vertically keeps eaves rainwater runoff at the top & creeping green moss naturally at the base!
    const wallMat = texMat(p.color || '#f3e9d2', wallKind, Math.max(1, Math.round(p.w / 6.0)), 1, isAged ? 0.91 : 0.86, 0.02);
    const stonePlinthMat = texMat(isAged ? '#a8a596' : '#bcb7a8', 'stone', Math.max(2, Math.round(p.w / 3.2)), 1, 0.92, 0.02);
    const trimMat = texMat(isAged ? '#dfd8c6' : '#ece7da', 'stucco', 1, 1, 0.86, 0.02);

    // Paved front apron/yard connecting building to nearest street (conblock paving texture!)
    if (p.apronToZ !== undefined) {
      const zMin = Math.min(p.z, p.apronToZ), zMax = Math.max(p.z, p.apronToZ);
      const aLen = zMax - zMin;
      const aCol = p.schoolYard ? '#f4efe0' : '#ece7da';
      box(p.w + 2, 0.05, aLen, texMat(aCol, 'paving', Math.max(2, Math.round(p.w / 3)), Math.max(2, Math.round(aLen / 3)), 0.86), p.x, 0.025, (zMin + zMax) / 2, root, 0, false);
      addSurface(p.x, (zMin + zMax) / 2, p.w + 2, aLen, 0.05);
    } else if (p.apronToX !== undefined) {
      const xMin = Math.min(p.x, p.apronToX), xMax = Math.max(p.x, p.apronToX);
      const aLen = xMax - xMin;
      box(aLen, 0.05, p.w + 1, texMat('#ece7da', 'paving', Math.max(2, Math.round(aLen / 3)), Math.max(2, Math.round(p.w / 3)), 0.86), (xMin + xMax) / 2, 0.025, p.z, root, 0, false);
      addSurface((xMin + xMax) / 2, p.z, aLen, p.w + 1, 0.05);
    }

    // Soft ground contact AO + Textured mossy stone dado plinth + concrete drip cap + weathered main walls!
    addContactAO(0, 0, p.w, p.d, gp, 0.056);
    box(p.w + 0.34, 0.50, p.d + 0.34, stonePlinthMat, 0, 0.25, 0, gp);
    box(p.w + 0.42, 0.09, p.d + 0.42, trimMat, 0, 0.53, 0, gp, 0, false); // projecting water-table cap
    box(p.w, h, p.d, wallMat, 0, h / 2, 0, gp);

    // Sculpted Architectural Corner Pilasters (all 4 corners) + Horizontal Floor Cornices & Eaves Molding!
    for (const [cx, cz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
      const px = cx * (p.w / 2 - 0.04), pz = cz * (p.d / 2 - 0.04);
      box(0.28, h, 0.28, trimMat, px, h / 2, pz, gp, 0, false);
      box(0.36, 0.16, 0.36, trimMat, px, h - 0.12, pz, gp, 0, false); // pilaster capital
      box(0.36, 0.22, 0.36, stonePlinthMat, px, 0.62, pz, gp, 0, false); // pilaster pedestal
    }
    if (floors > 1) {
      for (let fl = 1; fl < floors; fl++) {
        const cy = fl * (h / floors);
        box(p.w + 0.22, 0.16, p.d + 0.22, trimMat, 0, cy, 0, gp, 0, false); // mid-floor belt course
      }
    }
    // Upper eaves cornice molding + front galvanized rainwater gutter (talang air)
    box(p.w + 0.28, 0.16, p.d + 0.28, trimMat, 0, h - 0.08, 0, gp, 0, false);
    box(p.w + 0.36, 0.09, 0.11, glossMat('#7f8994', 0.44, 0.52), 0, h - 0.02, p.d / 2 + 0.18, gp, 0, false);

    // Roof (proper overhanging hip roof or flat roof with parapet & rooftop rim coping)
    if (p.roof === 'gable') {
      hipRoof(p.w, p.d, Math.min(2.8, Math.max(1.8, p.d * 0.24)), p.roofColor || '#b5523b', h, gp, 1.1);
    } else {
      box(p.w + 0.4, 0.48, p.d + 0.4, texMat('#c9c3ae', 'stuccoAged', 2, 1, 0.90), 0, h + 0.24, 0, gp);
      box(p.w + 0.50, 0.08, p.d + 0.50, '#b2aca0', 0, h + 0.50, 0, gp, 0, false); // parapet coping cap
      if (p.stripeColors) {
        p.stripeColors.forEach((sc, idx) => box(p.w + 0.46, 0.14, p.d + 0.46, sc, 0, h + 0.42 - idx * 0.14, 0, gp));
      }
    }

    // Side Wall Recessed Windows + Indonesian Concrete Roster Vents (so buildings look hyper-detailed from all 360°!)
    const sideCount = Math.max(1, Math.min(3, Math.floor((p.d - 2.2) / 3.2)));
    for (const sSide of [-1, 1]) {
      const sry = sSide > 0 ? Math.PI / 2 : -Math.PI / 2;
      const sx = sSide * (p.w / 2);
      for (let fl = 0; fl < floors; fl++) {
        const sy = 1.65 + fl * (h / floors);
        for (let k = 0; k < sideCount; k++) {
          const sz = sideCount === 1 ? 0 : (-p.d * 0.32 + k * ((p.d * 0.64) / (sideCount - 1)));
          // Avoid overlapping AC condenser or Pangkalan Ojek shelter on +X wall
          if (sSide > 0 && p.ojek && fl === 0) continue;
          if (sSide > 0 && Math.abs(sz - 0.6) < 1.1 && Math.abs(sy - (floors > 1 ? 3.5 : 2.3)) < 0.9) continue;
          addFramedWindow(sx, sy, sz, sry, gp, 1.18, 1.02);
          if (fl === 0 && !p.glassFront) addRoster(1.10, sx + sSide * 0.02, sy + 0.96, sz, sry, gp);
        }
      }
    }
    // Subtle aged mossy vine tufts tucked at side/back corners of older buildings!
    if (isAged) {
      addVinePatch(-p.w / 2 + 0.12, 1.15, -p.d / 2 - 0.02, 1.7, 0.9, Math.PI, gp, p.w | 0);
      addVinePatch(p.w / 2 + 0.02, 1.05, -p.d / 2 + 1.1, 1.5, 0.85, Math.PI / 2, gp, (p.d | 0) + 3);
    }

    // Front facade: reflective glass storefront vs windows & wooden door
    if (p.glassFront) {
      const gw = p.w * 0.84, gh = h * 0.56;
      box(gw + 0.24, gh + 0.2, 0.12, glossMat('#363e4d', 0.35, 0.5), 0, gh / 2 + 0.25, p.d / 2 + 0.02, gp);
      const glMat = mats ? mats.glass('#98d4ff', '#fff2c4') : new THREE.MeshToonMaterial({ color: '#9fd4ff', gradientMap: grad, emissive: new THREE.Color('#fff2c4'), emissiveIntensity: 0 });
      windowsMats.push(glMat);
      const gl = new THREE.Mesh(new THREE.PlaneGeometry(gw, gh), glMat);
      gl.position.set(0, gh / 2 + 0.25, p.d / 2 + 0.09); gp.add(gl);
      const cols = Math.max(4, Math.floor(gw / 2.2));
      for (let i = 1; i < cols; i++) {
        box(0.08, gh, 0.1, glossMat('#363e4d', 0.35, 0.5), -gw / 2 + i * (gw / cols), gh / 2 + 0.25, p.d / 2 + 0.08, gp);
      }
      box(2.4, 2.35, 0.14, glossMat('#242b38', 0.35, 0.5), 0, 1.35, p.d / 2 + 0.08, gp);
      box(2.1, 2.15, 0.16, mats ? mats.glass('#bfe8ff') : '#bfe6ff', 0, 1.3, p.d / 2 + 0.09, gp);
      box(0.07, 2.15, 0.18, '#242b38', 0, 1.3, p.d / 2 + 0.1, gp);
      box(p.w * 0.88, 0.22, 1.5, glossMat(p.awningColor || '#d8453a', 0.42, 0.15), 0, gh + 0.45, p.d / 2 + 0.75, gp);
    } else {
      for (let fl = 0; fl < floors; fl++) {
        const y = 1.45 + fl * (h / floors);
        const n = Math.max(2, Math.floor(p.w / 3.0));
        for (let i = 0; i < n; i++) {
          const wx = -p.w / 2 + (i + 0.5) * (p.w / n);
          if (fl === 0 && Math.abs(wx) < 1.3) continue;
          if (p.atm && fl === 0 && wx > p.w / 2 - 2.4) continue;
          // Recessed Indonesian window: outer frame + concrete sill + rain hood (topi-topi) + muntin crossbars!
          box(1.36, 1.22, 0.08, '#f4f0e4', wx, y + 0.2, p.d / 2 + 0.02, gp);
          box(1.52, 0.10, 0.22, '#dcd6c6', wx, y - 0.40, p.d / 2 + 0.09, gp); // projecting sill
          box(1.56, 0.10, 0.28, '#e8e2d2', wx, y + 0.84, p.d / 2 + 0.12, gp); // concrete rain hood
          const wm = new THREE.Mesh(new THREE.PlaneGeometry(1.12, 0.98), winMat());
          wm.position.set(wx, y + 0.2, p.d / 2 + 0.068); gp.add(wm);
          box(0.05, 0.98, 0.04, '#e6e1d3', wx, y + 0.2, p.d / 2 + 0.08, gp); // vertical mullion
          box(1.12, 0.05, 0.04, '#e6e1d3', wx, y + 0.24, p.d / 2 + 0.08, gp); // horizontal muntin
        }
      }
      // Detailed panelled Indonesian front door + bovenlicht ventilation transom + brass knob!
      box(1.66, 2.55, 0.12, texMat('#4a321c', 'wood', 1, 2), 0, 1.32, p.d / 2 + 0.02, gp);
      box(1.36, 2.08, 0.14, texMat('#7a5430', 'wood', 1, 2, 0.74), 0, 1.12, p.d / 2 + 0.05, gp);
      box(0.52, 0.72, 0.16, texMat('#664426', 'wood', 1, 1, 0.78), -0.32, 1.54, p.d / 2 + 0.06, gp);
      box(0.52, 0.72, 0.16, texMat('#664426', 'wood', 1, 1, 0.78), 0.32, 1.54, p.d / 2 + 0.06, gp);
      box(1.24, 0.26, 0.14, '#2b303a', 0, 2.38, p.d / 2 + 0.05, gp); // bovenlicht transom
      for (const vx of [-0.36, 0, 0.36]) box(0.05, 0.26, 0.16, '#4a321c', vx, 2.38, p.d / 2 + 0.06, gp);
      sph(0.05, glossMat('#e6be58', 0.2, 0.85), 0.48, 1.08, p.d / 2 + 0.14, gp); // brass doorknob
      box(2.2, 0.2, 0.85, texMat('#e4ded0', 'paving', 2, 1), 0, 0.1, p.d / 2 + 0.42, gp);
      addLocalSurface(p.x, p.z, ry, 0, p.d / 2 + 0.42, 2.2, 0.85, 0.20);
      if (p.awningColor) box(p.w * 0.8, 0.18, 1.2, glossMat(p.awningColor, 0.45, 0.15), 0, 2.7, p.d / 2 + 0.6, gp);
    }

    // Authentic Indonesian building exterior utilities: PVC downspout + clamp collars, PLN kWh meter, porch lamp, AC + copper pipe, Yagi TV antenna, & rooftop Toren Air!
    cyl(0.052, 0.052, h, '#868f9a', p.w / 2 - 0.14, h / 2, p.d / 2 + 0.07, 6, gp);
    for (let cy = 1.1; cy < h - 0.5; cy += 1.65) {
      cyl(0.068, 0.068, 0.07, '#4c525c', p.w / 2 - 0.14, cy, p.d / 2 + 0.07, 6, gp, false); // pipe clamps
    }
    if (!p.glassFront) {
      addPlnBox(-p.w / 2 + 0.62, 1.55, p.d / 2, 0, h - 0.12, gp);
      addPorchLight(1.18, 2.28, p.d / 2 + 0.02, 0, gp);
      addPorchLight(-1.18, 2.28, p.d / 2 + 0.02, 0, gp);
      if (floors === 1 && p.w >= 7) {
        addRoster(1.35, -p.w / 2 + 1.55, h - 0.85, p.d / 2 + 0.02, 0, gp);
        addRoster(1.35, p.w / 2 - 1.55, h - 0.85, p.d / 2 + 0.02, 0, gp);
      }
    } else {
      addPlnBox(-p.w / 2 - 0.02, 1.55, p.d / 2 - 0.72, -Math.PI / 2, h - 0.12, gp);
      addPorchLight(-1.55, 2.55, p.d / 2 + 0.08, 0, gp);
      addPorchLight(1.55, 2.55, p.d / 2 + 0.08, 0, gp);
    }
    if (p.glassFront || p.kosDetail || p.id === 'warnet' || p.id === 'puskesmas' || p.id === 'kelurahan' || p.id === 'bank') {
      const acX = p.w / 2 + 0.22;
      const acY = floors > 1 ? 3.5 : 2.3;
      box(0.42, 0.56, 0.78, '#e8e6de', acX, acY, 0.6, gp); // AC outdoor condenser box
      box(0.46, 0.05, 0.06, '#505662', acX - 0.02, acY - 0.30, 0.32, gp, 0, false); // steel wall L-brackets
      box(0.46, 0.05, 0.06, '#505662', acX - 0.02, acY - 0.30, 0.88, gp, 0, false);
      cyl(0.20, 0.20, 0.04, '#2a2e36', acX + 0.21, acY, 0.68, 10, gp).rotation.z = Math.PI / 2;
      cyl(0.022, 0.022, 1.15, '#c4b8a6', acX - 0.14, acY - 0.62, 0.98, 5, gp, false); // insulated copper drain pipe
    }
    if (p.roof === 'gable' && (p.kosDetail || p.wartegDetail || p.id === 'kelurahan' || p.id === 'pos' || p.id === 'sekolah')) {
      const ax = p.w * 0.24, az = -p.d * 0.18, ay = h + 1.45;
      cyl(0.024, 0.032, 2.8, '#8a929e', ax, ay + 1.0, az, 5, gp, false);
      box(1.15, 0.032, 0.032, '#c0c8d4', ax, ay + 2.25, az, gp, 0, false);
      for (const ez of [-0.36, -0.12, 0.12, 0.36]) box(0.03, 0.03, 0.82, '#c0c8d4', ax + ez * 0.9, ay + 2.25, az, gp, 0, false);
    }
    if (p.roof !== 'gable' || p.kosDetail) {
      // Iconic Indonesian orange/blue rooftop water tank (Toren Air) on steel stand!
      const tx = -p.w / 2 + 1.5, tz = -p.d / 2 + 1.5;
      const ty = p.roof === 'gable' ? h + 0.15 : h + 0.52;
      if (p.roof !== 'gable') {
        for (const [lx, lz] of [[-0.4, -0.4], [0.4, -0.4], [-0.4, 0.4], [0.4, 0.4]]) {
          cyl(0.035, 0.035, 0.65, '#4b505a', tx + lx, ty + 0.32, tz + lz, 5, gp);
        }
        cyl(0.58, 0.62, 1.15, glossMat(p.id === 'bank' || p.id === 'apotek' ? '#2c78c8' : '#e67824', 0.32, 0.14), tx, ty + 1.22, tz, 12, gp);
        cyl(0.24, 0.48, 0.22, glossMat(p.id === 'bank' || p.id === 'apotek' ? '#205ca0' : '#cc6216', 0.32, 0.14), tx, ty + 1.88, tz, 10, gp);
      }
    }

    // Porch pillars (Kelurahan, Puskesmas, Sekolah) — solid colliders!
    if (p.porch) {
      box(p.w * 0.55, 0.22, 2.0, p.roofColor || '#b5523b', 0, 3.15, p.d / 2 + 1.0, gp);
      for (const sx of [-1, 1]) {
        cyl(0.16, 0.18, 3.1, '#f3efe4', sx * (p.w * 0.24), 1.55, p.d / 2 + 1.8, 8, gp);
        addLocalCol(p.x, p.z, ry, sx * (p.w * 0.24), p.d / 2 + 1.8, 0.40, 0.40, 99);
      }
    }

    // Main building signboard
    if (p.sign) {
      const sw = Math.min(p.w * 0.86, 11);
      const sy = p.glassFront ? h - 0.58 : (floors > 1 ? h - 0.55 : h - 0.52);
      sign(p.sign, p.signColor || '#7a3f2b', '#ffffff', sw, 0.88, 0, sy, fz + 0.06, 0, gp);
    }

    // Special architectural details per building
    if (p.cross) {
      const cc = p.crossColor || '#d8453a';
      const cx = -p.w / 2 + 1.15;
      box(0.28, 0.95, 0.08, cc, cx, h - 0.55, fz + 0.05, gp);
      box(0.95, 0.28, 0.08, cc, cx, h - 0.55, fz + 0.05, gp);
    }
    if (p.atm) {
      // ATM 24 Jam kiosk on the front-right terrace (solid collider!)
      box(1.5, 2.3, 0.8, '#2f4fa8', p.w / 2 - 1.3, 1.15, p.d / 2 + 0.4, gp);
      box(0.8, 0.65, 0.06, '#7be0ff', p.w / 2 - 1.3, 1.45, p.d / 2 + 0.82, gp);
      sign('ATM', '#ffd23f', '#1c2b5a', 1.3, 0.36, p.w / 2 - 1.3, 2.05, p.d / 2 + 0.82, 0, gp);
      addLocalCol(p.x, p.z, ry, p.w / 2 - 1.3, p.d / 2 + 0.4, 1.5, 0.85, 99);
    }
    if (p.mailbox) {
      // Iconic orange Kantor Pos mailbox outside the door (solid!)
      cyl(0.12, 0.14, 0.9, '#c0392b', -2.4, 0.45, p.d / 2 + 1.1, 8, gp);
      box(0.55, 0.75, 0.45, '#ff7f11', -2.4, 1.15, p.d / 2 + 1.1, gp);
      addLocalCol(p.x, p.z, ry, -2.4, p.d / 2 + 1.1, 0.58, 0.48, 99);
    }
    if (p.kosDetail) {
      // 2nd floor balcony walkway + structural columns + iron balusters + hanging laundry towels + legendary ember!
      box(p.w * 0.92, 0.18, 1.3, '#d9c6b0', 0, 3.35, p.d / 2 + 0.65, gp);
      box(p.w * 0.92, 0.08, 0.08, '#464b56', 0, 4.25, p.d / 2 + 1.25, gp);
      for (const cx of [-p.w * 0.44, -p.w * 0.16, p.w * 0.16, p.w * 0.44]) {
        box(0.22, 3.35, 0.22, '#e6dcc8', cx, 1.68, p.d / 2 + 1.18, gp); // balcony support pillars!
        addLocalCol(p.x, p.z, ry, cx, p.d / 2 + 1.18, 0.28, 0.28, 99);
      }
      for (let bx = -p.w * 0.44; bx <= p.w * 0.45; bx += 0.7) {
        cyl(0.03, 0.03, 0.9, '#464b56', bx, 3.8, p.d / 2 + 1.25, 6, gp);
      }
      // Hanging colorful anak-kos towels draped over 2nd-floor balcony rail!
      box(0.65, 0.62, 0.07, '#e85a4f', -3.6, 3.92, p.d / 2 + 1.30, gp);
      box(0.58, 0.56, 0.07, '#4ea8de', 3.4, 3.95, p.d / 2 + 1.30, gp);
      box(0.52, 0.50, 0.07, '#f4d35e', 4.1, 3.98, p.d / 2 + 1.30, gp);
      // Small blue plastic bucket ("ember legendaris") perched above the front door + potted porch plants!
      cyl(0.22, 0.17, 0.35, glossMat('#2d8bd8', 0.25, 0.12), 0, 2.65, p.d / 2 + 0.32, 10, gp);
      for (const sx of [-1.45, 1.45]) {
        cyl(0.22, 0.16, 0.36, '#b85d38', sx, 0.18, p.d / 2 + 0.65, 8, gp);
        const pl = new THREE.Mesh(leafCrownGeo, texMat('#4a8e36', 'foliage', 1, 1, 0.88));
        pl.scale.set(0.32, 0.36, 0.32); pl.position.set(sx, 0.54, p.d / 2 + 0.65); gp.add(pl);
        addLocalCol(p.x, p.z, ry, sx, p.d / 2 + 0.65, 0.45, 0.45, 0.8);
      }
    }
    if (p.wartegDetail) {
      // Etalase kaca penuh lauk + toples kerupuk in front window
      box(2.4, 1.1, 0.55, '#bfe6f5', 1.9, 1.15, p.d / 2 + 0.28, gp);
      box(2.5, 0.1, 0.6, '#d8453a', 1.9, 1.72, p.d / 2 + 0.28, gp);
      cyl(0.18, 0.18, 0.4, '#f4e6b0', 2.6, 1.95, p.d / 2 + 0.28, 10, gp); // toples kerupuk!
      box(p.w * 0.9, 0.14, 1.4, '#2f8f5b', 0, 2.55, p.d / 2 + 0.7, gp);
      addLocalCol(p.x, p.z, ry, 1.9, p.d / 2 + 0.28, 2.4, 0.62, 99);
    }
    if (p.ojek) {
      // Pangkalan Ojek shelter + bench + stacked tires on the right (+X) side
      const ox = p.w / 2 + 2.6;
      box(3.4, 0.45, 0.65, '#7a5232', ox, 0.45, 0.8, gp);
      for (const sx of [-1.4, 1.4]) cyl(0.07, 0.07, 2.5, '#5b5f6b', ox + sx, 1.25, 0.5, 6, gp);
      box(3.8, 0.12, 1.8, '#2f8f5b', ox, 2.55, 0.8, gp);
      sign('PANGKALAN OJEK', '#2f8f5b', '#ffffff', 3.4, 0.46, ox, 2.85, 1.72, 0, gp);
      // Stacked tires outside bengkel
      for (let t = 0; t < 3; t++) cyl(0.32, 0.32, 0.2, '#22202a', -p.w / 2 + 1.1, 0.12 + t * 0.2, p.d / 2 + 0.65, 12, gp);
      addLocalCol(p.x, p.z, ry, -p.w / 2 + 1.1, p.d / 2 + 0.65, 0.72, 0.72, 0.85);
      addCol(p.x + Math.cos(ry) * ox, p.z - Math.sin(ry) * ox, 3.6, 1.8);
    }
    if (p.flag) {
      // Flagpole + concrete pedestal (solid shaft collider + walkable plinth step so you never clip through!)
      const fxPole = p.schoolYard ? 8.2 : 5.6;
      const fzPole = p.schoolYard ? p.d / 2 + 5.5 : p.d / 2 + 7.5;
      cyl(0.06, 0.08, 7.5, '#d0d4dc', fxPole, 3.75, fzPole, 8, gp);
      box(1.1, 0.28, 1.1, '#f3efe4', fxPole, 0.14, fzPole, gp);
      box(1.4, 0.42, 0.03, '#d8453a', fxPole + 0.72, 7.1, fzPole, gp);
      box(1.4, 0.42, 0.03, '#ffffff', fxPole + 0.72, 6.68, fzPole, gp);
      addLocalCol(p.x, p.z, ry, fxPole, fzPole, 1.08, 1.08, 99);
    }
    if (p.schoolYard) {
      // Low front school fence strictly BEHIND Jl. Sekolah north sidewalk (z = 64.6 vs sidewalk 65.2..67.0)!
      const fzWall = p.d / 2 + 9.6;
      for (const s of [-1, 1]) {
        box(10.5, 1.1, 0.25, '#f3efe4', s * 8.5, 0.55, fzWall, gp);
        box(10.5, 0.18, 0.32, '#c0392b', s * 8.5, 1.15, fzWall, gp);
        box(0.65, 2.4, 0.65, '#c0392b', s * 3.1, 1.2, fzWall, gp);
        addCol(p.x + s * 8.5, p.z + fzWall, 10.6, 0.45);
        addCol(p.x + s * 3.1, p.z + fzWall, 0.72, 0.72, 99);
      }
      // Gerobak cilok parked neatly on the wide north sidewalk right outside the school gate (solid cart!)
      const cz = fzWall + 1.15;
      box(1.2, 0.85, 0.7, '#2d8bd8', -5.4, 0.85, cz, gp);
      box(1.32, 0.08, 0.82, '#ffd23f', -5.4, 1.95, cz, gp);
      for (const [px, pz] of [[-0.54, -0.3], [0.54, -0.3], [-0.54, 0.3], [0.54, 0.3]]) {
        cyl(0.025, 0.025, 0.72, '#5b5f6b', -5.4 + px, 1.6, cz + pz, 6, gp);
      }
      for (const wx of [-0.45, 0.45]) {
        const wh = cyl(0.24, 0.24, 0.08, '#22202a', -5.4 + wx, 0.24, cz + 0.35, 10, gp); wh.rotation.x = Math.PI / 2;
      }
      sign('CILOK', '#ffd23f', '#c0392b', 1.0, 0.32, -5.4, 0.95, cz + 0.37, 0, gp);
      addLocalCol(p.x, p.z, ry, -5.4, cz, 1.32, 0.82, 99);
    }

    // Reserve full footprint (including yard/apron) + collider
    addCol(p.x, p.z, p._wx, p._wz);
    const rx1 = p.x - p._wx / 2 - 2, rx2 = p.x + p._wx / 2 + 2;
    const rz1 = p.z - p._wz / 2 - 2, rz2 = p.z + p._wz / 2 + 2;
    reserve(
      p.apronToX !== undefined ? Math.min(rx1, p.apronToX) : rx1,
      p.apronToZ !== undefined ? Math.min(rz1, p.apronToZ) : rz1,
      p.apronToX !== undefined ? Math.max(rx2, p.apronToX) : rx2,
      p.apronToZ !== undefined ? Math.max(rz2, p.apronToZ) : rz2
    );

    // Explicit teleport viewpoint right in front of building entrance
    const viewDist = p.schoolYard ? p.d / 2 + 18.2 : (p.id === 'kelurahan' ? p.d / 2 + 13.5 : (p.id === 'kos' ? p.d / 2 + 7.2 : (p.id === 'warteg' ? p.d / 2 + 6.5 : (p.id === 'warnet' ? p.d / 2 + 6.2 : p.d / 2 + 8.5))));
    p._view = {
      x: p.x + Math.sin(ry) * viewDist,
      z: p.z + Math.cos(ry) * viewDist,
      lookX: p.x,
      lookZ: p.z,
    };
  };

  // ---------------------------------------------------------------- SPECIAL LANDMARKS
  const special = {
      // Classic iconic Warnet & Rental PS 2-story neon gaming corner (faithful to desain objek/warnet.jpg!)
    warnet(p) {
      const ry = p.face !== undefined ? p.face : Math.PI;
      p._ry = ry; p._wx = p.w; p._wz = p.d;
      const gp = new THREE.Group(); gp.position.set(p.x, 0, p.z); gp.rotation.y = ry; root.add(gp);

      // Paved dark-slate corner plaza & curb connecting cleanly to Gang Kenanga (z = 42.0 -> localZ = +8.0!)
      const plazaMat = texMat('#5a5e6b', 'paving', 6, 5, 0.86);
      box(14.2, 0.07, 12.2, plazaMat, 0, 0.035, 1.9, gp, 0, false);
      addLocalSurface(p.x, p.z, ry, 0, 1.9, 14.2, 12.2, 0.07);
      addContactAO(0, 0, p.w, p.d, gp, 0.076);

      // Weathered matte charcoal stucco + clean dark stone plinth + sleek architectural metal trim
      const darkWall = texMat('#2d2e3d', 'stucco', 2, 1, 0.88, 0.05);
      const darkTrim = glossMat('#1c1e29', 0.45, 0.28);
      const darkStone = texMat('#585a60', 'stone', 3, 1, 0.94, 0.02);
      const steelMat = glossMat('#3c4152', 0.36, 0.55);
      // Match normal house windows: dark reflective glass in daytime, glowing warmly ONLY at night!
      const warmWinMat = winMat();
      const purpleWinMat = mats ? mats.glass('#282548', '#8068ff') : winMat();
      if (mats) windowsMats.push(purpleWinMat);
      // Neon balcony rail & neon accents stay clean unlit metal/glass during daytime and blaze vibrantly at dusk/night!
      const warmRailMat = new THREE.MeshStandardMaterial({
        color: '#d8dce4', emissive: new THREE.Color('#ffe0a6'), emissiveIntensity: 0, roughness: 0.32, metalness: 0.45,
      });
      neonMats.push({ mat: warmRailMat, dayI: 0, nightI: 1.65 });
      const cyanGlowMat = makeNeonMat('#3cf2ff', 0.0, 1.80);
      const pinkGlowMat = makeNeonMat('#ff4fa8', 0.0, 1.85);
      const greenGlowMat = makeNeonMat('#6dff4e', 0.0, 1.80);

      // ---------------- 1. LEFT WING: 2-Story Studio/Warnet Main Wing (localX: -5.65 .. -0.35)
      // Mossy stone base plinth + ground-floor dark body
      box(5.55, 0.36, 7.65, darkStone, -3.0, 0.18, -0.1, gp);
      box(5.35, 3.12, 7.40, darkWall, -3.0, 1.56, -0.1, gp);
      // Recessed glowing warm-amber entrance doorway + 2 flanking tall 3x4 multi-pane warm windows
      box(1.52, 2.48, 0.14, darkTrim, -3.0, 1.28, 3.58, gp, 0, false);
      const doorGlow = new THREE.Mesh(new THREE.PlaneGeometry(1.32, 2.34), warmWinMat);
      doorGlow.position.set(-3.0, 1.24, 3.66); gp.add(doorGlow);
      box(0.05, 2.34, 0.04, darkTrim, -3.0, 1.24, 3.67, gp, 0, false);
      for (const wx of [-4.62, -1.38]) {
        box(1.36, 2.10, 0.12, darkTrim, wx, 1.38, 3.58, gp, 0, false);
        const wPane = new THREE.Mesh(new THREE.PlaneGeometry(1.20, 1.92), warmWinMat);
        wPane.position.set(wx, 1.38, 3.65); gp.add(wPane);
        for (const mx of [-0.30, 0.30]) box(0.045, 1.92, 0.04, darkTrim, wx + mx, 1.38, 3.66, gp, 0, false);
        for (const my of [-0.46, 0, 0.46]) box(1.20, 0.045, 0.04, darkTrim, wx, 1.38 + my, 3.66, gp, 0, false);
      }
      // Projecting black fascia lintel with spaced pink-white glowing neon lettering "W A R N E T"
      box(5.52, 0.56, 0.30, darkTrim, -3.0, 2.88, 3.68, gp);
      const studioTex = makeNeonSignTex((ctx, W, H) => {
        ctx.fillStyle = '#151622'; ctx.fillRect(0, 0, W, H);
        ctx.shadowColor = '#ff5ca8'; ctx.shadowBlur = 18;
        ctx.fillStyle = '#ffd6ea'; ctx.font = 'bold 68px Segoe UI'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('W  A  R  N  E  T', W / 2, H / 2 + 4);
      }, 640, 128);
      const studioSign = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 0.48), makeNeonMat('#ff82bd', 0.0, 1.65, studioTex));
      studioSign.position.set(-3.0, 2.88, 3.84); gp.add(studioSign);

      // 2nd Floor Walkable Rooftop Balcony Terrace (y = 3.14m, localZ: +0.65 .. +3.65)
      box(5.45, 0.12, 3.15, texMat('#464858', 'paving', 2, 2, 0.88), -3.0, 3.14, 2.12, gp, 0, false);
      addLocalSurface(p.x, p.z, ry, -3.0, 2.12, 5.45, 3.15, 3.20);
      // Signature glowing horizontal wrap-around neon slatted balcony railing (5 stacked luminous rails!)
      for (let r = 0; r < 5; r++) {
        const ryRail = 3.36 + r * 0.18;
        box(5.36, 0.045, 0.045, warmRailMat, -3.0, ryRail, 3.66, gp, 0, false); // front glowing rail
        box(0.045, 0.045, 2.98, warmRailMat, -5.66, ryRail, 2.18, gp, 0, false); // left glowing rail
        box(0.045, 0.045, 0.95, warmRailMat, -0.34, ryRail, 3.20, gp, 0, false); // right return rail
      }
      for (const px of [-5.66, -4.3, -2.95, -1.6, -0.34]) {
        cyl(0.032, 0.032, 1.05, darkTrim, px, 3.68, 3.66, 6, gp, false);
      }
      for (const pz of [2.45, 1.25]) {
        cyl(0.032, 0.032, 1.05, darkTrim, -5.66, 3.68, pz, 6, gp, false);
      }
      // Recessed Upper-Left Lounge (y = 3.12 .. 6.15m, localZ: -3.80 .. +0.68)
      box(5.35, 3.05, 4.48, darkWall, -3.0, 4.64, -1.56, gp);
      // Raised dark rooftop parapet & AC/ventilation hatch boxes on upper-left roof
      for (const [rx, rz, rw, rd] of [[-3.0, -3.72, 5.42, 0.18], [-3.0, 0.62, 5.42, 0.18], [-5.62, -1.56, 0.18, 4.48], [-0.38, -1.56, 0.18, 4.48]]) {
        box(rw, 0.28, rd, darkTrim, rx, 6.28, rz, gp, 0, false);
      }
      box(0.95, 0.30, 0.72, steelMat, -1.6, 6.30, -2.8, gp, 0, false);
      box(0.82, 0.24, 0.62, steelMat, -4.2, 6.27, -2.1, gp, 0, false);
      // Wide 4-pane warm-glowing upper lounge window + balcony split AC unit
      box(3.85, 1.88, 0.12, darkTrim, -2.65, 4.68, 0.68, gp, 0, false);
      const upWin = new THREE.Mesh(new THREE.PlaneGeometry(3.68, 1.72), warmWinMat);
      upWin.position.set(-2.65, 4.68, 0.75); gp.add(upWin);
      for (const mx of [-0.92, 0, 0.92]) box(0.05, 1.72, 0.04, darkTrim, -2.65 + mx, 4.68, 0.76, gp, 0, false);
      box(3.68, 0.05, 0.04, darkTrim, -2.65, 4.78, 0.76, gp, 0, false);
      box(0.72, 0.56, 0.42, '#5a5c6c', -5.05, 3.68, 0.92, gp, 0, false); // balcony AC condenser
      cyl(0.18, 0.18, 0.04, '#1b1d26', -5.05, 3.68, 1.14, 10, gp, false).rotation.x = Math.PI / 2;
      // Upper-left projecting black neon signbox ("CYBER") visible from both sides!
      box(0.28, 1.38, 1.48, darkTrim, -5.78, 5.05, 1.15, gp);
      const cyberTex = makeNeonSignTex((ctx, W, H) => {
        ctx.fillStyle = '#12131c'; ctx.fillRect(0, 0, W, H);
        ctx.strokeStyle = '#383b4e'; ctx.lineWidth = 6; ctx.strokeRect(8, 8, W - 16, H - 16);
        ctx.shadowColor = '#ffffff'; ctx.shadowBlur = 14;
        ctx.fillStyle = '#ffffff'; ctx.font = 'bold 74px Segoe UI'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('CYBER', W / 2, H / 2 + 4);
      }, 320, 280);
      const cyberMat = makeNeonMat('#ffffff', 0.0, 1.45, cyberTex);
      const cSignL = new THREE.Mesh(new THREE.PlaneGeometry(1.36, 1.24), cyberMat);
      cSignL.rotation.y = -Math.PI / 2; cSignL.position.set(-5.93, 5.05, 1.15); gp.add(cSignL);
      const cSignR = new THREE.Mesh(new THREE.PlaneGeometry(1.36, 1.24), cyberMat);
      cSignR.rotation.y = Math.PI / 2; cSignR.position.set(-5.63, 5.05, 1.15); gp.add(cSignR);

      // Exterior Side Staircase climbing flush from ground up onto a WIDE spacious 2nd-floor balcony landing!
      const stSteps = 10;
      for (let i = 0; i < stSteps; i++) {
        const sy = 0.31 * (i + 1);
        const sz = 3.68 - i * 0.22; // ends cleanly at sz = 1.70, leaving wide 1.4m spacious landing behind!
        box(0.96, sy, 0.26, '#272a36', 0.14, sy / 2, sz, gp, 0, false);
        box(0.98, 0.08, 0.28, steelMat, 0.14, sy - 0.04, sz, gp, 0, false);
        addLocalSurface(p.x, p.z, ry, 0.14, sz, 1.02, 0.32, sy);
      }
      // Generous wide top landing pad (localZ = +0.55 .. +1.85) connecting effortlessly onto the 2nd-floor balcony!
      box(1.38, 3.14, 1.30, '#272a36', 0.10, 1.57, 1.15, gp, 0, false);
      box(1.42, 0.12, 1.34, texMat('#464858', 'paving', 1, 1, 0.88), 0.10, 3.14, 1.15, gp, 0, false);
      addLocalSurface(p.x, p.z, ry, 0.10, 1.15, 1.50, 1.40, 3.20);
      // Diagonal stair stringer & metal handrail
      const railBeam = box(0.06, 0.08, 3.8, darkTrim, 0.62, 2.15, 2.65, gp, 0, false);
      railBeam.rotation.x = 0.90;

      // ---------------- 2. CENTER MECHANICAL NICHE: Solid gap-free core set back cleanly to leave generous balcony passage!
      box(2.75, 6.22, 4.40, texMat('#252634', 'stucco', 1, 1, 0.90), 0.75, 3.11, -1.75, gp);
      // Side wall seal backing behind the stair landing so zero sky slit is ever visible!
      box(0.65, 6.22, 1.25, '#252634', -0.42, 3.11, -0.35, gp, 0, false);
      // Glowing Cyan Neon "04" panel
      const numTex = makeNeonSignTex((ctx, W, H) => {
        ctx.fillStyle = '#181a28'; ctx.fillRect(0, 0, W, H);
        ctx.shadowColor = '#3cf2ff'; ctx.shadowBlur = 22;
        ctx.fillStyle = '#a8fbff'; ctx.font = 'bold 110px Segoe UI'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('04', W / 2, H / 2 + 4);
      }, 220, 180);
      const numSign = new THREE.Mesh(new THREE.PlaneGeometry(0.92, 0.78), makeNeonMat('#52f4ff', 0.0, 1.85, numTex));
      numSign.position.set(0.98, 4.68, 0.50); gp.add(numSign);

      // 3 Stacked AC Outdoor Units mounted vertically on the Right Tower's inner cheek wall!
      for (let a = 0; a < 3; a++) {
        const ay = 2.65 + a * 0.86;
        box(0.46, 0.64, 0.84, '#444656', 1.62, ay, 1.95, gp, 0, false);
        cyl(0.22, 0.22, 0.04, '#1b1d26', 1.38, ay, 1.98, 10, gp, false).rotation.z = Math.PI / 2;
        box(0.48, 0.04, 0.06, darkTrim, 1.62, ay - 0.34, 1.65, gp, 0, false);
      }

      // ICONIC GLOWING NEON ARCADE MACHINE standing right at ground level (lime-green neon silhouette!)
      const arc = new THREE.Group(); arc.position.set(1.38, 0.07, 2.62); arc.rotation.y = -0.35; gp.add(arc);
      box(0.86, 1.82, 0.76, '#1a2033', 0, 0.91, 0, arc); // cabinet body
      box(0.88, 0.14, 0.42, '#222840', 0, 0.98, 0.36, arc); // joystick control shelf
      // Glowing arcade CRT screen + colorful retro pixel display
      const arcTex = makeNeonSignTex((ctx, W, H) => {
        ctx.fillStyle = '#0c1224'; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = '#3cf2ff'; ctx.fillRect(24, 24, W - 48, 28);
        ctx.fillStyle = '#ff4fa8'; ctx.fillRect(36, 72, 90, 48);
        ctx.fillStyle = '#6dff4e'; ctx.fillRect(142, 72, 102, 48);
        ctx.fillStyle = '#ffd23f'; ctx.font = 'bold 34px monospace'; ctx.textAlign = 'center';
        ctx.fillText('INSERT COIN', W / 2, H - 30);
      }, 280, 220);
      const arcScr = new THREE.Mesh(new THREE.PlaneGeometry(0.68, 0.56), makeNeonMat('#ffffff', 0.0, 1.55, arcTex));
      arcScr.position.set(0, 1.34, 0.39); arcScr.rotation.x = -0.18; arc.add(arcScr);
      // Neon lime-green edge trim outlining the arcade cabinet (signature warnet.jpg touch!)
      for (const sx of [-0.44, 0.44]) {
        box(0.04, 1.84, 0.04, greenGlowMat, sx, 0.92, 0.38, arc, 0, false);
        box(0.04, 0.04, 0.78, greenGlowMat, sx, 1.82, 0, arc, 0, false);
        box(0.04, 0.04, 0.78, greenGlowMat, sx, 0.04, 0, arc, 0, false);
      }
      box(0.90, 0.04, 0.04, greenGlowMat, 0, 1.82, 0.38, arc, 0, false);
      box(0.90, 0.04, 0.04, greenGlowMat, 0, 0.98, 0.56, arc, 0, false);
      sph(0.045, '#ff4058', -0.18, 1.12, 0.44, arc); // joystick ball
      sph(0.032, '#3cf2ff', 0.14, 1.08, 0.45, arc);  // arcade button
      addLocalCol(p.x, p.z, ry, 1.38, 2.62, 0.96, 0.92, 1.9);

      // ---------------- 3. RIGHT WING: Taller 2-Story Neon Gaming Tower (localX: +1.85 .. +5.80)
      box(4.20, 0.38, 7.20, darkStone, 3.82, 0.19, -0.2, gp);
      box(3.96, 6.95, 6.95, darkWall, 3.82, 3.475, -0.2, gp);
      // Raised rooftop parapet on right tower
      for (const [rx, rz, rw, rd] of [[3.82, -3.60, 4.04, 0.18], [3.82, 3.22, 4.04, 0.18], [1.90, -0.20, 0.18, 6.95], [5.74, -0.20, 0.18, 6.95]]) {
        box(rw, 0.30, rd, darkTrim, rx, 7.10, rz, gp, 0, false);
      }
      // Ground floor recessed violet/cyan gaming window + slanted dark awning + glowing cyan script neon sign!
      box(2.75, 1.85, 0.14, darkTrim, 3.82, 1.48, 3.26, gp, 0, false);
      const rLowWin = new THREE.Mesh(new THREE.PlaneGeometry(2.55, 1.65), purpleWinMat);
      rLowWin.position.set(3.82, 1.48, 3.34); gp.add(rLowWin);
      const awning = box(3.65, 0.14, 1.55, glossMat('#222638', 0.55, 0.18), 3.82, 2.75, 3.88, gp);
      awning.rotation.x = 0.36;
      const scriptTex = makeNeonSignTex((ctx, W, H) => {
        ctx.fillStyle = '#121524'; ctx.fillRect(0, 0, W, H);
        ctx.shadowColor = '#3cf2ff'; ctx.shadowBlur = 20;
        ctx.fillStyle = '#9efcff'; ctx.font = 'italic bold 66px Georgia'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('Warnet Cyber', W / 2, H / 2 + 4);
      }, 512, 120);
      const scriptSign = new THREE.Mesh(new THREE.PlaneGeometry(3.25, 0.54), makeNeonMat('#62f6ff', 0.0, 1.85, scriptTex));
      scriptSign.position.set(3.82, 3.22, 3.38); gp.add(scriptSign);

      // 2nd Floor: 2 Tall Vertical Venetian-Blind Warm-Glowing Windows!
      for (const wx of [2.92, 4.72]) {
        box(1.24, 2.08, 0.12, darkTrim, wx, 5.15, 3.26, gp, 0, false);
        const bv = new THREE.Mesh(new THREE.PlaneGeometry(1.06, 1.90), warmWinMat);
        bv.position.set(wx, 5.15, 3.33); gp.add(bv);
        for (let sl = 0; sl < 8; sl++) {
          box(1.06, 0.04, 0.03, '#3b3328', wx, 4.34 + sl * 0.23, 3.35, gp, 0, false); // Venetian blind louvers!
        }
      }
      // Side facade recessed windows on +X & -X exterior walls so it's hyper-detailed from 360°!
      addFramedWindow(5.80, 5.15, -0.2, Math.PI / 2, gp, 1.25, 1.45);
      addFramedWindow(-5.68, 1.55, -1.2, -Math.PI / 2, gp, 1.35, 1.15);
      cyl(0.05, 0.05, 6.9, '#5e6574', 5.84, 3.45, 3.15, 6, gp, false); // corner downspout

      // Rooftop Hot-Pink Neon Billboard Box crowning the Right Tower!
      for (const sx of [3.05, 4.58]) cyl(0.05, 0.05, 0.55, darkTrim, sx, 7.22, 2.35, 6, gp, false);
      box(2.35, 1.22, 0.28, darkTrim, 3.82, 7.98, 2.35, gp);
      const pinkIconTex = makeNeonSignTex((ctx, W, H) => {
        ctx.fillStyle = '#13131e'; ctx.fillRect(0, 0, W, H);
        ctx.strokeStyle = '#ff4fa8'; ctx.shadowColor = '#ff4fa8'; ctx.shadowBlur = 24; ctx.lineWidth = 10;
        // Glowing retro neon gamepad icon!
        ctx.beginPath(); ctx.roundRect(76, 48, 228, 118, 54); ctx.stroke();
        ctx.fillStyle = '#ff86c4';
        ctx.fillRect(118, 96, 42, 16); ctx.fillRect(131, 83, 16, 42); // D-pad
        ctx.beginPath(); ctx.arc(248, 92, 11, 0, 7); ctx.fill();
        ctx.beginPath(); ctx.arc(270, 112, 11, 0, 7); ctx.fill();
        ctx.beginPath(); ctx.arc(226, 112, 11, 0, 7); ctx.fill();
        ctx.beginPath(); ctx.arc(248, 132, 11, 0, 7); ctx.fill();
      }, 380, 210);
      const pinkSign = new THREE.Mesh(new THREE.PlaneGeometry(2.18, 1.06), makeNeonMat('#ff68b6', 0.0, 1.95, pinkIconTex));
      pinkSign.position.set(3.82, 7.98, 2.51); gp.add(pinkSign);

      // ---------------- 4. FOREGROUND DIORAMA PROPS (Mini Walk Signal, Glowing Green Entry Arch, & 3 Traffic Cones!)
      // Mini pedestrian signal post positioned cleanly to the right of the stair entrance
      cyl(0.035, 0.04, 2.35, darkTrim, 0.76, 1.18, 3.92, 6, gp, false);
      box(0.28, 0.44, 0.24, darkTrim, 0.76, 2.15, 3.92, gp, 0, false);
      const redPedMat = makeNeonMat('#ff3848', 0.0, 1.85);
      box(0.14, 0.26, 0.03, redPedMat, 0.76, 2.15, 4.05, gp, 0, false);
      addLocalCol(p.x, p.z, ry, 0.76, 3.92, 0.34, 0.34, 2.4);

      // Sleek mini glowing green "OPEN 24H" entry arch on the left sidewalk edge
      for (const sx of [-5.85, -4.75]) cyl(0.04, 0.04, 1.85, steelMat, sx, 0.96, 4.65, 6, gp, false);
      box(1.22, 0.08, 0.08, steelMat, -5.30, 1.88, 4.65, gp, 0, false);
      box(0.56, 0.34, 0.14, darkTrim, -5.30, 1.88, 4.65, gp, 0, false);
      box(0.42, 0.22, 0.16, greenGlowMat, -5.30, 1.88, 4.66, gp, 0, false);

      // 3 Traffic cones neatly lined up along the front-left apron edge (clear of parked scooters!)
      for (const cx of [-4.6, -3.85, -3.1]) {
        box(0.32, 0.04, 0.32, '#22242e', cx, 0.09, 4.02, gp, 0, false);
        cone(0.14, 0.46, '#e04e32', cx, 0.32, 4.02, 8, 0, gp);
        cyl(0.078, 0.10, 0.10, '#f4f4f0', cx, 0.34, 4.02, 8, gp, false);
      }

      // Subtle Real Night Neon Spill Lights (warm amber balcony glow + cyan/green arcade spill at dusk/night!)
      const balcLight = new THREE.PointLight('#ff9b48', 0, 13, 1.55);
      balcLight.position.set(-2.9, 4.45, 2.35); gp.add(balcLight);
      nightLights.push({ light: balcLight, maxI: 4.5 });
      const arcLight = new THREE.PointLight('#48ffd0', 0, 9.5, 1.7);
      arcLight.position.set(2.1, 2.3, 3.65); gp.add(arcLight);
      nightLights.push({ light: arcLight, maxI: 2.8 });

      // Colliders (leaving exterior stairs & wide spacious balcony landing cleanly accessible + solid balcony railings!)
      addLocalCol(p.x, p.z, ry, -3.0, -0.1, 5.4, 7.5, 3.1);        // Left wing ground floor (below balcony!)
      addLocalCol(p.x, p.z, ry, -3.0, -1.56, 5.4, 4.5, 99);        // Left wing 2nd-floor lounge wall
      addLocalCol(p.x, p.z, ry, 0.75, -1.75, 2.75, 4.4, 99);       // Center mechanical niche core (set back for wide passage!)
      addLocalCol(p.x, p.z, ry, 3.82, -0.2, 4.1, 7.0, 99);         // Right wing 2-story tower
      // Elevated glowing neon balcony railing colliders (minY = 2.95, maxY = 4.65 -> solid while on balcony, never blocks ground!)
      addLocalCol(p.x, p.z, ry, -3.0, 3.66, 5.48, 0.22, 4.65, 2.95);  // Front glowing railing
      addLocalCol(p.x, p.z, ry, -5.66, 2.18, 0.22, 3.06, 4.65, 2.95); // Left glowing railing
      addLocalCol(p.x, p.z, ry, -0.34, 3.24, 0.22, 0.88, 4.65, 2.95); // Right front return glowing railing (wide open passage behind!)
      addLocalCol(p.x, p.z, ry, 0.64, 2.65, 0.18, 2.30, 4.30, 0.85);  // Outer stair handrail guardrail
      reserve(p.x - p.w / 2 - 2.2, 42.0, p.x + p.w / 2 + 2.2, p.z + p.d / 2 + 2.0);
      p._view = { x: p.x + 1.5, z: 39.2, lookX: p.x, lookZ: p.z, pitch: -0.02 };
    },

    puskesmas(p) {
      // Grand 1:1 Modern Klinik & Puskesmas Complex (faithful to desain objek/klinik.webp!)
      // Positioned at (17.5, 42) facing WEST (-Math.PI/2) toward Jl. Merdeka (x = 6.3):
      // localZ > 0 points WEST toward street; localX < 0 is LEFT (North), localX > 0 is RIGHT (South)!
      const ry = p.face !== undefined ? p.face : -Math.PI / 2;
      p._ry = ry; p._wx = p.d; p._wz = p.w;
      const gp = new THREE.Group(); gp.position.set(p.x, 0, p.z); gp.rotation.y = ry; root.add(gp);

      // Crisp architectural white ceramic-panel facade texture (subtle tile grid lines matching klinik.webp!)
      const whitePanelTex = (() => {
        const c = document.createElement('canvas'); c.width = 256; c.height = 256;
        const ctx = c.getContext('2d');
        ctx.fillStyle = '#f4f6f9'; ctx.fillRect(0, 0, 256, 256);
        ctx.strokeStyle = 'rgba(180,188,198,0.45)'; ctx.lineWidth = 2;
        for (let i = 0; i <= 256; i += 64) {
          ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, 256); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(256, i); ctx.stroke();
        }
        const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
        t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(3, 3);
        return t;
      })();
      const whitePanelMat = new THREE.MeshStandardMaterial({ map: whitePanelTex, roughness: 0.78, metalness: 0.06, envMapIntensity: 0.65 });
      const concPorticoMat = texMat('#d2d5dc', 'stucco', 2, 2, 0.86, 0.04);
      const darkRoofMat = glossMat('#3c3936', 0.55, 0.15);
      const blueGlassMat = new THREE.MeshStandardMaterial({
        color: '#1b508a', roughness: 0.12, metalness: 0.42, envMapIntensity: 1.5,
        emissive: new THREE.Color('#78c6ff'), emissiveIntensity: 0,
      });
      windowsMats.push(blueGlassMat);

      // ---------------- 1. ASPHALT AMBULANCE FORECOURT & SEAMLESS DRIVEWAY FLUSH TO Jl. MERDEKA (x = 4.5 -> localZ = +13.0!)
      box(30.0, 0.07, 12.6, texMat('#3c3f46', 'asphaltPlain', 8, 4, 0.82), 0, 0.035, 4.9, gp, 0, false);
      addLocalSurface(p.x, p.z, ry, 0, 4.9, 30.0, 12.6, 0.07);
      // Seamless driveway throat bridging cut sidewalk (x: 4.5..6.3, z: 34..55 -> localX: -8..+13, localZ: 11.1..13.05) — ZERO grass gap!
      box(21.0, 0.072, 2.2, texMat('#3c3f46', 'asphaltPlain', 6, 1, 0.82), 2.5, 0.036, 12.0, gp, 0, false);
      addLocalSurface(p.x, p.z, ry, 2.5, 12.0, 21.0, 2.2, 0.072);
      // Clean raised hospital entrance sidewalk along building base
      box(28.0, 0.16, 2.2, '#e6e8ec', 0, 0.08, 4.4, gp, 0, false);
      addLocalSurface(p.x, p.z, ry, 0, 4.4, 28.0, 2.2, 0.16);
      addContactAO(0, -0.5, 26.5, 11.5, gp, 0.076);

      // ---------------- 2. LEFT LOW 2-STORY CLINIC WING + SMALL ENTRY PORTICO (localX: -13.6 .. -6.5)
      box(7.2, 4.4, 7.6, whitePanelMat, -10.0, 2.2, 0.2, gp);
      box(7.3, 0.22, 7.7, darkRoofMat, -10.0, 4.45, 0.2, gp, 0, false);
      // Twin horizontal blue-glass ribbon windows on left wing
      for (const wy of [1.55, 3.05]) {
        const w1 = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 0.68), blueGlassMat);
        w1.position.set(-10.0, wy, 4.04); gp.add(w1);
      }
      // Small minimalist white left walk-in overhang portico (exact detail from klinik.webp!)
      box(4.0, 0.42, 2.4, whitePanelMat, -11.8, 2.35, 4.8, gp);
      box(4.1, 0.10, 2.5, darkRoofMat, -11.8, 2.60, 4.8, gp, 0, false);
      for (const px of [-13.5, -10.1]) {
        box(0.45, 2.3, 0.45, whitePanelMat, px, 1.15, 5.7, gp);
        addLocalCol(p.x, p.z, ry, px, 5.7, 0.50, 0.50, 99);
      }

      // ---------------- 3. TALL CENTRAL-LEFT MAIN HOSPITAL TOWER + PROJECTING RED-CROSS SHAFT (localX: -10.0 .. -0.5, h = 12.2m!)
      box(9.8, 12.2, 8.6, whitePanelMat, -5.2, 6.1, -1.2, gp);
      box(10.0, 0.25, 8.8, darkRoofMat, -5.2, 12.28, -1.2, gp, 0, false);
      // Iconic projecting central vertical white shaft with twin tall blue-glass vertical slots + Red Cross Emblem!
      const shX = -4.2;
      box(3.4, 13.0, 2.2, whitePanelMat, shX, 6.5, 3.3, gp);
      box(3.5, 0.22, 2.3, '#e2e6ec', shX, 13.05, 3.3, gp, 0, false);
      for (const sx of [-0.95, 0.95]) {
        const slot = new THREE.Mesh(new THREE.PlaneGeometry(0.48, 8.6), blueGlassMat);
        slot.position.set(shX + sx, 5.4, 4.44); gp.add(slot);
        for (let fl = 0; fl < 6; fl++) {
          box(0.54, 0.12, 0.05, '#dce2ea', shX + sx, 1.8 + fl * 1.45, 4.45, gp, 0, false);
        }
      }
      // Iconic Circular Red-Cross Hospital Medallion crowning the vertical shaft!
      const crossTex = makeNeonSignTex((ctx, W, H) => {
        ctx.clearRect(0, 0, W, H);
        ctx.fillStyle = '#e02424';
        ctx.beginPath(); ctx.arc(W / 2, H / 2, W * 0.44, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 14; ctx.stroke();
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(W / 2 - 22, H / 2 - 64, 44, 128);
        ctx.fillRect(W / 2 - 64, H / 2 - 22, 128, 44);
      }, 256, 256);
      const crossMat = makeNeonMat('#ff4a4a', 0.35, 1.15, crossTex);
      crossMat.transparent = true;
      const crossSign = new THREE.Mesh(new THREE.PlaneGeometry(1.95, 1.95), crossMat);
      crossSign.position.set(shX, 10.6, 4.46); gp.add(crossSign);

      // ---------------- 4. CENTER GLAZED LINK + RIGHT 4-STORY BLUE-RIBBON HOSPITAL WING (localX: -0.5 .. +12.6)
      // Mid-height glazed blue-glass atrium link between Left & Right towers
      box(5.8, 5.8, 6.2, whitePanelMat, 2.2, 2.9, -0.8, gp);
      const linkGlass = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 3.0), blueGlassMat);
      linkGlass.position.set(2.2, 3.8, 2.34); gp.add(linkGlass);
      for (let m = -2.0; m <= 2.0; m += 1.0) box(0.08, 3.0, 0.06, '#dce2ea', 2.2 + m, 3.8, 2.36, gp, 0, false);

      // Right 4-Story Hospital Wing with crisp horizontal blue glass ribbons + far-right full-height vertical blue-glass curtain wall!
      box(8.8, 12.0, 9.2, whitePanelMat, 8.2, 6.0, -1.2, gp);
      box(9.0, 0.25, 9.4, darkRoofMat, 8.2, 12.08, -1.2, gp, 0, false);
      // Alternating horizontal royal-blue window bands on the 4-story right wing
      for (let fl = 0; fl < 4; fl++) {
        const fy = 2.4 + fl * 2.45;
        const rib = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 1.05), blueGlassMat);
        rib.position.set(6.9, fy, 3.44); gp.add(rib);
        for (let mx = -2.0; mx <= 2.0; mx += 1.35) box(0.08, 1.08, 0.05, '#dce2ea', 6.9 + mx, fy, 3.46, gp, 0, false);
      }
      // Full-height vertical blue-glass stair/elevator curtain wall on the far-right corner!
      const vGlass = new THREE.Mesh(new THREE.PlaneGeometry(2.15, 11.2), blueGlassMat);
      vGlass.position.set(11.2, 5.9, 3.44); gp.add(vGlass);
      for (let y = 1.6; y <= 10.6; y += 1.5) box(2.2, 0.09, 0.06, '#dce2ea', 11.2, y, 3.46, gp, 0, false);
      box(0.09, 11.2, 0.06, '#dce2ea', 11.2, 5.9, 3.46, gp, 0, false);
      // Side facade ribbon windows on South (+X) & North (-X) exterior ends
      for (let fl = 0; fl < 3; fl++) {
        const sw = new THREE.Mesh(new THREE.PlaneGeometry(6.8, 1.0), blueGlassMat);
        sw.rotation.y = Math.PI / 2; sw.position.set(12.64, 3.2 + fl * 2.8, -1.2); gp.add(sw);
      }

      // ---------------- 5. GRAND CONCRETE "EMERGENCY" DRIVE-THROUGH PORTICO CANOPY + ZEBRA CROSSING!
      const ptX = 5.6, ptZ = 6.6;
      // 4 massive sculptural concrete portico columns (2 front, 2 rear)
      for (const [cx, cz] of [[-4.0, 2.1], [4.0, 2.1], [-4.0, -2.1], [4.0, -2.1]]) {
        box(0.92, 4.4, 0.92, concPorticoMat, ptX + cx, 2.2, ptZ + cz, gp);
        box(1.08, 0.24, 1.08, '#bcc2cc', ptX + cx, 0.16, ptZ + cz, gp, 0, false);
        addLocalCol(p.x, p.z, ry, ptX + cx, ptZ + cz, 1.0, 1.0, 99);
      }
      // Sculpted hollow waffle concrete canopy roof with 3 open skylight cutouts (matching klinik.webp!)
      box(9.2, 1.25, 0.65, concPorticoMat, ptX, 4.85, ptZ + 2.35, gp); // front fascia beam
      box(9.2, 1.05, 0.65, concPorticoMat, ptX, 4.75, ptZ - 2.35, gp); // rear fascia beam
      for (const bx of [-4.15, -1.4, 1.4, 4.15]) {
        box(0.85, 0.95, 5.2, concPorticoMat, ptX + bx, 4.78, ptZ, gp); // waffle crossbeams framing 3 skylights!
      }
      // Bright Illuminated White & Red "⊕ EMERGENCY" Fascia Signboard!
      const emTex = makeNeonSignTex((ctx, W, H) => {
        ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = '#e02424';
        ctx.beginPath(); ctx.arc(74, H / 2, 34, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(67, H / 2 - 20, 14, 40); ctx.fillRect(54, H / 2 - 7, 40, 14);
        ctx.fillStyle = '#dc1e26';
        ctx.font = '900 72px Segoe UI'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
        ctx.fillText('EMERGENCY', 124, H / 2 + 4);
      }, 680, 128);
      const emSign = new THREE.Mesh(new THREE.PlaneGeometry(7.2, 1.08), makeNeonMat('#ffffff', 0.45, 1.35, emTex));
      emSign.position.set(ptX, 4.85, ptZ + 2.70); gp.add(emSign);
      // Warm under-portico downlights + crisp painted white zebra-crossing stripes!
      for (const lx of [-2.4, 0, 2.4]) {
        const b = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 6), porchBulbMat);
        b.position.set(ptX + lx, 4.30, ptZ); gp.add(b); registerPorchBulb(b);
      }
      for (let zb = 0; zb < 7; zb++) {
        box(0.45, 0.02, 2.35, '#f2f4f8', ptX - 2.4 + zb * 0.80, 0.085, ptZ, gp, 0, false);
      }

      // Open EMERGENCY ambulance bay (no non-drivable static ambulance!) + Night floodlights!
      const emLight = new THREE.PointLight('#eef6ff', 0, 18, 1.5);
      emLight.position.set(ptX, 4.1, ptZ); gp.add(emLight);
      nightLights.push({ light: emLight, maxI: 4.8 });
      const crLight = new THREE.PointLight('#ff8888', 0, 14, 1.6);
      crLight.position.set(shX, 10.6, 6.2); gp.add(crLight);
      nightLights.push({ light: crLight, maxI: 3.2 });

      // Solid main building colliders & clean footprint reservation
      addLocalCol(p.x, p.z, ry, -10.0, 0.2, 7.2, 7.6, 99);
      addLocalCol(p.x, p.z, ry, -5.2, -1.2, 9.8, 8.6, 99);
      addLocalCol(p.x, p.z, ry, 2.2, -0.8, 5.8, 6.2, 99);
      addLocalCol(p.x, p.z, ry, 8.2, -1.2, 8.8, 9.2, 99);
      reserve(6.5, p.z - 15.5, p.x + 6.5, p.z + 15.5);
      p._view = { x: 2.5, z: p.z + 2, lookX: p.x, lookZ: p.z, pitch: 0.04 };
    },

    sekolah(p) {
      // Grand 1:1 Modern U-Shaped 3-Story SD Negeri 1 Sukamaju (faithful to desain objek/sekolah dasar.png!)
      // Footprint: 32m wide (x: 26.5..58.5) x 34m deep (z: 30..64), opening South (+Z) toward Jl. Sekolah (z = 70)!
      p._wx = p.w; p._wz = p.d;
      const gp = new THREE.Group(); gp.position.set(p.x, 0, p.z); root.add(gp);

      const wallGray = texMat('#c2c0ba', 'stucco', 3, 2, 0.86, 0.02);
      const slabWhite = texMat('#f4f4f0', 'stucco', 2, 1, 0.84, 0.02);
      const stoneRail = texMat('#7e7d78', 'stone', 3, 1, 0.90, 0.02);
      const darkTrim = glossMat('#3c3e44', 0.45, 0.25);
      const woodLouver = texMat('#8f4616', 'wood', 1, 2, 0.72, 0.06);
      const woodDark = texMat('#5a2b0d', 'wood', 1, 2, 0.76, 0.05);
      const roofOrange = '#d44c26';
      const yardPave = texMat('#d6d4ce', 'paving', 10, 12, 0.86, 0.02);
      const schoolWin = winMat();

      // ---------------- 1. MANICURED LAWN BASE, CENTRAL PAVED COURTYARD & 2 GREEN BADMINTON COURTS!
      box(34.0, 0.06, 36.0, texMat('#669e40', 'grass', 8, 8, 0.92), 0, 0.03, 0.5, gp, 0, false);
      box(18.0, 0.10, 23.0, yardPave, 0, 0.05, 1.5, gp, 0, false); // central paved school courtyard
      box(12.0, 0.09, 8.6, yardPave, 0, 0.045, 15.8, gp, 0, false); // front entrance driveway apron flush to Jl. Sekolah (z = 67.0)!
      addSurface(p.x, p.z + 1.5, 34.0, 36.0, 0.10);
      addSurface(p.x, p.z + 15.8, 12.0, 8.6, 0.09);
      addContactAO(0, -4.0, 32.0, 24.0, gp, 0.07);

      // 2 Crisp Painted Green Badminton Courts cleanly centered on the courtyard (zero overlap with parking tile!)
      const drawCourt = (cx, cz, rot = 0) => {
        const cg = new THREE.Group(); cg.position.set(cx, 0.128, cz); cg.rotation.y = rot; gp.add(cg);
        const col = '#1ea84a', cw = 4.0, cd = 7.8, lw = 0.09;
        box(cw, 0.016, lw, col, 0, 0, -cd / 2, cg, 0, false);
        box(cw, 0.016, lw, col, 0, 0, cd / 2, cg, 0, false);
        box(lw, 0.016, cd, col, -cw / 2, 0, 0, cg, 0, false);
        box(lw, 0.016, cd, col, cw / 2, 0, 0, cg, 0, false);
        box(cw, 0.016, lw, col, 0, 0, 0, cg, 0, false);          // center net line
        box(cw, 0.016, lw, col, 0, 0, -1.5, cg, 0, false);       // short service lines
        box(cw, 0.016, lw, col, 0, 0, 1.5, cg, 0, false);
        box(lw, 0.016, cd - 3.0, col, 0, 0, 0, cg, 0, false);    // center service line
      };
      drawCourt(-4.2, 0.6, 0.35);
      drawCourt(3.2, 1.6, 0.35);

      // Tall White School Flagpole + Merah-Putih Indonesian Flag in Upper Courtyard!
      const fx = 1.2, fz = -5.0;
      box(1.1, 0.34, 1.1, slabWhite, fx, 0.17, fz, gp);
      cyl(0.055, 0.085, 8.8, '#e8ecf2', fx, 4.4, fz, 8, gp);
      box(1.55, 0.48, 0.04, '#dc2626', fx + 0.80, 8.35, fz, gp, 0, false);
      box(1.55, 0.48, 0.04, '#ffffff', fx + 0.80, 7.87, fz, gp, 0, false);
      addCol(p.x + fx, p.z + fz, 1.15, 1.15, 99);

      // ---------------- 2. U-SHAPED 3-STORY SCHOOL MASSING (North Back Wing + West Wing + East Wing, H = 10.5m!)
      const H = 10.5, flH = 3.5;
      // Core structural classroom wings (recessed 1.6m behind open courtyard corridors!)
      box(31.0, H, 5.2, wallGray, 0, H / 2, -13.6, gp);       // North back wing classrooms
      box(5.2, H, 22.4, wallGray, -12.9, H / 2, -5.0, gp);    // West wing classrooms
      box(5.2, H, 22.4, wallGray, 12.9, H / 2, -5.0, gp);     // East wing classrooms

      // 3 Floors of Open-Air White Slab Corridors, Stone-Clad Balcony Parapets, Columns & Classroom Windows!
      for (let fl = 0; fl < 3; fl++) {
        const yFloor = fl * flH;
        const ySlab = yFloor + flH;
        // Continuous projecting crisp white floor slabs wrapping the entire U-shape!
        box(32.2, 0.28, 7.6, slabWhite, 0, ySlab, -12.8, gp);
        box(7.6, 0.28, 23.6, slabWhite, -12.2, ySlab, -4.9, gp);
        box(7.6, 0.28, 23.6, slabWhite, 12.2, ySlab, -4.9, gp);

        // Dark-stone balcony parapet walls along 2nd & 3rd floor inner corridors + corridor columns on all 3 floors!
        if (fl > 0) {
          box(17.2, 0.96, 0.22, stoneRail, 0, yFloor + 0.52, -9.2, gp);           // North corridor railing
          box(0.22, 0.96, 15.6, stoneRail, -8.6, yFloor + 0.52, -1.4, gp);        // West corridor railing
          box(0.22, 0.96, 15.6, stoneRail, 8.6, yFloor + 0.52, -1.4, gp);         // East corridor railing
        }
        // White corridor colonnade pillars
        for (const cx of [-8.6, -4.3, 0, 4.3, 8.6]) {
          box(0.32, flH, 0.32, slabWhite, cx, yFloor + flH / 2, -9.2, gp);
        }
        for (const cz of [-5.2, -1.2, 2.8, 6.4]) {
          box(0.32, flH, 0.32, slabWhite, -8.6, yFloor + flH / 2, cz, gp);
          box(0.32, flH, 0.32, slabWhite, 8.6, yFloor + flH / 2, cz, gp);
        }
        // Classroom windows along inner courtyard walls (glow warmly at night!)
        for (const wx of [-6.0, -2.0, 2.0, 6.0]) {
          const nw = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1.5), schoolWin);
          nw.position.set(wx, yFloor + 1.85, -10.95); gp.add(nw);
        }
        for (const wz of [-6.8, -2.8, 1.2, 4.4]) {
          const ww = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.5), schoolWin);
          ww.rotation.y = Math.PI / 2; ww.position.set(-10.25, yFloor + 1.85, wz); gp.add(ww);
          const ew = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.5), schoolWin);
          ew.rotation.y = -Math.PI / 2; ew.position.set(10.25, yFloor + 1.85, wz); gp.add(ew);
        }
        // South-facing gable end facade details: crisp projecting dark-gray cantilevered planter troughs (exact sekolah dasar.png!)
        for (const side of [-1, 1]) {
          box(4.8, 0.48, 0.72, darkTrim, side * 12.2, yFloor + 0.65, 6.85, gp, 0, false);
          box(4.4, 0.14, 0.52, '#5a8f3a', side * 12.2, yFloor + 0.92, 6.85, gp, 0, false);
          // Outer side facade windows (West & East exteriors)
          for (const oz of [-9.5, -3.5, 2.5]) {
            addFramedWindow(side * 15.55, yFloor + 1.85, oz, side > 0 ? Math.PI / 2 : -Math.PI / 2, gp, 1.55, 1.35);
          }
        }
      }

      // ---------------- 3. ICONIC PROTRUDING VERTICAL WOODEN-SLAT LOUVER BOXES (7 Staggered Boxes around Courtyard!)
      const addWoodBox = (bx, by, bz, bw, bd, rotY = 0) => {
        const bg = new THREE.Group(); bg.position.set(bx, by, bz); bg.rotation.y = rotY; gp.add(bg);
        box(bw, 2.95, bd, woodDark, 0, 0, 0, bg);                        // inner wood-box core
        box(bw + 0.16, 0.22, bd + 0.16, slabWhite, 0, 1.56, 0, bg, 0, false); // crisp white top frame
        box(bw + 0.16, 0.22, bd + 0.16, slabWhite, 0, -1.56, 0, bg, 0, false); // crisp white bottom frame
        // Dense vertical warm-chestnut wooden louver slats wrapping front & sides!
        const nFront = Math.max(8, Math.round(bw * 4.5));
        for (let i = 0; i <= nFront; i++) {
          box(0.08, 2.98, 0.12, woodLouver, -bw / 2 + i * (bw / nFront), 0, bd / 2 + 0.04, bg, 0, false);
        }
        const nSide = Math.max(4, Math.round(bd * 4.2));
        for (const s of [-1, 1]) {
          for (let i = 0; i <= nSide; i++) {
            box(0.12, 2.98, 0.08, woodLouver, s * (bw / 2 + 0.04), 0, -bd / 2 + i * (bd / nSide), bg, 0, false);
          }
        }
      };
      // Alternating staggered rhythm on Floors 1, 2, & 3 (exact architectural signature of sekolah dasar.png!)
      addWoodBox(-7.4, 8.75, -6.2, 2.6, 2.1, Math.PI / 2);  // West wing 3F
      addWoodBox(-7.4, 5.25, -2.0, 2.8, 2.1, Math.PI / 2);  // West wing 2F
      addWoodBox(-7.4, 1.75, 1.4, 2.4, 2.1, Math.PI / 2);   // West wing 1F
      addWoodBox(-3.6, 8.75, -8.1, 3.4, 2.0, 0);            // North back wing 3F left
      addWoodBox(3.8, 8.75, -8.1, 3.4, 2.0, 0);             // North back wing 3F right
      addWoodBox(-1.2, 5.25, -8.1, 3.2, 2.0, 0);            // North back wing 2F center
      addWoodBox(7.4, 5.25, -0.5, 2.8, 2.1, -Math.PI / 2);  // East wing 2F
      addWoodBox(7.4, 1.75, 3.8, 2.6, 2.1, -Math.PI / 2);   // East wing 1F

      // ---------------- 4. BRIGHT TERRACOTTA-ORANGE U-SHAPED HIP ROOF!
      const nRoof = new THREE.Group(); nRoof.position.set(0, 0, -12.8); gp.add(nRoof);
      hipRoof(32.0, 7.6, 3.2, roofOrange, H + 0.1, nRoof, 1.25);
      const wRoof = new THREE.Group(); wRoof.position.set(-12.2, 0, -4.8); gp.add(wRoof);
      hipRoof(7.6, 23.6, 3.2, roofOrange, H + 0.1, wRoof, 1.25);
      const eRoof = new THREE.Group(); eRoof.position.set(12.2, 0, -4.8); gp.add(eRoof);
      hipRoof(7.6, 23.6, 3.2, roofOrange, H + 0.1, eRoof, 1.25);

      // Architectural Wall Signage on East Wing South Facade ("SD NEGERI 1 SUKAMAJU" — exact sekolah dasar.png placement!)
      sign('SD NEGERI 1 SUKAMAJU', '#c2c0ba', '#32343a', 6.4, 1.25, 12.2, 5.4, 6.82, 0, gp);

      // ---------------- 5. SIGNATURE BROWN-ROOFED FRONT GATEHOUSE & PARKING SHELTER (SE Front Corner!)
      const shX = 9.4, shZ = 12.6;
      // Checkerboard light parking tile apron under shelter
      box(11.4, 0.12, 6.8, texMat('#e4e2dc', 'paving', 6, 4, 0.85), shX, 0.06, shZ, gp, 0, false);
      // Warm brown ribbed metal parking roof canopy + dark trim edge!
      box(11.8, 0.26, 6.6, woodLouver, shX, 3.38, shZ, gp);
      box(12.0, 0.18, 6.8, darkTrim, shX, 3.22, shZ, gp, 0, false);
      // Stone-clad Pos Satpam Sekolah booth on left side of parking canopy + slender black steel support posts!
      box(2.6, 3.1, 2.4, stoneRail, shX - 4.1, 1.55, shZ, gp);
      box(1.5, 1.2, 0.08, schoolWin, shX - 4.1, 1.85, shZ + 1.22, gp, 0, false);
      addCol(p.x + shX - 4.1, p.z + shZ, 2.7, 2.5, 99);
      for (const [px, pz] of [[-0.2, -2.8], [4.8, -2.8], [-0.2, 2.8], [4.8, 2.8]]) {
        cyl(0.085, 0.095, 3.15, darkTrim, shX + px, 1.62, shZ + pz, 6, gp);
        addCol(p.x + shX + px, p.z + shZ + pz, 0.28, 0.28, 99);
      }

      // ---------------- 6. LEGENDARY GEROBAK CILOK OUTSIDE ENTRANCE + PALM TREES & NIGHT LIGHTS!
      const cz = 17.2, cxCil = -6.8;
      box(1.2, 0.85, 0.7, '#2d8bd8', cxCil, 0.85, cz, gp);
      box(1.32, 0.08, 0.82, '#ffd23f', cxCil, 1.95, cz, gp);
      for (const [px, pz] of [[-0.54, -0.3], [0.54, -0.3], [-0.54, 0.3], [0.54, 0.3]]) {
        cyl(0.025, 0.025, 0.72, '#5b5f6b', cxCil + px, 1.6, cz + pz, 6, gp);
      }
      for (const wx of [-0.45, 0.45]) {
        for (const wz of [-0.36, 0.36]) {
          const wh = cyl(0.24, 0.24, 0.08, '#22202a', cxCil + wx, 0.24, cz + wz, 10, gp); wh.rotation.x = Math.PI / 2;
        }
      }
      sign('CILOK', '#ffd23f', '#c0392b', 1.0, 0.32, cxCil, 0.95, cz + 0.37, 0, gp);
      addCol(p.x + cxCil, p.z + cz, 1.35, 0.85, 99);

      // Ornamental green border bushes along the front school lawn (clear of central paved driveway!)
      const sBushMat = texMat('#488234', 'foliage', 2, 2, 0.90);
      for (const [bx, bz, bs] of [[-12.5, 12.2, 1.1], [-8.4, 15.0, 0.95], [14.8, 16.5, 1.0]]) {
        const b = new THREE.Mesh(leafCrownGeo, sBushMat);
        b.scale.set(0.85 * bs, 0.72 * bs, 0.85 * bs); b.position.set(bx, 0.55 * bs, bz); gp.add(b);
      }
      const sdLight = new THREE.PointLight('#fff0cc', 0, 28, 1.4);
      sdLight.position.set(0, 8.5, -1.0); gp.add(sdLight);
      nightLights.push({ light: sdLight, maxI: 5.0 });

      // Solid colliders for all 3 U-shaped building wings (leaving central courtyard & parking wide open!)
      addCol(p.x, p.z - 13.6, 31.2, 5.4, 99);
      addCol(p.x - 12.9, p.z - 5.0, 5.4, 22.6, 99);
      addCol(p.x + 12.9, p.z - 5.0, 5.4, 22.6, 99);
      reserve(p.x - 17.5, p.z - 18.0, p.x + 17.5, 65.5);
      p._view = { x: p.x - 2, z: 73.5, lookX: p.x, lookZ: p.z, pitch: 0.06 };
    },

    kelurahan(p) {
      // Grand 1:1 L-Shaped 2-Story Kantor Kelurahan Sukamaju (faithful to desain objek/kantor desa.webp!)
      // Positioned at (-71, -26), opening South (+Z) toward Jl. Raya Sukamaju (sidewalk at z = -6.8)!
      p._wx = p.w; p._wz = p.d;
      const gp = new THREE.Group(); gp.position.set(p.x, 0, p.z); root.add(gp);

      const peachWall = texMat('#f6cf94', 'stucco', 3, 2, 0.86, 0.02);
      const stoneDark = texMat('#5b5e66', 'stone', 2, 3, 0.90, 0.04);
      const darkTrim = glossMat('#383a42', 0.44, 0.28);
      const redTrim = glossMat('#d62828', 0.34, 0.16);
      const woodBrown = texMat('#6e3e1e', 'wood', 1, 2, 0.78, 0.04);
      const balcOrange = texMat('#e89942', 'stucco', 2, 1, 0.84, 0.02);
      const roofSlate = '#383a40';
      const asphaltMat = texMat('#42464f', 'asphaltPlain', 8, 6, 0.84, 0.04);
      const tileDeck = texMat('#d2d4d8', 'paving', 4, 4, 0.82, 0.04);
      const kelWin = winMat();

      // ---------------- 1. EXPANSIVE CLEAN ASPHALT FORECOURT FLUSH TO Jl. RAYA (x: -84..-57, z: -29..-5.0 — zero grass gap!)
      box(27.0, 0.08, 24.0, asphaltMat, 0.5, 0.04, 9.0, gp, 0, false);
      addSurface(p.x + 0.5, p.z + 9.0, 27.0, 24.0, 0.08);
      addContactAO(0, -3.5, 26.0, 14.0, gp, 0.086);

      // ---------------- 2. L-SHAPED 2-STORY BUILDING MASSING (H = 7.4m + Vivid Red Roof Fascia + Dark Charcoal Hip Roof!)
      const H = 7.4;
      // A. Main Horizontal Back/East Wing (Balai Kelurahan): 25.0m wide x 9.6m deep (localX: -12.5..+12.5, localZ: -8.6..+1.0)
      box(25.0, H, 9.6, peachWall, 0, H / 2, -3.8, gp);
      // Dark-gray vertical structural accent pilasters dividing the front facade bays (exact kantor desa.webp!)
      for (const px of [-2.2, 6.2, 12.42]) {
        box(0.46, H + 0.05, 0.24, stoneDark, px, H / 2, 1.02, gp, 0, false);
      }
      // Crisp bright-red fascia band running cleanly beneath the charcoal hip roof eaves!
      box(25.6, 0.22, 10.2, redTrim, 0, H + 0.02, -3.8, gp, 0, false);
      const mainRoof = new THREE.Group(); mainRoof.position.set(0, 0, -3.8); gp.add(mainRoof);
      hipRoof(25.2, 9.8, 2.95, roofSlate, H + 0.12, mainRoof, 1.25);

      // Modern wide horizontal silver-framed windows across Main Wing Floor 1 & Floor 2!
      const addWideWin = (wx, wy, wz, ww, wh, ry = 0) => {
        const wg = new THREE.Group(); wg.position.set(wx, wy, wz); wg.rotation.y = ry; gp.add(wg);
        box(ww + 0.18, wh + 0.18, 0.10, '#cfd4dc', 0, 0, 0, wg, 0, false);
        const pane = new THREE.Mesh(new THREE.PlaneGeometry(ww, wh), kelWin);
        pane.position.set(0, 0, 0.06); wg.add(pane);
      };
      // Left inner bay & right main wing horizontal band windows (1F & 2F)
      addWideWin(0.1, 5.45, 1.02, 2.8, 1.35);
      addWideWin(3.2, 5.55, 1.02, 2.6, 1.45);
      addWideWin(9.3, 5.45, 1.02, 3.6, 1.45);
      addWideWin(9.3, 2.05, 1.02, 3.6, 1.65);
      // Rear & East side windows so building looks detailed 360°!
      for (const rx of [-7.5, 0, 7.5]) {
        addWideWin(rx, 5.45, -8.62, 2.8, 1.35, Math.PI);
        addWideWin(rx, 2.05, -8.62, 2.8, 1.45, Math.PI);
      }
      addWideWin(12.52, 5.45, -3.8, 3.0, 1.35, Math.PI / 2);
      addWideWin(12.52, 2.05, -3.8, 3.0, 1.45, Math.PI / 2);

      // B. Left/West Forward Projecting 2-Story Wing (Kantor Pelayanan): 9.0m wide x 9.2m deep (localX: -12.5..-3.5, localZ: +0.6..+9.8)
      box(9.0, H, 9.2, peachWall, -8.0, H / 2, 5.2, gp);
      box(9.6, 0.22, 9.8, redTrim, -8.0, H + 0.02, 5.2, gp, 0, false);
      const leftRoof = new THREE.Group(); leftRoof.position.set(-8.0, 0, 5.2); gp.add(leftRoof);
      hipRoof(9.2, 9.6, 2.75, roofSlate, H + 0.12, leftRoof, 1.25);

      // Outer West facade (localX = -12.52): brown teak-framed casement windows + projecting dark window sun-canopies!
      for (const wz of [3.4, 7.4]) {
        addFramedWindow(-12.52, 5.45, wz, -Math.PI / 2, gp, 1.25, 1.35);
        addFramedWindow(-12.52, 1.95, wz, -Math.PI / 2, gp, 1.25, 1.35);
        box(0.55, 0.10, 1.55, darkTrim, -12.78, 2.78, wz, gp, 0, false); // topi jendela canopy
      }
      // Front South facade of Left Wing (localZ = +9.82): tall brown-framed windows + small dark window canopies!
      for (const wx of [-10.6, -8.4, -6.2]) {
        addFramedWindow(wx, 5.45, 9.82, 0, gp, 0.85, 1.55);
      }
      for (const wx of [-10.2, -6.8]) {
        addFramedWindow(wx, 1.95, 9.82, 0, gp, 1.15, 1.35);
        box(1.45, 0.10, 0.52, darkTrim, wx, 2.78, 10.06, gp, 0, false); // topi jendela canopy
      }

      // Side Entrance Portico & 2nd-Floor Orange Balcony on the Inner East face of Left Wing (localX = -3.5, localZ = +5.6)!
      box(2.2, 0.24, 5.2, tileDeck, -2.4, 0.12, 5.6, gp, 0, false);
      addSurface(p.x - 2.4, p.z + 5.6, 2.2, 5.2, 0.24);
      // Dark-stone side portico frame + warm amber-orange 2F balcony parapet + bright red doorway trim (exact kantor desa.webp!)
      for (const sz of [3.5, 7.7]) {
        box(0.45, 3.6, 0.45, stoneDark, -1.55, 1.8, sz, gp);
        addCol(p.x - 1.55, p.z + sz, 0.52, 0.52, 99);
      }
      box(2.15, 0.28, 4.9, stoneDark, -2.45, 3.62, 5.6, gp);
      box(0.24, 1.05, 4.4, balcOrange, -1.55, 4.25, 5.6, gp, 0, false);
      box(2.05, 1.05, 0.24, balcOrange, -2.55, 4.25, 7.75, gp, 0, false);
      box(0.45, 1.95, 0.45, stoneDark, -1.55, 4.55, 3.5, gp, 0, false); // tall corner feature stone fin
      box(0.10, 2.35, 1.65, woodBrown, -3.48, 1.40, 5.6, gp, 0, false); // teak side entrance door
      for (const rz of [4.65, 6.55]) box(0.22, 2.45, 0.22, redTrim, -3.40, 1.45, rz, gp, 0, false); // red doorway accent posts!
      // Tall 2F wooden 3-pane balcony door-window overlooking the orange balcony
      box(0.12, 1.95, 2.6, woodBrown, -3.48, 5.45, 5.6, gp, 0, false);
      const bWin = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 1.65), kelWin);
      bWin.rotation.y = Math.PI / 2; bWin.position.set(-3.40, 5.45, 5.6); gp.add(bWin);

      // ---------------- 3. ICONIC FRONT ARCHED GRAND PORTICO ("KANTOR KELURAHAN SUKAMAJU" in Gold!)
      const ptX = 3.2, ptZ = 3.7;
      // Raised walkable ceramic-tiled front entrance deck + gentle front step!
      box(6.4, 0.26, 5.6, tileDeck, ptX, 0.13, ptZ, gp, 0, false);
      box(6.8, 0.14, 0.9, '#c8b89c', ptX, 0.07, ptZ + 3.05, gp, 0, false);
      addSurface(p.x + ptX, p.z + ptZ, 6.4, 5.6, 0.26);
      addSurface(p.x + ptX, p.z + ptZ + 3.05, 6.8, 0.9, 0.14);
      // Recessed main double entrance doors on the Main Wing wall behind portico
      box(2.8, 2.65, 0.14, darkTrim, ptX, 1.58, 1.02, gp, 0, false);
      const mDoor = new THREE.Mesh(new THREE.PlaneGeometry(2.5, 2.42), kelWin);
      mDoor.position.set(ptX, 1.55, 1.10); gp.add(mDoor);
      box(0.08, 2.42, 0.06, darkTrim, ptX, 1.55, 1.12, gp, 0, false);

      // Two Bold Dark-Stone Rectangular Columns + Sculptural Arched Slate Canopy Fascia!
      for (const s of [-1, 1]) {
        box(0.76, 4.55, 0.76, stoneDark, ptX + s * 2.55, 2.40, ptZ + 2.35, gp);
        addCol(p.x + ptX + s * 2.55, p.z + ptZ + 2.35, 0.84, 0.84, 99);
      }
      // Portico flat roof slab + sleek upper side parapet wings
      box(6.2, 0.32, 5.6, stoneDark, ptX, 4.55, ptZ, gp);
      for (const s of [-1, 1]) {
        box(0.28, 1.25, 5.4, darkTrim, ptX + s * 2.95, 5.18, ptZ, gp, 0, false);
        box(0.34, 0.14, 5.6, '#cfd4dc', ptX + s * 2.95, 5.84, ptZ, gp, 0, false);
      }
      // Iconic Front Dark-Slate Parapet Board with Gentle Curved Lower Arch & Embossed Metallic Gold Lettering!
      box(6.1, 1.75, 0.34, stoneDark, ptX, 5.15, ptZ + 2.55, gp);
      box(6.4, 0.16, 0.48, darkTrim, ptX, 6.08, ptZ + 2.55, gp, 0, false);
      // Crisp shallow light-gray arch soffit rim underneath the portico fascia (signature detail from kantor desa.webp!)
      for (let i = -4; i <= 4; i++) {
        const ax = ptX + i * 0.56;
        const ay = 4.25 + (1 - (i / 4.2) * (i / 4.2)) * 0.38;
        box(0.62, 0.14, 0.42, '#cfd4dc', ax, ay, ptZ + 2.55, gp, 0, false);
      }
      // Metallic Gold Sign: "KANTOR KELURAHAN / SUKAMAJU"
      const kelSignTex = makeNeonSignTex((ctx, W, H) => {
        ctx.fillStyle = '#585c66'; ctx.fillRect(0, 0, W, H);
        ctx.shadowColor = 'rgba(0,0,0,0.65)'; ctx.shadowBlur = 8; ctx.shadowOffsetY = 4;
        ctx.fillStyle = '#f2c94c'; ctx.font = '900 46px Georgia'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('KANTOR KELURAHAN', W / 2, H * 0.38);
        ctx.fillStyle = '#ffe58f'; ctx.font = 'bold 34px Segoe UI';
        ctx.fillText('SUKAMAJU', W / 2, H * 0.74);
      }, 640, 180);
      const kelSignMat = new THREE.MeshStandardMaterial({ map: kelSignTex, roughness: 0.38, metalness: 0.35 });
      const kelSignMesh = new THREE.Mesh(new THREE.PlaneGeometry(5.1, 1.35), kelSignMat);
      kelSignMesh.position.set(ptX, 5.25, ptZ + 2.74); gp.add(kelSignMesh);

      // ---------------- 4. INNER CORNER POCKET GARDEN + RED-ACCENTED STONE FRONT BOUNDARY FENCE!
      // Curbed green pocket garden nestled cleanly between Left Wing & Main Portico (localX = -1.6, localZ = +2.6)
      box(3.6, 0.24, 3.8, '#8a8d94', -1.65, 0.12, 2.55, gp, 0, false);
      box(3.3, 0.28, 3.5, texMat('#5a9c3c', 'grass', 2, 2, 0.92), -1.65, 0.14, 2.55, gp, 0, false);
      cyl(0.08, 0.12, 1.85, '#6b4a2a', -1.65, 1.15, 2.65, 7, gp);
      const gTree = new THREE.Mesh(leafCrownGeo, texMat('#468234', 'foliage', 2, 2, 0.88));
      gTree.scale.set(0.95, 1.15, 0.95); gTree.position.set(-1.65, 2.35, 2.65); gp.add(gTree);
      addCol(p.x - 1.65, p.z + 2.55, 3.4, 3.6, 0.9);

      // Signature Left Front Boundary Fence (dark-stone pillars with RED edge accents + wrought-iron grilles + urn planters!)
      const fz = 11.4;
      const fPillars = [-12.4, -9.8, -7.2, -4.6];
      for (const fx of fPillars) {
        box(0.68, 1.65, 0.68, stoneDark, fx, 0.825, fz, gp);
        box(0.74, 0.16, 0.74, darkTrim, fx, 1.70, fz, gp, 0, false);
        for (const s of [-1, 1]) box(0.10, 1.62, 0.72, redTrim, fx + s * 0.34, 0.82, fz, gp, 0, false);
        // Cute potted plant urn crowning each pillar!
        cyl(0.20, 0.14, 0.24, '#7a452b', fx, 1.90, fz, 8, gp, false);
        const pTop = new THREE.Mesh(leafCrownGeo, texMat('#4d8e36', 'foliage', 1, 1, 0.9));
        pTop.scale.set(0.24, 0.22, 0.24); pTop.position.set(fx, 2.12, fz); gp.add(pTop);
      }
      // Fence wall segments: left & center black wrought-iron bars, right stone nameplate wall!
      for (const midX of [-11.1, -8.5]) {
        box(2.0, 0.52, 0.24, stoneDark, midX, 0.26, fz, gp, 0, false);
        box(2.0, 0.08, 0.08, darkTrim, midX, 1.38, fz, gp, 0, false);
        for (let bx = -0.8; bx <= 0.85; bx += 0.28) {
          cyl(0.025, 0.025, 0.88, '#222630', midX + bx, 0.95, fz, 5, gp, false);
        }
      }
      box(2.05, 1.48, 0.32, stoneDark, -5.9, 0.74, fz, gp);
      sign('KELURAHAN SUKAMAJU', '#444850', '#f4d35e', 1.85, 0.56, -5.9, 0.95, fz + 0.18, 0, gp);
      addCol(p.x - 8.5, p.z + fz, 8.6, 0.75, 1.9);

      // ---------------- 5. TALL MERAH-PUTIH FLAGPOLE + TROPICAL BACK-LEFT TREES + NIGHT LIGHTS!
      const flX = 10.6, flZ = 10.2;
      box(1.2, 0.32, 1.2, '#e8e4da', flX, 0.16, flZ, gp);
      cyl(0.055, 0.085, 8.6, '#e6eaf0', flX, 4.3, flZ, 8, gp);
      box(1.5, 0.46, 0.04, '#dc2626', flX + 0.76, 8.2, flZ, gp, 0, false);
      box(1.5, 0.46, 0.04, '#ffffff', flX + 0.76, 7.74, flZ, gp, 0, false);
      addCol(p.x + flX, p.z + flZ, 1.25, 1.25, 99);

      // Lush tropical ornamental trees on the West edge (matching kantor desa.webp!)
      for (const [tx, tz, ts] of [[-14.6, 6.8, 1.05], [-14.2, -5.8, 1.15]]) {
        cyl(0.18 * ts, 0.25 * ts, 2.8 * ts, '#63462c', tx, 1.4 * ts, tz, 7, gp);
        const cr = new THREE.Mesh(leafCrownGeo, texMat('#417a30', 'foliage', 2, 2, 0.9));
        cr.scale.set(1.7 * ts, 2.1 * ts, 1.7 * ts); cr.position.set(tx, 3.6 * ts, tz); cr.castShadow = true; gp.add(cr);
        addCol(p.x + tx, p.z + tz, 0.65 * ts, 0.65 * ts, 99);
      }

      // Warm Porch Lantern & Courtyard Night Illumination!
      const pBulb = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 6), porchBulbMat);
      pBulb.position.set(ptX, 4.28, ptZ); gp.add(pBulb); registerPorchBulb(pBulb);
      const kelLight = new THREE.PointLight('#ffdf9e', 0, 22, 1.5);
      kelLight.position.set(ptX, 4.1, ptZ + 1.8); gp.add(kelLight);
      nightLights.push({ light: kelLight, maxI: 4.8 });

      // Solid Building Wing Colliders (leaving front parking lot & arched porch deck wide open & walkable!)
      addCol(p.x, p.z - 3.8, 25.2, 9.8, 99);
      addCol(p.x - 8.0, p.z + 5.2, 9.2, 9.4, 99);
      reserve(p.x - 15.5, p.z - 10.5, p.x + 14.5, -7.2);
      p._view = { x: p.x + 3.0, z: -4.5, lookX: p.x, lookZ: p.z, pitch: 0.04 };
    },

    warteg(p) {
      // Authentic 1:1 Iconic Yellow-and-Green Warteg Bahagia (faithful to desain objek/warteg.jpg!)
      // Positioned at (-20, 31.0), facing South (+Z) toward Gang Kenanga (z = 40, north edge at z = 38.0)!
      p._wx = p.w; p._wz = p.d;
      const gp = new THREE.Group(); gp.position.set(p.x, 0, p.z); root.add(gp);

      const yellowWall = texMat('#f0e27c', 'stucco', 2, 1, 0.86, 0.02);
      const greenTrim = glossMat('#269448', 0.42, 0.14);
      const greenDark = glossMat('#196e35', 0.48, 0.16);
      const roofBrown = '#8c5244';
      const porchTile = texMat('#b47566', 'paving', 6, 2, 0.82, 0.04);
      const apronPave = texMat('#c8c4b8', 'paving', 4, 2, 0.86, 0.02);
      const wartegWin = winMat();

      // ---------------- 1. TERRACOTTA-TILED FRONT PORCH TERRACE + APRON TO GANG KENANGA (100% WALKABLE!)
      const frontZ = p.d / 2; // +3.6 (world z = 34.6)
      box(p.w + 0.2, 0.14, 1.65, porchTile, 0, 0.07, frontZ + 0.82, gp, 0, false); // front porch (z: 34.6..36.25)
      box(p.w + 1.4, 0.06, 2.2, apronPave, 0, 0.03, frontZ + 2.55, gp, 0, false);  // apron connecting to Gang Kenanga (z = 38.0)
      addSurface(p.x, p.z + frontZ + 0.82, p.w + 0.2, 1.65, 0.14);
      addSurface(p.x, p.z + frontZ + 2.55, p.w + 1.4, 2.2, 0.06);
      addContactAO(0, 0, p.w, p.d, gp, 0.072);

      // Iconic Low Butter-Yellow Wing Walls framing the Left & Right edges of the front terrace (exact warteg.jpg!)
      for (const s of [-1, 1]) {
        const wx = s * (p.w / 2 - 0.10);
        box(0.22, 1.68, 1.55, yellowWall, wx, 0.94, frontZ + 0.78, gp);
        box(0.26, 0.08, 1.60, '#d9cb6a', wx, 1.80, frontZ + 0.78, gp, 0, false);
        addCol(p.x + wx, p.z + frontZ + 0.78, 0.34, 1.60, 1.9);
      }

      // ---------------- 2. MAIN BUTTER-YELLOW WARTEG BODY, BOLD GREEN FASCIA & PYRAMIDAL TERRACOTTA HIP ROOF!
      const H = 3.85;
      box(p.w, H, p.d, yellowWall, 0, H / 2, 0, gp);
      // Projecting bright emerald-green fascia beam + dark-green wavy front gutter lip!
      box(p.w + 1.2, 0.42, p.d + 2.2, greenTrim, 0, H + 0.16, 0.45, gp);
      box(p.w + 1.32, 0.14, p.d + 2.34, greenDark, 0, H + 0.40, 0.45, gp, 0, false);
      // Warm terracotta-brown pyramidal hip roof (exact proportions of warteg.jpg!)
      const wRoof = new THREE.Group(); wRoof.position.set(0, 0, 0.45); gp.add(wRoof);
      hipRoof(p.w + 0.9, p.d + 2.0, 2.35, roofBrown, H + 0.42, wRoof, 0.55);

      // Row of 8 Traditional Carved Brown Terracotta Ventilation Roster Blocks ("roster angin") across upper facade!
      const rosterTex = makeNeonSignTex((ctx, W, Hc) => {
        ctx.fillStyle = '#4e3528'; ctx.fillRect(0, 0, W, Hc);
        ctx.strokeStyle = '#9c7858'; ctx.lineWidth = 8; ctx.strokeRect(4, 4, W - 8, Hc - 8);
        ctx.fillStyle = '#c8aa86';
        for (const cx of [W * 0.25, W * 0.5, W * 0.75]) {
          ctx.beginPath(); ctx.arc(cx, Hc / 2, 16, 0, 7); ctx.fill();
          ctx.fillStyle = '#2d1c14'; ctx.beginPath(); ctx.arc(cx, Hc / 2, 7, 0, 7); ctx.fill();
          ctx.fillStyle = '#c8aa86';
        }
      }, 128, 64);
      const rosterMat = new THREE.MeshStandardMaterial({ map: rosterTex, roughness: 0.88 });
      for (let i = 0; i < 8; i++) {
        const rx = -4.2 + i * 1.20;
        const rm = new THREE.Mesh(new THREE.PlaneGeometry(0.76, 0.34), rosterMat);
        rm.position.set(rx, 3.42, frontZ + 0.03); gp.add(rm);
      }

      // ---------------- 3. SIGNATURE DUAL-DOOR + DUAL-WINDOW GREEN-FRAMED WARTEG FACADE (exact warteg.jpg!)
      // Continuous vibrant emerald-green top header lintel + vertical wooden framing jambs
      box(9.4, 0.18, 0.14, greenTrim, 0, 3.04, frontZ + 0.05, gp, 0, false);
      for (const jx of [-4.65, -3.55, 0.18, 1.52, 4.65]) {
        box(0.16, 2.95, 0.14, greenTrim, jx, 1.56, frontZ + 0.05, gp, 0, false);
      }
      // A. Left Open Green Entrance Doorway (localX: -4.55..-3.65) with green wooden door leaf swung open!
      box(0.95, 2.86, 0.18, '#363b42', -4.10, 1.54, frontZ - 0.02, gp, 0, false); // shaded interior vestibule
      const openDoor = box(0.72, 2.72, 0.07, greenTrim, -4.42, 1.50, frontZ + 0.28, gp, 0.65, false);
      openDoor.castShadow = true;

      // B. Center Open Entrance Doorway (localX: +0.26..+1.44) revealing cozy interior counter & warm lighting!
      box(1.18, 2.86, 0.18, '#383d44', 0.85, 1.54, frontZ - 0.02, gp, 0, false);
      box(0.95, 0.14, 0.16, '#8a5a3a', 0.85, 1.05, frontZ + 0.03, gp, 0, false); // inner wooden counter glimpse

      // C. Main Left Showcase Glass Window ("WARTEG BAHAGIA — DIJAMIN HALAL & KENYANG" + Etalase Lauk & Toples Kerupuk!)
      box(3.75, 0.14, 0.14, greenTrim, -1.68, 1.18, frontZ + 0.05, gp, 0, false); // window sill
      const mainSignTex = makeNeonSignTex((ctx, W, Hc) => {
        // Semi-transparent teal-tinted showcase glass backdrop with warm interior hints
        ctx.fillStyle = '#4e7c7d'; ctx.fillRect(0, 0, W, Hc);
        // Subtle diagonal glass highlight streak
        ctx.fillStyle = 'rgba(255,255,255,0.14)';
        ctx.beginPath(); ctx.moveTo(W * 0.62, 0); ctx.lineTo(W * 0.80, 0); ctx.lineTo(W * 0.52, Hc); ctx.lineTo(W * 0.34, Hc); ctx.fill();
        // Bold iconic red-with-white-outline "WARTEG" & "BAHAGIA" lettering!
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.lineWidth = 10; ctx.strokeStyle = '#ffffff'; ctx.fillStyle = '#c82828';
        ctx.font = '900 88px Segoe UI';
        ctx.strokeText('WARTEG', W / 2, Hc * 0.36);
        ctx.fillText('WARTEG', W / 2, Hc * 0.36);
        ctx.lineWidth = 7; ctx.font = '900 52px Segoe UI';
        ctx.strokeText('B A H A G I A', W / 2, Hc * 0.65);
        ctx.fillText('B A H A G I A', W / 2, Hc * 0.65);
        // Bottom emerald-green strip: "DIJAMIN HALAL & KENYANG" in crisp yellow!
        ctx.fillStyle = '#1f7d3c'; ctx.fillRect(0, Hc * 0.82, W, Hc * 0.18);
        ctx.fillStyle = '#ffe552'; ctx.font = 'bold 26px Segoe UI';
        ctx.fillText('DIJAMIN HALAL & KENYANG', W / 2, Hc * 0.91);
      }, 512, 260);
      const mainWinMat = new THREE.MeshStandardMaterial({
        map: mainSignTex, emissiveMap: mainSignTex, emissive: new THREE.Color('#ffdf9e'),
        emissiveIntensity: 0, roughness: 0.18, metalness: 0.18,
      });
      neonMats.push({ mat: mainWinMat, dayI: 0, nightI: 0.85 });
      const leftGlass = new THREE.Mesh(new THREE.PlaneGeometry(3.56, 1.72), mainWinMat);
      leftGlass.position.set(-1.68, 2.11, frontZ + 0.08); gp.add(leftGlass);
      // Iconic glass etalase & toples kerupuk perched neatly at the left window counter edge!
      cyl(0.15, 0.15, 0.34, '#f4e6b0', -3.05, 1.40, frontZ + 0.24, 10, gp, false); // toples kerupuk
      box(0.32, 0.04, 0.32, '#d8453a', -3.05, 1.59, frontZ + 0.24, gp, 0, false);  // red lid

      // D. Right Menu Glass Window ("• SOTO AYAM • SOTO BABAT • ANEKA MINUMAN SEGAR & HANGAT" + "SPESIAL" + Green Lower Panel!)
      box(3.15, 0.14, 0.14, greenTrim, 3.08, 1.18, frontZ + 0.05, gp, 0, false);
      box(3.05, 1.05, 0.08, greenTrim, 3.08, 0.62, frontZ + 0.04, gp, 0, false); // signature bold green lower right panel!
      const menuTex = makeNeonSignTex((ctx, W, Hc) => {
        ctx.fillStyle = '#4e7c7d'; ctx.fillRect(0, 0, W, Hc);
        ctx.fillStyle = 'rgba(255,255,255,0.12)';
        ctx.beginPath(); ctx.moveTo(W * 0.55, 0); ctx.lineTo(W * 0.72, 0); ctx.lineTo(W * 0.44, Hc); ctx.lineTo(W * 0.28, Hc); ctx.fill();
        ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
        ctx.lineWidth = 6; ctx.strokeStyle = '#ffffff'; ctx.fillStyle = '#c82828';
        ctx.font = '900 32px Segoe UI';
        const lines = ['• SOTO AYAM', '• SOTO BABAT', '• ANEKA MINUMAN', '  SEGAR & HANGAT'];
        lines.forEach((ln, idx) => {
          const ly = Hc * (0.20 + idx * 0.17);
          ctx.strokeText(ln, 24, ly);
          ctx.fillText(ln, 24, ly);
        });
        ctx.fillStyle = '#1f7d3c'; ctx.fillRect(0, Hc * 0.82, W, Hc * 0.18);
        ctx.fillStyle = '#ffe552'; ctx.font = 'bold 28px Segoe UI'; ctx.textAlign = 'center';
        ctx.fillText('S P E S I A L', W / 2, Hc * 0.91);
      }, 420, 260);
      const menuWinMat = new THREE.MeshStandardMaterial({
        map: menuTex, emissiveMap: menuTex, emissive: new THREE.Color('#ffdf9e'),
        emissiveIntensity: 0, roughness: 0.18, metalness: 0.18,
      });
      neonMats.push({ mat: menuWinMat, dayI: 0, nightI: 0.85 });
      const rightGlass = new THREE.Mesh(new THREE.PlaneGeometry(2.96, 1.72), menuWinMat);
      rightGlass.position.set(3.08, 2.11, frontZ + 0.08); gp.add(rightGlass);

      // Side windows on West & East walls so Warteg looks detailed from all sides!
      for (const s of [-1, 1]) {
        const sw = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.15), wartegWin);
        sw.rotation.y = s * Math.PI / 2; sw.position.set(s * (p.w / 2 + 0.04), 2.15, -0.4); gp.add(sw);
        box(0.08, 1.28, 1.72, greenTrim, s * (p.w / 2 + 0.01), 2.15, -0.4, gp, 0, false);
      }

      // Cozy Hanging Porch Tungsten Bulb + Warm Night Spill Light!
      const wBulb = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 6), porchBulbMat);
      wBulb.position.set(0.85, 3.55, frontZ + 0.55); gp.add(wBulb); registerPorchBulb(wBulb);
      const wLight = new THREE.PointLight('#ffd88a', 0, 14, 1.5);
      wLight.position.set(0, 3.1, frontZ + 1.2); gp.add(wLight);
      nightLights.push({ light: wLight, maxI: 3.8 });

      addCol(p.x, p.z, p.w + 0.15, p.d + 0.15, 99);
      reserve(p.x - p.w / 2 - 2.0, p.z - p.d / 2 - 2.0, p.x + p.w / 2 + 2.0, 38.2);
      p._view = { x: p.x, z: 41.2, lookX: p.x, lookZ: p.z, pitch: 0.0 };
    },

    alun(p) {
      // Grand 1:1 Modern Alun-Alun Sukamaju (faithful to desain objek/alun2.jpg!)
      // Footprint: 44m x 44m centered at (37, -39) -> x: 15..59, z: -61..-17!
      p._wx = p.w; p._wz = p.d;
      const gp = new THREE.Group(); gp.position.set(p.x, 0, p.z); root.add(gp);

      const curbMat = texMat('#d6d1c4', 'stone', 8, 8, 0.90);
      const lawnMat = texMat('#7cb84c', 'grass', 8, 8, 0.92);
      const lawnDarkMat = texMat('#68a23c', 'grass', 6, 6, 0.92);
      const paveMain = texMat('#dfd7c4', 'paving', 12, 12, 0.86);
      const paveWarm = texMat('#c89c72', 'paving', 6, 6, 0.86);
      const paveDark = texMat('#666a74', 'paving', 6, 6, 0.86);
      const whitePavMat = texMat('#f2f1ec', 'stucco', 2, 1, 0.85);
      const darkWoodMat = texMat('#4d3626', 'wood', 2, 2, 0.82);
      const leafSteelMat = glossMat('#62dc1c', 0.28, 0.36);
      const leafRibMat = glossMat('#4cb814', 0.32, 0.38);
      const darkMetalMat = glossMat('#2a303c', 0.38, 0.55);
      const domeGlassMat = new THREE.MeshStandardMaterial({
        color: '#9ac4d8', transparent: true, opacity: 0.44, roughness: 0.14, metalness: 0.32, side: THREE.DoubleSide,
      });

      // ---------------- 1. GRAND RAISED SQUARE PLINTH, MANICURED LAWNS & PROMENADE ENTRANCES (100% WALKABLE!)
      box(p.w + 1.0, 0.22, p.d + 1.0, curbMat, 0, 0.11, 0, gp, 0, false);
      box(p.w, 0.24, p.d, lawnMat, 0, 0.12, 0, gp, 0, false);
      // Crisp stone walkways + grand cross & perimeter loop paths
      box(p.w - 1.2, 0.26, 3.2, paveMain, 0, 0.13, 0, gp, 0, false);
      box(3.2, 0.26, p.d - 1.2, paveMain, 0, 0.13, 0, gp, 0, false);
      // Paved South promenade connecting DEAD-FLUSH to Jl. Raya (z = -5.0), West promenade DEAD-FLUSH to Jl. Merdeka east sidewalk (x = 6.3)!
      box(5.6, 0.08, 12.2, paveMain, p.x, 0.04, -11.1, root, 0, false);
      addSurface(p.x, -11.1, 5.6, 12.2, 0.08);
      box(6.7, 0.08, 4.4, paveMain, 9.65, 0.04, p.z, root, 0, false);
      addSurface(9.65, p.z, 6.7, 4.4, 0.08);
      // Connecting stone entrance steps on all 4 sides
      const stepMat = texMat('#e4dcc8', 'stone', 2, 1);
      box(5.4, 0.16, 1.0, stepMat, 0, 0.08, p.d / 2 + 0.85, gp, 0, false);
      box(4.0, 0.16, 0.9, stepMat, 0, 0.08, -p.d / 2 - 0.80, gp, 0, false);
      box(0.9, 0.16, 4.2, stepMat, -p.w / 2 - 0.80, 0.08, 0, gp, 0, false);
      box(0.9, 0.16, 4.2, stepMat, p.w / 2 + 0.80, 0.08, 0, gp, 0, false);
      addSurface(p.x, p.z + p.d / 2 + 0.85, 5.4, 1.0, 0.16);
      addSurface(p.x, p.z - p.d / 2 - 0.80, 4.0, 0.9, 0.16);
      addSurface(p.x - p.w / 2 - 0.80, p.z, 0.9, 4.2, 0.16);
      addSurface(p.x + p.w / 2 + 0.80, p.z, 0.9, 4.2, 0.16);
      addSurface(p.x, p.z, p.w + 1.0, p.d + 1.0, 0.25);

      // ---------------- 2. CENTRAL SUNBURST FOUNTAIN PLAZA + GIANT NEON-LIME SCULPTED LEAF CANOPY!
      const fcZ = -2.0; // slightly north of square center just like alun2.jpg!
      // Multi-ring decorative patterned circular plaza (dark rim -> terracotta/cream starburst wedges -> fountain basin)
      cyl(10.6, 10.8, 0.28, '#2e323c', 0, 0.14, fcZ, 32, gp, false);
      cyl(10.1, 10.2, 0.30, paveWarm, 0, 0.15, fcZ, 32, gp, false);
      for (let i = 0; i < 12; i++) {
        const a = i * (Math.PI * 2 / 12);
        const wdg = box(1.85, 0.31, 4.6, i % 2 ? '#e8dcc0' : '#9c6848', Math.sin(a) * 7.2, 0.155, fcZ + Math.cos(a) * 7.2, gp, a, false);
        wdg.receiveShadow = true;
      }
      cyl(5.2, 5.4, 0.32, '#dcd5c4', 0, 0.16, fcZ, 28, gp, false);
      // Raised circular blue fountain pool + central sculptural water-jet tier!
      cyl(4.55, 4.70, 0.72, '#d8d4ca', 0, 0.50, fcZ, 28, gp);
      cyl(4.22, 4.22, 0.62, mats ? mats.riverWaterMat : '#2ba6d8', 0, 0.56, fcZ, 28, gp, false);
      cyl(1.35, 1.65, 1.35, '#e8e4da', 0, 0.92, fcZ, 16, gp);
      cyl(0.65, 0.92, 0.95, '#f2efe8', 0, 1.85, fcZ, 14, gp);
      cyl(0.18, 0.32, 1.65, makeNeonMat('#aeeeff', 0.45, 1.15), 0, 2.85, fcZ, 10, gp, false); // central fountain jet plume!
      // Hollow circular fountain pool wall collider (24 solid perimeter rim segments + solid center fountain pedestal):
      // Blocks walking through the outer stone wall (maxY = 0.88), while letting players jump in and splash/walk freely inside the blue water!
      for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        addCol(p.x + Math.sin(a) * 4.62, p.z + fcZ + Math.cos(a) * 4.62, 0.65, 0.65, 0.88);
      }
      addCol(p.x, p.z + fcZ, 3.1, 3.1, 99); // central sculptural fountain pedestal

      // 8 Razor-Smooth Continuous Curved Neon-Lime Steel Arch Ribs rising from the Fountain Rim to Central Crown (y = 7.2m)!
      const crownY = 7.2;
      for (let i = 0; i < 8; i++) {
        const a = i * (Math.PI / 4);
        const pts = [];
        for (let s = 0; s <= 12; s++) {
          const t = s / 12;
          const rad = 4.65 * Math.cos(t * Math.PI * 0.5) + 0.95 * Math.sin(t * Math.PI);
          const py = 0.55 + (crownY - 0.55) * Math.sin(t * Math.PI * 0.5);
          pts.push(new THREE.Vector3(Math.sin(a) * rad, py, fcZ + Math.cos(a) * rad));
        }
        const archTube = new THREE.Mesh(
          new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 16, 0.14, 8, false),
          leafRibMat
        );
        archTube.castShadow = true;
        gp.add(archTube);
      }
      // 4 GIANT SCULPTED NEON-LIME LEAF-BLADE CANOPY WINGS fanning grandly across the central plaza!
      const buildLeafWing = (yawAng, wingLen, wingW, liftTilt = 0.14) => {
        const wg = new THREE.Group();
        wg.position.set(0, crownY - 0.15, fcZ);
        wg.rotation.y = yawAng;
        gp.add(wg);
        const blade = new THREE.Group();
        blade.rotation.x = -liftTilt;
        wg.add(blade);
        // Main central leaf spine (midrib)
        box(0.34, 0.28, wingLen, leafSteelMat, 0, 0, wingLen / 2, blade);
        // Leaf perimeter outline & diagonal angled lateral leaf veins (signature skeletal leaf lattice from alun2.jpg!)
        const veinCount = 7;
        for (let v = 1; v <= veinCount; v++) {
          const t = v / (veinCount + 0.6);
          const zBase = t * wingLen;
          const halfSpan = Math.sin(Math.pow(t, 0.78) * Math.PI) * (wingW / 2);
          if (halfSpan < 0.35) continue;
          for (const side of [-1, 1]) {
            const xEnd = side * halfSpan;
            const zEnd = zBase + halfSpan * 0.42;
            const vLen = Math.hypot(xEnd, zEnd - zBase);
            const vn = box(0.18, 0.22, vLen, leafSteelMat, xEnd / 2, 0, (zBase + zEnd) / 2, blade, Math.atan2(xEnd, zEnd - zBase));
            vn.castShadow = true;
          }
          // Outer leaf margin edge segments connecting adjacent vein tips!
          if (v < veinCount) {
            const t2 = (v + 1) / (veinCount + 0.6);
            const h1 = Math.sin(Math.pow(t, 0.78) * Math.PI) * (wingW / 2);
            const h2 = Math.sin(Math.pow(t2, 0.78) * Math.PI) * (wingW / 2);
            const z1 = t * wingLen + h1 * 0.42;
            const z2 = t2 * wingLen + h2 * 0.42;
            for (const side of [-1, 1]) {
              const ex1 = side * h1, ex2 = side * h2;
              const eLen = Math.hypot(ex2 - ex1, z2 - z1);
              box(0.24, 0.26, eLen + 0.08, leafRibMat, (ex1 + ex2) / 2, 0, (z1 + z2) / 2, blade, Math.atan2(ex2 - ex1, z2 - z1));
            }
          }
        }
        // Sleek lime-green structural support column beneath the mid-outer leaf blade!
        const colDist = wingLen * 0.62;
        const colY = crownY - 0.15 + Math.sin(liftTilt) * colDist;
        cyl(0.22, 0.28, colY - 0.25, leafRibMat, Math.sin(yawAng) * colDist, (colY + 0.25) / 2, fcZ + Math.cos(yawAng) * colDist, 8, gp);
        addCol(p.x + Math.sin(yawAng) * colDist, p.z + fcZ + Math.cos(yawAng) * colDist, 0.68, 0.68, 99);
      };
      buildLeafWing(-Math.PI * 0.62, 13.5, 6.2, 0.12); // West-NW giant leaf wing
      buildLeafWing(Math.PI * 0.56, 13.5, 6.4, 0.10);  // East-SE giant leaf wing
      buildLeafWing(Math.PI * 0.88, 12.2, 5.4, 0.15);  // North-NE giant leaf wing
      buildLeafWing(-Math.PI * 0.92, 10.5, 4.8, 0.13); // North-NW accent leaf wing

      // ---------------- 3. ICONIC GEODESIC GLASS & DARK-STEEL DOME CONSERVATORY (SW quadrant — pushed outward for spacious plaza!)
      const dmX = -14.2, dmZ = 14.2, dmR = 5.0;
      cyl(dmR + 0.35, dmR + 0.55, 0.55, curbMat, dmX, 0.48, dmZ, 24, gp);
      // Translucent geodesic dome skin + crisp dark steel triangulated lattice wireframe!
      const domeGeo = new THREE.IcosahedronGeometry(dmR, 2);
      // Clip vertices below equator so it forms a perfect architectural hemisphere!
      const dPos = domeGeo.attributes.position;
      for (let i = 0; i < dPos.count; i++) {
        if (dPos.getY(i) < 0) dPos.setY(i, 0);
      }
      domeGeo.computeVertexNormals();
      const domeGlass = new THREE.Mesh(domeGeo, domeGlassMat);
      domeGlass.position.set(dmX, 0.72, dmZ);
      gp.add(domeGlass);
      const domeWire = new THREE.Mesh(domeGeo, new THREE.MeshBasicMaterial({ color: '#1f2630', wireframe: true }));
      domeWire.scale.setScalar(1.008);
      domeWire.position.set(dmX, 0.72, dmZ);
      gp.add(domeWire);
      // Inner botanical tropical palm + glowing conservatory lantern inside the geodesic dome!
      cyl(0.16, 0.24, 2.6, '#6e4d2e', dmX, 2.0, dmZ, 8, gp, false);
      const dCrown = new THREE.Mesh(leafCrownGeo, texMat('#488c34', 'foliage', 2, 2, 0.88));
      dCrown.scale.set(1.85, 1.35, 1.85); dCrown.position.set(dmX, 3.65, dmZ); gp.add(dCrown);
      // Circular perimeter collider ring + solid core so players never clip into the round stone curb!
      addCol(p.x + dmX, p.z + dmZ, dmR * 1.48, dmR * 1.48, 99);
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        addCol(p.x + dmX + Math.sin(a) * (dmR + 0.12), p.z + dmZ + Math.cos(a) * (dmR + 0.12), 1.25, 1.25, 99);
      }

      // ---------------- 4. MODERN WHITE UMKM KIOSKS, SHADED WOOD PERGOLA & CURVED GARDEN BENCHES (Spacious East & South!)
      // East paved kiosk plaza + 3 crisp modern white & glass UMKM kiosks (pushed East for generous central walking room!)
      box(11.5, 0.27, 16.5, paveMain, 16.2, 0.135, 3.2, gp, 0, false);
      for (const kz of [-1.8, 3.2, 8.2]) {
        const kx = 16.0;
        box(3.2, 2.65, 2.6, whitePavMat, kx, 1.56, kz, gp);
        box(3.45, 0.18, 2.85, darkMetalMat, kx, 2.95, kz, gp, 0, false);
        const kWin = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 1.55), winMat());
        kWin.rotation.y = -Math.PI / 2; kWin.position.set(kx - 1.62, 1.55, kz); gp.add(kWin);
        addCol(p.x + kx, p.z + kz, 3.3, 2.7, 99);
      }
      // Shaded dark-wood pergola colonnade along outer South-East & North-East park avenues!
      for (const [px, pz, pLen, pRot] of [[12.5, 16.2, 11.5, 0], [18.8, -9.8, 11.5, Math.PI / 2]]) {
        const pg = new THREE.Group(); pg.position.set(px, 0.25, pz); pg.rotation.y = pRot; gp.add(pg);
        box(pLen, 0.10, 2.4, darkWoodMat, 0, 2.85, 0, pg, 0, false);
        for (let b = -pLen / 2; b <= pLen / 2; b += 0.9) {
          box(0.10, 0.14, 2.55, darkWoodMat, b, 2.92, 0, pg, 0, false);
        }
        for (let c = -pLen / 2 + 0.6; c <= pLen / 2 - 0.5; c += 3.4) {
          for (const sz of [-1.05, 1.05]) box(0.16, 2.85, 0.16, darkWoodMat, c, 1.42, sz, pg);
        }
      }
      // Serpentine Curved Concrete & Wood Park Benches in the South Lawn (wide airy walkways all around!)
      for (const [bx, bz, flip] of [[5.2, 15.2, 1], [-4.8, 17.8, -1]]) {
        for (let s = 0; s < 6; s++) {
          const t = (s / 5 - 0.5) * 4.4;
          const oz = Math.sin(t * 0.85) * 0.85 * flip;
          const ang = Math.cos(t * 0.85) * 0.55 * flip;
          box(0.95, 0.48, 0.62, '#d8d4ca', bx + t, 0.48, bz + oz, gp, -ang);
          box(0.96, 0.08, 0.64, '#7d5232', bx + t, 0.74, bz + oz, gp, -ang, false);
          addSurface(p.x + bx + t, p.z + bz + oz, 0.95, 0.65, 0.78);
        }
      }

      // ---------------- 5. CLIMBING WALL TOWER + STEPPED AMPHITHEATER + 2 CORNER WHITE PAVILIONS (Spacious West/NW!)
      // Outdoor Climbing Wall Tower (Panjat Tebing) in NW quadrant (walkable red safety mat + solid wall!)
      const cwX = -17.6, cwZ = -7.8;
      box(3.4, 0.24, 4.2, '#d8563a', cwX, 0.36, cwZ, gp, 0, false); // red safety landing mat (top y = 0.48)
      addSurface(p.x + cwX, p.z + cwZ, 3.4, 4.2, 0.48);
      box(1.15, 6.2, 3.0, texMat('#9a9894', 'stucco', 1, 2, 0.90), cwX, 3.35, cwZ, gp);
      const holdCols = ['#e63946', '#ffd23f', '#2a9d8f', '#3a86ff', '#ff7b00'];
      for (let h = 0; h < 22; h++) {
        const hy = 0.95 + (h * 0.24);
        const hz = cwZ - 1.15 + ((h * 37) % 10) * 0.24;
        box(0.14, 0.14, 0.16, holdCols[h % holdCols.length], cwX + 0.62, hy, hz, gp, 0, false);
      }
      addCol(p.x + cwX, p.z + cwZ, 1.55, 3.25, 99);

      // Stepped Amphitheater Seating bordering the West edge of the central plaza (walkable!)
      for (let st = 0; st < 3; st++) {
        const sy = 0.25 + (st + 1) * 0.30;
        const sx = -12.8 - st * 0.78;
        box(0.76, sy, 8.5, paveDark, sx, sy / 2, fcZ, gp, 0, false);
        addSurface(p.x + sx, p.z + fcZ, 0.80, 8.5, sy);
      }

      // 2 Minimalist White Corner Pavilion Blocks (Toilet / Pos Keamanan Taman — pushed cleanly to corners!)
      for (const [px, pz, pw, pd] of [[-19.2, 19.6, 5.0, 3.8], [19.4, -19.2, 4.6, 4.0]]) {
        box(pw, 2.85, pd, whitePavMat, px, 1.65, pz, gp);
        box(pw + 0.24, 0.18, pd + 0.24, darkMetalMat, px, 3.12, pz, gp, 0, false);
        addCol(p.x + px, p.z + pz, pw + 0.2, pd + 0.2, 99);
      }

      // ---------------- 6. RING OF SHADY PERIMETER BERINGIN TREES + 4-WHEEL GEROBAK BAKSO + NIGHT LIGHTS!
      const bLeaf1 = texMat('#468234', 'foliage', 3, 3, 0.88), bLeaf2 = texMat('#5b9a42', 'foliage', 3, 3, 0.88), bLeaf3 = texMat('#376c2a', 'foliage', 2, 2, 0.9);
      const bBark = texMat('#68482a', 'wood', 2, 3, 0.94);
      // Lush perimeter shade trees pushed to outer park ring for wide, breezy Alun-Alun lawns!
      const treeRing = [
        [-19.8, -18.5, 1.15], [-10.2, -20.0, 1.05], [0, -20.2, 1.1], [10.2, -20.0, 1.15],
        [-20.2, -1.0, 0.95], [-20.2, 8.0, 0.95], [20.4, -4.5, 1.0], [20.4, 13.5, 1.0],
        [-8.2, 20.4, 0.95], [16.5, 20.2, 1.0],
      ];
      for (const [tx, tz, ts] of treeRing) {
        cyl(1.45 * ts, 1.55 * ts, 0.36, curbMat, tx, 0.38, tz, 14, gp, false);
        cyl(0.45 * ts, 0.72 * ts, 3.6 * ts, bBark, tx, 1.8 * ts + 0.2, tz, 8, gp);
        addCol(p.x + tx, p.z + tz, 1.4 * ts, 1.4 * ts, 99);
        const puffs = [
          [0, 4.6, 0, 2.8, 2.0, 2.8, bLeaf1],
          [1.4, 5.1, 0.9, 1.9, 1.5, 1.9, bLeaf2],
          [-1.3, 4.3, -1.0, 1.8, 1.4, 1.8, bLeaf3],
          [0.3, 5.8, -0.4, 1.7, 1.3, 1.7, bLeaf2],
        ];
        puffs.forEach(([ox, oy, oz, sx, sy, sz, mat], idx) => {
          const m = new THREE.Mesh(leafCrownGeo, mat);
          m.position.set(tx + ox * ts, oy * ts + 0.2, tz + oz * ts);
          m.scale.set(sx * ts, sy * ts, sz * ts);
          m.rotation.set(idx * 0.6, idx * 1.1, idx * 0.4);
          m.castShadow = true; m.receiveShadow = true; gp.add(m);
        });
      }

      // Legendary Gerobak Bakso parked neatly near the South-East entrance plaza (4 proper wheels on BOTH sides!)
      const gb = new THREE.Group(); gb.position.set(9.8, 0.24, 19.6); gp.add(gb);
      box(1.8, 0.95, 0.85, '#d8453a', 0, 0.95, 0, gb);
      box(1.5, 0.55, 0.65, '#bfe6f5', -0.05, 1.65, 0, gb);
      box(2.0, 0.08, 1.1, '#f3efe4', 0, 2.35, 0, gb);
      for (const [px, pz] of [[-0.85, -0.35], [0.85, -0.35], [-0.85, 0.35], [0.85, 0.35]]) {
        cyl(0.035, 0.035, 1.4, '#5b5f6b', px, 1.65, pz, 6, gb);
      }
      for (const wx of [-0.65, 0.65]) {
        for (const wz of [-0.44, 0.44]) {
          const wh = cyl(0.32, 0.32, 0.1, '#22202a', wx, 0.32, wz, 12, gb); wh.rotation.x = Math.PI / 2;
        }
      }
      sign('BAKSO', '#ffffff', '#d8453a', 1.5, 0.42, 0, 1.0, 0.45, 0, gb);
      addCol(p.x + 9.8, p.z + 19.6, 2.0, 1.05, 99);

      // 6 Perimeter Park Streetlamps (clear of corner pavilions!) + Dramatic Night Fountain & Geodesic Dome Uplights!
      for (const [lx, lz, lry] of [
        [-21.2, -21.2, -Math.PI / 4], [15.5, -21.6, -3 * Math.PI / 4],
        [-15.5, 21.6, Math.PI / 4], [21.2, 21.2, 3 * Math.PI / 4],
        [-3.8, 21.6, Math.PI], [3.8, 21.6, Math.PI],
      ]) {
        lamp(p.x + lx, p.z + lz, lry);
      }
      const fntLight = new THREE.PointLight('#68ff96', 0, 26, 1.45);
      fntLight.position.set(0, 4.8, fcZ); gp.add(fntLight);
      nightLights.push({ light: fntLight, maxI: 5.5 });
      const dmLight = new THREE.PointLight('#ffdf9e', 0, 14, 1.6);
      dmLight.position.set(dmX, 2.6, dmZ); gp.add(dmLight);
      nightLights.push({ light: dmLight, maxI: 3.6 });

      reserve(p.x - p.w / 2 - 2, p.z - p.d / 2 - 2, p.x + p.w / 2 + 2, -16.2);
      p._view = { x: p.x, z: -11.5, lookX: p.x, lookZ: p.z, pitch: 0.04 };
    },

    masjid(p) {
      p._wx = p.w; p._wz = p.d;
      const gp = new THREE.Group(); gp.position.set(p.x, 0, p.z); root.add(gp);
      // Paved courtyard connecting Masjid steps DEAD-FLUSH to Jl. Raya north edge (z = -5.0, width 16m -> x: -38..-22)!
      box(16, 0.06, 16.0, '#dcd5c4', p.x, 0.03, -13.0, root, 0, false);
      addSurface(p.x, -13.0, 16, 16.0, 0.06);
      // Raised marble terrace (0.60m) + 2 wide entrance stairs (0.20m -> 0.40m -> 0.60m) so players walk right up!
      box(p.w, 0.6, p.d, '#f6f3ea', 0, 0.3, 0, gp);
      box(12.2, 0.40, 0.95, '#ece6d6', 0, 0.20, p.d / 2 + 0.47, gp);
      box(12.6, 0.20, 0.95, '#e2dccb', 0, 0.10, p.d / 2 + 1.42, gp);
      addSurface(p.x, p.z, p.w, p.d, 0.60);
      addSurface(p.x, p.z + p.d / 2 + 0.47, 12.2, 0.95, 0.40);
      addSurface(p.x, p.z + p.d / 2 + 1.42, 12.6, 0.95, 0.20);
      // Main prayer hall (grand 1:1 height!) with weathered stucco, mossy stone base, corner pilasters, & side windows!
      const mw = p.w - 2.4, md = p.d - 4.4;
      box(mw + 0.36, 0.55, md + 0.36, texMat('#b8b4a6', 'stone', 5, 1, 0.90), 0, 0.88, -1.2, gp);
      box(mw, 7.4, md, texMat('#f3ecd8', 'stucco', 3, 1, 0.86), 0, 4.3, -1.2, gp);
      box(mw + 0.32, 0.24, md + 0.32, '#e6dec6', 0, 7.88, -1.2, gp, 0, false); // eaves cornice
      for (const [cx, cz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
        box(0.42, 7.4, 0.42, '#f6f3ea', cx * (mw / 2 - 0.04), 4.3, -1.2 + cz * (md / 2 - 0.04), gp, 0, false);
        box(0.50, 0.24, 0.50, '#2f8f5b', cx * (mw / 2 - 0.04), 7.75, -1.2 + cz * (md / 2 - 0.04), gp, 0, false);
      }
      for (const sSide of [-1, 1]) {
        for (const wz of [-4.6, -1.2, 2.2]) {
          addFramedWindow(sSide * (mw / 2), 3.7, wz, sSide > 0 ? Math.PI / 2 : -Math.PI / 2, gp, 1.55, 2.15);
        }
      }
      // Green glossy dome + ribbed drum collar + metallic gold mustaka finial
      const dome = new THREE.Mesh(new THREE.SphereGeometry(5.2, 24, 14, 0, Math.PI * 2, 0, Math.PI / 2), glossMat('#2f8f5b', 0.22, 0.26));
      dome.position.set(0, 8.0, -1.2); dome.castShadow = true; gp.add(dome);
      cyl(5.38, 5.38, 0.58, '#e8e0c8', 0, 8.05, -1.2, 24, gp);
      cyl(5.46, 5.46, 0.16, glossMat('#f2c14e', 0.22, 0.72), 0, 8.34, -1.2, 24, gp);
      cyl(0.12, 0.15, 1.6, glossMat('#f2c14e', 0.18, 0.82), 0, 13.85, -1.2, 8, gp);
      sph(0.34, glossMat('#f2c14e', 0.18, 0.82), 0, 14.45, -1.2, gp);
      sph(0.20, glossMat('#f2c14e', 0.18, 0.82), 0, 14.95, -1.2, gp);
      // Detailed Minaret tower (east corner) with gallery railing & 4 metallic TOA speaker horns!
      const mx = p.w / 2 - 1.4, mz = -p.d / 2 + 2.2;
      addCol(p.x + mx, p.z + mz, 2.3, 2.3, 99);
      cyl(0.98, 1.22, 18.8, '#f6f3ea', mx, 9.4, mz, 12, gp);
      cyl(1.46, 1.36, 0.44, glossMat('#2f8f5b', 0.26, 0.24), mx, 16.6, mz, 12, gp);
      cyl(1.42, 1.42, 0.58, '#f6f3ea', mx, 17.08, mz, 12, gp); // minaret balcony parapet
      cone(1.36, 2.8, glossMat('#2f8f5b', 0.22, 0.26), mx, 20.1, mz, 12, 0, gp);
      cyl(0.06, 0.08, 1.3, glossMat('#f2c14e', 0.18, 0.82), mx, 21.9, mz, 6, gp);
      for (let h = 0; h < 4; h++) {
        const ha = h * Math.PI / 2;
        const horn = cone(0.22, 0.44, glossMat('#dfe5ee', 0.22, 0.78), mx + Math.cos(ha) * 1.25, 18.25, mz + Math.sin(ha) * 1.25, 8, 0, gp);
        horn.rotation.z = -Math.cos(ha) * 1.25; horn.rotation.x = Math.sin(ha) * 1.25;
      }
      // Front colonnade pillars + decorative emerald accent capitals + carved windows (solid pillars!)
      for (let i = -3; i <= 3; i++) {
        cyl(0.28, 0.34, 6.4, '#f6f3ea', i * 2.8, 3.8, p.d / 2 - 1.6, 10, gp);
        box(0.78, 0.30, 0.78, '#2f8f5b', i * 2.8, 6.9, p.d / 2 - 1.6, gp);
        addCol(p.x + i * 2.8, p.z + p.d / 2 - 1.6, 0.65, 0.65, 99);
      }
      box(p.w - 1.4, 0.88, 2.2, '#f3ecd8', 0, 7.35, p.d / 2 - 2.2, gp);
      // Grand panelled doorway + arched side windows
      box(2.8, 3.6, 0.14, texMat('#4a321c', 'wood', 1, 2), 0, 2.4, p.d / 2 - 3.35, gp);
      box(2.4, 3.2, 0.16, texMat('#75502e', 'wood', 1, 2, 0.75), 0, 2.25, p.d / 2 - 3.32, gp);
      for (const wx of [-4.6, 4.6]) {
        box(2.1, 2.4, 0.12, '#2f8f5b', wx, 3.4, p.d / 2 - 3.35, gp);
        const wm = new THREE.Mesh(new THREE.PlaneGeometry(1.75, 2.05), winMat());
        wm.position.set(wx, 3.4, p.d / 2 - 3.26); gp.add(wm);
      }
      sign('MASJID AGUNG AL-IKHLAS', '#2f8f5b', '#ffffff', 12.5, 1.15, 0, 7.38, p.d / 2 - 1.06, 0, gp);
      // Scattered sandals resting neatly on the entrance stairs!
      const sCols = ['#d8453a', '#3d8fd1', '#f4b942', '#5fa84a', '#3a3346'];
      for (let i = 0; i < 24; i++) {
        const sx = -5.2 + (i % 12) * 0.95;
        const row2 = Math.floor(i / 12);
        const sz = p.d / 2 + 0.45 + row2 * 0.92;
        const sy = row2 === 0 ? 0.42 : 0.22;
        box(0.12, 0.04, 0.28, sCols[i % 5], sx, sy, sz, gp, (i % 3 - 1) * 0.25);
        box(0.12, 0.04, 0.28, sCols[i % 5], sx + 0.18, sy, sz + 0.04, gp, (i % 3 - 1) * 0.2);
      }
      addCol(p.x, p.z - 1.2, p.w - 2.2, p.d - 4.2);
      reserve(p.x - p.w / 2 - 2, p.z - p.d / 2 - 2, p.x + p.w / 2 + 2, -6.5);
      p._view = { x: p.x, z: -10.5, lookX: p.x, lookZ: p.z };
    },

    gereja(p) {
      // Grand 1:1 Modern A-Frame Gereja Kasih Sukamaju + Slim 4-Tier Bell Tower (faithful to desain objek/gereja.jpg!)
      // Positioned at (46, -102), opening South (+Z) toward Jl. Kampus (z = -82)!
      p._wx = p.w; p._wz = p.d;
      const gp = new THREE.Group(); gp.position.set(p.x, 0, p.z); root.add(gp);

      const pureWhite = texMat('#f6f7f9', 'stucco', 3, 2, 0.84, 0.02);
      const slatePlaza = texMat('#363b45', 'paving', 12, 12, 0.80, 0.08);
      const stepMarble = texMat('#e4e6eb', 'paving', 4, 2, 0.82, 0.04);
      const roofSlate = texMat('#495566', 'zinc', 6, 8, 0.44, 0.36);
      const darkBronze = glossMat('#2a282c', 0.36, 0.52);
      const bronzeBell = glossMat('#c89844', 0.24, 0.82);
      const woodDoor = texMat('#683d20', 'wood', 1, 2, 0.72, 0.05);

      // Warm amber cathedral glass material (subtle dark amber by day, glowing warmly golden at night!)
      const churchGlass = mats ? mats.glass('#3a342e', '#ffcb6e') : winMat();
      if (mats) windowsMats.push(churchGlass);

      // ---------------- 1. DARK-SLATE ARCHITECTURAL PLAZA & WALKABLE COURTYARD STOPPING FLUSH AT Jl. KAMPUS KERB (z = -85.55)!
      box(26.0, 0.08, 22.5, slatePlaza, 1.0, 0.04, 1.2, gp, 0, false);
      box(13.9, 0.07, 4.0, slatePlaza, 0, 0.035, 14.45, gp, 0, false); // stops dead-flush at Jl. Kampus kerb (z = -85.55), zero road overlap!
      addSurface(p.x + 1.0, p.z + 1.2, 26.0, 22.5, 0.08);
      addSurface(p.x, p.z + 14.45, 13.9, 4.0, 0.07);
      // Raised white-marble sanctuary plinth under the church body
      box(14.8, 0.34, 18.6, stepMarble, -2.0, 0.17, -1.0, gp, 0, false);
      addSurface(p.x - 2.0, p.z - 1.0, 14.8, 18.6, 0.34);

      // ---------------- 2. SOARING MODERN A-FRAME MAIN NAVE & STEEP SLATE-GRAY ROOF (exact gereja.jpg!)
      const naveX = -0.8, naveZ = -1.2, naveW = 9.4, naveD = 16.4, wallH = 4.2, ridgeH = 12.6;
      // Main pure-white triangular A-frame gable building body (ExtrudeGeometry for crisp triangle silhouette!)
      const gableShape = new THREE.Shape();
      gableShape.moveTo(-naveW / 2, 0);
      gableShape.lineTo(naveW / 2, 0);
      gableShape.lineTo(naveW / 2, wallH);
      gableShape.lineTo(0, ridgeH);
      gableShape.lineTo(-naveW / 2, wallH);
      gableShape.closePath();
      const gableGeo = new THREE.ExtrudeGeometry(gableShape, { depth: naveD, bevelEnabled: false });
      gableGeo.translate(0, 0, -naveD / 2);
      const naveMesh = new THREE.Mesh(gableGeo, pureWhite);
      naveMesh.position.set(naveX, 0.34, naveZ);
      naveMesh.castShadow = true; naveMesh.receiveShadow = true;
      gp.add(naveMesh);

      // Steep Monumental A-Frame Slate Roof Planes sweeping dramatically down past the eaves (exact gereja.jpg!)
      const aSlopeRun = naveW / 2 + 1.35;
      const aSlopeRise = ridgeH - wallH + 2.45;
      const aSlopeLen = Math.hypot(aSlopeRun, aSlopeRise);
      const aSlopeAng = Math.atan2(aSlopeRise, aSlopeRun);
      for (const s of [-1, 1]) {
        const rx = naveX + s * (aSlopeRun / 2 - 0.10);
        const ry = 0.34 + ridgeH - aSlopeRise / 2 + 0.12;
        const rPanel = box(aSlopeLen, 0.24, naveD + 2.6, roofSlate, rx, ry, naveZ + 0.25, gp);
        rPanel.rotation.z = -s * aSlopeAng;
        // Exposed dark-steel structural gable bargeboard framing the front A-frame overhang!
        const trim = box(aSlopeLen + 0.1, 0.32, 0.24, darkBronze, rx, ry, naveZ + naveD / 2 + 1.48, gp, 0, false);
        trim.rotation.z = -s * aSlopeAng;
      }
      // Crisp ridge cap along the 12.9m A-frame apex
      box(0.45, 0.32, naveD + 2.7, darkBronze, naveX, 0.34 + ridgeH + 0.14, naveZ + 0.25, gp, 0, false);

      // Glazed Upper Triangular Apex Skylight Window beneath the soaring A-frame peak + Dark-Bronze Facade Cross!
      const apexShape = new THREE.Shape();
      apexShape.moveTo(-1.85, 0); apexShape.lineTo(1.85, 0); apexShape.lineTo(0, 3.1); apexShape.closePath();
      const apexGlass = new THREE.Mesh(new THREE.ShapeGeometry(apexShape), churchGlass);
      apexGlass.position.set(naveX, 8.95, naveZ + naveD / 2 + 0.05); gp.add(apexGlass);
      box(0.10, 3.05, 0.08, darkBronze, naveX, 10.45, naveZ + naveD / 2 + 0.08, gp, 0, false);
      box(2.1, 0.10, 0.08, darkBronze, naveX, 10.10, naveZ + naveD / 2 + 0.08, gp, 0, false);
      // Iconic Dark-Bronze Cross mounted centrally on the crisp white front gable!
      box(0.22, 2.35, 0.18, darkBronze, naveX, 6.85, naveZ + naveD / 2 + 0.12, gp);
      box(1.38, 0.22, 0.18, darkBronze, naveX, 7.38, naveZ + naveD / 2 + 0.12, gp);

      // ---------------- 3. LOWER WEST SIDE-AISLE WING WITH CONTINUOUS WARM MULTI-PANE SANCTUARY WINDOWS!
      const wingX = naveX - naveW / 2 - 2.1, wingW = 4.2, wingD = 14.8, wingH = 3.55;
      box(wingW, wingH, wingD, pureWhite, wingX, 0.34 + wingH / 2, naveZ - 0.2, gp);
      // Sloped lower lean-to slate roof stepping gracefully out from the main A-frame roof!
      const lSlope = box(wingW + 1.5, 0.20, wingD + 0.9, roofSlate, wingX + 0.25, 0.34 + wingH + 1.45, naveZ - 0.2, gp);
      lSlope.rotation.z = 0.56;
      // Continuous row of 6 tall warm-amber multi-pane sanctuary windows + white vertical structural ribs on West facade!
      for (let i = 0; i < 6; i++) {
        const wz = naveZ - 6.0 + i * 2.35;
        box(0.14, 2.55, 1.85, darkBronze, wingX - wingW / 2 - 0.02, 1.85, wz, gp, 0, false);
        const wPane = new THREE.Mesh(new THREE.PlaneGeometry(1.68, 2.35), churchGlass);
        wPane.rotation.y = -Math.PI / 2; wPane.position.set(wingX - wingW / 2 - 0.10, 1.85, wz); gp.add(wPane);
        // White structural vertical pilaster fin between windows
        box(0.32, wingH + 0.1, 0.26, pureWhite, wingX - wingW / 2 - 0.12, 0.34 + wingH / 2, wz + 1.18, gp, 0, false);
      }
      // East facade tall sanctuary windows too!
      for (let i = 0; i < 5; i++) {
        const wz = naveZ - 5.2 + i * 2.55;
        const ePane = new THREE.Mesh(new THREE.PlaneGeometry(1.65, 2.35), churchGlass);
        ePane.rotation.y = Math.PI / 2; ePane.position.set(naveX + naveW / 2 + 0.06, 1.85, wz); gp.add(ePane);
      }
      // Circular Stained-Glass Rose Medallion on the front face of the West Side-Aisle Wing (exact gereja.jpg!)
      const roseOuter = cyl(0.72, 0.72, 0.14, darkBronze, wingX, 2.55, naveZ - 0.2 + wingD / 2 + 0.04, 18, gp, false);
      roseOuter.rotation.x = Math.PI / 2;
      const roseGlass = cyl(0.58, 0.58, 0.16, churchGlass, wingX, 2.55, naveZ - 0.2 + wingD / 2 + 0.06, 16, gp, false);
      roseGlass.rotation.x = Math.PI / 2;

      // ---------------- 4. MODERN STEPPED WHITE ENTRANCE PORTICO + GRAND TEAK SANCTUARY DOORS!
      const porZ = naveZ + naveD / 2 + 2.2; // +9.2
      // 2 wide crisp stepped white marble entrance platforms (walkable!)
      box(7.4, 0.22, 5.2, stepMarble, naveX, 0.11, porZ + 0.35, gp, 0, false);
      box(6.4, 0.38, 4.4, '#f0f1f4', naveX, 0.19, porZ + 0.15, gp, 0, false);
      addSurface(p.x + naveX, p.z + porZ + 0.35, 7.4, 5.2, 0.22);
      addSurface(p.x + naveX, p.z + porZ + 0.15, 6.4, 4.4, 0.38);
      // 4 sleek square white portico pillars + overhanging white cornice & slate porch roof!
      for (const [px, pz] of [[-2.7, 1.7], [2.7, 1.7], [-2.7, -1.4], [2.7, -1.4]]) {
        box(0.42, 3.65, 0.42, pureWhite, naveX + px, 2.15, porZ + pz, gp);
        addCol(p.x + naveX + px, p.z + porZ + pz, 0.48, 0.48, 99);
      }
      box(6.6, 0.62, 4.4, pureWhite, naveX, 4.18, porZ + 0.15, gp);
      box(6.2, 0.18, 4.0, roofSlate, naveX, 4.56, porZ + 0.15, gp, 0, false);
      sign('GEREJA KASIH SUKAMAJU', '#363b45', '#ffffff', 5.8, 0.48, naveX, 4.18, porZ + 2.37, 0, gp);
      // Grand Double Wooden Sanctuary Doors + warm porch lantern
      box(2.8, 3.25, 0.16, darkBronze, naveX, 1.98, naveZ + naveD / 2 + 0.04, gp, 0, false);
      box(2.45, 3.05, 0.18, woodDoor, naveX, 1.88, naveZ + naveD / 2 + 0.08, gp, 0, false);
      box(0.08, 3.05, 0.20, '#382012', naveX, 1.88, naveZ + naveD / 2 + 0.10, gp, 0, false);
      const pLantern = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 6), porchBulbMat);
      pLantern.position.set(naveX, 3.78, porZ + 0.15); gp.add(pLantern); registerPorchBulb(pLantern);

      // ---------------- 5. ICONIC FREESTANDING 4-TIER SLIM WHITE BELL TOWER + 3 BRONZE BELLS + CROSS (exact gereja.jpg!)
      const twX = 8.8, twZ = 5.6, twH = 14.2;
      box(2.6, 0.28, 2.6, stepMarble, twX, 0.14, twZ, gp, 0, false);
      // Slim open-front white concrete monolith frame (Back wall + Left/Right tall side walls + 4 horizontal niche shelves!)
      box(2.15, twH, 0.36, pureWhite, twX, twH / 2 + 0.2, twZ - 0.85, gp); // solid back wall
      for (const s of [-1, 1]) {
        box(0.36, twH, 2.05, pureWhite, twX + s * 0.90, twH / 2 + 0.2, twZ, gp); // tall left & right tower walls
      }
      for (let tier = 0; tier <= 4; tier++) {
        const ty = 0.25 + tier * (twH / 4);
        box(2.22, 0.32, 2.12, pureWhite, twX, ty, twZ, gp, 0, false);
        // Gleaming bronze bell + warm niche uplight bulb inside the top 3 tiers!
        if (tier >= 1 && tier <= 3) {
          const bY = ty + (twH / 4) * 0.56;
          cone(0.36, 0.56, bronzeBell, twX, bY, twZ, 12, 0, gp);
          cyl(0.04, 0.04, 0.55, darkBronze, twX, bY + 0.45, twZ, 6, gp, false);
          const nBulb = new THREE.Mesh(new THREE.SphereGeometry(0.10, 8, 6), porchBulbMat);
          nBulb.position.set(twX, ty + (twH / 4) - 0.28, twZ + 0.25); gp.add(nBulb); registerPorchBulb(nBulb);
        }
      }
      // Tall Sleek Dark-Bronze Cross crowning the Bell Tower peak!
      box(0.16, 2.55, 0.16, darkBronze, twX, twH + 1.55, twZ, gp);
      box(1.35, 0.16, 0.16, darkBronze, twX, twH + 2.05, twZ, gp);
      addCol(p.x + twX, p.z + twZ, 2.4, 2.4, 99);

      // Warm Architectural Night Illumination for Sanctuary Portico & 4-Tier Bell Tower!
      const gLight1 = new THREE.PointLight('#ffdf9c', 0, 22, 1.5);
      gLight1.position.set(naveX, 3.6, porZ + 1.0); gp.add(gLight1);
      nightLights.push({ light: gLight1, maxI: 4.8 });
      const gLight2 = new THREE.PointLight('#ffd688', 0, 18, 1.5);
      gLight2.position.set(twX, 8.5, twZ + 1.4); gp.add(gLight2);
      nightLights.push({ light: gLight2, maxI: 4.5 });

      addCol(p.x + naveX, p.z + naveZ, naveW + 0.2, naveD + 0.2, 99);
      addCol(p.x + wingX, p.z + naveZ - 0.2, wingW + 0.2, wingD + 0.2, 99);
      reserve(p.x - 13.5, p.z - 12.5, p.x + 14.5, -85.5);
      p._view = { x: p.x + 1.5, z: -86.2, lookX: p.x + 1.0, lookZ: p.z, pitch: 0.06 };
    },

    kampus(p) {
      // Grand 1:1 Modern Universitas Suka Maju (faithful to desain objek/kampus sukamaju.webp!)
      // Footprint: 62m wide x 24m deep, 19.8m tall, centered at (0, -125), front drop-off plaza connecting smoothly to Jl. Merdeka (z = -100)!
      p._wx = p.w; p._wz = p.d + 25;
      const gp = new THREE.Group(); gp.position.set(p.x, 0, p.z); root.add(gp);

      const pureWhite = texMat('#f6f7f9', 'stucco', 6, 2, 0.80, 0.04);
      const warmWhite = texMat('#ebeae6', 'stucco', 4, 2, 0.84, 0.03);
      const smokedGlass = glossMat('#3c393a', 0.14, 0.42);
      const louverDark = glossMat('#2b292c', 0.38, 0.45);
      const goldMetal = glossMat('#f2c029', 0.22, 0.72);
      const goldDeep = glossMat('#d8a018', 0.28, 0.68);
      const campusWin = winMat(); // warms up smoothly at dusk/night!

      // ---------------- 1. GRAND CAMPUS PLAZA, DRIVEWAY & FRONT LAWN (walkable & driveable from Jl. Merdeka!)
      box(68, 0.08, 25, texMat('#d4d2cc', 'paving', 18, 7, 0.86), 0, 0.04, 15.5, gp, 0, false);
      box(66, 0.09, 6.2, texMat('#464a54', 'asphaltPlain', 12, 2, 0.82), 0, 0.05, 19.5, gp, 0, false); // front drop-off driveway
      addSurface(p.x, p.z + 15.5, 68, 25, 0.09);

      // ---------------- 2. LEFT SLANTED GEOMETRIC WHITE-RIBBON WING (localX: -30.5 .. +4.5, h = 19.2m!)
      // Recessed main dark-smoked glass structural core (slanted slightly via stepped terrace tiers!)
      const lwX = -13.0, lwW = 32.0, lwH = 19.0;
      box(lwW, lwH, p.d - 2.0, smokedGlass, lwX, lwH / 2, -0.8, gp);
      // Warm glowing interior curtain-wall strips behind the smoked facade (lights up warmly at dusk!)
      for (let fl = 0; fl < 5; fl++) {
        const fy = 2.0 + fl * 3.55;
        const glStrip = new THREE.Mesh(new THREE.PlaneGeometry(lwW - 2.0, 1.85), campusWin);
        glStrip.position.set(lwX, fy, p.d / 2 - 1.72); gp.add(glStrip);
      }

      // Dramatic Slanted Side Cheek Blades giving the signature outward-leaning trapezoidal silhouette!
      const slantL = box(1.35, 19.6, 4.2, pureWhite, -28.6, 9.6, p.d / 2 - 1.2, gp);
      slantL.rotation.z = 0.145; // leans boldly outward to the left as it rises!
      const slantR = box(1.35, 19.6, 4.2, pureWhite, 3.0, 9.6, p.d / 2 - 1.2, gp);
      slantR.rotation.z = -0.145; // leans boldly outward to the right as it rises!
      // Top bold white roof crown beam spanning the slanted left wing
      box(35.0, 1.35, 3.6, pureWhite, -12.8, 19.0, p.d / 2 - 1.2, gp);

      // ICONIC STEPPED ZIG-ZAG WHITE HORIZONTAL GEOMETRIC RIBBONS + DARK HORIZONTAL LOUVER SHADES!
      // Exact visual rhythm of kampus sukamaju.webp: bold white bands stepping diagonally down toward the center!
      const ribbons = [
        // [xLeft, xRight, y, thickness]
        [-30.0, -4.5, 16.2, 1.15],
        [-29.3, -9.2, 12.6, 1.15],
        [-28.6, -13.8, 9.0, 1.15],
        [-27.9, -18.5, 5.4, 1.15],
        [-27.2, -23.0, 1.8, 1.15],
        // Stepped lower-right diagonal returns connecting to right edge!
        [-4.5, 3.6, 13.0, 1.15],
        [-9.2, 2.9, 9.4, 1.15],
        [-13.8, 2.2, 5.8, 1.15],
        [-18.5, 1.5, 2.2, 1.15],
      ];
      for (const [x1, x2, ry, rh] of ribbons) {
        box(x2 - x1, rh, 1.85, pureWhite, (x1 + x2) / 2, ry, p.d / 2 - 0.55, gp);
      }
      // Vertical/diagonal white connectors linking each stepped ribbon zig-zag!
      for (const [cx, yTop, yBot] of [[-4.5, 16.2, 13.0], [-9.2, 12.6, 9.4], [-13.8, 9.0, 5.8], [-18.5, 5.4, 2.2]]) {
        const ch = yTop - yBot + 1.1;
        const diag = box(1.15, ch, 1.85, pureWhite, cx + 0.35, (yTop + yBot) / 2, p.d / 2 - 0.55, gp);
        diag.rotation.z = 0.24;
      }
      // Upper-right cutout architectural frame bars + horizontal dark louver fins between white bands!
      box(7.8, 0.85, 1.6, pureWhite, -0.2, 15.8, p.d / 2 - 0.65, gp, 0, false);
      for (let fl = 0; fl < 4; fl++) {
        const ly = 3.5 + fl * 3.6;
        const lx1 = -27.5 - fl * 0.55, lx2 = -15.5 + fl * 3.5;
        for (let k = 0; k < 3; k++) {
          box(lx2 - lx1, 0.14, 0.55, louverDark, (lx1 + lx2) / 2, ly + k * 0.32, p.d / 2 - 0.25, gp, 0, false);
        }
      }

      // ---------------- 3. CENTER RECESSED ATRIUM CONNECTOR (localX: +3.0 .. +11.8, h = 17.6m)
      box(9.6, 17.6, p.d - 4.2, smokedGlass, 7.4, 8.8, -1.8, gp);
      for (let fl = 0; fl < 5; fl++) {
        const fy = 2.6 + fl * 3.35;
        box(9.8, 0.95, 1.5, pureWhite, 7.4, fy, p.d / 2 - 3.2, gp);
        const aw = new THREE.Mesh(new THREE.PlaneGeometry(8.6, 1.85), campusWin);
        aw.position.set(7.4, fy - 1.45, p.d / 2 - 3.85); gp.add(aw);
      }

      // ---------------- 4. RIGHT VERTICAL-FIN ACADEMIC TOWER (localX: +11.6 .. +30.6, h = 19.8m!)
      const rwX = 21.1, rwW = 19.0, rwH = 19.8;
      box(rwW, rwH, p.d - 1.6, smokedGlass, rwX, rwH / 2, -0.6, gp);
      // Horizontal floor spandrel bands + warm night windows on right tower
      for (let fl = 0; fl < 5; fl++) {
        const fy = 1.9 + fl * 3.65;
        box(rwW + 0.1, 0.85, 0.4, warmWhite, rwX, fy + 1.7, p.d / 2 - 1.35, gp, 0, false);
        const rwWin = new THREE.Mesh(new THREE.PlaneGeometry(rwW - 0.8, 2.2), campusWin);
        rwWin.position.set(rwX, fy, p.d / 2 - 1.32); gp.add(rwWin);
      }
      // 8 Iconic Full-Height Pure-White Vertical Architectural Fin Blades (sirip vertikal putih!)
      const finCount = 8;
      for (let i = 0; i < finCount; i++) {
        const fx = 12.0 + i * (18.2 / (finCount - 1));
        box(0.68, rwH + 0.6, 1.85, pureWhite, fx, rwH / 2 + 0.2, p.d / 2 - 0.65, gp);
      }
      // Side facade vertical fins on East & West ends so 360° silhouette looks architectural!
      for (let s = -2; s <= 2; s++) {
        box(0.55, rwH, 0.72, pureWhite, 30.7, rwH / 2, s * 4.2, gp, 0, false);
      }

      // Official Universitas Suka Maju Crest Medallion + Bold Metallic Gold Title right on the Vertical-Fin Tower!
      const usmLogoTex = (() => {
        const c = document.createElement('canvas'); c.width = 512; c.height = 512;
        const ctx = c.getContext('2d');
        const drawFrame = (img) => {
          ctx.clearRect(0, 0, 512, 512);
          ctx.save();
          ctx.beginPath(); ctx.arc(256, 256, 246, 0, Math.PI * 2); ctx.fillStyle = '#181a22'; ctx.fill();
          ctx.lineWidth = 14; ctx.strokeStyle = '#f2c029'; ctx.stroke();
          ctx.beginPath(); ctx.arc(256, 256, 224, 0, Math.PI * 2); ctx.clip();
          if (img) {
            const side = Math.min(img.width, img.height);
            const sx = (img.width - side) / 2, sy = (img.height - side) / 2;
            ctx.drawImage(img, sx, sy, side, side, 28, 28, 456, 456);
          } else {
            ctx.fillStyle = '#f2c029'; ctx.font = 'bold 56px Segoe UI'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
            ctx.fillText('USM', 256, 256);
          }
          ctx.restore();
          tex.needsUpdate = true;
        };
        const tex = new THREE.CanvasTexture(c);
        tex.colorSpace = THREE.SRGBColorSpace;
        drawFrame(null);
        const img = new Image();
        img.onload = () => drawFrame(img);
        img.src = '/web/assets/logo_usm.jpg';
        return tex;
      })();
      const usmMat = new THREE.MeshBasicMaterial({ map: usmLogoTex, transparent: true });
      const facadeCrest = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 4.2), usmMat);
      facadeCrest.position.set(rwX, 16.6, p.d / 2 + 0.42);
      gp.add(facadeCrest);

      // Bold Illuminated Metallic-Gold "UNIVERSITAS SUKA MAJU" Title Banner spanning cleanly across the right tower fins!
      const titleTex = makeNeonSignTex((ctx, W, H) => {
        ctx.clearRect(0, 0, W, H);
        ctx.shadowColor = 'rgba(0,0,0,0.85)'; ctx.shadowBlur = 12; ctx.shadowOffsetY = 6;
        ctx.fillStyle = '#f7ca3e';
        ctx.font = '900 62px Georgia'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('UNIVERSITAS SUKA MAJU', W / 2, H / 2);
        ctx.lineWidth = 2.5; ctx.strokeStyle = '#9c6e0e';
        ctx.strokeText('UNIVERSITAS SUKA MAJU', W / 2, H / 2);
      }, 1024, 140);
      const titleMat = new THREE.MeshStandardMaterial({
        map: titleTex, emissiveMap: titleTex, emissive: new THREE.Color('#ffd452'),
        emissiveIntensity: 0.35, transparent: true, roughness: 0.25, metalness: 0.65,
      });
      neonMats.push({ mat: titleMat, dayI: 0.25, nightI: 1.25 });
      const titleMesh = new THREE.Mesh(new THREE.PlaneGeometry(18.2, 2.3), titleMat);
      titleMesh.position.set(rwX, 13.0, p.d / 2 + 0.48);
      gp.add(titleMesh);

      // ---------------- 5. ICONIC GOLDEN INTERLOCKING SCULPTURAL RING ENTRANCE PORTAL (Gerbang Cincin Emas — clean open drive-through arch!)
      const ringCenter = new THREE.Vector3(4.5, 0.0, p.d / 2 + 4.8);
      const makeGoldRingArch = (rx, ry, zOff, tiltY, tiltX, tubeR, mat) => {
        const pts = [];
        for (let i = 0; i <= 24; i++) {
          const a = -0.14 * Math.PI + (i / 24) * 1.28 * Math.PI; // sweeps cleanly from right ground up over arch to left ground (zero bottom road bar!)
          const lx = Math.cos(a) * rx;
          const ly = Math.max(0, Math.sin(a) * ry + ry * 0.34);
          pts.push(new THREE.Vector3(lx, ly, 0));
        }
        const curve = new THREE.CatmullRomCurve3(pts);
        const mesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 32, tubeR, 10, false), mat);
        mesh.position.set(ringCenter.x, ringCenter.y, ringCenter.z + zOff);
        mesh.rotation.set(tiltX, tiltY, 0);
        mesh.castShadow = true;
        gp.add(mesh);
      };
      // 3 Sweeping Interlocking Golden Sculptural Ribbons arching dramatically over the grand entrance drop-off!
      makeGoldRingArch(7.4, 4.6, 0.0, 0.16, 0.14, 0.48, goldMetal);
      makeGoldRingArch(6.9, 4.9, 0.8, -0.22, -0.10, 0.38, goldDeep);
      makeGoldRingArch(7.8, 4.3, -0.7, 0.32, -0.16, 0.32, goldMetal);
      // Solid golden anchor pedestals (leaving central 10m drive-through opening wide open!)
      addCol(p.x + ringCenter.x - 6.8, p.z + ringCenter.z, 1.8, 2.2, 99);
      addCol(p.x + ringCenter.x + 6.8, p.z + ringCenter.z, 1.8, 2.2, 99);

      // ---------------- 6. MODERN POS SATPAM + ORNAMENTAL GREEN & AUTUMN CAMPUS TREES + NIGHT LIGHTS!
      // Sleek modern white & gold Pos Satpam (Pak Satpam!) tucked neatly on East entrance edge
      const psX = 24.5, psZ = 21.5;
      box(3.8, 2.9, 2.8, pureWhite, psX, 1.45, psZ, gp);
      box(4.2, 0.24, 3.2, goldMetal, psX, 2.95, psZ, gp);
      const psW = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.3), campusWin);
      psW.position.set(psX, 1.65, psZ + 1.42); gp.add(psW);
      sign('POS SATPAM USM', '#1e2432', '#f7ca3e', 3.4, 0.48, psX, 2.55, psZ + 1.45, 0, gp);
      addCol(p.x + psX, p.z + psZ, 3.9, 2.9, 99);

      // Ornamental Campus Trees (vibrant green & warm autumn-orange accent trees matching kampus sukamaju.webp!)
      const campusTrees = [
        [-24.5, 17.2, 1.15, '#c85a24'], [-15.5, 17.5, 1.25, '#468434'], [-6.5, 17.2, 1.10, '#c45820'],
        [15.0, 17.5, 1.40, '#3e7c2e'], [21.5, 17.2, 1.10, '#c85a24'], [28.5, 17.2, 1.15, '#c85a24'],
      ];
      for (const [tx, tz, ts, tCol] of campusTrees) {
        cyl(0.18 * ts, 0.26 * ts, 2.8 * ts, '#5c4430', tx, 1.4 * ts, tz, 7, gp);
        const cMat = texMat(tCol, 'foliage', 2, 2, 0.88);
        const cr = new THREE.Mesh(leafCrownGeo, cMat);
        cr.scale.set(1.85 * ts, 2.35 * ts, 1.85 * ts);
        cr.position.set(tx, 3.8 * ts, tz); cr.castShadow = true; gp.add(cr);
        addCol(p.x + tx, p.z + tz, 0.65 * ts, 0.65 * ts, 99);
      }

      // Campus Front Driveway Streetlamps + Night Architectural Uplights on Golden Rings & USM Tower!
      for (const lx of [-26, -12, 14, 28]) {
        lamp(p.x + lx, p.z + 23.0, Math.PI);
      }
      const ringGlow = new THREE.PointLight('#ffd254', 0, 22, 1.5);
      ringGlow.position.set(ringCenter.x, 4.8, ringCenter.z + 1.5); gp.add(ringGlow);
      nightLights.push({ light: ringGlow, maxI: 5.5 });
      const towerGlow = new THREE.PointLight('#fff0d2', 0, 26, 1.4);
      towerGlow.position.set(rwX, 13.0, p.d / 2 + 4.5); gp.add(towerGlow);
      nightLights.push({ light: towerGlow, maxI: 4.5 });

      addCol(p.x - 13.0, p.z - 0.8, 32.0, p.d - 1.6, 99);
      addCol(p.x + 7.4, p.z - 1.8, 9.6, p.d - 3.8, 99);
      addCol(p.x + 21.1, p.z - 0.6, 19.0, p.d - 1.4, 99);
      reserve(p.x - p.w / 2 - 2, p.z - p.d / 2 - 2, p.x + p.w / 2 + 2, p.z + 26);
      p._view = { x: p.x + 2, z: -86, lookX: p.x, lookZ: p.z, pitch: 0.08 };
    },

    minimarket(p) {
      // Modern 1:1 Red-and-White Minimarket 24 Jam + Curved-Roof Outdoor Cafe Seating Patio (faithful to minimarket.webp!)
      // Positioned at (-22, 14.0), face: Math.PI -> faces North (-Z) toward Jl. Raya (sidewalk z = 6.8)!
      const ry = p.face !== undefined ? p.face : Math.PI;
      p._ry = ry; p._wx = p.w; p._wz = p.d;
      const gp = new THREE.Group(); gp.position.set(p.x, 0, p.z); gp.rotation.y = ry; root.add(gp);

      const whiteWall = texMat('#f6f7f9', 'stucco', 2, 1, 0.84, 0.02);
      const graySide = texMat('#7e828a', 'stucco', 2, 1, 0.88, 0.02);
      const redBrand = glossMat('#d61f26', 0.28, 0.18);
      const zincCorrug = texMat('#cfd4dc', 'zinc', 6, 2, 0.42, 0.46);
      const patioTile = texMat('#3e424c', 'paving', 4, 4, 0.82, 0.06);
      const apronPave = texMat('#c8c4b8', 'paving', 6, 3, 0.86, 0.02);
      const miniWin = winMat();

      // ---------------- 1. PAVED FORECOURT APRON TO Jl. RAYA + WALKABLE SIDE CAFE PATIO DECK!
      box(14.0, 0.06, 13.0, apronPave, 0, 0.03, 1.2, gp, 0, false);
      addLocalSurface(p.x, p.z, ry, 0, 1.2, 14.0, 13.0, 0.06);
      // Raised dark-tiled outdoor cafe terrace on Left side (localX: -6.2 .. -1.2, localZ: -2.2 .. +4.2)
      box(5.0, 0.22, 6.4, patioTile, -3.7, 0.11, 1.0, gp, 0, false);
      box(5.2, 0.16, 6.6, '#d8dadf', -3.7, 0.08, 1.0, gp, 0, false);
      addLocalSurface(p.x, p.z, ry, -3.7, 1.0, 5.0, 6.4, 0.22);

      // ---------------- 2. MAIN MODERN STOREFRONT (Right Wing: localX = -1.2 .. +6.4, localZ = -4.2 .. +3.6)
      const H = 4.25;
      box(7.6, H, 7.8, whiteWall, 2.6, H / 2, -0.3, gp);
      box(0.28, H + 0.15, 8.2, graySide, 6.45, (H + 0.15) / 2, -0.3, gp, 0, false); // right architectural gray wing wall
      // Bright RED rooftop fascia parapet + crisp white base band ("MINIMARKET 24 JAM")
      box(7.4, 0.86, 0.34, redBrand, 2.5, H + 0.46, 3.55, gp);
      sign('MINIMARKET 24 JAM', '#d61f26', '#ffffff', 6.8, 0.72, 2.5, H + 0.46, 3.74, 0, gp);
      // Signature projecting corrugated silver-gray slatted wrap-around overhang awning!
      box(8.0, 0.78, 1.45, zincCorrug, 2.7, 3.42, 4.10, gp);
      box(7.9, 0.10, 1.40, '#e6e8ec', 2.7, 3.02, 4.10, gp, 0, false);

      // Tall Front Glass Storefront + Iconic Red-Framed Double Automatic Entry Door + Entry Step!
      box(1.95, 2.58, 0.18, redBrand, 0.55, 1.40, 3.60, gp, 0, false); // bright red door portal frame
      const mDoor = new THREE.Mesh(new THREE.PlaneGeometry(1.48, 2.38), miniWin);
      mDoor.position.set(0.55, 1.32, 3.70); gp.add(mDoor);
      box(0.06, 2.38, 0.04, '#e6e8ec', 0.55, 1.32, 3.72, gp, 0, false);
      box(2.3, 0.14, 0.95, '#d6d4cc', 0.55, 0.07, 4.15, gp, 0, false); // front entrance step
      addLocalSurface(p.x, p.z, ry, 0.55, 4.15, 2.3, 0.95, 0.14);
      // 2 Tall flanking showroom glass windows + patio-facing side display window
      for (const wx of [2.95, 4.95]) {
        box(1.75, 2.52, 0.12, '#dfe3ea', wx, 1.56, 3.60, gp, 0, false);
        const pw = new THREE.Mesh(new THREE.PlaneGeometry(1.56, 2.32), miniWin);
        pw.position.set(wx, 1.56, 3.67); gp.add(pw);
      }
      const sideGlass = new THREE.Mesh(new THREE.PlaneGeometry(3.8, 2.45), miniWin);
      sideGlass.rotation.y = -Math.PI / 2; sideGlass.position.set(-1.22, 1.65, 1.3); gp.add(sideGlass);

      // ---------------- 3. ICONIC 3-STRIPE RED-WHITE CORNER LIGHTBOX + CURVED BARREL-VAULT CAFE PATIO!
      // Signature projecting White-Red-White stacked architectural corner box (exact minimarket.webp!)
      box(3.3, 0.52, 3.2, whiteWall, -1.75, 3.92, 2.45, gp);
      box(3.36, 0.88, 3.26, redBrand, -1.75, 3.24, 2.45, gp);
      box(3.3, 0.46, 3.2, whiteWall, -1.75, 2.58, 2.45, gp);
      sign('24 JAM', '#d61f26', '#ffffff', 2.2, 0.62, -2.15, 3.24, 4.10, 0, gp);
      sign('OPEN 24H', '#d61f26', '#ffffff', 2.8, 0.65, -3.45, 3.24, 2.45, -Math.PI / 2, gp);

      // Curved silver corrugated barrel-vault canopy arcing over the outdoor seating cafe!
      const archSegs = 8;
      for (let i = 0; i < archSegs; i++) {
        const a0 = -Math.PI * 0.44 + (i / archSegs) * Math.PI * 0.88;
        const a1 = -Math.PI * 0.44 + ((i + 1) / archSegs) * Math.PI * 0.88;
        const am = (a0 + a1) / 2;
        const r = 2.65;
        const z0 = 0.8 + Math.sin(a0) * r, y0 = 2.15 + Math.cos(a0) * 1.45;
        const z1 = 0.8 + Math.sin(a1) * r, y1 = 2.15 + Math.cos(a1) * 1.45;
        const slen = Math.hypot(z1 - z0, y1 - y0) + 0.06;
        const seg = box(4.9, 0.10, slen, zincCorrug, -3.7, (y0 + y1) / 2, (z0 + z1) / 2, gp, 0, false);
        seg.rotation.x = -Math.atan2(y1 - y0, z1 - z0);
      }
      // Red steel side beams, vertical posts, & red perimeter railing fence along Left edge (localX = -6.15)
      box(0.14, 0.18, 6.4, redBrand, -6.12, 2.75, 1.0, gp, 0, false);
      box(0.10, 0.08, 6.2, redBrand, -6.12, 1.15, 1.0, gp, 0, false);
      for (const pz of [-2.0, 0.0, 2.0, 4.0]) {
        box(0.12, 2.8, 0.12, redBrand, -6.12, 1.45, pz, gp);
        addLocalCol(p.x, p.z, ry, -6.12, pz, 0.25, 0.25, 2.9);
      }
      addLocalCol(p.x, p.z, ry, -6.12, 1.0, 0.22, 6.2, 1.25); // red patio side railing collider
      // Bright Yellow-Red Hanging Promo Banner ("SUSU MURAH!! PROMO HEMAT!") facing left/front!
      const promoTex = makeNeonSignTex((ctx, W, Hc) => {
        ctx.fillStyle = '#ffe63b'; ctx.fillRect(0, 0, W, Hc);
        ctx.strokeStyle = '#d61f26'; ctx.lineWidth = 10; ctx.strokeRect(5, 5, W - 10, Hc - 10);
        ctx.fillStyle = '#d61f26'; ctx.font = '900 42px Segoe UI'; ctx.textAlign = 'center';
        ctx.fillText('PROMO HEMAT • SUSU MURAH!!', W / 2, 46);
        const cols = ['#2563eb', '#16a34a', '#dc2626', '#f59e0b', '#0891b2'];
        for (let i = 0; i < 5; i++) {
          ctx.fillStyle = cols[i]; ctx.fillRect(28 + i * 94, 62, 72, 68);
          ctx.fillStyle = '#dc2626'; ctx.fillRect(24 + i * 94, 134, 80, 28);
          ctx.fillStyle = '#ffffff'; ctx.font = 'bold 18px Segoe UI';
          ctx.fillText('Rp19.900', 64 + i * 94, 154);
        }
      }, 512, 176);
      const promoMesh = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 0.92), new THREE.MeshStandardMaterial({ map: promoTex, roughness: 0.55, side: THREE.DoubleSide }));
      promoMesh.rotation.y = -Math.PI / 2; promoMesh.position.set(-6.18, 2.15, 1.0); gp.add(promoMesh);

      // 2 Outdoor Cafe Tables & Chairs + Front Corner Concrete Planter Box with Ornamental Grass!
      for (const tz of [-0.4, 2.1]) {
        box(1.35, 0.08, 1.15, '#4c3424', -3.7, 0.96, tz, gp, 0, false);
        cyl(0.06, 0.08, 0.72, '#222630', -3.7, 0.58, tz, 6, gp, false);
        for (const sx of [-0.75, 0.75]) {
          box(0.45, 0.48, 0.45, '#6b472d', -3.7 + sx, 0.46, tz, gp, 0, false);
          box(0.08, 0.52, 0.45, '#593a24', -3.7 + sx * 1.25, 0.84, tz, gp, 0, false);
        }
        addLocalCol(p.x, p.z, ry, -3.7, tz, 1.6, 1.2, 1.0);
      }
      box(3.4, 0.42, 0.85, '#cfd2d8', -3.6, 0.21, 4.35, gp, 0, false); // front corner planter box
      for (let gx = -5.0; gx <= -2.2; gx += 0.35) {
        box(0.14, 0.65, 0.14, '#4d8c32', gx, 0.65, 4.35, gp, (gx * 2) % 1, false);
      }
      addLocalCol(p.x, p.z, ry, -3.6, 4.35, 3.5, 0.92, 0.8);

      // Night Interior & Patio Illumination
      const mLight = new THREE.PointLight('#fff6e0', 0, 16, 1.5);
      mLight.position.set(-2.0, 2.9, 2.2); gp.add(mLight);
      nightLights.push({ light: mLight, maxI: 4.0 });

      addLocalCol(p.x, p.z, ry, 2.6, -0.3, 7.8, 8.0, 99);
      reserve(p.x - p.w / 2 - 2.0, 6.8, p.x + p.w / 2 + 2.0, p.z + p.d / 2 + 2.0);
      p._view = { x: p.x + 2, z: 4.0, lookX: p.x, lookZ: p.z, pitch: 0.02 };
    },

    bank(p) {
      // Grand 1:1 Neo-Classical Marble-White & Dark-Glass Bank Temple (faithful to desain objek/bank.jpg!)
      // Positioned at (13.5, -14.5), facing South (+Z) toward Jl. Raya (sidewalk z = -6.8)!
      p._wx = p.w; p._wz = p.d;
      const gp = new THREE.Group(); gp.position.set(p.x, 0, p.z); root.add(gp);

      const marbleMat = texMat('#f3f4f6', 'stucco', 2, 2, 0.78, 0.04);
      const marbleTrim = glossMat('#e4e7ec', 0.36, 0.08);
      const darkMullion = glossMat('#1c222e', 0.34, 0.45);
      const goldCoin = glossMat('#d8b25a', 0.24, 0.78);
      const woodDoor = texMat('#6a3a1e', 'wood', 1, 2, 0.65, 0.06);
      const bankGlass = winMat();

      // ---------------- 1. GRAND 4-STEP WIDE WHITE MARBLE STAIRCASE & RAISED PLINTH (100% WALKABLE!)
      box(12.2, 0.06, 9.5, texMat('#cfd2d6', 'paving', 6, 4, 0.85), 0, 0.03, 3.2, gp, 0, false);
      addSurface(p.x, p.z + 3.2, 12.2, 9.5, 0.06);
      box(p.w, 0.76, p.d, marbleMat, 0, 0.38, -0.4, gp);
      addSurface(p.x, p.z - 0.4, p.w, p.d, 0.76);
      // 4 crisp wide marble entrance steps descending smoothly toward Jl. Raya!
      for (let st = 0; st < 4; st++) {
        const sy = 0.16 * (4 - st);
        const sz = 4.95 + st * 0.42;
        const sw = p.w - 0.4 + st * 0.35;
        box(sw, sy, 0.46, marbleTrim, 0, sy / 2, sz, gp, 0, false);
        addSurface(p.x, p.z + sz, sw, 0.50, sy);
      }

      // ---------------- 2. 2-STORY DARK-GLASS CURTAIN WALL CORE BEHIND THE CLASSICAL COLONNADE!
      const coreW = 9.4, coreH = 6.2, coreD = 7.4, coreZ = -1.6;
      box(coreW, coreH, coreD, '#202838', 0, 0.76 + coreH / 2, coreZ, gp);
      // Reflective glass curtain wall panels + crisp dark grid mullions on Front, West, & East facades!
      for (const [fx, fy, fz, fw, fh, ry] of [
        [0, 3.86, coreZ + coreD / 2 + 0.04, coreW - 0.2, coreH - 0.25, 0],
        [-coreW / 2 - 0.04, 3.86, coreZ, coreD - 0.2, coreH - 0.25, -Math.PI / 2],
        [coreW / 2 + 0.04, 3.86, coreZ, coreD - 0.2, coreH - 0.25, Math.PI / 2],
      ]) {
        const pane = new THREE.Mesh(new THREE.PlaneGeometry(fw, fh), bankGlass);
        pane.position.set(fx, fy, fz); pane.rotation.y = ry; gp.add(pane);
      }
      // Horizontal floor spandrel & vertical curtain-wall mullions
      box(coreW + 0.18, 0.24, coreD + 0.18, marbleTrim, 0, 3.92, coreZ, gp, 0, false);
      for (let mx = -4.2; mx <= 4.3; mx += 1.4) {
        box(0.08, coreH, 0.10, darkMullion, mx, 3.86, coreZ + coreD / 2 + 0.05, gp, 0, false);
      }
      for (let mz = coreZ - 3.2; mz <= coreZ + 3.3; mz += 1.6) {
        for (const s of [-1, 1]) box(0.10, coreH, 0.08, darkMullion, s * (coreW / 2 + 0.05), 3.86, mz, gp, 0, false);
      }
      // Rich Mahogany-Framed Double Glass Entrance Portal centered behind the pillars!
      box(3.0, 3.2, 0.36, marbleMat, 0, 2.36, coreZ + coreD / 2 + 0.14, gp, 0, false);
      box(2.15, 2.55, 0.14, woodDoor, 0, 2.04, coreZ + coreD / 2 + 0.30, gp, 0, false);
      const bDoorGlass = new THREE.Mesh(new THREE.PlaneGeometry(1.82, 2.25), bankGlass);
      bDoorGlass.position.set(0, 2.04, coreZ + coreD / 2 + 0.39); gp.add(bDoorGlass);
      box(0.08, 2.25, 0.06, woodDoor, 0, 2.04, coreZ + coreD / 2 + 0.40, gp, 0, false);

      // ---------------- 3. FOUR TALL FLUTED CLASSICAL WHITE MARBLE COLUMNS + TRIANGULAR PEDIMENT ("BANK"!)
      const colH = 6.25, colZ = 4.25;
      for (const cx of [-4.6, -1.65, 1.65, 4.6]) {
        box(1.05, 0.26, 1.05, marbleTrim, cx, 0.89, colZ, gp);                  // square column plinth
        cyl(0.42, 0.48, 0.22, marbleMat, cx, 1.12, colZ, 14, gp, false);       // molded base ring
        cyl(0.32, 0.38, colH - 0.65, marbleMat, cx, 1.2 + (colH - 0.65) / 2, colZ, 16, gp); // tall classical shaft!
        cyl(0.46, 0.34, 0.24, marbleTrim, cx, 0.76 + colH - 0.24, colZ, 14, gp, false); // ionic capital
        box(0.98, 0.20, 0.98, marbleMat, cx, 0.76 + colH - 0.04, colZ, gp, 0, false);
        addCol(p.x + cx, p.z + colZ, 0.95, 0.95, 99);
      }
      // Classical Entablature Architrave + Molded Cornice + Triangular Marble Pediment Gable!
      const entY = 0.76 + colH + 0.38; // 7.39m
      box(p.w + 0.7, 0.72, p.d + 0.8, marbleMat, 0, entY, -0.1, gp);
      box(p.w + 1.1, 0.24, p.d + 1.2, marbleTrim, 0, entY + 0.42, -0.1, gp, 0, false);
      // Sculpted Triangular Classical Pediment Prism (ExtrudeGeometry!)
      const pedW = p.w + 0.6, pedH = 3.15, pedD = p.d + 0.7;
      const pedShape = new THREE.Shape();
      pedShape.moveTo(-pedW / 2, 0);
      pedShape.lineTo(pedW / 2, 0);
      pedShape.lineTo(0, pedH);
      pedShape.closePath();
      const pedGeo = new THREE.ExtrudeGeometry(pedShape, { depth: pedD, bevelEnabled: false });
      pedGeo.translate(0, 0, -pedD / 2);
      const pedMesh = new THREE.Mesh(pedGeo, marbleMat);
      pedMesh.position.set(0, entY + 0.50, -0.1);
      pedMesh.castShadow = true; pedMesh.receiveShadow = true;
      gp.add(pedMesh);
      // Sloped marble raking cornice overhang along the two roof gables
      const slopeL = Math.hypot(pedW / 2 + 0.45, pedH + 0.15);
      const slopeAng = Math.atan2(pedH, pedW / 2);
      for (const s of [-1, 1]) {
        const eaves = box(slopeL, 0.26, pedD + 0.6, marbleTrim, s * (pedW / 4 + 0.08), entY + 0.58 + pedH / 2, -0.1, gp);
        eaves.rotation.z = -s * slopeAng;
      }
      // Iconic Embossed Dark-Metallic "BANK" Sign + Sculpted Gold Coin Medallion inside the Marble Pediment!
      const bankSignTex = makeNeonSignTex((ctx, W, Hc) => {
        ctx.clearRect(0, 0, W, Hc);
        ctx.shadowColor = 'rgba(0,0,0,0.45)'; ctx.shadowBlur = 10; ctx.shadowOffsetY = 5;
        ctx.fillStyle = '#1f2532'; ctx.font = '900 112px Georgia'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('BANK', W / 2, Hc / 2 + 6);
      }, 512, 160);
      const bankSignMesh = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 1.38), new THREE.MeshStandardMaterial({ map: bankSignTex, transparent: true, roughness: 0.35, metalness: 0.45 }));
      bankSignMesh.position.set(0, entY + 1.48, -0.1 + pedD / 2 + 0.04); gp.add(bankSignMesh);
      const coin = cyl(0.56, 0.56, 0.12, goldCoin, 0, entY + 2.55, -0.1 + pedD / 2 + 0.05, 18, gp, false);
      coin.rotation.x = Math.PI / 2;

      // Glowing 24H ATM Kiosk positioned cleanly on the open East plaza beside the Bank (clear of both columns & Halte Angkot!)
      const atmX = 6.65, atmZ = 0.85;
      box(1.9, 0.10, 1.8, marbleTrim, atmX, 0.05, atmZ, gp, 0, false);
      addSurface(p.x + atmX, p.z + atmZ, 1.9, 1.8, 0.10);
      box(1.38, 2.40, 1.05, '#2452a4', atmX, 1.30, atmZ, gp);
      box(1.52, 0.16, 1.24, marbleMat, atmX, 2.55, atmZ, gp, 0, false); // crisp rain hood over ATM
      box(0.84, 0.62, 0.08, makeNeonMat('#68e4ff', 0.2, 1.4), atmX, 1.52, atmZ + 0.54, gp, 0, false);
      box(0.76, 0.18, 0.14, '#cfd6e2', atmX, 1.02, atmZ + 0.55, gp, 0, false); // keypad ledge
      sign('ATM 24H', '#ffd23f', '#1c2432', 1.22, 0.34, atmX, 2.22, atmZ + 0.55, 0, gp);
      addCol(p.x + atmX, p.z + atmZ, 1.45, 1.15, 99);

      // Night Architectural Uplight illuminating the white columns & pediment
      const bLight = new THREE.PointLight('#fff3d4', 0, 18, 1.5);
      bLight.position.set(0, 6.2, 3.8); gp.add(bLight);
      nightLights.push({ light: bLight, maxI: 4.5 });

      addCol(p.x, p.z + coreZ, coreW + 0.2, coreD + 0.2, 99);
      reserve(p.x - p.w / 2 - 1.4, p.z - p.d / 2 - 1.5, p.x + p.w / 2 + 2.4, -7.0);
      p._view = { x: p.x, z: -3.8, lookX: p.x, lookZ: p.z, pitch: 0.08 };
    },

    pos(p) {
      // Iconic 1:1 2-Story Vibrant Orange-White-Black Kantor Pos Indonesia (faithful to desain objek/kantor pos.jpg!)
      // Positioned at (-12.5, -14.5), facing South (+Z) toward Jl. Raya (sidewalk z = -6.8)!
      p._wx = p.w; p._wz = p.d;
      const gp = new THREE.Group(); gp.position.set(p.x, 0, p.z); root.add(gp);

      const posOrange = texMat('#f25c19', 'stucco', 2, 2, 0.80, 0.04);
      const posWhite = texMat('#f6f7fa', 'stucco', 2, 2, 0.84, 0.02);
      const blackStone = texMat('#1d2028', 'stone', 2, 3, 0.65, 0.14);
      const darkFrame = glossMat('#22242c', 0.38, 0.32);
      const tileApron = texMat('#d6d4ce', 'paving', 6, 4, 0.86, 0.02);
      const posWin = winMat();

      // ---------------- 1. PAVED FRONT APRON TO Jl. RAYA + WHITE ENTRANCE STEPS (100% WALKABLE!)
      box(11.6, 0.06, 12.0, tileApron, 0, 0.03, 2.2, gp, 0, false);
      addSurface(p.x, p.z + 2.2, 11.6, 12.0, 0.06);
      box(4.6, 0.32, 1.35, posWhite, -0.35, 0.16, 4.1, gp, 0, false);
      box(4.8, 0.16, 0.55, '#e2e4ea', -0.35, 0.08, 4.9, gp, 0, false);
      addSurface(p.x - 0.35, p.z + 4.1, 4.6, 1.35, 0.32);
      addSurface(p.x - 0.35, p.z + 4.9, 4.8, 0.55, 0.16);

      // ---------------- 2. SIGNATURE POS INDONESIA 2-STORY ORANGE-WHITE-BLACK MASSING!
      const H = 6.9;
      // Main building core (orange left/right + crisp recessed white center bay!)
      box(p.w, H, p.d, posOrange, 0, H / 2, -0.4, gp);
      // Taller iconic right vertical orange tower parapet rising cleanly above the roofline (exact kantor pos.jpg!)
      box(3.5, 1.35, 3.6, posOrange, 3.5, H + 0.65, 2.2, gp);
      // Terracotta-brown hip roof peeking cleanly over the left/center section!
      const pRoof = new THREE.Group(); pRoof.position.set(-1.6, 0, -0.8); gp.add(pRoof);
      hipRoof(7.4, 8.2, 2.2, '#7d4434', H - 0.05, pRoof, 0.4);
      // Crisp Pure White Center Recessed Band (both Floor 1 & Floor 2!)
      box(4.2, H - 0.3, 0.20, posWhite, -0.35, H / 2, 4.05, gp, 0, false);
      // Jet-Black Vertical Stone Accent Columns flanking the far-Left & far-Right front window bays!
      box(1.95, 6.1, 0.24, blackStone, -3.75, 3.05, 4.06, gp, 0, false);
      box(2.05, 6.1, 0.24, blackStone, 3.85, 3.05, 4.06, gp, 0, false);
      // Thin white horizontal drip-edge window ledges dividing floors
      box(2.15, 0.10, 0.36, posWhite, -3.75, 3.25, 4.12, gp, 0, false);
      box(2.25, 0.10, 0.36, posWhite, 3.85, 3.25, 4.12, gp, 0, false);

      // Multi-pane Dark-Framed Vertical Windows (Left 2F, Center twin narrow 2F & 1F, Right 2F & 1F — exact kantor pos.jpg!)
      const addPosWin = (wx, wy, ww, wh) => {
        box(ww + 0.16, wh + 0.16, 0.12, darkFrame, wx, wy, 4.14, gp, 0, false);
        const pn = new THREE.Mesh(new THREE.PlaneGeometry(ww, wh), posWin);
        pn.position.set(wx, wy, 4.21); gp.add(pn);
      };
      addPosWin(-3.75, 4.85, 1.45, 2.55); // Left 2F tall twin window
      addPosWin(-3.75, 2.55, 1.35, 0.65); // Left 1F dark transom window
      addPosWin(-1.65, 5.15, 0.62, 1.55); // Center-left narrow 2F window
      addPosWin(1.05, 5.15, 0.62, 1.55);  // Center-right narrow 2F window
      addPosWin(3.85, 4.85, 1.55, 2.35);  // Right 2F tall window
      addPosWin(3.85, 1.65, 1.55, 2.45);  // Right 1F tall lobby window
      // Ground-floor Recessed Glass Double Entrance Door framed in vibrant Pos Orange + twin narrow sidelight windows!
      box(1.95, 2.55, 0.16, posOrange, 0.45, 1.58, 4.12, gp, 0, false);
      const pDoor = new THREE.Mesh(new THREE.PlaneGeometry(1.55, 2.32), posWin);
      pDoor.position.set(0.45, 1.48, 4.21); gp.add(pDoor);
      box(0.06, 2.32, 0.05, darkFrame, 0.45, 1.48, 4.23, gp, 0, false);
      addPosWin(-1.55, 1.55, 0.44, 1.85);
      addPosWin(-0.92, 1.55, 0.44, 1.85);

      // ---------------- 3. PROJECTING ORANGE ENTRANCE CANOPY + ICONIC "POS INDONESIA" BLACK-ORANGE SIGNBOARD!
      box(5.6, 1.55, 1.35, posOrange, -0.15, 3.65, 4.55, gp);
      box(5.7, 0.12, 1.45, posWhite, -0.15, 2.86, 4.55, gp, 0, false);
      const posSignTex = makeNeonSignTex((ctx, W, Hc) => {
        ctx.fillStyle = '#f25c19'; ctx.fillRect(0, 0, W, Hc);
        // Sleek rounded-right jet-black pill inset (exact Pos Indonesia corporate signboard!)
        ctx.fillStyle = '#14161c';
        ctx.beginPath(); ctx.roundRect(10, 10, W - 20, Hc - 20, [10, 68, 68, 10]); ctx.fill();
        ctx.fillStyle = '#f25c19'; ctx.font = '900 54px Segoe UI'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
        ctx.fillText('POS INDONESIA', 38, Hc / 2 + 4);
        // Iconic stylized orange Pos Pigeon-Globe Emblem on right!
        const cx = W - 92, cy = Hc / 2;
        ctx.strokeStyle = '#f25c19'; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.arc(cx, cy, 34, 0, 7); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(cx - 46, cy - 8); ctx.lineTo(cx + 38, cy - 8); ctx.lineTo(cx + 8, cy + 20); ctx.stroke();
        ctx.fillStyle = '#f25c19';
        ctx.beginPath(); ctx.moveTo(cx - 52, cy - 12); ctx.lineTo(cx + 28, cy - 12); ctx.lineTo(cx + 4, cy + 8); ctx.closePath(); ctx.fill();
      }, 640, 148);
      const posSignMat = makeNeonMat('#ffffff', 0.0, 1.15, posSignTex);
      const posSignMesh = new THREE.Mesh(new THREE.PlaneGeometry(5.35, 1.18), posSignMat);
      posSignMesh.position.set(-0.15, 3.82, 5.25); gp.add(posSignMesh);

      // ---------------- 4. LOW BLACK VERTICAL-BAR STEEL FRONT FENCE + ICONIC ORANGE MAILBOX (BIS SURAT)!
      const fz = 6.45;
      for (const [fx, fw] of [[-3.8, 3.0], [3.1, 2.4]]) {
        box(fw, 0.06, 0.06, darkFrame, fx, 1.18, fz, gp, 0, false);
        box(fw, 0.06, 0.06, darkFrame, fx, 0.20, fz, gp, 0, false);
        const nb = Math.max(6, Math.round(fw / 0.24));
        for (let b = 0; b <= nb; b++) {
          cyl(0.018, 0.018, 1.18, darkFrame, fx - fw / 2 + b * (fw / nb), 0.60, fz, 5, gp, false);
        }
        addCol(p.x + fx, p.z + fz, fw + 0.1, 0.22, 1.3);
      }
      // Iconic Orange Kantor Pos Mailbox ("Bis Surat") standing right outside the open gate!
      cyl(0.12, 0.14, 0.9, '#222630', -2.0, 0.45, fz + 0.55, 8, gp);
      box(0.56, 0.78, 0.46, '#f25c19', -2.0, 1.18, fz + 0.55, gp);
      addCol(p.x - 2.0, p.z + fz + 0.55, 0.60, 0.50, 99);

      const pLight = new THREE.PointLight('#ffdfaa', 0, 16, 1.5);
      pLight.position.set(-0.15, 2.7, 4.9); gp.add(pLight);
      nightLights.push({ light: pLight, maxI: 4.0 });

      addCol(p.x, p.z - 0.4, p.w + 0.15, p.d + 0.15, 99);
      reserve(p.x - p.w / 2 - 1.4, p.z - p.d / 2 - 1.5, p.x + p.w / 2 + 1.4, -7.0);
      p._view = { x: p.x, z: -3.5, lookX: p.x, lookZ: p.z, pitch: 0.05 };
    },

    bengkel(p) {
      // Sleek 1:1 Modern Black-Yellow-White Motorcycle Workshop + Pangkalan Ojek (faithful to bengkel motor.jpg!)
      // Positioned at (-47, -13.5), facing South (+Z) toward Jl. Raya (sidewalk z = -6.8)!
      p._wx = p.w; p._wz = p.d;
      const gp = new THREE.Group(); gp.position.set(p.x, 0, p.z); root.add(gp);

      const yellowMain = glossMat('#f2c418', 0.34, 0.18);
      const matteBlack = glossMat('#191b22', 0.44, 0.22);
      const whiteClean = texMat('#f4f5f7', 'stucco', 2, 1, 0.84, 0.02);
      const shopTile = texMat('#dcdde0', 'paving', 5, 5, 0.80, 0.06);
      const apronPave = texMat('#cfd2d6', 'paving', 6, 4, 0.86, 0.02);

      // ---------------- 1. PATTERNED PAVED FORECOURT + WALKABLE OPEN-FRONT WORKSHOP SERVICE BAY!
      box(10.6, 0.06, 6.2, apronPave, 0, 0.03, 3.8, gp, 0, false);
      addSurface(p.x, p.z + 3.8, 10.6, 6.2, 0.06);
      box(p.w, 0.14, 8.4, shopTile, 0, 0.07, -1.0, gp, 0, false); // walkable open workshop floor!
      addSurface(p.x, p.z - 1.0, p.w, 8.4, 0.14);

      // ---------------- 2. OPEN-FRONT INDUSTRIAL SHELL (White/Yellow Interior Walls + Ceiling LED Tubes!)
      const H = 3.85;
      // Back wall, Left wall, Right wall (leaving the entire front open so you can walk right into the service bay!)
      box(p.w, H, 0.36, whiteClean, 0, H / 2, -5.05, gp); // back wall
      box(p.w - 0.4, 1.9, 0.08, yellowMain, 0, 2.75, -4.84, gp, 0, false); // yellow upper interior stripe
      for (const s of [-1, 1]) {
        box(0.36, H, 8.4, whiteClean, s * (p.w / 2 - 0.18), H / 2, -1.0, gp);
        box(0.08, 1.9, 8.0, yellowMain, s * (p.w / 2 - 0.38), 2.75, -1.0, gp, 0, false);
        addCol(p.x + s * (p.w / 2 - 0.18), p.z - 1.0, 0.42, 8.5, 99);
      }
      addCol(p.x, p.z - 5.05, p.w + 0.1, 0.45, 99);
      // Flat roof slab + bright white overhead workshop LED ceiling strips!
      box(p.w + 0.3, 0.28, 8.6, whiteClean, 0, H + 0.10, -1.0, gp);
      for (const lx of [-2.0, 2.0]) {
        box(0.32, 0.06, 5.4, makeNeonMat('#ffffff', 0.4, 1.6), lx, H - 0.05, -0.8, gp, 0, false);
      }

      // ---------------- 3. ICONIC ASYMMETRIC BLACK & CORRUGATED-YELLOW ROOFTOP FASCIA (exact bengkel motor.jpg!)
      // Right matte-black main fascia signboard ("SERVICE, TUNE UP, GANTI OLI")
      box(5.5, 1.75, 0.34, matteBlack, 2.05, H + 0.92, 3.15, gp);
      sign('SERVICE • TUNE UP • GANTI OLI', '#191b22', '#ffffff', 5.1, 0.48, 2.05, H + 0.35, 3.34, 0, gp);
      // Left projecting bold corrugated-yellow ribbed lightbox ("BENGKEL MOTOR / SUKAMAJU")!
      box(4.2, 1.95, 0.56, yellowMain, -2.65, H + 0.98, 3.36, gp);
      for (let rx = -4.6; rx <= -0.7; rx += 0.22) {
        box(0.07, 1.96, 0.08, '#d4a60a', rx, H + 0.98, 3.66, gp, 0, false); // signature vertical yellow ribs!
      }
      const bSignTex = makeNeonSignTex((ctx, W, Hc) => {
        ctx.clearRect(0, 0, W, Hc);
        ctx.fillStyle = '#14161c'; ctx.font = '900 66px Segoe UI'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('BENGKEL', W / 2, Hc * 0.36);
        ctx.font = '900 56px Segoe UI';
        ctx.fillText('MOTOR', W / 2, Hc * 0.72);
      }, 420, 200);
      const bSign = new THREE.Mesh(new THREE.PlaneGeometry(3.8, 1.65), new THREE.MeshBasicMaterial({ map: bSignTex, transparent: true }));
      bSign.position.set(-2.65, H + 0.98, 3.72); gp.add(bSign);

      // ---------------- 4. INTERIOR CUSTOMER SERVICE COUNTER, HYDRAULIC LIFT & BLACK SIDE WING WALLS!
      // Left black-and-yellow striped Customer Service reception desk (exact bengkel motor.jpg!)
      box(2.35, 1.05, 0.85, matteBlack, -3.1, 0.66, 0.8, gp);
      for (let sy = 0.28; sy <= 0.96; sy += 0.16) {
        box(2.38, 0.05, 0.04, yellowMain, -3.1, sy, 1.24, gp, 0, false);
      }
      addCol(p.x - 3.1, p.z + 0.8, 2.45, 0.95, 1.2);
      // Red mechanics tool cabinet & hydraulic motorcycle service lift at back-right!
      box(1.5, 1.25, 0.65, '#d62828', 2.8, 0.76, -4.3, gp);
      box(1.1, 0.22, 2.35, '#d62828', 1.6, 0.25, -2.0, gp, 0, false); // hydraulic bike lift platform
      addCol(p.x + 2.8, p.z - 4.3, 1.6, 0.75, 1.4);

      // Matte-Black Perimeter Forecourt Side Wing Walls with Crisp White Coping (exact bengkel motor.jpg!)
      for (const s of [-1, 1]) {
        const wx = s * (p.w / 2 - 0.10);
        box(0.24, 1.85, 3.0, matteBlack, wx, 0.95, 4.7, gp);
        box(0.30, 0.12, 3.08, whiteClean, wx, 1.92, 4.7, gp, 0, false);
        addCol(p.x + wx, p.z + 4.7, 0.34, 3.1, 2.0);
      }
      // Stacked tires outside west corner
      for (let t = 0; t < 3; t++) cyl(0.32, 0.32, 0.2, '#22202a', -3.8, 0.12 + t * 0.2, 4.9, 12, gp);
      addCol(p.x - 3.8, p.z + 4.9, 0.72, 0.72, 0.85);

      // Beloved Pangkalan Ojek green shelter & bench tucked cleanly on the East (+X) side!
      const ox = p.w / 2 + 2.4;
      box(3.4, 0.45, 0.65, '#7a5232', ox, 0.45, 1.4, gp);
      for (const sx of [-1.4, 1.4]) cyl(0.07, 0.07, 2.5, '#5b5f6b', ox + sx, 1.25, 1.1, 6, gp);
      box(3.8, 0.12, 1.8, '#2f8f5b', ox, 2.55, 1.4, gp);
      sign('PANGKALAN OJEK', '#2f8f5b', '#ffffff', 3.4, 0.46, ox, 2.85, 2.32, 0, gp);
      addCol(p.x + ox, p.z + 1.4, 3.6, 1.8, 2.8);

      const bgLight = new THREE.PointLight('#fff8dc', 0, 16, 1.5);
      bgLight.position.set(0, 3.3, 0.2); gp.add(bgLight);
      nightLights.push({ light: bgLight, maxI: 4.5 });

      reserve(p.x - p.w / 2 - 1.5, p.z - p.d / 2 - 1.5, p.x + p.w / 2 + 4.8, -7.0);
      p._view = { x: p.x + 1.2, z: -3.5, lookX: p.x, lookZ: p.z, pitch: 0.04 };
    },

    pasar(p) {
      // Airy 1:1 Modern White-Truss Open-Air Pasar Sukamaju (faithful to desain objek/pasar.jpg!)
      // Positioned at (92, -24), w = 32, d = 28 -> opens West onto Jl. Pasar (sidewalk x = 70.3)!
      p._wx = p.w; p._wz = p.d;
      const gp = new THREE.Group(); gp.position.set(p.x, 0, p.z); root.add(gp);

      const cobbleDark = texMat('#4a4e56', 'paving', 12, 10, 0.88, 0.04);
      const grassStrip = texMat('#4e8236', 'grass', 6, 2, 0.92);
      const whiteSteel = glossMat('#f4f5f8', 0.34, 0.24);
      const zincRoof = texMat('#c8cfd8', 'zinc', 8, 2, 0.44, 0.45);
      const stallWood = texMat('#8a5a3a', 'wood', 2, 1, 0.82);
      const cageMat = glossMat('#4e6e44', 0.48, 0.28);

      // ---------------- 1. DARK COBBLESTONE MARKET FLOOR, GREEN GRASS MEDIANS & WEST APRON TO Jl. PASAR!
      box(p.w, 0.10, p.d, cobbleDark, 0, 0.05, 0, gp, 0, false);
      box(6.2, 0.08, 12.0, cobbleDark, -p.w / 2 - 2.8, 0.04, 0, gp, 0, false);
      addSurface(p.x, p.z, p.w, p.d, 0.10);
      addSurface(p.x - p.w / 2 - 2.8, p.z, 6.2, 12.0, 0.08);
      // Trimmed green grass median strips flanking the central promenade (exact pasar.jpg!)
      for (const gz of [-3.6, 3.6]) {
        box(p.w - 4.5, 0.12, 2.2, grassStrip, 0, 0.06, gz, gp, 0, false);
      }

      // ---------------- 2. TWO GRAND WHITE-TRUSS OPEN-AIR MARKET PAVILION GALLERIES (North & South Wings!)
      const addTrussGallery = (gz, galW, galD) => {
        const gg = new THREE.Group(); gg.position.set(0, 0, gz); gp.add(gg);
        // Raised light-edged paving pad under each gallery
        box(galW + 0.6, 0.14, galD + 0.6, '#d6d8de', 0, 0.07, 0, gg, 0, false);
        box(galW, 0.16, galD, cobbleDark, 0, 0.08, 0, gg, 0, false);
        addSurface(p.x, p.z + gz, galW + 0.6, galD + 0.6, 0.16);
        // Crisp white square columns with molded stone plinth bases & exposed triangular white gable trusses!
        const colStep = 4.5;
        const nBays = Math.round(galW / colStep);
        const startX = -galW / 2;
        const eaveY = 3.55, ridgeY = 4.95;
        for (let i = 0; i <= nBays; i++) {
          const cx = startX + i * (galW / nBays);
          for (const sz of [-galD / 2 + 0.25, galD / 2 - 0.25]) {
            box(0.46, 0.65, 0.46, '#e8eaef', cx, 0.42, sz, gg); // molded column plinth
            box(0.28, eaveY - 0.4, 0.28, whiteSteel, cx, 0.4 + (eaveY - 0.4) / 2, sz, gg);
            addCol(p.x + cx, p.z + gz + sz, 0.50, 0.50, 99);
          }
          // Exposed triangular white gable truss beam + center king post!
          box(0.18, 0.20, galD, whiteSteel, cx, eaveY, 0, gg, 0, false);
          box(0.14, ridgeY - eaveY, 0.16, whiteSteel, cx, (eaveY + ridgeY) / 2, 0, gg, 0, false);
          const rLen = Math.hypot(galD / 2 + 0.65, ridgeY - eaveY);
          const rAng = Math.atan2(ridgeY - eaveY, galD / 2);
          for (const s of [-1, 1]) {
            const raf = box(0.14, 0.16, rLen, whiteSteel, cx, (eaveY + ridgeY) / 2, s * (galD / 4 + 0.15), gg, 0, false);
            raf.rotation.x = s * rAng;
          }
        }
        // Longitudinal white eaves purlins & dual-pitched corrugated silver-gray gable roof sheets!
        for (const sz of [-galD / 2 + 0.25, galD / 2 - 0.25]) {
          box(galW + 0.4, 0.20, 0.18, whiteSteel, 0, eaveY, sz, gg, 0, false);
        }
        const halfSlope = Math.hypot(galD / 2 + 0.85, ridgeY - eaveY);
        const roofAng = Math.atan2(ridgeY - eaveY, galD / 2);
        for (const s of [-1, 1]) {
          const sheet = box(galW + 1.0, 0.09, halfSlope, zincRoof, 0, (eaveY + ridgeY) / 2 + 0.10, s * (galD / 4 + 0.18), gg);
          sheet.rotation.x = s * roofAng;
        }
        // Market produce display tables + colorful fresh produce + iconic hanging market cages/baskets under eaves!
        for (let b = 0; b < nBays; b++) {
          const bx = startX + (b + 0.5) * (galW / nBays);
          // Wooden produce counter + colorful fruits & veggies
          box(3.2, 0.82, 1.5, stallWood, bx, 0.55, 0, gg);
          for (let k = 0; k < 5; k++) {
            sph(0.20, ['#e2413a', '#f4b942', '#5fa84a', '#ff9f43', '#c77dff'][(k + b) % 5], bx - 1.1 + k * 0.55, 1.08, 0, gg);
          }
          addCol(p.x + bx, p.z + gz, 3.3, 1.6, 1.3);
          // Hanging woven cages/baskets suspended from the white hanging rail (signature pasar.jpg vibe!)
          for (const hx of [-1.05, 0, 1.05]) {
            box(0.56, 0.56, 0.56, cageMat, bx + hx, 2.75, galD / 2 - 0.45, gg, 0, false);
            box(0.56, 0.56, 0.56, cageMat, bx + hx, 2.75, -galD / 2 + 0.45, gg, 0, false);
          }
        }
      };
      addTrussGallery(-9.2, 26.5, 6.2); // North main market arcade
      addTrussGallery(9.2, 26.5, 6.2);  // South main market arcade

      // ---------------- 3. CENTER SPINE T-POST DISPLAY CANOPY + ROUND CULINARY SEATING PLAZA (exact pasar.jpg!)
      // West-Center narrow T-post spine canopy with tapered white concrete bases & hanging stalls!
      for (let cx = -11.5; cx <= 2.5; cx += 3.5) {
        cyl(0.24, 0.44, 0.65, '#e8eaef', cx, 0.40, 0, 4, gp); // tapered white square pedestal
        box(0.14, 2.95, 0.14, whiteSteel, cx, 1.85, 0, gp);
        box(0.10, 0.10, 1.9, whiteSteel, cx, 3.15, 0, gp, 0, false);
        addCol(p.x + cx, p.z, 0.65, 0.65, 99);
      }
      for (const s of [-1, 1]) {
        const spRoof = box(16.2, 0.08, 1.35, zincRoof, -4.5, 3.50, s * 0.58, gp);
        spRoof.rotation.x = s * 0.32;
      }
      for (let hx = -10.0; hx <= 1.2; hx += 1.6) {
        box(0.54, 0.54, 0.54, cageMat, hx, 2.25, 0, gp, 0, false);
      }
      // East-Center Open Culinary Seating Courtyard with Round White Market Tables & Benches!
      for (const [tx, tz] of [[7.2, -1.2], [11.5, -1.2], [7.2, 1.8], [11.5, 1.8]]) {
        cyl(0.72, 0.72, 0.08, '#eef0f4', tx, 0.86, tz, 12, gp, false);
        cyl(0.12, 0.16, 0.76, '#cfd4dc', tx, 0.46, tz, 8, gp, false);
        for (let a = 0; a < 4; a++) {
          const ang = a * (Math.PI / 2) + 0.4;
          box(0.55, 0.42, 0.28, '#e2e5ec', tx + Math.sin(ang) * 0.98, 0.30, tz + Math.cos(ang) * 0.98, gp, ang, false);
        }
        addCol(p.x + tx, p.z + tz, 1.8, 1.8, 0.95);
      }

      // ---------------- 4. CRISP MODERN WHITE-AND-TERRACOTTA MAIN MARKET GATE FACING WEST ONTO Jl. PASAR!
      const gt = new THREE.Group(); gt.position.set(-p.w / 2 - 0.6, 0, 0); gp.add(gt);
      for (const s of [-1, 1]) {
        box(1.15, 0.72, 1.15, '#d6d8de', 0, 0.36, s * 4.5, gt);
        box(0.88, 4.9, 0.88, whiteSteel, 0, 2.45, s * 4.5, gt);
        box(1.06, 0.20, 1.06, '#b84a32', 0, 4.92, s * 4.5, gt, 0, false);
        addCol(p.x - p.w / 2 - 0.6, p.z + s * 4.5, 0.95, 0.95, 99);
      }
      box(0.92, 1.35, 10.2, '#b84a32', 0, 5.05, 0, gt);
      box(1.12, 0.16, 10.4, whiteSteel, 0, 5.76, 0, gt, 0, false);
      sign('PASAR SUKAMAJU', '#b84a32', '#ffe9b0', 8.8, 1.08, -0.49, 5.05, 0, -Math.PI / 2, gt);

      const pasLight = new THREE.PointLight('#fff0cc', 0, 24, 1.4);
      pasLight.position.set(0, 4.5, 0); gp.add(pasLight);
      nightLights.push({ light: pasLight, maxI: 4.5 });

      reserve(p.x - p.w / 2 - 4.5, p.z - p.d / 2 - 2, p.x + p.w / 2 + 2, p.z + p.d / 2 + 2);
      p._view = { x: 65, z: p.z, lookX: p.x, lookZ: p.z, pitch: 0.02 };
    },

    spbu(p) {
      p._wx = p.w; p._wz = p.d;
      const gp = new THREE.Group(); gp.position.set(p.x, 0, p.z); root.add(gp);
      // Concrete forecourt + seamless driveway connecting DEAD-FLUSH north to Jl. Raya (z = 5.0 -> localZ = -11.0)!
      box(p.w, 0.08, p.d + 4.0, '#c9c3ae', 0, 0.04, -2.0, gp, 0, false);
      addSurface(p.x, p.z - 2.0, p.w, p.d + 4.0, 0.08);
      // Main canopy facing NORTH (-Z) toward Jl. Raya!
      box(p.w - 1, 0.55, 8.0, '#f3f0e6', 0, 5.3, -1.2, gp);
      // Red Pertamina-style fascia around all 4 edges of the canopy
      box(p.w - 0.8, 0.65, 0.22, '#d8453a', 0, 5.25, -5.2, gp);
      box(p.w - 0.8, 0.65, 0.22, '#d8453a', 0, 5.25, 2.8, gp);
      sign('SPBU SUKAMAJU', '#d8453a', '#ffffff', 9.0, 0.85, 0, 5.28, -5.35, Math.PI, gp);
      // Canopy columns + detailed Pertalite/Pertamax fuel dispenser islands + crash bollards + hoses!
      for (const s of [-1, 1]) {
        cyl(0.26, 0.30, 5.1, '#e8e4d4', s * 5.2, 2.55, -1.2, 10, gp);
        addCol(p.x + s * 5.2, p.z - 1.2, 0.65, 0.65, 99); // solid SPBU canopy columns!
        box(3.4, 0.22, 1.3, '#9a9890', s * 2.6, 0.11, -1.2, gp);
        // Yellow-black crash protection bollards at island ends
        for (const bs of [-1.45, 1.45]) {
          cyl(0.08, 0.08, 0.82, '#ffd23f', s * 2.6 + bs, 0.56, -1.2, 8, gp);
          cyl(0.085, 0.085, 0.16, '#22202a', s * 2.6 + bs, 0.72, -1.2, 8, gp);
        }
        // Dispenser housing + digital meter + black fuel hose + nozzle
        box(0.95, 1.92, 0.66, glossMat('#d8453a', 0.28, 0.2), s * 2.6, 1.06, -1.2, gp);
        box(1.02, 0.22, 0.72, '#f3f0e6', s * 2.6, 2.02, -1.2, gp);
        box(0.72, 0.52, 0.70, '#1c2432', s * 2.6, 1.52, -1.2, gp);
        box(0.58, 0.16, 0.72, '#4ee878', s * 2.6, 1.62, -1.2, gp); // digital Rupiah readout
        cyl(0.032, 0.032, 1.05, '#1e2026', s * 2.6 + 0.54, 1.15, -1.2, 6, gp); // hanging fuel hose
        addCol(p.x + s * 2.6, p.z - 1.2, 1.2, 1.0);
      }
      // Roadside totem pylon sign with fuel price tiers (Pertalite / Pertamax) — solid!
      box(1.9, 6.4, 0.46, glossMat('#d8453a', 0.28, 0.2), -p.w / 2 + 1.2, 3.2, -p.d / 2 + 0.4, gp);
      addCol(p.x - p.w / 2 + 1.2, p.z - p.d / 2 + 0.4, 1.9, 0.55, 99);
      sign('SPBU', '#ffffff', '#d8453a', 1.65, 0.7, -p.w / 2 + 1.2, 5.5, -p.d / 2 + 0.14, Math.PI, gp);
      sign('PERTALITE 10.000', '#1c2432', '#68ff8a', 1.65, 0.48, -p.w / 2 + 1.2, 4.35, -p.d / 2 + 0.14, Math.PI, gp);
      sign('PERTAMAX 12.950', '#1c2432', '#64c8ff', 1.65, 0.48, -p.w / 2 + 1.2, 3.72, -p.d / 2 + 0.14, Math.PI, gp);
      // Toilet Rp2.000 & office tucked cleanly on the SOUTH (back) side facing north!
      box(6.5, 3.1, 3.6, '#fbfbf7', 4.5, 1.55, p.d / 2 - 2.0, gp);
      box(6.8, 0.25, 3.9, '#d8453a', 4.5, 3.2, p.d / 2 - 2.0, gp);
      box(1.1, 2.0, 0.1, '#6b4a2a', 4.5, 1.0, p.d / 2 - 3.82, gp);
      sign('TOILET Rp2.000', '#2f4fa8', '#ffffff', 4.0, 0.5, 4.5, 2.65, p.d / 2 - 3.86, Math.PI, gp);
      addCol(p.x + 4.5, p.z + p.d / 2 - 2.0, 6.5, 3.6);
      reserve(p.x - p.w / 2 - 2, 6.5, p.x + p.w / 2 + 2, p.z + p.d / 2 + 2);
      p._view = { x: p.x, z: 3.5, lookX: p.x, lookZ: p.z };
    },

    ronda(p) {
      p._wx = p.w; p._wz = p.d;
      const gp = new THREE.Group(); gp.position.set(p.x, 0, p.z); root.add(gp);
      // Wooden raised deck (0.75m) with weathered wood planks, mossy stone pier footings, & glowing hanging lantern!
      const rWood = texMat('#8a5a3a', 'wood', 3, 2, 0.88);
      const rWoodDark = texMat('#6b4a2a', 'wood', 1, 2, 0.90);
      box(p.w, 0.2, p.d, rWood, 0, 0.65, 0, gp);
      box(2.0, 0.14, 0.62, rWoodDark, 0, 0.30, p.d / 2 + 0.30, gp); // connecting front step!
      for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
        box(0.32, 0.38, 0.32, texMat('#9e9a8e', 'stone', 1, 1, 0.94), sx * (p.w / 2 - 0.2), 0.19, sz * (p.d / 2 - 0.2), gp);
        cyl(0.09, 0.09, 2.7, rWoodDark, sx * (p.w / 2 - 0.2), 1.35, sz * (p.d / 2 - 0.2), 6, gp);
      }
      box(p.w - 0.3, 0.55, 0.12, rWoodDark, 0, 1.05, -p.d / 2 + 0.2, gp);
      // Warm hanging porch lantern bulb under the joglo eaves!
      cyl(0.015, 0.015, 0.35, '#2c3038', 0, 2.48, 0, 5, gp, false);
      const rBulb = new THREE.Mesh(new THREE.SphereGeometry(0.085, 8, 6), porchBulbMat);
      rBulb.position.set(0, 2.28, 0); gp.add(rBulb); registerPorchBulb(rBulb);
      // Proper overhanging joglo-style pyramidal roof
      hipRoof(p.w, p.d, 1.3, '#c0573f', 2.65, gp, 1.0);
      // Hanging bamboo kentongan
      cyl(0.14, 0.14, 0.85, '#b6834e', p.w / 2 - 0.25, 1.95, p.d / 2 - 0.15, 8, gp);
      // Sign mounted cleanly under the front eaves
      sign('POS RONDA', '#7a3f2b', '#ffe9b0', 2.4, 0.44, 0, 2.34, p.d / 2 + 0.06, 0, gp);
      // Walkable deck & step (back rail blocks rear exit, front step lets you walk or jump right onto the deck!)
      addSurface(p.x, p.z, p.w, p.d, 0.75);
      addSurface(p.x, p.z + p.d / 2 + 0.30, 2.0, 0.68, 0.37);
      addCol(p.x, p.z - p.d / 2 + 0.2, p.w, 0.35);
      reserve(p.x - p.w / 2 - 1.5, p.z - p.d / 2 - 1.5, p.x + p.w / 2 + 1.5, 38);
      p._view = { x: p.x, z: 40, lookX: p.x, lookZ: p.z };
    },

    lapangan(p) {
      p._wx = p.w; p._wz = p.d;
      const gp = new THREE.Group(); gp.position.set(p.x, 0, p.z); root.add(gp);
      // Soccer turf + subtle mowed stripe bands
      box(p.w, 0.06, p.d, '#6fb04e', 0, 0.03, 0, gp, 0, false);
      addSurface(p.x, p.z, p.w, p.d, 0.065);
      for (let i = -4; i <= 4; i += 2) {
        box(p.w / 9, 0.065, p.d - 0.4, '#79ba58', i * (p.w / 9), 0.033, 0, gp, 0, false);
      }
      const pw = p.w - 3, pd = p.d - 3, ly = 0.072;
      // Proper outer touchlines & goal lines
      box(pw, 0.02, 0.18, '#ffffff', 0, ly, -pd / 2, gp, 0, false);
      box(pw, 0.02, 0.18, '#ffffff', 0, ly, pd / 2, gp, 0, false);
      box(0.18, 0.02, pd, '#ffffff', -pw / 2, ly, 0, gp, 0, false);
      box(0.18, 0.02, pd, '#ffffff', pw / 2, ly, 0, gp, 0, false);
      // Halfway line + center circle ring
      box(0.18, 0.02, pd, '#ffffff', 0, ly, 0, gp, 0, false);
      const ring = new THREE.Mesh(new THREE.RingGeometry(3.8, 4.0, 28), basic('#ffffff'));
      ring.rotation.x = -Math.PI / 2; ring.position.set(0, ly + 0.01, 0); gp.add(ring);
      // Penalty boxes & proper goalposts with back frames
      for (const s of [-1, 1]) {
        const gx = s * (pw / 2);
        box(0.16, 0.02, 11, '#ffffff', gx - s * 5.5, ly, 0, gp, 0, false);
        box(5.5, 0.02, 0.16, '#ffffff', gx - s * 2.75, ly, -5.5, gp, 0, false);
        box(5.5, 0.02, 0.16, '#ffffff', gx - s * 2.75, ly, 5.5, gp, 0, false);
        // Goalposts + crossbar + back support frame
        for (const gz of [-3.0, 3.0]) {
          cyl(0.08, 0.08, 2.4, '#ffffff', gx, 1.2, gz, 6, gp);
          cyl(0.06, 0.06, 2.4, '#e0e0e0', gx + s * 1.1, 1.2, gz, 6, gp);
          box(1.1, 0.08, 0.08, '#e0e0e0', gx + s * 0.55, 2.4, gz, gp);
        }
        const bar = cyl(0.08, 0.08, 6.08, '#ffffff', gx, 2.4, 0, 6, gp); bar.rotation.x = Math.PI / 2;
        const backBar = cyl(0.06, 0.06, 6.08, '#e0e0e0', gx + s * 1.1, 2.4, 0, 6, gp); backBar.rotation.x = Math.PI / 2;
      }
      reserve(p.x - p.w / 2 - 4, p.z - p.d / 2 - 4, p.x + p.w / 2 + 4, p.z + p.d / 2 + 4);
      p._view = { x: p.x, z: 73, lookX: p.x, lookZ: p.z };
    },

    terminal(p) {
      // Grand 1:1 Modern Terminal Bus & Angkot (faithful to desain objek/terminal bus.jpg!)
      // Footprint: 50m wide x 30m deep centered at (96, 25) -> x: 71..121 (flush with Jl. Pasar east sidewalk at x = 70.3!), z: 10..40!
      p._wx = p.w; p._wz = p.d;
      const gp = new THREE.Group(); gp.position.set(p.x, 0, p.z); root.add(gp);

      const asphaltMat = texMat('#4a4e58', 'asphaltPlain', 10, 7, 0.82, 0.04);
      const islandMat = texMat('#e4e2dc', 'paving', 12, 3, 0.84, 0.02);
      const limeRoofMat = glossMat('#b8cf3c', 0.30, 0.24);
      const limeEdgeMat = glossMat('#2e333c', 0.42, 0.35);
      const trussWhiteMat = glossMat('#eceff4', 0.28, 0.48);
      const steelColMat = glossMat('#b8c0cc', 0.26, 0.62);
      const skyGlassMat = new THREE.MeshStandardMaterial({
        color: '#9ec8ec', transparent: true, opacity: 0.44, roughness: 0.12, metalness: 0.28, side: THREE.DoubleSide,
      });
      const loungeGlassMat = winMat();

      // ---------------- 1. EXPANSIVE ASPHALT APRON, WIDE EAST BUS TURNAROUND LOOP & SEAMLESS JOIN TO Jl. RAYA (z = 5.0)!
      // West edge flush with Jl. Pasar sidewalk (x = 71), East extended to x = 134, North flush with Jl. Raya asphalt (z = 5.0)!
      box(63.0, 0.08, 40.0, asphaltMat, 6.5, 0.04, 0.0, gp, 0, false);
      addSurface(p.x + 6.5, p.z + 0.0, 63.0, 40.0, 0.08);
      // Raised white-concrete central passenger boarding island (running E-W at localZ = -5.5!)
      const iz = -5.5;
      box(43.0, 0.24, 9.2, islandMat, 0, 0.12, iz, gp, 0, false);
      cyl(4.6, 4.6, 0.24, islandMat, 21.5, 0.12, iz, 16, gp, false); // rounded east promenade tip
      addSurface(p.x, p.z + iz, 45.0, 9.2, 0.24);
      // Crisp white diagonal angled bus & angkot bay lane markings along South boarding side!
      for (let i = 0; i < 8; i++) {
        const bx = -19.5 + i * 5.8;
        const stripe = box(0.16, 0.02, 11.2, '#f2f2ee', bx, 0.09, iz + 9.4, gp, 0.48, false);
        stripe.receiveShadow = true;
      }
      // Dashed yellow curved bus turnaround loop markings sweeping around the East end of the boarding island!
      for (let k = 0; k <= 10; k++) {
        const ang = -Math.PI * 0.48 + (k / 10) * Math.PI * 0.96;
        const rx = 22.8 + Math.cos(ang) * 9.8;
        const rz = iz + Math.sin(ang) * 10.6;
        box(0.22, 0.02, 1.35, '#ffd23f', rx, 0.09, rz, gp, -ang, false);
      }
      // Straight turnaround return lane dashed centerline along the wide South exit corridor!
      for (let lx = -18; lx <= 20; lx += 4.2) {
        box(2.1, 0.02, 0.20, '#ffd23f', lx, 0.09, 15.8, gp, 0, false);
      }

      // ---------------- 2. ICONIC SWEEPING LIME-GREEN TWIN-RIBBON ARCHED ROOF + CENTRAL SKYLIGHT TRUSS!
      // Curve profile along localX (-22 .. +22): rises smoothly from ground arch at West (-22..-13) up to soaring 5.6m cantilevered canopy!
      const roofY = x => {
        if (x >= -13.0) return 5.55 - (x + 13.0) * 0.015; // sleek gentle taper toward East tip
        const u = Math.max(0, Math.min(1, (x + 22.0) / 9.0)); // 0 at ground (-22) -> 1 at crest (-13)
        return 0.15 + 5.40 * Math.sin(u * Math.PI * 0.5);
      };
      const segs = 22;
      const xStart = -22.0, xEnd = 22.5, dx = (xEnd - xStart) / segs;
      for (let i = 0; i < segs; i++) {
        const x0 = xStart + i * dx, x1 = x0 + dx, xm = (x0 + x1) / 2;
        const y0 = roofY(x0), y1 = roofY(x1), ym = (y0 + y1) / 2;
        const segLen = Math.hypot(dx, y1 - y0) + 0.06;
        const tiltZ = Math.atan2(y1 - y0, dx);
        // Twin parallel chartreuse/lime-green ribbon wings (North wing & South wing) with sleek dark undersides!
        for (const s of [-1, 1]) {
          const rz = iz + s * 4.25;
          const wing = box(segLen, 0.28, 3.65, limeRoofMat, xm, ym + 0.14, rz, gp);
          wing.rotation.z = tiltZ;
          const under = box(segLen, 0.14, 3.55, limeEdgeMat, xm, ym - 0.06, rz, gp, 0, false);
          under.rotation.z = tiltZ;
        }
        // Central translucent glazed skylight trench & white triangular X-truss framing between the two green ribbons!
        if (xm > -18.5) {
          const sky = new THREE.Mesh(new THREE.BoxGeometry(segLen, 0.08, 4.9), skyGlassMat);
          sky.position.set(xm, ym - 0.02, iz);
          sky.rotation.z = tiltZ;
          gp.add(sky);
          // Cross-rib steel beam + white diagonal triangular truss struts!
          const rib = box(0.14, 0.18, 4.9, trussWhiteMat, x1, y1 - 0.08, iz, gp, 0, false);
          rib.rotation.z = tiltZ;
          const diag1 = box(segLen * 1.15, 0.11, 0.11, trussWhiteMat, xm, ym - 0.12, iz, gp, 0.52, false);
          diag1.rotation.z = tiltZ;
          const diag2 = box(segLen * 1.15, 0.11, 0.11, trussWhiteMat, xm, ym - 0.12, iz, gp, -0.52, false);
          diag2.rotation.z = tiltZ;
        }
      }
      // Sculptural curved ground anchor wall on the far West arch base + solid anchor collider
      addCol(p.x - 21.6, p.z + iz, 1.4, 11.8, 99);

      // ---------------- 3. GLAZED PASSENGER WAITING LOUNGE, TICKET COUNTERS & ANGLED V-COLUMNS!
      // Enclosed sleek glass waiting concourse running cleanly under the West-Center roof
      box(26.0, 3.65, 4.6, '#262d3a', -4.5, 2.06, iz, gp);
      for (const s of [-1, 1]) {
        const gw = new THREE.Mesh(new THREE.PlaneGeometry(25.2, 3.2), loungeGlassMat);
        gw.position.set(-4.5, 2.02, iz + s * 2.34);
        if (s < 0) gw.rotation.y = Math.PI;
        gp.add(gw);
        for (let m = -16.5; m <= 8.0; m += 2.6) {
          box(0.09, 3.55, 0.12, '#343c4c', m, 2.02, iz + s * 2.35, gp, 0, false);
        }
      }
      // West arched glass lobby facade under the sweeping green arch!
      const westGlass = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 3.4), loungeGlassMat);
      westGlass.rotation.y = -Math.PI / 2; westGlass.position.set(-17.54, 1.95, iz); gp.add(westGlass);
      addCol(p.x - 4.5, p.z + iz, 26.2, 4.8, 99);

      // Sleek Cylindrical Steel Support Columns + Dramatic Angled V-Columns at the East Cantilever!
      for (let cx = -11.0; cx <= 16.0; cx += 6.75) {
        const cyTop = roofY(cx) - 0.1;
        for (const s of [-1, 1]) {
          cyl(0.18, 0.22, cyTop - 0.24, steelColMat, cx, (cyTop + 0.24) / 2, iz + s * 2.95, 10, gp);
          addCol(p.x + cx, p.z + iz + s * 2.95, 0.48, 0.48, 99);
        }
      }
      // Signature angled V-strut column supporting the East cantilevered tip (tucked flush underneath canopy!)
      for (const s of [-1, 1]) {
        const vLeg = cyl(0.18, 0.22, 4.85, '#383e4a', 19.6 + s * 0.68, 2.48, iz + s * 1.4, 8, gp);
        vLeg.rotation.z = -s * 0.26;
      }
      // Passenger Waiting Benches & Warm Overhead Canopy Downlights along the East open boarding deck
      for (const bx of [11.5, 15.8]) {
        box(2.8, 0.45, 0.65, '#3b4252', bx, 0.48, iz, gp);
        addSurface(p.x + bx, p.z + iz, 2.8, 0.70, 0.72);
      }
      for (let lx = -14; lx <= 20; lx += 5.5) {
        const b = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 6), porchBulbMat);
        b.position.set(lx, roofY(lx) - 0.25, iz); gp.add(b); registerPorchBulb(b);
      }

      // ---------------- 4. MODERN TERMINAL SIGNAGE, HEDGE LANDSCAPING & NIGHT FLOODLIGHTS!
      // (All angled boarding bays stay open for drivable vehicles — zero static non-drivable buses!)
      box(12.2, 1.35, 0.28, '#262d3a', 2.0, 6.28, iz - 6.1, gp, 0, false);
      sign('TERMINAL SUKAMAJU', '#242b38', '#c6e23c', 11.6, 1.12, 2.0, 6.28, iz - 6.28, Math.PI, gp);
      // Trim landscaped green hedges framing the West (flush beside Jl. Pasar sidewalk!), South, & East turnaround loop perimeter
      const termBushMat = texMat('#467d34', 'foliage', 2, 2, 0.90);
      const termBushDarkMat = texMat('#336026', 'foliage', 2, 2, 0.92);
      for (let z = -12; z <= 18; z += 2.8) {
        const h1 = new THREE.Mesh(leafCrownGeo, termBushMat);
        h1.scale.set(0.68, 0.82, 1.12); h1.position.set(-24.6, 0.70, z); gp.add(h1);
      }
      for (let x = -22; x <= 35; x += 4.2) {
        const h2 = new THREE.Mesh(leafCrownGeo, termBushDarkMat);
        h2.scale.set(1.2, 0.75, 0.75); h2.position.set(x, 0.65, 19.8); gp.add(h2);
      }
      for (let z = -12; z <= 18; z += 3.6) {
        const h3 = new THREE.Mesh(leafCrownGeo, termBushMat);
        h3.scale.set(0.75, 0.78, 1.15); h3.position.set(37.8, 0.68, z); gp.add(h3);
      }
      // Terminal perimeter streetlights + warm architectural night illumination!
      for (const [lx, lz, lry] of [[-22, iz - 7.5, Math.PI], [34, iz - 7.5, Math.PI], [-22, 18.8, 0], [34, 18.8, 0]]) {
        lamp(p.x + lx, p.z + lz, lry);
      }
      const termL1 = new THREE.PointLight('#eef8ff', 0, 26, 1.4);
      termL1.position.set(-4.0, 4.6, iz); gp.add(termL1);
      nightLights.push({ light: termL1, maxI: 5.0 });
      const termL2 = new THREE.PointLight('#fff0c8', 0, 24, 1.4);
      termL2.position.set(14.0, 4.8, iz + 4.0); gp.add(termL2);
      nightLights.push({ light: termL2, maxI: 4.5 });

      reserve(p.x - 25.5, 6.5, p.x + 39.0, p.z + 21.5);
      p._view = { x: p.x + 8, z: 3.5, lookX: p.x + 6, lookZ: p.z, pitch: 0.02 };
    },

    stasiun(p) {
      // Modern Curved-Wave Steel & Glass Stasiun Sukamaju (faithful to desain objek/stasiun kereta.webp & .jpg!)
      // p.x = 130, p.z = -50 -> Live KRL main track RAIL_X = 142 sits cleanly at localX = +12.0!
      p._wx = 34; p._wz = 38;
      const gp = new THREE.Group(); gp.position.set(p.x, 0, p.z); root.add(gp);

      const concBaseMat = texMat('#d2cec2', 'stucco', 4, 1, 0.88, 0.02);
      const slateDeckMat = texMat('#5a6274', 'paving', 6, 10, 0.84, 0.06);
      const royalBlueMat = glossMat('#1f4fd4', 0.30, 0.52);
      const darkSteelMat = glossMat('#262e42', 0.36, 0.55);
      const silverRibMat = glossMat('#dde4ee', 0.26, 0.65);
      const copperBeamMat = glossMat('#a4582a', 0.42, 0.45);
      const glassRoofMat = new THREE.MeshStandardMaterial({
        color: '#88b4e6', transparent: true, opacity: 0.46, roughness: 0.14, metalness: 0.28, side: THREE.DoubleSide,
      });
      const glassSideMat = new THREE.MeshStandardMaterial({
        color: '#7da8dc', transparent: true, opacity: 0.40, roughness: 0.12, metalness: 0.25, side: THREE.DoubleSide,
      });

      // ---------------- 1. WEST ENTRANCE CONCOURSE PLAZA (connects smoothly to Jl. Stasiun at x = 123!)
      box(12.2, 0.85, 22.0, concBaseMat, -3.2, 0.425, 0, gp);
      box(11.6, 0.08, 21.4, slateDeckMat, -3.2, 0.86, 0, gp, 0, false);
      addSurface(p.x - 3.2, p.z, 12.2, 22.0, 0.90);
      // Wide concrete entrance stairs descending west onto Jl. Stasiun (x = 120.5 .. 123.5)
      for (let st = 0; st < 3; st++) {
        const sy = 0.28 * (st + 1);
        const sx = -10.4 + st * 0.55;
        box(0.58, sy, 10.5, '#dad6ca', sx, sy / 2, 0, gp, 0, false);
        addSurface(p.x + sx, p.z, 0.65, 10.5, sy);
      }

      // ---------------- 2. TWO ELEVATED MODERN CONCRETE PLATFORMS (Peron 1 West & Peron 2 East flanking Live Track 1)
      const platLen = 36.0;
      const platforms = [
        { cx: 7.0, w: 5.4, yellowL: false, yellowR: true },  // Peron 1 (localX: +4.3..+9.7, borders Live Track 1 at +12.0)
        { cx: 16.3, w: 4.0, yellowL: true, yellowR: false }, // Peron 2 East (localX: +14.3..+18.3, borders Live Track 1 at +12.0)
      ];
      for (const pl of platforms) {
        box(pl.w, 0.88, platLen, concBaseMat, pl.cx, 0.44, 0, gp);
        box(pl.w - 0.16, 0.08, platLen - 0.2, slateDeckMat, pl.cx, 0.90, 0, gp, 0, false);
        addSurface(p.x + pl.cx, p.z, pl.w, platLen, 0.94);
        if (pl.yellowR) box(0.24, 0.04, platLen - 0.5, '#ffd23f', pl.cx + pl.w / 2 - 0.34, 0.94, 0, gp, 0, false);
        if (pl.yellowL) box(0.24, 0.04, platLen - 0.5, '#ffd23f', pl.cx - pl.w / 2 + 0.34, 0.94, 0, gp, 0, false);
      }
      // South end stairs down from Peron 1 to ground level
      for (let st = 0; st < 3; st++) {
        const sy = 0.28 * (st + 1);
        const sz = platLen / 2 + 1.4 - st * 0.55;
        box(4.2, sy, 0.58, '#dad6ca', 7.0, sy / 2, sz, gp, 0, false);
        addSurface(p.x + 7.0, p.z + sz, 4.2, 0.65, sy);
      }

      const railMat = glossMat('#868d9a', 0.32, 0.75);

      // ---------------- 3. SIGNATURE CURVED-WAVE RIBBED STEEL & BLUE GLASS ROOF CANOPY (Peron 1 + Live Track 1 + Peron 2!)
      const waveY = z => 7.65 + 3.05 * Math.cos((z / 19.8) * Math.PI * 0.52);
      const archY = (x, z) => {
        const u = (x - 11.1) / 8.2; // -1..+1 across trimmed canopy span (3.0..19.2)
        return waveY(z) + 0.65 * (1 - u * u);
      };
      const ribZs = [];
      for (let i = 0; i <= 16; i++) ribZs.push(-19.0 + i * (38.0 / 16));
      const spanXs = [3.0, 6.2, 9.5, 12.8, 16.0, 19.2];

      // Curved silver tubular steel cross-ribs spanning cleanly across Peron 1, Live Track 1, & Peron 2!
      for (const rz of ribZs) {
        for (let k = 0; k < spanXs.length - 1; k++) {
          const x0 = spanXs[k], x1 = spanXs[k + 1];
          const y0 = archY(x0, rz), y1 = archY(x1, rz);
          const len = Math.hypot(x1 - x0, y1 - y0);
          const rib = box(len + 0.08, 0.22, 0.18, silverRibMat, (x0 + x1) / 2, (y0 + y1) / 2, rz, gp, 0, false);
          rib.rotation.z = Math.atan2(y1 - y0, x1 - x0);
        }
      }
      // Sweeping longitudinal curved purlins & translucent sky-blue ribbed roof skylight segments!
      for (let i = 0; i < ribZs.length - 1; i++) {
        const z0 = ribZs[i], z1 = ribZs[i + 1], zm = (z0 + z1) / 2;
        const dz = z1 - z0;
        const y0 = waveY(z0), y1 = waveY(z1);
        const pitchX = -Math.atan2(y1 - y0, dz);
        const segL = Math.hypot(dz, y1 - y0) + 0.06;
        // Translucent curved canopy roof shell (2 gently arched strips spanning 3.0..19.2!)
        for (const [cx, cw, rollZ] of [[7.05, 8.2, 0.05], [15.15, 8.2, -0.05]]) {
          const panel = new THREE.Mesh(new THREE.BoxGeometry(cw, 0.08, segL), glassRoofMat);
          panel.position.set(cx, archY(cx, zm) + 0.12, zm);
          panel.rotation.set(pitchX, 0, rollZ);
          gp.add(panel);
        }
        // Bright silver longitudinal wave stringer pipes
        for (const lx of [3.2, 8.5, 13.8, 19.0]) {
          const pur = box(0.14, 0.14, segL, silverRibMat, lx, archY(lx, zm) - 0.08, zm, gp, 0, false);
          pur.rotation.x = pitchX;
        }
        // Signature Sloping Blue-Glass West Skylight Apron sweeping from roof down toward the concourse!
        const skirtTopY = archY(3.0, zm);
        const skirtBotY = Math.max(5.55, skirtTopY - 2.65);
        const skH = Math.hypot(2.2, skirtTopY - skirtBotY);
        const skPanel = new THREE.Mesh(new THREE.BoxGeometry(0.08, skH, segL), glassSideMat);
        skPanel.position.set(1.9, (skirtTopY + skirtBotY) / 2, zm);
        skPanel.rotation.set(0, 0, -Math.atan2(2.2, skirtTopY - skirtBotY));
        gp.add(skPanel);
      }

      // ---------------- 4. ICONIC ROYAL-BLUE TWIN-PIPE STRUCTURAL STEEL COLUMNS (Peron 1 & Peron 2!)
      const colZs = [-16.0, -10.5, -5.0, 5.0, 10.5, 16.0];
      const colXs = [4.9, 8.8, 15.1, 17.5];
      for (const cz of colZs) {
        for (const cx of colXs) {
          const topY = archY(cx, cz) - 0.05;
          const hCol = topY - 0.90;
          // Twin parallel royal-blue steel pipes per column!
          cyl(0.13, 0.14, hCol, royalBlueMat, cx, 0.90 + hCol / 2, cz - 0.22, 8, gp);
          cyl(0.13, 0.14, hCol, royalBlueMat, cx, 0.90 + hCol / 2, cz + 0.22, 8, gp);
          box(0.32, 0.14, 0.72, darkSteelMat, cx, 0.97, cz, gp, 0, false); // bolted steel baseplate
          addCol(p.x + cx, p.z + cz, 0.42, 0.75, 99);
        }
        // Warm overhead canopy downlight bulbs under the ribs
        const pBulb = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 6), porchBulbMat);
        pBulb.position.set(7.0, archY(7.0, cz) - 0.35, cz); gp.add(pBulb); registerPorchBulb(pBulb);
        const pBulb2 = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 6), porchBulbMat);
        pBulb2.position.set(16.3, archY(16.3, cz) - 0.35, cz); gp.add(pBulb2);
      }
      // Longitudinal upper horizontal steel tie-beams along platforms (with copper-rust accent beam on Peron 2!)
      box(0.24, 0.42, 34.0, silverRibMat, 8.8, 5.15, 0, gp, 0, false);
      box(0.26, 0.44, 34.0, copperBeamMat, 15.1, 5.15, 0, gp, 0, false);
      box(0.24, 0.42, 34.0, silverRibMat, 17.5, 5.15, 0, gp, 0, false);

      // ---------------- 5. ELEVATED STEEL OVERPASS CONCOURSE BRIDGE & TRIPLE ESCALATORS (WALKABLE ABOVE & BELOW!)
      const brY = 5.60;
      box(18.8, 0.42, 5.6, darkSteelMat, 9.2, brY - 0.21, 0, gp);
      box(18.6, 0.06, 5.2, slateDeckMat, 9.2, brY + 0.03, 0, gp, 0, false);
      addSurface(p.x + 9.2, p.z, 18.8, 5.6, brY + 0.06);
      // Sleek blue-steel truss & glass parapet railings along North & South edges (SPLIT cleanly at escalator openings!)
      const addGlassRailSeg = (x1, x2, bz) => {
        const w = x2 - x1, cx = (x1 + x2) / 2;
        box(w, 0.12, 0.14, darkSteelMat, cx, brY + 1.12, bz, gp, 0, false);
        box(w, 0.96, 0.06, glassSideMat, cx, brY + 0.56, bz, gp, 0, false);
        const nPosts = Math.max(2, Math.round(w / 2.2) + 1);
        for (let i = 0; i < nPosts; i++) {
          const px = x1 + (i / (nPosts - 1)) * w;
          box(0.10, 1.12, 0.12, royalBlueMat, px, brY + 0.56, bz, gp, 0, false);
        }
        addCol(p.x + cx, p.z + bz, w, 0.24, brY + 1.5, brY - 0.1);
      };
      // North edge (-2.72): clean 2.2m open doorway (5.90..8.10) right onto Peron 1 escalator (x = 7.0)!
      addGlassRailSeg(-0.20, 5.90, -2.72);
      addGlassRailSeg(8.10, 18.60, -2.72);
      // South edge (+2.72): clean 2.2m open doorway (15.20..17.40) right onto Peron 2 escalator (x = 16.3)!
      addGlassRailSeg(-0.20, 15.20, 2.72);
      addGlassRailSeg(17.40, 18.60, 2.72);
      // East end FULL GLASS BARRIER + solid elevated collider (x = +18.55, z = -2.72..+2.72) so nobody falls off!
      box(0.14, 0.12, 5.56, darkSteelMat, 18.55, brY + 1.12, 0, gp, 0, false);
      box(0.06, 0.96, 5.44, glassSideMat, 18.55, brY + 0.56, 0, gp, 0, false);
      for (const ez of [-2.72, -0.90, 0.90, 2.72]) {
        box(0.12, 1.12, 0.10, royalBlueMat, 18.55, brY + 0.56, ez, gp, 0, false);
      }
      addCol(p.x + 18.55, p.z, 0.28, 5.6, brY + 1.5, brY - 0.1);
      for (const pz of [-2.4, 2.4]) {
        cyl(0.18, 0.20, brY - 0.85, royalBlueMat, -0.1, (brY + 0.85) / 2, pz, 8, gp);
        addCol(p.x - 0.1, p.z + pz, 0.48, 0.48, brY);
      }

      // Helper to build a sleek realistic metallic Escalator with FLUSH horizontal bottom & top comb-plate landings (zero weird angled wedges!)
      const addEscalator = (x0, y0, z0, x1, y1, z1, width = 1.25) => {
        // Normalize so pLow is always the bottom landing and pHigh is always the top landing
        const low = y0 <= y1 ? { x: x0, y: y0, z: z0 } : { x: x1, y: y1, z: z1 };
        const high = y0 <= y1 ? { x: x1, y: y1, z: z1 } : { x: x0, y: y0, z: z0 };
        const dx = high.x - low.x, dy = high.y - low.y, dz = high.z - low.z;
        const horiz = Math.hypot(dx, dz), len = Math.hypot(horiz, dy);
        const ux = dx / horiz, uz = dz / horiz;
        const yaw = Math.atan2(dx, dz);
        const pitch = Math.atan2(dy, horiz);
        // Trim tilted middle span slightly inward so the bottom & top horizontal landings swallow the angled ends cleanly!
        const trimH = 0.28;
        const mx = (low.x + high.x) / 2, my = (low.y + high.y) / 2, mz = (low.z + high.z) / 2;
        const eg = new THREE.Group(); eg.position.set(mx, my, mz); eg.rotation.y = yaw; gp.add(eg);
        const tilt = new THREE.Group(); tilt.rotation.x = -pitch; eg.add(tilt);
        const inclLen = Math.max(0.5, len - trimH * 2.2);
        // Inclined ribbed step bed + brushed-silver balustrades + glossy black handrails (trimmed cleanly into flush landings!)
        box(width, 0.24, inclLen + 0.35, '#2d3342', 0, -0.10, 0, tilt, 0, false);
        for (const s of [-1, 1]) {
          box(0.14, 0.88, inclLen + 0.22, silverRibMat, s * (width / 2 + 0.06), 0.38, 0, tilt, 0, false);
          box(0.16, 0.10, inclLen + 0.16, '#161820', s * (width / 2 + 0.06), 0.85, 0, tilt, 0, false);
        }
        const steps = Math.max(8, Math.round(len / 0.42));
        for (let i = 0; i < steps; i++) {
          const lz = -inclLen / 2 + (i + 0.5) * (inclLen / steps);
          box(width - 0.08, 0.04, 0.14, '#4c5468', 0, 0.03, lz, tilt, 0, false);
        }
        // Horizontal FLUSH Bottom Entry Landing Apron sitting dead-flat on platform floor (y = low.y)!
        const bLand = new THREE.Group();
        bLand.position.set(low.x - ux * 0.22, low.y, low.z - uz * 0.22);
        bLand.rotation.y = yaw;
        gp.add(bLand);
        box(width + 0.28, 0.08, 1.05, '#2d3342', 0, 0.04, 0.15, bLand, 0, false); // flush comb plate
        box(width - 0.04, 0.02, 0.55, '#687288', 0, 0.085, -0.05, bLand, 0, false); // metallic entry threshold plate
        for (const s of [-1, 1]) {
          const sx = s * (width / 2 + 0.06);
          box(0.14, 0.88, 0.96, silverRibMat, sx, 0.44, 0.14, bLand, 0, false); // plumb vertical base side housing!
          box(0.16, 0.10, 0.96, '#161820', sx, 0.90, 0.14, bLand, 0, false);   // horizontal handrail arrival!
          const cap = cyl(0.18, 0.18, 0.16, '#161820', sx, 0.77, -0.34, 10, bLand, false);
          cap.rotation.z = Math.PI / 2; // sleek rounded escalator handrail return nose!
        }
        // Horizontal FLUSH Top Exit Landing Apron meeting the elevated bridge deck seamlessly (y = high.y)!
        const tLand = new THREE.Group();
        tLand.position.set(high.x + ux * 0.14, high.y, high.z + uz * 0.14);
        tLand.rotation.y = yaw;
        gp.add(tLand);
        box(width + 0.28, 0.10, 0.85, '#2d3342', 0, -0.04, -0.10, tLand, 0, false);
        for (const s of [-1, 1]) {
          const sx = s * (width / 2 + 0.06);
          box(0.14, 0.88, 0.82, silverRibMat, sx, 0.44, -0.10, tLand, 0, false);
          box(0.16, 0.10, 0.84, '#161820', sx, 0.90, -0.10, tLand, 0, false);
          const capT = cyl(0.18, 0.18, 0.16, '#161820', sx, 0.77, 0.30, 10, tLand, false);
          capT.rotation.z = Math.PI / 2;
        }
      };

      // GRAND TRIPLE ESCALATOR BANK descending West from Overpass (localX = -0.2, y = 5.60) onto West Entrance Plaza (localX = -6.2, y = 0.90)!
      for (const ez of [-1.75, 0.0, 1.75]) {
        addEscalator(-6.2, 0.90, ez, -0.15, brY, ez, 1.25);
      }
      addRamp(p.x - 6.3, p.z - 2.4, p.x - 0.1, p.z + 2.4, 0.90, brY + 0.06, 'x');

      // PLATFORM ESCALATORS descending from Overpass down onto Peron 1 (-Z) & Peron 2 (+Z) (both walkable!)
      addEscalator(7.0, 0.94, -9.4, 7.0, brY, -2.7, 1.45);
      addRamp(p.x + 6.1, p.z - 9.5, p.x + 7.9, p.z - 2.6, 0.94, brY + 0.06, 'z');
      addEscalator(16.3, brY, 2.7, 16.3, 0.94, 9.4, 1.45);
      addRamp(p.x + 15.4, p.z + 2.6, p.x + 17.2, p.z + 9.5, brY + 0.06, 0.94, 'z');

      // ---------------- 7. MODERN STATION SIGNAGE & DIGITAL DISPLAY BOARD
      box(0.32, 1.25, 11.4, royalBlueMat, -0.35, brY + 1.55, 0, gp, 0, false);
      sign('STASIUN SUKAMAJU', '#1f4fd4', '#ffffff', 10.6, 1.05, -0.53, brY + 1.55, 0, -Math.PI / 2, gp);
      // Sleek digital departure board + station clock hanging cleanly over Peron 1
      box(0.24, 1.05, 3.6, '#1a2030', 7.0, 4.15, 7.2, gp, 0, false);
      sign('KRL COMMUTER • JALUR 1', '#141a28', '#ffd23f', 3.3, 0.85, 6.86, 4.15, 7.2, -Math.PI / 2, gp);
      sign('KRL COMMUTER • JALUR 1', '#141a28', '#ffd23f', 3.3, 0.85, 7.14, 4.15, 7.2, Math.PI / 2, gp);

      // ---------------- 8. CONTINUOUS NORTH-SOUTH LIVE RAILWAY LINE AT RAIL_X (142) + LEVEL CROSSING AT Jl. RAYA!
      box(4.2, 0.14, 360, texMat('#ffffff', 'ballast', 2, 95, 0.94, 0.0), RAIL_X, 0.07, 0, root, 0, false);
      addSurface(RAIL_X, 0, 4.2, 360, 0.14);
      for (const k of [-0.75, 0.75]) {
        box(0.12, 0.16, 360, railMat, RAIL_X + k, 0.16, 0, root, 0, false);
      }
      for (let tz = -178; tz <= 178; tz += 1.6) {
        if (Math.abs(tz) < 5.6) continue; // concrete planks at Jl. Raya crossing
        box(2.4, 0.09, 0.28, '#6b4a2a', RAIL_X, 0.11, tz, root, 0, false);
      }
      // Perlintasan Kereta Api (Level Crossing) where Jl. Raya crosses the tracks at (142, 0)
      box(3.4, 0.15, 10.6, '#b8b4aa', RAIL_X, 0.08, 0, root, 0, false);
      for (const [gx, gz, s] of [[RAIL_X - 3.0, -5.8, 1], [RAIL_X + 3.0, 5.8, -1]]) {
        box(0.35, 1.3, 0.35, '#22202a', gx, 0.65, gz, root);
        addCol(gx, gz, 0.42, 0.42, 99);
        addCol(gx, gz - s * 1.1, 0.30, 0.30, 99);
        const arm = new THREE.Group(); arm.position.set(gx, 1.1, gz); arm.rotation.x = s * 0.42; root.add(arm);
        box(0.14, 5.2, 0.14, '#ffd23f', 0, 2.6, 0, arm);
        for (let b = 0; b < 5; b++) box(0.16, 0.45, 0.16, '#22202a', 0, 0.7 + b * 0.95, 0, arm);
        crossingGates.push({ arm, side: s });
        const pz = gz - s * 1.1;
        cyl(0.06, 0.06, 3.1, '#d0d4dc', gx, 1.55, pz, 6, root);
        const x1 = box(0.16, 1.2, 0.06, '#d8453a', gx, 2.85, pz, root); x1.rotation.z = 0.75;
        const x2 = box(0.16, 1.2, 0.06, '#ffffff', gx, 2.85, pz, root); x2.rotation.z = -0.75;
        box(0.16, 0.28, 0.65, '#22202a', gx, 2.15, pz, root);
        for (const [dz, phase] of [[-0.18, 0], [0.18, 1]]) {
          const lm = new THREE.MeshBasicMaterial({ color: '#4a1818' });
          const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 6), lm);
          bulb.position.set(gx + (s > 0 ? -0.1 : 0.1), 2.15, pz + dz);
          root.add(bulb);
          crossingLights.push({ mat: lm, phase });
        }
      }

      // Subtle station night architectural floodlights (concourse & under curved canopy!)
      const stL1 = new THREE.PointLight('#d8ebff', 0, 22, 1.5);
      stL1.position.set(-2.2, 6.2, 0); gp.add(stL1);
      nightLights.push({ light: stL1, maxI: 4.5 });
      const stL2 = new THREE.PointLight('#fff0cc', 0, 26, 1.4);
      stL2.position.set(12.5, 8.2, 0); gp.add(stL2);
      nightLights.push({ light: stL2, maxI: 5.2 });

      reserve(p.x - 12, p.z - 22, p.x + 22, p.z + 22);
      p._view = { x: 112, z: p.z + 8, lookX: p.x + 8, lookZ: p.z, pitch: 0.05 };
    },

    sungai(p) {
      p._wx = p.w; p._wz = p.d;
      // Recessed riverbed & glossy reflective animated river water (Kali Sukamaju!)
      box(p.w + 2, 0.2, 380, texMat('#665e4c', 'dirt', 3, 40, 0.95), p.x, -1.15, 0, root, 0, false);
      const water = new THREE.Mesh(
        new THREE.BoxGeometry(p.w, 0.12, 380),
        mats ? mats.riverWaterMat : new THREE.MeshToonMaterial({ color: '#3b9cc8', gradientMap: grad })
      );
      water.position.set(p.x, -0.35, 0); water.receiveShadow = true; root.add(water);
      // Animated water surface highlights flowing downstream
      for (let i = 0; i < 26; i++) {
        const z = -170 + i * 13.5;
        const ox = ((i % 3) - 1) * 3.1 + Math.sin(i * 2.1) * 0.8;
        const len = 3.8 + (i % 3) * 1.6;
        const st = box(0.95 + (i % 2) * 0.45, 0.02, len, glossMat('#a2e2fa', 0.12, 0.15), p.x + ox, -0.28, z, root, 0, false);
        waterStreaks.push({ mesh: st, baseX: p.x + ox, speed: 2.2 + (i % 3) * 0.5, phase: i * 0.9 });
      }
      // Stone masonry river embankments (tanggul) on both banks from riverbed up to +0.28m
      const bankMat = texMat('#c6c4b6', 'stone', 1, 75, 0.88, 0.04);
      for (const s of [-1, 1]) {
        box(1.4, 1.45, 380, bankMat, p.x + s * (p.w / 2 + 0.6), -0.45, 0, root);
      }

      // BRIDGE 1: Iconic Indonesian Red Steel Arch Truss Bridge (Jembatan Rangka Baja) on Jl. Raya!
      box(p.w + 3.2, 0.36, 11.4, texMat('#ffffff', 'asphalt', 2, 1, 0.78, 0.06), p.x, 0.06, 0, root);
      const railRed = glossMat('#c83830', 0.30, 0.42);
      const bridgePierMat = texMat('#b8b4a8', 'stone', 2, 2, 0.9);
      for (const s of [-1, 1]) {
        // Sidewalk decks + solid stone bridge corner abutments (blocks walking through & standable on top at 1.45m!)
        box(p.w + 3.2, 0.44, 1.4, texMat('#ffffff', 'paving', 6, 1), p.x, 0.14, s * 5.0, root);
        box(1.4, 1.6, 1.6, bridgePierMat, p.x - 8.2, 0.65, s * 5.65, root);
        box(1.4, 1.6, 1.6, bridgePierMat, p.x + 8.2, 0.65, s * 5.65, root);
        addCol(p.x - 8.2, s * 5.65, 1.48, 1.68, 99);
        addCol(p.x + 8.2, s * 5.65, 1.48, 1.68, 99);
        // Horizontal guardrails
        box(p.w + 3.6, 0.16, 0.22, railRed, p.x, 1.25, s * 5.65, root);
        box(p.w + 3.6, 0.12, 0.18, railRed, p.x, 0.72, s * 5.65, root);
        // Segmented steel arch rib + vertical suspender posts spanning the river!
        const archPts = [[-8.2, 0.9], [-5.5, 2.9], [-2.5, 4.15], [0, 4.55], [2.5, 4.15], [5.5, 2.9], [8.2, 0.9]];
        for (let k = 0; k < archPts.length - 1; k++) {
          const [x0, y0] = archPts[k], [x1, y1] = archPts[k + 1];
          const segLen = Math.hypot(x1 - x0, y1 - y0);
          const beam = box(segLen + 0.12, 0.28, 0.28, railRed, p.x + (x0 + x1) / 2, (y0 + y1) / 2, s * 5.65, root);
          beam.rotation.z = Math.atan2(y1 - y0, x1 - x0);
        }
        for (const [ax, ay] of archPts) {
          box(0.16, ay - 0.1, 0.18, railRed, p.x + ax, (ay + 0.1) / 2, s * 5.65, root);
        }
        const ramp = box(3.2, 0.16, 10.0, texMat('#ffffff', 'asphalt', 1, 1, 0.78, 0.06), p.x + s * (p.w / 2 + 2.8), 0.10, 0, root);
        ramp.rotation.z = -s * 0.055;
      }
      // Overhead steel portal cross-braces tying north & south bridge arches together!
      for (const ox of [-2.5, 0, 2.5]) {
        const oy = ox === 0 ? 4.55 : 4.15;
        box(0.24, 0.24, 11.4, railRed, p.x + ox, oy, 0, root);
      }
      // Walkable bridge road deck, raised bridge sidewalks, & smooth sloped approach ramps + solid bridge guardrails!
      addSurface(p.x, 0, p.w + 3.2, 8.6, 0.24);
      addSurface(p.x, -5.0, p.w + 3.2, 1.4, 0.36);
      addSurface(p.x, 5.0, p.w + 3.2, 1.4, 0.36);
      addCol(p.x, -5.72, p.w + 3.6, 0.35, 99); // north steel arch guardrail!
      addCol(p.x, 5.72, p.w + 3.6, 0.35, 99);  // south steel arch guardrail!
      addRamp(p.x - p.w / 2 - 4.4, -5.5, p.x - p.w / 2 - 1.5, 5.5, 0.074, 0.24, 'x');
      addRamp(p.x + p.w / 2 + 4.4, -5.5, p.x + p.w / 2 + 1.5, 5.5, 0.074, 0.24, 'x');

      // BRIDGE 2: Village bridge for Jl. Makam at z = -46
      box(p.w + 2.8, 0.32, 4.8, '#9e8462', p.x, 0.06, -46, root);
      addSurface(p.x, -46, p.w + 2.8, 4.8, 0.22);
      addCol(p.x, -46 - 2.30, p.w + 2.8, 0.28, 99);
      addCol(p.x, -46 + 2.30, p.w + 2.8, 0.28, 99);
      addRamp(p.x - p.w / 2 - 3.4, -48.4, p.x - p.w / 2 - 1.3, -43.6, 0.035, 0.22, 'x');
      addRamp(p.x + p.w / 2 + 3.4, -48.4, p.x + p.w / 2 + 1.3, -43.6, 0.035, 0.22, 'x');
      for (const s of [-1, 1]) {
        box(p.w + 2.8, 0.12, 0.16, '#7a5232', p.x, 0.95, -46 + s * 2.25, root);
        for (let bx = -7; bx <= 7; bx += 3.5) {
          box(0.16, 0.9, 0.16, '#7a5232', p.x + bx, 0.55, -46 + s * 2.25, root);
        }
      }

      // River colliders (leaving clean openings at BOTH bridges: z = 0 and z = -46!)
      addCol(p.x, -116, p.w + 1.5, 130); // north of Jl. Makam bridge (-181 to -51)
      addCol(p.x, -23, p.w + 1.5, 34);   // between Jl. Makam (-40) and Jl. Raya (-6)
      addCol(p.x, 96, p.w + 1.5, 178);   // south of Jl. Raya bridge (+7 to +185)
      p._view = { x: -86, z: 0, lookX: -102, lookZ: 0 };
    },

    sawah(p) {
      p._wx = p.w; p._wz = p.d;
      const gp = new THREE.Group(); gp.position.set(p.x, 0, p.z); root.add(gp);
      // Terraced rice paddies divided by mud bunds (pematang sawah) and glistening water canal
      box(p.w, 0.08, p.d, texMat('#9c8056', 'dirt', 8, 9, 0.94), 0, 0.04, 0, gp, 0, false);
      addSurface(p.x, p.z, p.w, p.d, 0.14);
      const riceA = texMat('#7ec958', 'rice', 4, 2, 0.88), riceB = texMat('#68b546', 'rice', 4, 2, 0.88);
      for (let i = 0; i < 8; i++) {
        const pz = -p.d / 2 + (i + 0.5) * (p.d / 8);
        const pw2 = p.w / 2 - 1.2;
        for (const sx of [-1, 1]) {
          box(pw2, 0.14, p.d / 8 - 0.9, (i + (sx > 0 ? 1 : 0)) % 2 ? riceA : riceB, sx * (p.w / 4), 0.07, pz, gp, 0, false);
        }
      }
      box(1.0, 0.09, p.d, mats ? mats.riverWaterMat : '#4ca6cf', p.w / 2 + 0.5, 0.045, 0, gp, 0, false);
      // Detailed Bamboo Gubuk Sawah (woven bamboo balustrade, wooden ladder steps, diagonal braces, thatched roof!)
      const gb = new THREE.Group(); gb.position.set(14, 0, -8); gp.add(gb);
      const bambooWood = texMat('#a97c4c', 'wood', 2, 1, 0.88);
      const bambooDark = texMat('#7e5a32', 'wood', 1, 2, 0.9);
      box(4.4, 0.22, 3.4, bambooWood, 0, 0.95, 0, gb);
      for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
        cyl(0.085, 0.095, 2.75, bambooDark, sx * 1.92, 1.38, sz * 1.42, 6, gb);
      }
      // Woven half-height bamboo back & side rails + climbable bamboo entry ladder steps!
      box(3.9, 0.65, 0.12, bambooWood, 0, 1.42, -1.42, gb);
      for (const sx of [-1.92, 1.92]) box(0.12, 0.55, 2.8, bambooWood, sx, 1.38, 0, gb);
      for (let st = 0; st < 3; st++) {
        const sy = 0.28 + st * 0.28;
        const sz = 2.02 - st * 0.24;
        box(1.3, 0.09, 0.34, bambooDark, 0, sy, sz, gb);
        addSurface(p.x + 14, p.z - 8 + sz, 1.35, 0.44, sy + 0.05);
      }
      hipRoof(4.4, 3.4, 1.5, texMat('#cfb074', 'wood', 4, 2, 0.94), 2.68, gb, 1.15);
      // Walkable Gubuk floor (1.06m) with back & side rail colliders so you climb in from the ladder!
      addSurface(p.x + 14, p.z - 8, 4.4, 3.4, 1.06);
      addCol(p.x + 14, p.z - 8 - 1.45, 4.2, 0.3);
      // Detailed Orang-orangan sawah (scarecrow with woven caping hat, checkered farmer shirt, & straw cuffs!)
      const sc = new THREE.Group(); sc.position.set(10, 0, 8); gp.add(sc);
      addCol(p.x + 10, p.z + 8, 0.55, 0.55, 99);
      cyl(0.055, 0.065, 2.35, '#7a5232', 0, 1.18, 0, 6, sc);
      box(1.9, 0.08, 0.08, '#7a5232', 0, 1.78, 0, sc);
      box(0.88, 0.92, 0.34, '#c04838', 0, 1.62, 0, sc);
      for (const sx of [-0.72, 0.72]) box(0.56, 0.24, 0.22, '#c04838', sx, 1.78, 0, sc); // outstretched sleeves
      for (const sx of [-1.05, 1.05]) cone(0.12, 0.24, '#e6c878', sx, 1.78, 0, 5, 0, sc); // straw tufts
      sph(0.28, '#e6c47a', 0, 2.34, 0, sc);
      cone(0.76, 0.44, texMat('#d8b468', 'wood', 3, 1, 0.92), 0, 2.66, 0, 14, 0, sc); // iconic conical caping hat!
      reserve(p.x - p.w / 2 - 2, p.z - p.d / 2 - 2, p.x + p.w / 2 + 2, p.z + p.d / 2 + 2);
      p._view = { x: -114, z: p.z, lookX: p.x + 10, lookZ: p.z };
    },

    tpu(p) {
      p._wx = p.w; p._wz = p.d;
      const gp = new THREE.Group(); gp.position.set(p.x, 0, p.z); root.add(gp);
      box(p.w, 0.08, p.d, '#739456', 0, 0.04, 0, gp, 0, false);
      addSurface(p.x, p.z, p.w, p.d, 0.08);
      // Weathered stone perimeter fence with SOUTH entrance gate facing Jl. Makam (z = -46) — solid walls & gate pillars!
      const tpuWallMat = texMat('#b4b4a6', 'stone', 8, 1, 0.92);
      box(p.w, 1.2, 0.35, tpuWallMat, 0, 0.6, -p.d / 2, gp);
      addCol(p.x, p.z - p.d / 2, p.w, 0.45, 99);
      for (const s of [-1, 1]) {
        box(0.35, 1.2, p.d, tpuWallMat, s * p.w / 2, 0.6, 0, gp);
        box(p.w / 2 - 3.0, 1.2, 0.35, tpuWallMat, s * (p.w / 4 + 1.5), 0.6, p.d / 2, gp);
        addCol(p.x + s * p.w / 2, p.z, 0.45, p.d, 99);
        addCol(p.x + s * (p.w / 4 + 1.5), p.z + p.d / 2, p.w / 2 - 3.0, 0.45, 99);
      }
      // Old TPU Gate on the SOUTH side facing Jl. Makam (heavily weathered stone & mossy aged stucco + creeping vines!)
      const tpuAgedMat = texMat('#828174', 'stuccoAged', 1, 2, 0.94);
      const gt = new THREE.Group(); gt.position.set(0, 0, p.d / 2 + 0.2); gp.add(gt);
      for (const s of [-1, 1]) {
        box(0.95, 0.65, 0.95, texMat('#7e8072', 'stone', 1, 1, 0.96), s * 2.8, 0.32, 0, gt);
        box(0.75, 3.4, 0.75, tpuAgedMat, s * 2.8, 1.7, 0, gt);
        box(0.92, 0.18, 0.92, '#78786c', s * 2.8, 3.42, 0, gt, 0, false);
        addVinePatch(s * 2.8, 1.85, 0.38, 2.3, 0.7, 0, gt, s > 0 ? 5 : 2);
        addCol(p.x + s * 2.8, p.z + p.d / 2 + 0.2, 0.80, 0.80, 99);
      }
      box(6.4, 0.9, 0.75, tpuAgedMat, 0, 3.6, 0, gt);
      box(6.65, 0.14, 0.92, '#6d6d62', 0, 4.10, 0, gt, 0, false);
      sign('TPU SUKAMAJU', '#3a3346', '#e8e4d4', 5.4, 0.72, 0, 3.6, 0.4, 0, gt);
      // Mossy vine patches clinging to outer perimeter corners
      addVinePatch(-p.w / 2 + 3.2, 0.65, p.d / 2 + 0.18, 1.1, 2.2, 0, gp, 11);
      addVinePatch(p.w / 2 - 3.6, 0.65, p.d / 2 + 0.18, 1.1, 2.2, 0, gp, 17);
      // Rows of weathered mossy stone gravestones (leaving central walkway clear — waist-high solid tombs!)
      const tombMat = texMat('#d2cebe', 'stuccoAged', 1, 1, 0.94);
      const tombBaseMat = texMat('#b4b09e', 'stone', 1, 1, 0.95);
      for (let r = 0; r < 4; r++) {
        for (let i = 0; i < 7; i++) {
          const x = -p.w / 2 + 3.5 + i * 4.8;
          if (Math.abs(x) < 2.2) continue; // central path
          const z = -p.d / 2 + 3.5 + r * 5.2;
          const nisan = box(0.48, 0.92, 0.14, tombMat, x, 0.46, z, gp);
          nisan.rotation.z = ((r * 7 + i) % 5 - 2) * 0.03; // subtle aged tilt!
          box(0.9, 0.22, 1.85, tombBaseMat, x, 0.11, z + 1.0, gp);
          addCol(p.x + x, p.z + z + 0.8, 0.9, 2.0, 0.85);
        }
      }
      // Kamboja (frangipani) trees with organic bumpy canopies & white blossoms (solid trunks!)
      const kambojaLeaf = texMat('#669244', 'foliage', 2, 2, 0.88);
      for (const [tx, tz] of [[-13, -8], [13, 5], [-11, 8], [14, -9]]) {
        cyl(0.18, 0.30, 2.2, '#826446', tx, 1.1, tz, 8, gp);
        addCol(p.x + tx, p.z + tz, 0.55, 0.55, 99);
        const km = new THREE.Mesh(leafCrownGeo, kambojaLeaf);
        km.scale.set(1.65, 1.25, 1.6); km.position.set(tx, 2.75, tz); km.castShadow = true; gp.add(km);
        for (let k = 0; k < 6; k++) sph(0.15, '#fff6ea', tx + Math.cos(k * 1.05) * 1.2, 3.05 + Math.sin(k * 2) * 0.35, tz + Math.sin(k * 1.05) * 1.2, gp);
      }
      // Iconic single lonely streetlamp by the TPU gate (flickers & cuts out at night!)
      lamp(p.x + 4.8, p.z + p.d / 2 + 1.5, Math.PI, true);
      reserve(p.x - p.w / 2 - 2, p.z - p.d / 2 - 2, p.x + p.w / 2 + 2, -44);
      p._view = { x: p.x, z: -45, lookX: p.x, lookZ: p.z };
    },

    rumahtua(p) {
      p._wx = p.w; p._wz = p.d;
      const gp = new THREE.Group(); gp.position.set(p.x, 0, p.z); root.add(gp);
      // Clean dirt footpath connecting Rumah Tua east edge straight & flush into Jl. Kampus west dead-end (-66, -82)!
      box(6.2, 0.04, 3.2, texMat('#9a8466', 'dirt', 2, 1, 0.96), 9.0, 0.02, -4.0, gp, 0, false);
      addContactAO(0, 0, p.w, p.d, gp, 0.04);
      // Heavily weathered Dutch-era abandoned house: mossy stone foundation + peeling cracked stucco + colonial cornice & pilasters!
      const rtWall = texMat('#969082', 'stuccoAged', 2, 1, 0.95);
      const rtStone = texMat('#7e7d6e', 'stone', 3, 1, 0.96);
      const rtTrim = texMat('#a8a292', 'stuccoAged', 2, 1, 0.94);
      const rtWood = texMat('#4a3a2d', 'wood', 1, 2, 0.94);
      box(p.w + 0.46, 0.68, p.d + 0.46, rtStone, 0, 0.34, 0, gp);
      box(p.w + 0.54, 0.10, p.d + 0.54, rtTrim, 0, 0.72, 0, gp, 0, false);
      box(p.w, 5.2, p.d, rtWall, 0, 2.6, 0, gp);
      box(p.w + 0.34, 0.20, p.d + 0.34, rtTrim, 0, 5.05, 0, gp, 0, false);
      for (const [cx, cz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
        box(0.36, 5.2, 0.36, rtTrim, cx * (p.w / 2 - 0.02), 2.6, cz * (p.d / 2 - 0.02), gp, 0, false);
      }
      // Proper overhanging dark derelict roof (slightly sagging/tilted without floating gap)
      const rf = hipRoof(p.w, p.d, 3.0, '#4a3a3a', 5.05, gp, 1.1);
      rf.rotation.z = 0.035;
      // Decaying Dutch-colonial front porch overhang + weathered columns + cracked front steps!
      box(5.6, 0.24, 2.2, rtStone, 0, 0.12, p.d / 2 + 1.1, gp, 0, false);
      box(5.8, 0.16, 2.3, texMat('#5a4842', 'zinc', 3, 1, 0.78, 0.22), 0, 3.35, p.d / 2 + 1.15, gp).rotation.z = -0.025;
      for (const sx of [-2.45, 2.45]) {
        box(0.34, 3.2, 0.34, rtTrim, sx, 1.72, p.d / 2 + 2.0, gp);
        addCol(p.x + sx, p.z + p.d / 2 + 2.0, 0.40, 0.40, 99);
      }
      // Dark broken colonial windows with crooked slatted wooden shutters, stone sills, & rain hoods (front + both sides!)
      const addBrokenWin = (wx, wy, wz, wry, tiltDir) => {
        const wg = new THREE.Group(); wg.position.set(wx, wy, wz); wg.rotation.y = wry; gp.add(wg);
        box(1.56, 1.76, 0.08, '#130e16', 0, 0, 0.04, wg, 0, false);
        box(1.74, 0.12, 0.24, rtStone, 0, -0.92, 0.10, wg, 0, false); // mossy sill
        box(1.84, 0.14, 0.28, rtTrim, 0, 0.95, 0.12, wg, 0, false); // rain hood
        // Broken mullion & crooked shutter planks
        box(0.06, 1.72, 0.06, rtWood, 0, 0, 0.07, wg, 0, false).rotation.z = 0.05 * tiltDir;
        box(1.48, 0.06, 0.06, rtWood, 0, 0.22, 0.07, wg, 0, false).rotation.z = -0.09 * tiltDir;
        const shL = box(0.66, 1.68, 0.08, rtWood, -1.04, -0.04, 0.08, wg, 0, false);
        shL.rotation.z = 0.14 * tiltDir;
        const shR = box(0.66, 1.68, 0.08, rtWood, 1.04, -0.08, 0.08, wg, 0, false);
        shR.rotation.z = -0.18 * tiltDir;
      };
      addBrokenWin(-3.7, 3.0, p.d / 2, 0, 1);
      addBrokenWin(3.7, 3.0, p.d / 2, 0, -1);
      addBrokenWin(-p.w / 2, 3.0, -1.2, -Math.PI / 2, 1);
      addBrokenWin(-p.w / 2, 3.0, 2.2, -Math.PI / 2, -1);
      addBrokenWin(p.w / 2, 3.0, -1.2, Math.PI / 2, -1);
      addBrokenWin(p.w / 2, 3.0, 2.2, Math.PI / 2, 1);
      // Heavy rotting double front door + broken above-door transom + sagging rusted gutter pipe
      box(1.88, 2.86, 0.12, '#3a2c22', 0, 1.50, p.d / 2 + 0.04, gp, 0, false);
      box(1.62, 2.58, 0.14, '#241a15', 0, 1.40, p.d / 2 + 0.06, gp, 0, false);
      const sagPipe = cyl(0.055, 0.055, 4.6, '#6e5244', p.w / 2 - 0.18, 2.5, p.d / 2 + 0.12, 6, gp, false);
      sagPipe.rotation.z = 0.08;
      // Thick creeping tropical vines & moss overtaking the derelict walls!
      addVinePatch(-p.w / 2 + 0.7, 2.6, p.d / 2 + 0.03, 4.4, 1.9, 0, gp, 1);
      addVinePatch(p.w / 2 - 1.1, 2.2, p.d / 2 + 0.03, 3.6, 1.6, 0, gp, 4);
      addVinePatch(0, 4.3, p.d / 2 + 0.04, 1.4, 3.8, 0, gp, 7);
      addVinePatch(-p.w / 2 - 0.03, 2.4, 0.4, 4.2, 2.6, -Math.PI / 2, gp, 9);
      addVinePatch(p.w / 2 + 0.03, 2.1, -0.8, 3.8, 2.4, Math.PI / 2, gp, 13);
      // Wild waist-high grass clumps around yard (leaving front path passable)
      for (let i = 0; i < 36; i++) {
        const a = i * 2.399, r = 6.2 + (i % 4) * 1.1;
        const gx = Math.cos(a) * r, gz = Math.sin(a) * r * 0.8 + 1.5;
        if (Math.abs(gx) < 2.2 && gz > 5) continue;
        cone(0.28, 1.1 + (i % 3) * 0.35, '#647f42', gx, 0.55, gz, 5, i, gp);
      }
      tree(p.x - 8.5, p.z - 4, 1.3, '#4a6a3a');
      tree(p.x + 8.5, p.z - 5, 1.1, '#4a6a3a');
      addCol(p.x, p.z, p.w, p.d);
      reserve(p.x - 10, p.z - 8, p.x + 10, p.z + 10);
      p._view = { x: p.x, z: p.z + 13, lookX: p.x, lookZ: p.z };
    },

    bambu(p) {
      p._wx = p.w; p._wz = p.d;
      const gp = new THREE.Group(); gp.position.set(p.x, 0, p.z); root.add(gp);
      // Narrow dirt shortcut path ("jalan setapak") winding east-west through the bamboo grove
      box(p.w + 10, 0.04, 2.4, '#a58962', 2, 0.02, 0, gp, 0, false);
      const bambooLeaf = texMat('#5a8636', 'foliage', 2, 2, 0.88);
      const bambooNode = toon('#567432');
      for (let i = 0; i < 95; i++) {
        const a = i * 2.39996, r = Math.sqrt(i) * 1.55;
        const x = Math.cos(a) * r, z = Math.sin(a) * r * 0.82;
        if (Math.abs(z) < 2.1) continue; // keep jalan setapak clear!
        const hh = 7.5 + (i % 5) * 1.3;
        const b = cyl(0.10, 0.135, hh, i % 3 ? '#769e48' : '#88ae56', x, hh / 2, z, 6, gp);
        b.rotation.z = Math.sin(i) * 0.06;
        // Raised bamboo internode rings
        if (i % 2 === 0) {
          for (const ny of [1.8, 3.8, 5.8]) cyl(0.13, 0.13, 0.08, bambooNode, x - Math.sin(b.rotation.z) * (ny - hh / 2), ny, z, 6, gp);
        }
        if (i % 2) {
          const lf = new THREE.Mesh(leafCrownGeo, bambooLeaf);
          lf.scale.set(1.05, 0.72, 1.05); lf.position.set(x, hh, z); lf.rotation.y = i; gp.add(lf);
        }
      }
      // Colliders on north & south bamboo thickets (so players can walk the spooky shortcut!)
      addCol(p.x, p.z - 6.5, p.w * 0.72, 7.5);
      addCol(p.x, p.z + 6.5, p.w * 0.72, 7.5);
      reserve(p.x - p.w / 2 - 2, p.z - p.d / 2 - 2, p.x + p.w / 2 + 2, p.z + p.d / 2 + 2);
      p._view = { x: -114, z: p.z, lookX: p.x, lookZ: p.z };
    },

    menara(p) {
      p._wx = p.w; p._wz = p.d;
      const gp = new THREE.Group(); gp.position.set(p.x, 0, p.z); root.add(gp);
      // Fenced concrete compound + equipment shelter
      box(p.w, 0.16, p.d, '#bdb8a8', 0, 0.08, 0, gp);
      box(2.4, 2.2, 2.0, '#dfe4ec', -2.2, 1.1, 2.2, gp);
      // Properly tapered pyramid steel lattice tower (wide base r=2.1m -> narrow top r=0.65m!)
      const H = 30, rBase = 2.1, rTop = 0.65;
      const dx = rBase - rTop, legLen = Math.hypot(H, dx * Math.SQRT2);
      const tilt = Math.atan2(dx, H);
      for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
        const mx = sx * (rBase + rTop) / 2;
        const mz = sz * (rBase + rTop) / 2;
        const l = cyl(0.11, 0.14, legLen, '#d8453a', mx, H / 2, mz, 6, gp);
        // Lean INWARD toward tower centerline as y increases!
        l.rotation.z = sx * tilt;
        l.rotation.x = -sz * tilt;
      }
      // Accurate horizontal cross-frames matching exact leg span at every level
      for (let y = 3; y <= 27; y += 4) {
        const span = 2 * (rBase + (rTop - rBase) * (y / H));
        const col = (Math.floor(y / 4) % 2 === 0) ? '#ffffff' : '#d8453a';
        box(span, 0.14, 0.14, col, 0, y, -span / 2, gp);
        box(span, 0.14, 0.14, col, 0, y, span / 2, gp);
        box(0.14, 0.14, span, col, -span / 2, y, 0, gp);
        box(0.14, 0.14, span, col, span / 2, y, 0, gp);
      }
      // Top antenna platform + 4G sector antennas + blinking red beacon
      box(1.8, 0.25, 1.8, '#c0c4cc', 0, H, 0, gp);
      for (const s of [-1, 1]) {
        box(0.25, 1.8, 0.45, '#f0f2f6', s * 1.0, H + 0.8, 0, gp);
        box(0.45, 1.8, 0.25, '#f0f2f6', 0, H + 0.8, s * 1.0, gp);
      }
      cyl(0.06, 0.08, 2.2, '#ffffff', 0, H + 1.1, 0, 6, gp);
      const top = new THREE.Mesh(new THREE.SphereGeometry(0.32, 10, 8), new THREE.MeshBasicMaterial({ color: '#ff3030' }));
      top.position.set(0, H + 2.3, 0); gp.add(top); lampBulbs.push(top);
      addCol(p.x, p.z, p.w, p.d);
      reserve(p.x - p.w / 2 - 2, p.z - p.d / 2 - 2, p.x + p.w / 2 + 2, p.z + p.d / 2 + 2);
      p._view = { x: p.x, z: -80, lookX: p.x, lookZ: p.z, pitch: 0.24 };
    },
  };

  for (const p of PLACES) (special[p.kind] || bldg)(p);

  // Marked paved parking lot east of Supermarket Hemat for parked cars (clear of glass entrance & sidewalk!)
  box(9.5, 0.08, 10.6, texMat('#b8b6b0', 'paving', 4, 4, 0.88), 53.6, 0.04, 12.1, root, 0, false);
  addSurface(53.6, 12.1, 9.5, 10.6, 0.08);
  for (const sx of [50.4, 53.2, 56.0]) box(0.12, 0.015, 5.2, '#f4f0e4', sx, 0.088, 11.8, root, 0, false);
  reserve(48.5, 6.8, 59.5, 19.0);

  // Reserve clean visual sightline pockets opposite Kos Bu Ratmi & Warnet so 3rd-person camera never clips!
  reserve(-43, 27, -29, 39);
  reserve(-80, 27, -68, 39);

  // ---------------------------------------------------------------- FILLER RESIDENTIAL HOUSES (4 Faithful Modern Indonesian Designs + Classic Kampung!)
  const pal = ['#f2c9a0', '#cfe3c4', '#f6d9e0', '#cde0f2', '#f4e6b0', '#e8d0f0', '#e7d6b8'];
  const roofPal = ['#b5523b', '#c0573f', '#8a5a3a'];
  const glassRailMat = new THREE.MeshStandardMaterial({ color: '#b4d6ea', transparent: true, opacity: 0.42, roughness: 0.12, metalness: 0.25 });
  const bushMat = texMat('#467d34', 'foliage', 2, 2, 0.90);
  const bushDarkMat = texMat('#336026', 'foliage', 2, 2, 0.92);

  // V1: Minimalist 1-Story Indonesian House (faithful to desain objek/rumah warga 1.jpeg!)
  function buildHouseV1(gp, x, z, ry) {
    addContactAO(0, 0, 7.2, 6.0, gp, 0.02);
    const whiteWall = texMat('#f4f2ec', 'stucco', 2, 1, 0.85, 0.02);
    const greigeWall = texMat('#d6cfc0', 'stucco', 2, 1, 0.88, 0.02);
    const beigeStone = texMat('#cfc5b0', 'stone', 1, 3, 0.92, 0.02);
    const darkBrick = texMat('#3c4048', 'stone', 1, 2, 0.92, 0.04);
    const baseStone = texMat('#afa788', 'stone', 3, 1, 0.93, 0.02);
    const woodTeak = texMat('#cf8e48', 'wood', 2, 1, 0.72, 0.04);
    const woodFrame = texMat('#7b4c28', 'wood', 1, 2, 0.76, 0.04);

    // Main body + dark charcoal hip roof peeking behind stepped flat white slabs!
    box(7.0, 0.30, 5.8, baseStone, 0, 0.15, -0.1, gp);
    box(6.8, 3.35, 5.6, greigeWall, 0, 1.68, -0.1, gp);
    hipRoof(6.6, 5.4, 1.85, '#4c515a', 3.32, gp, 0.55);

    // 2-tier cantilevered crisp white flat overhang slabs + right wrap-around vertical white frame!
    box(4.6, 0.20, 1.9, whiteWall, -1.45, 3.42, 3.15, gp); // left cantilevered flat canopy
    box(3.0, 0.22, 2.0, whiteWall, 2.25, 3.74, 3.10, gp);  // stepped higher right overhang
    box(0.24, 3.82, 2.0, whiteWall, 3.63, 1.91, 3.10, gp); // right full-height frame wall
    box(2.75, 0.14, 1.0, whiteWall, 2.05, 3.22, 3.25, gp, 0, false); // sub-lintel white bar
    // Warm honey-wood flat entry canopy over front double door!
    box(3.45, 0.14, 1.15, woodTeak, -1.15, 2.86, 3.10, gp);

    // Signature tall wide beige natural-stone central accent column (batu alam krem)
    box(1.12, 3.68, 0.34, beigeStone, 0.85, 1.84, 2.82, gp);
    // Walkable paved terrace & concrete apron
    box(7.2, 0.16, 1.45, texMat('#e0ddd4', 'paving', 4, 1, 0.86), 0, 0.08, 3.40, gp, 0, false);
    addLocalSurface(x, z, ry, 0, 3.40, 7.2, 1.45, 0.16);

    // Left bay: Tall wood-framed double entrance door + sidelight windows + 3 upper transom glass panels!
    box(2.65, 2.45, 0.09, whiteWall, -1.15, 1.42, 2.72, gp, 0, false);
    box(1.36, 2.12, 0.10, woodFrame, -1.15, 1.20, 2.74, gp, 0, false);
    box(1.22, 2.02, 0.12, '#e6e2da', -1.15, 1.18, 2.76, gp, 0, false);
    box(0.04, 1.98, 0.14, '#7a756c', -1.15, 1.18, 2.77, gp, 0, false); // double-door center seam
    for (const hx of [-1.25, -1.05]) box(0.03, 0.34, 0.05, '#3c4048', hx, 1.15, 2.84, gp, 0, false); // door handles
    for (const sx of [-2.05, -0.25]) {
      box(0.46, 2.02, 0.11, woodFrame, sx, 1.20, 2.74, gp, 0, false);
      const sl = new THREE.Mesh(new THREE.PlaneGeometry(0.32, 1.86), winMat());
      sl.position.set(sx, 1.20, 2.81); gp.add(sl);
    }
    for (const [tx, tw] of [[-2.05, 0.38], [-1.15, 1.22], [-0.25, 0.38]]) {
      box(tw + 0.08, 0.28, 0.10, woodFrame, tx, 2.44, 2.74, gp, 0, false);
      const tr = new THREE.Mesh(new THREE.PlaneGeometry(tw, 0.18), winMat());
      tr.position.set(tx, 2.44, 2.81); gp.add(tr);
    }
    addPorchLight(0.18, 2.12, 2.80, 0, gp);
    addPlnBox(-3.32, 1.55, 2.72, 0, 3.25, gp);

    // Right bay: Tall white-framed twin vertical wood windows + top transom
    box(1.75, 2.42, 0.10, whiteWall, 2.38, 1.42, 2.72, gp, 0, false);
    for (const rx of [2.04, 2.72]) {
      box(0.56, 1.86, 0.11, woodFrame, rx, 1.22, 2.75, gp, 0, false);
      const rw = new THREE.Mesh(new THREE.PlaneGeometry(0.40, 1.70), winMat());
      rw.position.set(rx, 1.22, 2.82); gp.add(rw);
    }
    box(1.32, 0.28, 0.10, woodFrame, 2.38, 2.38, 2.75, gp, 0, false);
    const rtr = new THREE.Mesh(new THREE.PlaneGeometry(1.18, 0.18), winMat());
    rtr.position.set(2.38, 2.38, 2.82); gp.add(rtr);

    // Side concrete stair detail tucked along far-left flank + right side window
    for (let s = 0; s < 6; s++) box(0.68, 0.10, 0.26, '#d6d2c8', -3.02, 0.32 + s * 0.38, 2.55 - s * 0.28, gp, 0, false);
    box(0.28, 3.20, 0.28, darkBrick, -3.48, 1.60, 3.72, gp); // left charcoal brick porch column
    addFramedWindow(3.40, 1.78, -0.3, Math.PI / 2, gp, 1.10, 1.02);

    // Signature Front Fence: mossy golden-stone base + dark-brick pillars + crisp white vertical-bar iron fence!
    for (const [fx, fw] of [[-2.75, 1.35], [2.42, 2.25]]) {
      box(fw, 0.48, 0.18, baseStone, fx, 0.24, 4.10, gp);
      box(fw + 0.04, 0.06, 0.22, whiteWall, fx, 0.50, 4.10, gp, 0, false);
      box(fw, 0.05, 0.05, '#f4f4f2', fx, 1.06, 4.10, gp, 0, false);
      const bars = Math.max(4, Math.floor(fw / 0.18));
      for (let b = 0; b <= bars; b++) {
        box(0.032, 0.56, 0.032, '#f4f4f2', fx - fw / 2 + b * (fw / bars), 0.78, 4.10, gp, 0, false);
      }
      addLocalCol(x, z, ry, fx, 4.10, fw + 0.15, 0.28, 1.15);
    }
    for (const gx of [-3.52, -2.02, 1.24, 3.58]) {
      box(0.30, 1.22, 0.30, darkBrick, gx, 0.61, 4.10, gp);
      addLocalCol(x, z, ry, gx, 4.10, 0.34, 0.34, 1.25);
    }
    // Potted green tropical shrubs peeking over the right stone fence!
    for (const bx of [1.85, 2.52, 3.12]) {
      const sh = new THREE.Mesh(leafCrownGeo, bushMat);
      sh.scale.set(0.32, 0.28, 0.26); sh.position.set(bx, 0.68, 3.72); gp.add(sh);
    }
  }

  // V2: Modern Tropical Cluster 1-Story House (faithful to desain objek/rumah warga 2.jpeg!)
  function buildHouseV2(gp, x, z, ry) {
    addContactAO(0, 0, 7.0, 6.0, gp, 0.02);
    const creamWall = texMat('#ece4d2', 'stucco', 2, 1, 0.86, 0.02);
    const sandAccent = texMat('#dcd0b4', 'stucco', 1, 1, 0.88, 0.02);
    const whiteTrim = texMat('#f5f5f2', 'stucco', 1, 1, 0.84, 0.02);
    const grayStone = texMat('#7e8288', 'stone', 1, 3, 0.92, 0.02);
    const darkWood = texMat('#462c1f', 'wood', 1, 2, 0.74, 0.04);
    const roofDark = texMat('#363a42', 'roof', 3, 2, 0.82, 0.06);

    // Split-level main body: left lower bay + right taller bay with high clerestory transom!
    box(7.0, 0.28, 5.6, grayStone, 0, 0.14, -0.2, gp);
    box(6.8, 3.45, 5.4, creamWall, 0, 1.725, -0.2, gp);
    box(4.1, 1.05, 4.8, creamWall, 1.15, 3.92, -0.45, gp); // taller upper right clerestory volume!

    // Split-level slanted dark charcoal tile roofs + crisp white bargeboards!
    const roofL = box(3.0, 0.18, 5.8, roofDark, -2.05, 3.85, -0.25, gp);
    roofL.rotation.x = 0.28;
    const roofR = box(4.5, 0.18, 5.9, roofDark, 1.15, 4.78, -0.35, gp);
    roofR.rotation.x = 0.28;
    box(0.14, 0.28, 5.85, whiteTrim, -3.52, 3.88, -0.25, gp, 0, false).rotation.x = 0.28;
    box(0.14, 0.28, 5.95, whiteTrim, 3.38, 4.80, -0.35, gp, 0, false).rotation.x = 0.28;

    // Signature grooved cream left accent pillar wall (tali air horizontal shadow lines!)
    box(1.55, 3.85, 0.42, sandAccent, -2.75, 1.92, 2.55, gp);
    for (const gy of [0.95, 1.78, 2.62, 3.42]) {
      box(1.58, 0.045, 0.45, '#aba088', -2.75, gy, 2.55, gp, 0, false);
    }

    // High 4-pane horizontal clerestory glass window above the porch canopy!
    box(3.15, 0.62, 0.10, darkWood, 1.15, 3.88, 1.96, gp, 0, false);
    const clWin = new THREE.Mesh(new THREE.PlaneGeometry(2.96, 0.46), winMat());
    clWin.position.set(1.15, 3.88, 2.02); gp.add(clWin);
    for (const mx of [0.40, 1.15, 1.90]) box(0.06, 0.48, 0.04, darkWood, mx, 3.88, 2.04, gp, 0, false);

    // Projecting crisp white concrete terrace canopy supported by twin tall gray stone-clad columns!
    box(4.45, 0.24, 1.65, whiteTrim, 1.05, 3.12, 3.05, gp);
    box(1.65, 0.14, 0.85, whiteTrim, -1.55, 2.98, 2.85, gp, 0, false); // left window visor
    for (const cx of [-0.55, 2.72]) {
      box(0.40, 3.02, 0.40, grayStone, cx, 1.51, 3.55, gp);
      addLocalCol(x, z, ry, cx, 3.55, 0.44, 0.44, 99);
    }

    // Dark espresso double panel door flanked by tall glass sidelights + left living-room window + 6 top bovenlicht vents!
    box(1.68, 2.30, 0.12, darkWood, 1.08, 1.24, 2.50, gp, 0, false);
    box(0.05, 2.20, 0.14, '#24160f', 1.08, 1.22, 2.52, gp, 0, false); // center double-door split
    for (const hy of [0.65, 1.05, 1.45, 1.85]) box(1.52, 0.035, 0.14, '#2e1c12', 1.08, hy, 2.52, gp, 0, false);
    for (const hx of [0.96, 1.20]) box(0.035, 0.36, 0.06, '#d0d4dc', hx, 1.14, 2.58, gp, 0, false); // silver handles
    for (const sx of [0.02, 2.14]) {
      box(0.42, 2.15, 0.10, darkWood, sx, 1.22, 2.50, gp, 0, false);
      const sl = new THREE.Mesh(new THREE.PlaneGeometry(0.28, 1.98), winMat());
      sl.position.set(sx, 1.22, 2.56); gp.add(sl);
    }
    // Left living-room 2-pane window
    box(1.42, 1.82, 0.10, darkWood, -1.35, 1.38, 2.50, gp, 0, false);
    const lw = new THREE.Mesh(new THREE.PlaneGeometry(1.24, 1.66), winMat());
    lw.position.set(-1.35, 1.38, 2.56); gp.add(lw);
    box(0.06, 1.66, 0.04, darkWood, -1.48, 1.38, 2.58, gp, 0, false);
    // Row of 6 signature horizontal rectangular bovenlicht ventilation windows!
    for (const bx of [-1.72, -1.02, 0.05, 0.72, 1.42, 2.10]) {
      box(0.46, 0.16, 0.08, darkWood, bx, 2.66, 2.50, gp, 0, false);
      box(0.36, 0.09, 0.09, '#9ab0c4', bx, 2.66, 2.51, gp, 0, false);
    }
    addPorchLight(2.42, 2.25, 2.54, 0, gp);
    addFramedWindow(-3.40, 1.75, -0.4, -Math.PI / 2, gp, 1.08, 1.00);
    addFramedWindow(3.40, 1.75, -0.4, Math.PI / 2, gp, 1.08, 1.00);

    // Walkable terracotta porch, light concrete carport slab (left), raised white-rimmed front lawn planter (right), & clean low white side walls!
    box(3.45, 0.18, 1.35, texMat('#b8745c', 'paving', 3, 2, 0.84), 1.08, 0.09, 3.10, gp, 0, false);
    box(3.35, 0.08, 1.85, texMat('#e4e6e8', 'paving', 2, 2, 0.86), -1.78, 0.04, 3.35, gp, 0, false);
    addLocalSurface(x, z, ry, 0, 3.30, 6.8, 1.8, 0.16);
    // Raised concrete-bordered square green lawn planter on right front yard!
    box(2.85, 0.24, 1.15, whiteTrim, 1.85, 0.12, 3.88, gp, 0, false);
    box(2.55, 0.27, 0.86, texMat('#66a646', 'grass', 2, 1, 0.92), 1.85, 0.14, 3.88, gp, 0, false);
    // Clean white low side boundary walls (left & right)
    for (const sx of [-3.46, 3.46]) {
      box(0.16, 1.18, 2.25, whiteTrim, sx, 0.59, 3.22, gp);
      addLocalCol(x, z, ry, sx, 3.22, 0.24, 2.25, 1.25);
    }
  }

  // V3: 2-Story Luxury Tropical Contemporary Villa (faithful to desain objek/rumah warga v3.jpg!)
  function buildHouseV3(gp, x, z, ry) {
    addContactAO(0, 0, 7.4, 6.2, gp, 0.02);
    const whiteBox = texMat('#f2f0ea', 'stucco', 2, 1, 0.84, 0.02);
    const warmGray = texMat('#5a5854', 'stucco', 2, 1, 0.86, 0.02);
    const darkRim = glossMat('#282b32', 0.42, 0.28);
    const teakSoffit = texMat('#8f5930', 'wood', 3, 2, 0.72, 0.04);
    const warmGlass = makeNeonMat('#ffd08a', 0.22, 1.05);

    // Ground Floor + Recessed Warm Living Room + Left Carport + Right Entry Porch!
    box(7.2, 0.22, 5.8, texMat('#7e7d78', 'stone', 3, 1, 0.92), 0, 0.11, -0.15, gp);
    box(7.0, 3.15, 5.5, warmGray, 0, 1.58, -0.25, gp);
    // Cantilevered dark concrete carport roof on left + warm wood soffit entry canopy on right
    box(3.35, 0.24, 1.95, warmGray, -2.05, 2.95, 3.15, gp);
    box(3.15, 0.08, 1.75, teakSoffit, -2.05, 2.81, 3.15, gp, 0, false);
    box(0.24, 2.88, 1.85, warmGray, -3.62, 1.44, 3.15, gp); // left carport pillar wall
    addLocalCol(x, z, ry, -3.62, 3.15, 0.30, 1.85, 99);
    // Vertical wood-slat garage screen behind carport
    for (let s = 0; s < 10; s++) box(0.08, 2.65, 0.08, teakSoffit, -3.35 + s * 0.24, 1.38, 2.52, gp, 0, false);
    // Right entry porch canopy
    box(2.25, 0.20, 1.55, darkRim, 2.55, 2.92, 3.05, gp);
    box(2.05, 0.07, 1.38, teakSoffit, 2.55, 2.80, 3.05, gp, 0, false);
    cyl(0.09, 0.09, 2.75, darkRim, 3.45, 1.40, 3.55, 8, gp);
    addLocalCol(x, z, ry, 3.45, 3.55, 0.28, 0.28, 99);
    // Ground floor twin tall warm-glowing living windows & wooden entry door
    for (const wx of [-0.45, 1.05]) {
      box(1.18, 2.45, 0.10, darkRim, wx, 1.42, 2.50, gp, 0, false);
      const gw = new THREE.Mesh(new THREE.PlaneGeometry(1.04, 2.28), warmGlass);
      gw.position.set(wx, 1.42, 2.56); gp.add(gw);
      box(0.04, 2.28, 0.04, darkRim, wx, 1.42, 2.58, gp, 0, false);
    }
    box(1.15, 2.40, 0.10, teakSoffit, 2.55, 1.35, 2.52, gp, 0, false);
    addPorchLight(1.82, 2.28, 2.56, 0, gp);

    // 2nd Floor: Iconic Bold Crisp White Architectural Box Frame with Recessed Panoramic Balcony!
    box(6.6, 3.15, 5.2, warmGray, 0, 4.72, -0.45, gp);
    // White framing box (top slab, bottom cantilevered slab, left & right bold white jambs!)
    box(5.05, 0.30, 1.65, whiteBox, -0.35, 6.18, 2.25, gp); // top white beam
    box(5.05, 0.26, 1.65, whiteBox, -0.35, 3.26, 2.25, gp); // bottom white cantilever
    box(0.52, 3.15, 1.65, whiteBox, -2.62, 4.72, 2.25, gp); // left bold white pillar
    box(0.52, 3.15, 1.65, whiteBox, 1.92, 4.72, 2.25, gp);  // right bold white pillar
    // Deep recessed dark-wood soffit + panoramic glowing glass sliding doors + glass balustrade!
    box(4.15, 0.14, 1.35, teakSoffit, -0.35, 5.95, 2.38, gp, 0, false);
    box(4.10, 0.14, 1.55, darkRim, -0.35, 6.06, 2.48, gp, 0, false);
    const upPan = new THREE.Mesh(new THREE.PlaneGeometry(3.85, 2.25), warmGlass);
    upPan.position.set(-0.35, 4.62, 2.20); gp.add(upPan);
    for (const mx of [-1.32, -0.35, 0.62]) box(0.05, 2.26, 0.04, darkRim, mx, 4.62, 2.23, gp, 0, false);
    // Sleek frameless glass balcony railing + warm balcony downlights!
    box(4.02, 0.88, 0.06, glassRailMat, -0.35, 3.82, 3.00, gp, 0, false);
    box(4.05, 0.05, 0.08, darkRim, -0.35, 4.26, 3.00, gp, 0, false);
    for (const lx of [-1.4, -0.35, 0.7]) {
      const dl = new THREE.Mesh(new THREE.SphereGeometry(0.055, 6, 5), porchBulbMat);
      dl.position.set(lx, 5.86, 2.75); gp.add(dl); registerPorchBulb(dl);
    }
    // Right secondary 2nd-floor balcony window & overhang
    const rUp = new THREE.Mesh(new THREE.PlaneGeometry(1.32, 2.15), warmGlass);
    rUp.position.set(2.82, 4.62, 2.20); gp.add(rUp);
    box(1.55, 0.14, 1.05, darkRim, 2.82, 5.82, 2.58, gp, 0, false);
    box(1.45, 0.82, 0.06, glassRailMat, 2.82, 3.80, 2.85, gp, 0, false);

    // Wide sweeping deep wood-soffit overhanging tropical roof crowning the whole villa!
    box(7.85, 0.22, 6.85, darkRim, 0, 6.88, 0.15, gp);
    box(7.45, 0.16, 6.45, teakSoffit, 0, 6.68, 0.15, gp);
    // Side windows on left & right walls
    addFramedWindow(-3.52, 4.72, -0.6, -Math.PI / 2, gp, 1.15, 1.25);
    addFramedWindow(3.52, 4.72, -0.6, Math.PI / 2, gp, 1.15, 1.25);

    // Front concrete driveway + low architectural planter box with lush illuminated tropical hedge!
    box(7.2, 0.10, 1.75, texMat('#c4c2bc', 'paving', 4, 1, 0.86), 0, 0.05, 3.35, gp, 0, false);
    addLocalSurface(x, z, ry, 0, 3.35, 7.2, 1.75, 0.10);
    box(4.25, 0.42, 0.62, texMat('#9c9a94', 'stone', 3, 1, 0.90), 0.72, 0.21, 3.92, gp);
    addLocalCol(x, z, ry, 0.72, 3.92, 4.30, 0.68, 0.92);
    for (let b = 0; b < 7; b++) {
      const sh = new THREE.Mesh(leafCrownGeo, b % 2 ? bushMat : bushDarkMat);
      sh.scale.set(0.36, 0.34, 0.30); sh.position.set(-1.12 + b * 0.62, 0.62, 3.92); gp.add(sh);
    }
  }

  // V4: 2-Story Minimalist Exposed-Concrete & Wood-Slat House (faithful to desain objek/rumah warga v4.jpg!)
  function buildHouseV4(gp, x, z, ry) {
    addContactAO(0, 0, 7.2, 6.0, gp, 0.02);
    const concreteMat = texMat('#a8a6a0', 'stucco', 2, 1, 0.88, 0.03);
    const whitePlaster = texMat('#efece4', 'stucco', 2, 1, 0.85, 0.02);
    const teakSlat = texMat('#8b542c', 'wood', 1, 3, 0.76, 0.04);
    const darkFrame = glossMat('#2d2926', 0.42, 0.22);

    // Main 2-story core + sleek right white wing wall framing the balcony!
    box(7.0, 0.22, 5.6, texMat('#8d8b84', 'stone', 3, 1, 0.92), 0, 0.11, -0.2, gp);
    box(6.8, 6.15, 5.4, whitePlaster, 0, 3.08, -0.25, gp);
    box(0.28, 6.10, 1.45, whitePlaster, 3.36, 3.05, 2.55, gp); // right architectural wing wall
    box(0.28, 6.10, 1.25, whitePlaster, -3.38, 3.05, 2.40, gp); // left vertical wing fin
    box(3.55, 0.24, 1.45, whitePlaster, 1.72, 3.22, 2.55, gp); // 2nd-floor balcony slab
    box(3.55, 0.24, 1.45, whitePlaster, 1.72, 5.82, 2.55, gp); // upper balcony soffit overhang
    box(3.45, 0.75, 4.4, concreteMat, 1.65, 6.22, -0.4, gp, 0, false); // upper sloped parapet mass

    // Iconic Left Cantilevered Exposed-Concrete Upper Volume (semen ekspos with crisp grid panel seams!)
    box(3.75, 3.55, 5.95, concreteMat, -1.62, 4.78, -0.05, gp);
    for (const sy of [3.85, 4.78, 5.72]) box(3.78, 0.035, 0.05, '#686660', -1.62, sy, 2.93, gp, 0, false);
    for (const sx of [-2.85, -1.62, -0.40]) box(0.035, 3.55, 0.05, '#686660', sx, 4.78, 2.93, gp, 0, false);
    // 3 Signature Sleek Horizontal Strip Ribbon Windows on left concrete facade (2 upper + 1 lower!)
    for (const [wy, wz] of [[5.45, 2.94], [4.18, 2.94], [1.65, 2.48]]) {
      box(2.55, 0.44, 0.10, darkFrame, -1.78, wy, wz, gp, 0, false);
      const sw = new THREE.Mesh(new THREE.PlaneGeometry(2.40, 0.32), winMat());
      sw.position.set(-1.78, wy, wz + 0.06); gp.add(sw);
      box(0.05, 0.34, 0.04, darkFrame, -1.42, wy, wz + 0.08, gp, 0, false);
    }

    // 2nd Floor Right: Signature Vertical Wooden-Slat Privacy Screen (kisi-kisi kayu vertikal) + Glass Balcony & Potted Palm!
    for (let k = 0; k < 10; k++) {
      box(0.065, 2.48, 0.14, teakSlat, 0.28 + k * 0.13, 4.54, 2.86, gp, 0, false);
    }
    // Wood-framed balcony French doors + frameless glass railing + potted green plant
    box(1.58, 2.15, 0.10, teakSlat, 2.38, 4.44, 2.44, gp, 0, false);
    const bDoor = new THREE.Mesh(new THREE.PlaneGeometry(1.38, 1.98), winMat());
    bDoor.position.set(2.38, 4.44, 2.50); gp.add(bDoor);
    box(0.06, 2.00, 0.04, teakSlat, 2.38, 4.44, 2.52, gp, 0, false);
    box(1.75, 0.88, 0.06, glassRailMat, 2.42, 3.78, 3.22, gp, 0, false);
    cyl(0.18, 0.14, 0.34, '#e4e0d8', 2.95, 3.50, 2.95, 8, gp, false);
    const bPl = new THREE.Mesh(leafCrownGeo, bushMat);
    bPl.scale.set(0.32, 0.45, 0.32); bPl.position.set(2.95, 4.02, 2.95); gp.add(bPl);

    // 1st Floor Right: Deeply recessed warm entry porch + rich wood front door with fluted sidelights + twin wall sconces + wood window!
    box(0.95, 2.28, 0.12, teakSlat, 0.96, 1.24, 2.44, gp, 0, false);
    for (const sx of [0.34, 1.58]) {
      box(0.28, 2.24, 0.10, darkFrame, sx, 1.24, 2.44, gp, 0, false);
      const sl = new THREE.Mesh(new THREE.PlaneGeometry(0.18, 2.08), winMat());
      sl.position.set(sx, 1.24, 2.50); gp.add(sl);
    }
    box(1.22, 1.82, 0.10, teakSlat, 2.58, 1.38, 2.44, gp, 0, false);
    const rLw = new THREE.Mesh(new THREE.PlaneGeometry(1.04, 1.66), winMat());
    rLw.position.set(2.58, 1.38, 2.50); gp.add(rLw);
    box(0.05, 1.66, 0.04, teakSlat, 2.58, 1.38, 2.52, gp, 0, false);
    addPorchLight(1.85, 1.72, 2.48, 0, gp);
    addPorchLight(3.22, 1.72, 2.48, 0, gp);
    addFramedWindow(-3.45, 4.65, -0.5, -Math.PI / 2, gp, 1.05, 0.85);
    addFramedWindow(3.45, 1.75, -0.5, Math.PI / 2, gp, 1.05, 1.00);

    // Front Garden: Lush left shrub bed + modern concrete stepping-stone pavers over grass on right!
    box(7.0, 0.06, 1.75, texMat('#6ea848', 'grass', 3, 1, 0.92), 0, 0.03, 3.35, gp, 0, false);
    for (let st = 0; st < 4; st++) {
      box(2.45, 0.08, 0.28, '#dcdad2', 1.62, 0.05, 2.85 + st * 0.40, gp, 0, false);
    }
    addLocalSurface(x, z, ry, 0, 3.35, 7.0, 1.75, 0.09);
    for (let b = 0; b < 6; b++) {
      const sh = new THREE.Mesh(leafCrownGeo, b % 2 ? bushMat : bushDarkMat);
      sh.scale.set(0.42, 0.44, 0.36); sh.position.set(-3.10 + b * 0.56, 0.44, 3.32 + (b % 2) * 0.28); gp.add(sh);
    }
    // Corner right shrub + clean low white garden edge walls
    const rSh = new THREE.Mesh(leafCrownGeo, bushMat);
    rSh.scale.set(0.38, 0.42, 0.34); rSh.position.set(3.05, 0.42, 3.55); gp.add(rSh);
    for (const sx of [-3.46, 3.46]) {
      box(0.16, 0.65, 1.75, whitePlaster, sx, 0.32, 3.40, gp);
      addLocalCol(x, z, ry, sx, 3.40, 0.32, 1.85, 1.55);
    }
  }

  // Randomly distribute all 4 faithful modern Indonesian house designs across EVERY residential street in town!
  const APPLY_MODERN_HOUSES_RANDOMLY = true;
  let hi = 0;
  const tryHouse = (x, z, ry, forcedVariant = 0) => {
    const rot = Math.abs(Math.sin(ry)) > 0.5;
    const hw = rot ? 4.3 : 3.9, hd = rot ? 3.9 : 4.3;
    if (overlapsAny(x - hw, z - hd, x + hw, z + hd)) return false;
    const gp = new THREE.Group(); gp.position.set(x, 0, z); gp.rotation.y = ry; root.add(gp);

    const modernVariant = forcedVariant || (APPLY_MODERN_HOUSES_RANDOMLY ? ((Math.abs(Math.round(x * 7 + z * 13 + hi * 3)) % 4) + 1) : 0);
    hi++;

    if (modernVariant === 1) {
      buildHouseV1(gp, x, z, ry);
      addCol(x, z, rot ? 5.8 : 7.0, rot ? 7.0 : 5.8);
      reserve(x - hw, z - hd, x + hw, z + hd);
      return true;
    }
    if (modernVariant === 2) {
      buildHouseV2(gp, x, z, ry);
      addCol(x, z, rot ? 5.6 : 7.0, rot ? 7.0 : 5.6);
      reserve(x - hw, z - hd, x + hw, z + hd);
      return true;
    }
    if (modernVariant === 3) {
      buildHouseV3(gp, x, z, ry);
      addCol(x, z, rot ? 5.8 : 7.2, rot ? 7.2 : 5.8);
      reserve(x - hw, z - hd, x + hw, z + hd);
      return true;
    }
    if (modernVariant === 4) {
      buildHouseV4(gp, x, z, ry);
      addCol(x, z, rot ? 5.6 : 7.0, rot ? 7.0 : 5.6);
      reserve(x - hw, z - hd, x + hw, z + hd);
      return true;
    }

    const c = pal[hi % pal.length];
    const rc = roofPal[hi % roofPal.length];
    const isOldHouse = (hi % 3 === 0);
    addContactAO(0, 0, 6.8, 5.8, gp, 0.02);
    // Mossy stone foundation plinth + concrete drip cap + weathered/aged stucco walls + corner pilasters + eaves cornice!
    const hWallMat = texMat(c, isOldHouse ? 'stuccoAged' : 'stucco', 2, 1, isOldHouse ? 0.91 : 0.87, 0.02);
    const hStoneMat = texMat(isOldHouse ? '#a4a194' : '#b8b4a6', 'stone', 2, 1, 0.92, 0.02);
    const hTrimMat = texMat('#e8e2d2', 'stucco', 1, 1, 0.86, 0.02);
    box(7.05, 0.38, 6.05, hStoneMat, 0, 0.19, 0, gp);
    box(7.14, 0.07, 6.14, hTrimMat, 0, 0.40, 0, gp, 0, false);
    box(6.8, 3.6, 5.8, hWallMat, 0, 1.8, 0, gp);
    box(7.02, 0.13, 6.02, hTrimMat, 0, 3.53, 0, gp, 0, false); // eaves cornice
    for (const [cx, cz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
      box(0.22, 3.6, 0.22, hTrimMat, cx * 3.36, 1.8, cz * 2.86, gp, 0, false);
    }
    hipRoof(6.8, 5.8, 2.15, rc, 3.6, gp, 0.95);
    // Authentic Indonesian Front Terrace (Teras): walkable 0.18m tiled porch + 2 solid columns + mossy column bases!
    box(5.8, 0.18, 1.3, texMat('#e4ded0', 'paving', 3, 1), 0, 0.09, 3.45, gp);
    addLocalSurface(x, z, ry, 0, 3.45, 5.8, 1.3, 0.18);
    box(5.9, 0.14, 1.35, rc, 0, 2.88, 3.45, gp);
    for (const px of [-2.65, 2.65]) {
      box(0.28, 0.36, 0.28, hStoneMat, px, 0.28, 3.98, gp, 0, false);
      box(0.20, 2.75, 0.20, hTrimMat, px, 1.48, 3.98, gp);
      addLocalCol(x, z, ry, px, 3.98, 0.26, 0.26, 99);
    }
    // Panelled wooden door + bovenlicht ventilation transom + brass handle + warm porch sconce + PLN kWh meter!
    box(1.16, 2.28, 0.10, texMat('#4a321c', 'wood', 1, 2), -1.45, 1.24, 2.92, gp);
    box(0.94, 1.88, 0.12, texMat('#75502e', 'wood', 1, 2, 0.75), -1.45, 1.06, 2.94, gp);
    box(0.94, 0.22, 0.12, '#282d36', -1.45, 2.16, 2.94, gp);
    addPorchLight(-0.62, 2.18, 2.92, 0, gp);
    addPlnBox(-2.62, 1.55, 2.90, 0, 2.86, gp);
    // Recessed framed front window with concrete rain-hood (topi-topi), sill, roster vent, & muntin crossbars
    box(1.62, 1.22, 0.08, '#f4f0e4', 1.2, 1.82, 2.92, gp);
    box(1.76, 0.09, 0.20, '#dcd6c6', 1.2, 1.20, 2.98, gp);
    box(1.78, 0.09, 0.26, '#e8e2d2', 1.2, 2.45, 3.01, gp);
    const wm = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.0), winMat());
    wm.position.set(1.2, 1.82, 2.97); gp.add(wm);
    box(0.05, 1.0, 0.04, '#f4f0e4', 1.2, 1.82, 2.98, gp);
    addRoster(1.36, 1.2, 2.74, 2.92, 0, gp);
    // Left & Right Side Recessed Framed Windows + corner PVC rainwater downspout!
    addFramedWindow(-3.4, 1.82, 0.2, -Math.PI / 2, gp, 1.06, 0.96);
    addFramedWindow(3.4, 1.82, 0.2, Math.PI / 2, gp, 1.06, 0.96);
    cyl(0.04, 0.04, 3.6, '#848d98', 3.30, 1.8, 2.96, 5, gp, false);
    if (isOldHouse && hi % 4 === 0) addVinePatch(-3.42, 0.95, -1.6, 1.4, 0.8, -Math.PI / 2, gp, hi);
    // Front fence with weathered stucco wall, mossy stone footing, gate pillars, & dark iron rail (open 2.0m center gate!)
    const fenceMat = texMat('#efe9db', isOldHouse ? 'stuccoAged' : 'stucco', 1, 1, 0.90);
    for (const fx of [-2.25, 2.25]) {
      box(2.3, 0.24, 0.20, hStoneMat, fx, 0.12, 4.12, gp, 0, false);
      box(2.3, 0.72, 0.16, fenceMat, fx, 0.36, 4.12, gp);
      box(2.3, 0.34, 0.06, '#363b45', fx, 0.88, 4.12, gp);
      addLocalCol(x, z, ry, fx, 4.12, 2.55, 0.32, 1.18);
    }
    for (const gx of [-1.05, 1.05, -3.4, 3.4]) {
      box(0.28, 1.18, 0.28, fenceMat, gx, 0.59, 4.12, gp);
      box(0.34, 0.10, 0.34, rc, gx, 1.22, 4.12, gp);
      addLocalCol(x, z, ry, gx, 4.12, 0.34, 0.34, 1.28);
    }
    // Classic Indonesian rooftop TV antenna on every 2nd house!
    if (hi % 2 === 0) {
      cyl(0.02, 0.025, 2.2, '#8b929e', 2.4, 4.9, -1.6, 5, gp);
      box(0.95, 0.03, 0.03, '#b8c0cc', 2.4, 5.85, -1.6, gp);
      box(0.03, 0.03, 0.75, '#b8c0cc', 2.4, 5.85, -1.6, gp);
    }
    addCol(x, z, rot ? 5.8 : 6.8, rot ? 6.8 : 5.8);
    reserve(x - hw, z - hd, x + hw, z + hd);
    return true;
  };

  // Showcase 4 Modern Indonesian House Prototypes right around Kos Bu Ratmi & Warnet so user can inspect all 4 immediately!
  tryHouse(-19.5, 48, Math.PI, 1);         // V1: Gang Kenanga, tepat sebelah timur Kos Bu Ratmi
  tryHouse(-50, 61.5, -Math.PI / 2, 2);    // V2: Gang Melati, tepat sebelah V3 (dekat Kos Bu Ratmi)
  tryHouse(-50, 52, -Math.PI / 2, 3);      // V3: Gang Melati, tepat sebelah barat Kos Bu Ratmi
  tryHouse(-48, 32, 0, 4);                 // V4: Gang Kenanga utara, seberang barat Kos Bu Ratmi

  // Along Gang Kenanga (z = 40): north row at z = 32 (face +Z), south row at z = 48 (face -Z)
  for (let x = -86; x <= -10; x += 9.5) {
    tryHouse(x, 32, 0);
    tryHouse(x, 48, Math.PI);
  }
  // Along Gang Melati (x = -58): east row at x = -50 (face -X), west row at x = -66 (face +X)
  for (let z = 14; z <= 80; z += 9.5) {
    tryHouse(-50, z, -Math.PI / 2);
    tryHouse(-66, z, Math.PI / 2);
  }
  // Along Gang Mawar (z = 88): north row at z = 80 (face +Z), south row at z = 96 (face -Z)
  for (let x = -50; x <= 42; x += 9.5) {
    tryHouse(x, 80, 0);
    tryHouse(x, 96, Math.PI);
  }
  // Along Jl. Kampus (z = -82) south side facing north onto Jl. Kampus (z = -71)
  for (let x = 14; x <= 52; x += 9.5) {
    tryHouse(x, -71, Math.PI);
  }
  // Along Jl. Makam (east of river, z = -46) north side facing south onto Jl. Makam (z = -55)
  for (let x = -82; x <= -16; x += 10) {
    tryHouse(x, -55, 0);
  }

  // ---------------------------------------------------------------- GAPURA "SELAMAT DATANG DI KOTA SUKAMAJU" (East entrance over Jl. Raya!)
  const gapura = new THREE.Group(); gapura.position.set(134, 0, 0); root.add(gapura);
  for (const s of [-1, 1]) {
    box(1.5, 0.85, 1.5, texMat('#aba89a', 'stone', 2, 1, 0.94), 0, 0.42, s * 6.4, gapura);
    box(1.2, 6.2, 1.2, texMat('#f3efe4', 'stuccoAged', 1, 2, 0.90), 0, 3.1, s * 6.4, gapura);
    box(1.4, 0.5, 1.4, '#2f8f5b', 0, 6.2, s * 6.4, gapura);
    addCol(134, s * 6.4, 1.4, 1.4);
  }
  box(1.1, 1.6, 14.0, '#2f8f5b', 0, 5.7, 0, gapura);
  // Visible from both entering east (+X) and leaving west (-X)!
  sign('SELAMAT DATANG DI KOTA SUKAMAJU', '#2f8f5b', '#ffe9b0', 12.2, 1.25, 0.58, 5.7, 0, Math.PI / 2, gapura);
  sign('SELAMAT JALAN • KOTA SUKAMAJU', '#2f8f5b', '#ffffff', 12.2, 1.25, -0.58, 5.7, 0, -Math.PI / 2, gapura);
  reserve(132, -8, 136, 8);

  // ---------------------------------------------------------------- TREES (strictly respecting usedBoxes — ZERO trees on roads or inside buildings!)
  const tryTree = (x, z, s = 0.9, col = '#5f9e45') => {
    const r = 1.6 * s;
    if (overlapsAny(x - r, z - r, x + r, z + r)) return false;
    tree(x, z, s, col);
    reserve(x - r, z - r, x + r, z + r);
    return true;
  };
  // Avenue trees flanking Jl. Merdeka (clear of cross-streets & buildings)
  for (let z = -94; z <= 102; z += 14) {
    for (const s of [-1, 1]) tryTree(s * 8.2, z, 0.9);
  }
  // Scattered trees on open green spaces & outskirts
  for (let i = 0; i < 90; i++) {
    const x = -188 + ((i * 97) % 368);
    const z = -165 + ((i * 61) % 330);
    tryTree(x, z, 0.85 + (i % 3) * 0.22);
  }

  // ==================== FPS SUPER-OPTIMIZER (Zero Visual Loss!) ====================
  // 1) Convert ~28 per-building PointLights into a 4-light proximity pool (slashes fragment shader loop from 29 -> 5 lights!)
  root.updateMatrixWorld(true);
  const _tmpV = new THREE.Vector3();
  const lightDescs = [];
  for (const it of nightLights) {
    const l = it.light;
    l.getWorldPosition(_tmpV);
    lightDescs.push({
      x: _tmpV.x, y: _tmpV.y, z: _tmpV.z,
      color: l.color.getHex(),
      maxI: it.maxI,
      distance: l.distance || 20,
      decay: l.decay || 1.5,
    });
    if (l.parent) l.parent.remove(l);
  }
  const POOL_LIGHTS = 4;
  const pooledLights = [];
  for (let i = 0; i < POOL_LIGHTS; i++) {
    const pl = new THREE.PointLight('#fff0cc', 0, 24, 1.5);
    root.add(pl);
    pooledLights.push(pl);
  }
  function updateProximityLights(px, pz, nightFactor) {
    if (nightFactor < 0.02) {
      for (let i = 0; i < POOL_LIGHTS; i++) pooledLights[i].intensity = 0;
      return;
    }
    // Find up to 4 closest active night light sources within 52m of player/camera
    const best = [];
    for (let i = 0; i < lightDescs.length; i++) {
      const d = lightDescs[i];
      const dx = d.x - px, dz = d.z - pz;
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

  // 2) Tag dynamic/animated objects so they are NEVER merged into static chunks
  const markDynamic = obj => {
    if (!obj) return;
    obj.traverse(c => { c.userData.noMerge = true; });
  };
  crossingGates.forEach(g => markDynamic(g.arm));
  crossingLights.forEach(cl => { /* bulbs found by material match below */ });
  const crossingLightMats = new Set(crossingLights.map(c => c.mat));
  waterStreaks.forEach(w => markDynamic(w.mesh || w));
  lampBulbs.forEach(b => {
    b.userData.noMerge = true;
    b.userData.isBeacon = b.getWorldPosition(_tmpV).y > 20;
  });

  // 3) Spatial Chunked Static Geometry Merger (turns ~6,500 individual draw calls into ~200 frustum-culled chunks!)
  function mergeStaticChunks(targetRoot, chunkSize = 60) {
    targetRoot.updateMatrixWorld(true);
    const sz = new THREE.Vector3();
    const ctr = new THREE.Vector3();
    const buckets = new Map();
    const toRemove = [];

    targetRoot.traverse(obj => {
      if (!obj.isMesh || !obj.geometry || !obj.material) return;
      if (obj.userData.noMerge || obj.isInstancedMesh) return;
      if (Array.isArray(obj.material)) {
        // Freeze static multi-material sidewalks for zero matrix CPU overhead
        obj.matrixAutoUpdate = false;
        return;
      }
      if (crossingLightMats.has(obj.material)) {
        obj.userData.noMerge = true;
        return;
      }
      // Check no ancestor is marked dynamic
      let anc = obj.parent;
      while (anc && anc !== targetRoot) {
        if (anc.userData && anc.userData.noMerge) return;
        anc = anc.parent;
      }
      const g = obj.geometry;
      if (!g.attributes || !g.attributes.position || !g.attributes.normal) return;
      if (obj.matrixWorld.determinant() <= 0) return;

      if (!g.boundingBox) g.computeBoundingBox();
      g.boundingBox.getSize(sz);
      sz.multiply(obj.scale);
      const maxDim = Math.max(sz.x, sz.y, sz.z);
      const minDim = Math.min(sz.x, sz.y, sz.z);
      // Skip shadow-map pass on tiny trim/rail/hardware details (< 1.15m) — big silhouettes keep full crisp shadows!
      if (obj.castShadow && (maxDim < 1.15 || (minDim < 0.16 && maxDim < 2.6))) {
        obj.castShadow = false;
      }

      g.boundingBox.getCenter(ctr);
      ctr.applyMatrix4(obj.matrixWorld);
      const cx = Math.floor(ctr.x / chunkSize);
      const cz = Math.floor(ctr.z / chunkSize);
      const hasUV = !!g.attributes.uv;
      const key = `${cx},${cz}|${obj.material.uuid}|${obj.castShadow ? 1 : 0}|${obj.receiveShadow ? 1 : 0}|${hasUV ? 1 : 0}`;
      let b = buckets.get(key);
      if (!b) {
        b = { mat: obj.material, castShadow: obj.castShadow, receiveShadow: obj.receiveShadow, hasUV, meshes: [] };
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
      const prepped = [];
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

          vTmp.set(norm.getX(i), norm.getY(i), norm.getZ(i)).applyMatrix3(normalMat).normalize();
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
      mergedGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      mergedGeo.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
      if (uvs) mergedGeo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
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
  function setNight(n) {
    const f = typeof n === 'number' ? n : (n ? 1 : 0);
    // Skip redundant material updates when value barely changed
    const bucket = Math.round(f * 200);
    if (bucket === lastNightBucket) return;
    lastNightBucket = bucket;
    const on = f > 0.45;
    for (let i = 0; i < windowsMats.length; i++) windowsMats[i].emissiveIntensity = f * 0.9;
    for (let i = 0; i < neonMats.length; i++) {
      const it = neonMats[i];
      it.mat.emissiveIntensity = it.dayI + (it.nightI - it.dayI) * f;
    }
    for (let i = 0; i < lampBulbs.length; i++) {
      const b = lampBulbs[i];
      const beacon = !!b.userData.isBeacon;
      b.material.color.set(on ? (beacon ? '#ff3030' : '#fff2c4') : (beacon ? '#a02020' : '#e8e4d4'));
    }
  }
  return {
    root, colliders, addCol, addLocalCol, surfaces, addSurface, getSurfaceY, hasHighStep,
    setNight, updateProximityLights, mergeStaticChunks,
    lampBulbs, lampInfos, waterStreaks, crossingGates, crossingLights, overlapsAny,
  };
}
