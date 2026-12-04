// Kota Sukamaju Living City NPCs — WIB 24h Schedule + Distance Culling (<82m)
// + 17 Reference Facial Expressions (cast.js EXPRESSIONS) on ALL NPCs
// + Cause-and-Effect Dynamic Reaction System (Idle Dialogue + Player-Triggered Reactions!)
import { drawChar, EXPRESSIONS } from './cast.js';

export function getTimePhase(hour) {
  const h = ((hour % 24) + 24) % 24;
  if (h >= 4.5 && h < 5.5) return 'subuh';
  if (h >= 5.5 && h < 7.5) return 'rush';     // Jam Sibuk Pagi (05:30 - 07:30)
  if (h >= 7.5 && h < 15.5) return 'siang';
  if (h >= 15.5 && h < 18.0) return 'sore';   // Jam Pulang Kerja & Nongkrong Sore
  if (h >= 18.0 && h < 19.0) return 'maghrib';
  if (h >= 19.0 && h < 23.0) return 'malam';
  return 'larut';                              // Dini Hari / Tengah Malam (23:00 - 04:30)
}

function inSchedule(hour, ranges) {
  if (!ranges) return true;
  const h = ((hour % 24) + 24) % 24;
  for (const [a, b] of ranges) {
    if (a <= b) { if (h >= a && h < b) return true; }
    else { if (h >= a || h < b) return true; } // overnight wrap e.g. [18.5, 5.2]
  }
  return false;
}

// Mood badge emoji + speech bubble accent border per expression
const MOOD_META = {
  idle:       { emoji: '',   border: '#4b2346', nameCol: '#c0392b' },
  smile:      { emoji: '🙂', border: '#2f8f5b', nameCol: '#1f7a48' },
  smile2:     { emoji: '😁', border: '#2f8f5b', nameCol: '#1f7a48' },
  happy:      { emoji: '😄', border: '#d99a1e', nameCol: '#b56e00' },
  happy2:     { emoji: '😊', border: '#2f9e94', nameCol: '#1d756d' },
  kiss:       { emoji: '😘', border: '#d9538f', nameCol: '#b8326e' },
  puff:       { emoji: '😤', border: '#d97200', nameCol: '#b55600' },
  sad:        { emoji: '😢', border: '#4f7aa8', nameCol: '#365a85' },
  angry:      { emoji: '😠', border: '#c0392b', nameCol: '#a62014' },
  angry2:     { emoji: '😡', border: '#a81313', nameCol: '#990d0d' },
  disgust:    { emoji: '🤢', border: '#668832', nameCol: '#4c6b1c' },
  fear:       { emoji: '😨', border: '#5c5ca8', nameCol: '#41418c' },
  fear2:      { emoji: '😱', border: '#5c5ca8', nameCol: '#41418c' },
  shocked:    { emoji: '😳', border: '#7b4397', nameCol: '#5f2c7a' },
  surprised:  { emoji: '😮', border: '#e07a2f', nameCol: '#b85b14' },
  surprised2: { emoji: '😲', border: '#e07a2f', nameCol: '#b85b14' },
  suspicious: { emoji: '🤨', border: '#7a4b94', nameCol: '#5c2e75' },
  tired:      { emoji: '😪', border: '#5e6485', nameCol: '#424763' },
};

// Map expression keys for animal NPCs (kucing / kambing)
function animalStateFor(who, exprKey, t = 0) {
  if (exprKey === 'fear' || exprKey === 'fear2' || exprKey === 'shocked') {
    return { t, eyes: 'wide', brows: 'worried', mouth: 'o', lean: -8, sweat: true };
  }
  if (exprKey === 'angry' || exprKey === 'angry2' || exprKey === 'puff') {
    return { t, eyes: 'angry', brows: 'angry', mouth: 'frown', lean: 6 };
  }
  if (exprKey === 'happy' || exprKey === 'happy2' || exprKey === 'smile2' || exprKey === 'kiss') {
    return { t: 1.4, eyes: 'happy', mouth: who === 'kucing' ? 'cat' : 'smile', chew: who === 'kambing' };
  }
  if (exprKey === 'disgust' || exprKey === 'suspicious') {
    return { t, eyes: 'suspicious', brows: 'skeptic', mouth: 'flat', lean: -4 };
  }
  if (exprKey === 'sad') {
    return { t, eyes: 'sad', brows: 'sad', mouth: 'sad', lean: -3 };
  }
  if (exprKey === 'tired') {
    return who === 'kucing' ? { t, pose: 'sleep' } : { t, eyes: 'tired', mouth: 'flat' };
  }
  if (exprKey === 'surprised' || exprKey === 'surprised2') {
    return { t, eyes: 'wide', brows: 'raised', mouth: 'o' };
  }
  return { t: 0, eyes: 'open', mouth: who === 'kucing' ? 'cat' : 'smile', chew: who === 'kambing' };
}

function renderNpcCanvas(canvas, tex, who, exprKey, stride = 0) {
  const ctx = canvas.getContext('2d');
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.save();
  ctx.scale(0.5, 0.5);
  const isAnimal = who === 'kucing' || who === 'kambing';
  if (isAnimal) {
    drawChar(ctx, who, animalStateFor(who, exprKey, stride ? 1.2 : 0));
  } else {
    const preset = EXPRESSIONS[exprKey] || EXPRESSIONS.idle;
    const st = { ...preset };
    if (stride === 1) { st.armL = [42, 24]; st.armR = [5, 12]; st.lean = (st.lean || 0) + 3; }
    else if (stride === 2) { st.armL = [5, 12]; st.armR = [42, 24]; st.lean = (st.lean || 0) - 2; }
    drawChar(ctx, who, st);
  }
  ctx.restore();
  tex.needsUpdate = true;
}

function drawBubbleCanvas(c, name, line, exprKey = 'idle', isReaction = false) {
  const x = c.getContext('2d');
  const meta = MOOD_META[exprKey] || MOOD_META.idle;
  x.clearRect(0, 0, c.width, c.height);

  // Subtle warm tint for active cause-effect reactions so players notice immediately!
  x.fillStyle = isReaction ? 'rgba(255, 252, 238, 0.98)' : 'rgba(255, 253, 246, 0.95)';
  x.strokeStyle = isReaction ? meta.border : '#4b2346';
  x.lineWidth = isReaction ? 9 : 8;
  x.beginPath();
  x.roundRect(14, 12, 612, 136, 28);
  x.fill();
  x.stroke();

  x.fillStyle = isReaction ? 'rgba(255, 252, 238, 0.98)' : 'rgba(255, 253, 246, 0.95)';
  x.beginPath();
  x.moveTo(296, 144); x.lineTo(320, 178); x.lineTo(344, 144);
  x.closePath(); x.fill();
  x.beginPath();
  x.moveTo(296, 146); x.lineTo(320, 178); x.lineTo(344, 146);
  x.stroke();

  const title = (isReaction && meta.emoji) ? `${name} ${meta.emoji}` : name;
  x.fillStyle = isReaction ? meta.nameCol : '#c0392b';
  x.font = '900 28px Segoe UI, Arial, sans-serif';
  x.textAlign = 'center';
  x.textBaseline = 'middle';
  x.fillText(title, 320, 46);

  x.fillStyle = '#241a2e';
  let fs = 29;
  x.font = `700 ${fs}px Segoe UI, Arial, sans-serif`;
  const maxW = 564;
  if (x.measureText(line).width <= maxW) {
    x.fillText(line, 320, 102);
  } else {
    fs = 25; x.font = `700 ${fs}px Segoe UI, Arial, sans-serif`;
    const words = line.split(' ');
    let l1 = '', l2 = '';
    for (const w of words) {
      const test = l1 ? l1 + ' ' + w : w;
      if (x.measureText(test).width <= maxW && !l2) l1 = test;
      else l2 = l2 ? l2 + ' ' + w : w;
    }
    x.fillText(l1, 320, 86);
    x.fillText(l2, 320, 118);
  }
}

function makeBubbleSprite(THREE, name, line) {
  const c = document.createElement('canvas');
  c.width = 640; c.height = 190;
  drawBubbleCanvas(c, name, line);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, color: '#e6e4de', transparent: true, depthTest: true }));
  sp.scale.set(1.85, 0.55, 1);
  sp.visible = false;
  sp.renderOrder = 14;
  return { sp, canvas: c, tex };
}

// ---------- Cause-and-Effect Personality Reaction Tables ----------
// Every player action maps to a tailored { expr, line } based on NPC archetype + custom NPC overrides!
const ARCHETYPE_REACTIONS = {
  friendly: {
    greet:         [{ expr: 'happy2', line: 'Halo Dimas! Ramah banget hari ini, sehat selalu ya!' },
                    { expr: 'smile2', line: 'Eh ketemu lagi! Semangat terus jalan-jalannya!' }],
    horn:          [{ expr: 'angry', line: 'Woi kaget! Klaksonnya jangan kenceng-kenceng dong!' }],
    drift:         [{ expr: 'fear', line: 'Aduh awas!! Jangan nge-drift di deket orang jalan!' }],
    speeding:      [{ expr: 'surprised', line: 'Wuss! Kenceng banget, hati-hati di jalan Mas!' }],
    slow_car:      [{ expr: 'smile', line: 'Nah gitu dong pelan-pelan, sopan banget Mas Dimas!' }],
    jump1:         [{ expr: 'surprised', line: 'Eh?! Ngapain loncat-loncat di depan saya, Mas?' }],
    jumpSpam:      [{ expr: 'suspicious', line: 'Kamu lagi olahraga apa gimana sih loncat mulu?' }],
    bump:          [{ expr: 'shocked', line: 'Eh aduh! Hati-hati dong Mas kalau lari!' }],
    crowding:      [{ expr: 'disgust', line: 'Ih deket banget sih Mas? Mundur dikit dong!' }],
    steal_vehicle: [{ expr: 'shocked', line: 'ASTAGA!! Kok main ambil kendaraan orang di jalan?!' }],
    mount_parked:  [{ expr: 'smile', line: 'Hati-hati di jalan ya Mas Dimas!' }],
    walk_away:     [{ expr: 'sad', line: 'Lho kok langsung pergi? Padahal baru mau ngobrol...' }],
  },
  strict: {
    greet:         [{ expr: 'smile', line: 'Pagi Mas Dimas! Yang tertib dan disiplin ya hari ini.' },
                    { expr: 'suspicious', line: 'Hmm... nyapa terus, lagi ada maunya ya?' }],
    horn:          [{ expr: 'angry2', line: 'WOI BERISIK!! Ini bukan pasar malam, jangan klakson terus!' }],
    drift:         [{ expr: 'angry2', line: 'HEH!! Ini jalanan umum bukan sirkuit balap!!' }],
    speeding:      [{ expr: 'angry', line: 'Pelan-pelan woi! Banyak warga nyeberang jalan!' }],
    slow_car:      [{ expr: 'smile2', line: 'Bagus! Pengendara tertib kayak gini yang kita butuh!' }],
    jump1:         [{ expr: 'surprised', line: 'Lho, kenapa loncat-loncat di sini?' }],
    jumpSpam:      [{ expr: 'puff', line: 'Heh! Jangan iseng loncat-loncat depan saya!' }],
    bump:          [{ expr: 'angry', line: 'Aduh! Pake mata dong kalau lari, nabrak nih!' }],
    crowding:      [{ expr: 'suspicious', line: 'Ngapain berdiri sedeket ini? Ada perlu apa?' }],
    steal_vehicle: [{ expr: 'angry2', line: 'WOI MALING!! Berhenti! Jangan rampas kendaraan warga!' }],
    mount_parked:  [{ expr: 'suspicious', line: 'Helm dipakai, surat-surat lengkap nggak tuh?' }],
    walk_away:     [{ expr: 'puff', line: 'Heh! Diajak ngomong malah ngeloyor pergi!' }],
  },
  elder: {
    greet:         [{ expr: 'happy2', line: 'Alhamdulillah, sopan banget Nak Dimas! Sehat terus ya!' },
                    { expr: 'smile2', line: 'Seneng Bapak lihat anak muda ramah begini!' }],
    horn:          [{ expr: 'shocked', line: 'Astagfirullah!! Kaget banget, jantung Bapak mau copot!' }],
    drift:         [{ expr: 'fear2', line: 'Ya ampun awas ketabrak!! Pelan-pelan Nak!!' }],
    speeding:      [{ expr: 'fear', line: 'Aduh ngeri! Ngebut banget anak zaman sekarang!' }],
    slow_car:      [{ expr: 'happy2', line: 'Terima kasih Nak, sopan sekali melambat di depan orang tua!' }],
    jump1:         [{ expr: 'surprised', line: 'Lho Nak, kok loncat? Ada kecoa di bawah ya?' }],
    jumpSpam:      [{ expr: 'shocked', line: 'Aduh Nak jangan loncat terus, nanti keseleo kakinya!' }],
    bump:          [{ expr: 'fear', line: 'Aduh pelan-pelan Nak, encok Bapak kumat nih!' }],
    crowding:      [{ expr: 'surprised', line: 'Lho kok deket banget Nak? Mau salim apa nanya jalan?' }],
    steal_vehicle: [{ expr: 'shocked', line: 'Astaga! Nak Dimas jangan ambil kendaraan orang lain!' }],
    mount_parked:  [{ expr: 'smile', line: 'Baca doa dulu sebelum berangkat ya Nak!' }],
    walk_away:     [{ expr: 'sad', line: 'Yah sudah pergi lagi, hati-hati ya Nak...' }],
  },
  merchant: {
    greet:         [{ expr: 'happy2', line: 'Halo Mas Dimas! Mampir dong, lagi banyak promo nih!' },
                    { expr: 'smile2', line: 'Pelanggan setia datang! Mau beli apa hari ini?' }],
    horn:          [{ expr: 'puff', line: 'Heh! Klakson terus, beli nggak nih?!' }],
    drift:         [{ expr: 'angry2', line: 'WOI!! Dagangan saya kena debu semua gara-gara drift!' }],
    speeding:      [{ expr: 'fear', line: 'Waduh kenceng banget! Awas nyerempet gerobak!' }],
    slow_car:      [{ expr: 'happy2', line: 'Nah berhenti sini Mas, parkir aman saya bantu!' }],
    jump1:         [{ expr: 'surprised', line: 'Eh kenapa loncat? Lagi seneng habis gajian ya?' }],
    jumpSpam:      [{ expr: 'puff', line: 'Hadeh... daripada loncat mulu mending jajan sini!' }],
    bump:          [{ expr: 'angry', line: 'Aduh Mas! Hampir tumpah nih barang dagangan!' }],
    crowding:      [{ expr: 'suspicious', line: 'Ngapain mepet-mepet? Mau nyomot gorengan gratis ya?' }],
    steal_vehicle: [{ expr: 'shocked', line: 'WADUH!! Main rampas kendaraan di siang bolong?!' }],
    mount_parked:  [{ expr: 'smile2', line: 'Hati-hati di jalan Mas! Besok mampir lagi ya!' }],
    walk_away:     [{ expr: 'sad', line: 'Yah nggak jadi beli... padahal udah dikasih senyum!' }],
  },
  kid: {
    greet:         [{ expr: 'happy', line: 'Halo Kak Dimas!! Keren banget bajunya kuning!' },
                    { expr: 'smile2', line: 'Kak Dimas! Kapan bikin video lucu lagi kak?!' }],
    horn:          [{ expr: 'happy', line: 'OM TELOLET OM!! Lagi dong kak klaksonnya!!' }],
    drift:         [{ expr: 'happy', line: 'WOOOW KEREN!! Kayak Fast & Furious kak!!' }],
    speeding:      [{ expr: 'surprised2', line: 'Wih ngebut banget kak! Mau ke mana tuh?!' }],
    slow_car:      [{ expr: 'happy2', line: 'Wah kendaraannya keren kak! Boleh foto nggak?' }],
    jump1:         [{ expr: 'happy', line: 'Wah tinggi banget lompatannya kak! Lagi kak!' }],
    jumpSpam:      [{ expr: 'happy', line: 'Hahaha ayo lomba lompat paling tinggi kak!!' }],
    bump:          [{ expr: 'surprised', line: 'Aduh kak! Badan kakak gede banget kayak tiang!' }],
    crowding:      [{ expr: 'surprised', line: 'Kakak kok liatin aku deket banget? Mau jajanin cilok ya?' }],
    steal_vehicle: [{ expr: 'surprised2', line: 'WAAAH!! Kok kayak main GTA sih kak?!' }],
    mount_parked:  [{ expr: 'happy2', line: 'Dadah Kak Dimas! Hati-hati naik kendaraannya!' }],
    walk_away:     [{ expr: 'sad', line: 'Yah Kak Dimas udah pergi... dadah kak!' }],
  },
  couple: {
    greet:         [{ expr: 'smile2', line: 'Halo Mas Dimas! Lagi jalan-jalan sore juga ya?' },
                    { expr: 'puff', line: 'Eh... jangan ganggu orang lagi ngobrol dong hehehe.' }],
    horn:          [{ expr: 'angry', line: 'Ih berisik banget sih klaksonnya! Ganggu suasana aja!' }],
    drift:         [{ expr: 'disgust', line: 'Hueek! Bau ban kebakar sama asap knalpot! Jauh-jauh sana!' }],
    speeding:      [{ expr: 'surprised', line: 'Wuss! Kenceng banget anginnya, rambut berantakan deh!' }],
    slow_car:      [{ expr: 'smile', line: 'Makasih udah pelan-pelan ya Mas!' }],
    jump1:         [{ expr: 'surprised', line: 'Eh? Kok tiba-tiba lompat di depan kita?' }],
    jumpSpam:      [{ expr: 'disgust', line: 'Ih aneh banget sih loncat-loncat terus, keringetan lagi...' }],
    bump:          [{ expr: 'shocked', line: 'Eh aduh! Kaget aku, hampir jatuh tau!' }],
    crowding:      [{ expr: 'disgust', line: 'Ih deket banget sih?! Belum mandi ya? Mundur dikit!' }],
    steal_vehicle: [{ expr: 'shocked', line: 'ASTAGA!! Kok main ambil mobil orang di tengah jalan?!' }],
    mount_parked:  [{ expr: 'smile', line: 'Hati-hati di jalan ya Mas Dimas!' }],
    walk_away:     [{ expr: 'sad', line: 'Lho kok tiba-tiba pergi? Kirain mau fotoin kita...' }],
  },
  nightguard: {
    greet:         [{ expr: 'tired', line: 'Hoaam... halo Mas Dimas, masih melek aja jam segini...' },
                    { expr: 'smile', line: 'Makasih udah nyapa, lumayan ngilangin ngantuk pas ronda.' }],
    horn:          [{ expr: 'angry', line: 'Hush! Jangan klakson-klakson, warga udah pada tidur!' }],
    drift:         [{ expr: 'angry2', line: 'WOI!! Malem-malem bikin ribut! Saya pentung kentongan nih!' }],
    speeding:      [{ expr: 'angry', line: 'Pelan-pelan Mas! Malam berkabut, pandangan terbatas!' }],
    slow_car:      [{ expr: 'smile', line: 'Aman Mas, terus aja pelan-pelan. Hati-hati kabut.' }],
    jump1:         [{ expr: 'surprised', line: 'Eh?! Kirain pocong loncat, ternyata Mas Dimas!' }],
    jumpSpam:      [{ expr: 'fear', line: 'Aduh jangan loncat-loncat terus Mas, merinding beneran nih!!' }],
    bump:          [{ expr: 'shocked', line: 'Waduh kaget! Hampir saya pukul pake kentongan!' }],
    crowding:      [{ expr: 'puff', line: 'Deket amat Mas, bukan setan kan nih?' }],
    steal_vehicle: [{ expr: 'angry2', line: 'MALING!! TONG TONG TONG!! Warga bangun ada maling!!' }],
    mount_parked:  [{ expr: 'tired', line: 'Hati-hati ya Mas... jangan lupa nyalain lampu kendaraan.' }],
    walk_away:     [{ expr: 'tired', line: 'Hooaam... sendirian lagi deh jaga pos...' }],
  },
  debt: {
    greet:         [{ expr: 'suspicious', line: 'Eh halo Mas Dimas... kok makin akrab, butuh dana cepat?' },
                    { expr: 'smile2', line: 'Hehehe mantap! Cicilan bunga ringan mau nggak?' }],
    horn:          [{ expr: 'angry', line: 'Woi! Klaksonnya kayak suara nasabah kabur aja!' }],
    drift:         [{ expr: 'shocked', line: 'WADUH! Jangan nabrak saya, urusan kita belum kelar!' }],
    speeding:      [{ expr: 'suspicious', line: 'Heh ngebut-ngebut, mau kabur dari tagihan ya?!' }],
    slow_car:      [{ expr: 'smile2', line: 'Wih punya kendaraan baru? Bisa digadai BPKB-nya nih!' }],
    jump1:         [{ expr: 'surprised', line: 'Lho kok loncat? Dompetnya enteng banget ya?' }],
    jumpSpam:      [{ expr: 'suspicious', line: 'Berhenti loncat, bikin pusing liatnya!' }],
    bump:          [{ expr: 'angry2', line: 'HEH! Nabrak-nabrak! Bayar ganti rugi sekarang!' }],
    crowding:      [{ expr: 'suspicious', line: 'Ngapain mepet-mepet? Mau pinjam duit apa mau bayar?' }],
    steal_vehicle: [{ expr: 'fear', line: 'Waduh seram nih anak, jangan ambil motor saya juga!' }],
    mount_parked:  [{ expr: 'suspicious', line: 'Kendaraan bagus tuh... kredit apa lunas?' }],
    walk_away:     [{ expr: 'puff', line: 'Heh! Baru disapa kok langsung kabur?! Takut ditagih ya?!' }],
  },
  animal: {
    greet:         [{ expr: 'happy', line: 'Meong~ (purring manja dielus Dimas!)' }],
    horn:          [{ expr: 'fear2', line: 'MEOOONG!! (loncat kaget denger klakson!)' }],
    drift:         [{ expr: 'fear2', line: 'HSSSS!! (bulu berdiri ketakutan denger ban decit!)' }],
    speeding:      [{ expr: 'fear', line: 'Meong?! (minggir cepet-cepet ke pinggir!)' }],
    slow_car:      [{ expr: 'smile', line: 'Meong~ (duduk tenang ngeliatin mobil lewat)' }],
    jump1:         [{ expr: 'surprised2', line: 'Meong?! (melotot heran lihat Dimas loncat!)' }],
    jumpSpam:      [{ expr: 'suspicious', line: 'Mrrrow... (mikir ini manusia lagi ngapain sih)' }],
    bump:          [{ expr: 'angry', line: 'HSSS!! (ekor hampir keinjek!)' }],
    crowding:      [{ expr: 'happy', line: 'Meong~ (malah gesek-gesek kaki Dimas!)' }],
    steal_vehicle: [{ expr: 'fear', line: 'Meoong! (kaget denger ribut-ribut!)' }],
    mount_parked:  [{ expr: 'surprised', line: 'Meong? (pengen ikut naik juga!)' }],
    walk_away:     [{ expr: 'sad', line: 'Meong... (ditinggal pergi tanpa dikasih ikan)' }],
  },
};

// Iconic per-NPC custom overrides for maximum personality & humor!
const CUSTOM_REACTIONS = {
  'Bu Ratmi': {
    greet:         [{ expr: 'happy2', line: 'Eh Dimas tumben sopan nyapa Ibu! Jangan lupa bayar kos ya~' },
                    { expr: 'puff', line: 'Halah manis-manis terus, mau nunda uang kos lagi ya?!' }],
    horn:          [{ expr: 'angry2', line: 'DIMAS!! Klakson depan kos bikin jemuran Ibu kaget semua!!' }],
    drift:         [{ expr: 'angry2', line: 'HEH DIMAS!! Rusak aspal depan kos, Ibu siram air ember nih!!' }],
    crowding:      [{ expr: 'disgust', line: 'Hiiih bau keringet! Mandi dulu sana Dimas, jorok amat!' }],
    mount_parked:  [{ expr: 'suspicious', line: 'Mau ke mana naik motor itu? Jangan pulang lewat jam 10 ya!' }],
    walk_away:     [{ expr: 'puff', line: 'Heh! Baru ditanya uang kos langsung kabur!!' }],
  },
  'Bayu': {
    greet:         [{ expr: 'happy', line: 'Woi bro Dimas!! Nongkrong yuk, traktir es teh dong!' },
                    { expr: 'kiss', line: 'Muach~ bestie terbaik emang, traktir gorengan ya wkwk!' }],
    drift:         [{ expr: 'surprised2', line: 'ANJAY DRIFT!! Keren parah bro, ajarin gue dong!!' }],
    jump1:         [{ expr: 'happy2', line: 'Wih atletis bro! Latihan basket apa seneng dapat duit?' }],
    jumpSpam:      [{ expr: 'disgust', line: 'Bro udahan napa loncatnya, malu diliatin warga tuh wkwk!' }],
    crowding:      [{ expr: 'puff', line: 'Bro... personal space bro, napasmu kerasa banget nih!' }],
    mount_parked:  [{ expr: 'sad', line: 'Yah jalan-jalan sendiri? Nggak ngajak gue bro? :(' }],
    steal_vehicle: [{ expr: 'surprised2', line: 'WADUH BRO?! Neqat banget nyetop kendaraan orang tengah jalan!' }],
  },
  'Nisa': {
    greet:         [{ expr: 'smile2', line: 'Halo Dimas! Ramah banget hari ini~' },
                    { expr: 'kiss', line: 'Hehe makasih udah sopan, salam buat Bu Ratmi ya!' },
                    { expr: 'puff', line: 'Eh udah dong nyapanya, Raka udah melotot di sebelah tuh!' }],
    jumpSpam:      [{ expr: 'disgust', line: 'Ih aneh banget sih loncat-loncat terus depan orang...' }],
    crowding:      [{ expr: 'disgust', line: 'Ih jauh-jauh dong! Belum mandi ya?!' }],
  },
  'Raka': {
    greet:         [{ expr: 'smile', line: 'Eh halo Mas Dimas, lagi jalan-jalan keliling Sukamaju?' },
                    { expr: 'suspicious', line: 'Hmm... kok bolak-balik nyapa di sini terus nih?' }],
    crowding:      [{ expr: 'puff', line: 'Woi bro, jangan mepet-mepet dong, lagi sama Nisa nih!' }],
  },
  'Pak Dosen': {
    greet:         [{ expr: 'suspicious', line: 'Hmm... nyapa sopan banget, revisi Bab 3 sudah selesai?!' },
                    { expr: 'angry', line: 'Jangan cuma nyapa Mas Dimas, kumpulkan draf skripsinya!' }],
    jumpSpam:      [{ expr: 'disgust', line: 'Mahasiswa kok kelakuannya loncat-loncat begini... geleng-geleng saya.' }],
    walk_away:     [{ expr: 'puff', line: 'Heh! Baru ditanya skripsi langsung kabur!' }],
  },
  'Bang Darto': {
    greet:         [{ expr: 'happy2', line: 'Woi Mas Dimas! Mau ngojek apa denger gosip hangat Sukamaju?' },
                    { expr: 'kiss', line: 'Siap bosku! Langganan paling ganteng se-Sukamaju!' }],
    drift:         [{ expr: 'surprised2', line: 'EDAAAN DRIFT!! Kalah skill ojek saya Mas!!' }],
  },
  'Kambing Lepas': {
    greet:         [{ expr: 'happy', line: 'Mbeeeek~ (seneng dikasih rumput sama Dimas!)' }],
    horn:          [{ expr: 'fear2', line: 'MBEEEEK!! (lompat kaget lari ke sawah!)' }],
    drift:         [{ expr: 'fear2', line: 'MBEEEEK!! (kambing panik denger suara knalpot!)' }],
    bump:          [{ expr: 'angry', line: 'MBEK!! (siap-siap nyeruduk Dimas!)' }],
    crowding:      [{ expr: 'disgust', line: 'Mbeek... (kambing malah buang muka)' }],
  },
};

// Iconic resident NPCs with realistic Indonesian WIB daily schedules, personality, & idle dialogues!
const RESIDENTS = [
  {
    who: 'ibukos', name: 'Bu Ratmi', trait: 'strict', x: -33.2, z: 44.0,
    hours: [[5.5, 21.5]],
    lines: {
      rush: 'Dimas! Bangun, udah jam berangkat kuliah! Jemuran jangan lupa!',
      siang: 'Bayar kos jangan telat ya Dimas, ember masih siap sedia!',
      sore: 'Sore-sore gini enaknya nyapu teras, jangan lupa angkat jemuran!',
      maghrib: 'Udah Maghrib, masuk rumah dulu jangan keluyuran terus!',
      malam: 'Jam 10 gerbang kos Ibu kunci ya, jangan begadang terus!',
    },
  },
  {
    who: 'bayu', name: 'Bayu', trait: 'friendly', x: -39.0, z: 43.8,
    hours: [[6.2, 23.5]],
    lines: {
      rush: 'Bro buruan! Jalanan udah macet, bentar lagi kelas jam 7!',
      siang: 'Bro, nitip gorengan dong... dompet lagi koma nih.',
      sore: 'Sore gini enaknya nongkrong di Alun-Alun apa main PS ya?',
      maghrib: 'Maghrib dulu bro, abis itu gas cari nasi goreng!',
      malam: 'Begadang di Warnet yuk, mumpung Bu Ratmi udah masuk kamar!',
      larut: 'Ngantuk berat bro... balik ke kos yuk...',
    },
  },
  {
    who: 'kucing', name: 'Kocheng Kos', trait: 'animal', x: -34.7, z: 43.2, scale: 0.62,
    hours: [[0, 24]],
    lines: {
      rush: 'Meong! (nungguin sisa ikan sarapan dari Warteg)',
      siang: 'Meong~ (tidur siang di teras adem)',
      malam: 'Meooong... (patroli malam cari tikus gang)',
      larut: 'Mrrr... (mata menyala di gelapnya gang)',
    },
  },
  {
    who: 'satpam', name: 'Pak Satpam', trait: 'strict', x: 10.2, z: -96.5,
    hours: [[5.5, 23.0]],
    lines: {
      rush: 'Ayo mahasiswa jangan telat! Helm dipakai, KTM ditunjukkan!',
      siang: 'Parkir motor yang rapi ya Mas, jangan nutupin gerbang kampus!',
      sore: 'Hati-hati pulang kuliah, jalanan sore lagi padat!',
      malam: 'Kampus udah tutup malam ini Mas, besok pagi baru buka lagi.',
    },
  },
  {
    who: 'dosen', name: 'Pak Dosen', trait: 'strict', x: -5.5, z: -107.5,
    hours: [[6.5, 16.5]],
    lines: {
      rush: 'Pagi Mas Dimas! Pagi-pagi gini enak langsung bimbingan skripsi.',
      siang: 'Skripsinya kapan revisi, Mas Dimas? Jangan ditunda terus!',
      sore: 'Saya mau pulang dulu, revisi Bab 3 dikumpul besok pagi ya!',
    },
  },
  {
    who: 'lurah', name: 'Pak Lurah', trait: 'elder', x: -66.6, z: -17.2,
    hours: [[7.5, 16.0]],
    lines: {
      siang: 'Warga Sukamaju! Rapat dimulai jam 9... atau jam 11 kalau pada datang.',
      sore: 'Kantor Kelurahan sebentar lagi tutup, urus KTP besok pagi ya!',
    },
  },
  {
    who: 'raka', name: 'Raka', trait: 'couple', x: 31.5, z: -22.5,
    hours: [[6.0, 8.2], [15.2, 18.4]],
    lines: {
      rush: 'Pagi-pagi olahraga di Alun-Alun seger banget ya, Nis!',
      sore: 'Nisa, katanya beringin kembar ini angker kalau udah malam lho...',
      maghrib: 'Yuk pulang Nis, udah mau Maghrib nih, takut dicariin orang tua!',
    },
  },
  {
    who: 'nisa', name: 'Nisa', trait: 'couple', x: 33.4, z: -22.5,
    hours: [[6.0, 8.2], [15.2, 18.4]],
    lines: {
      rush: 'Iya nih, udara pagi Sukamaju masih sejuk banget!',
      sore: 'Halah, bilang aja kamu mau jajan bakso di pojokan!',
      maghrib: 'Iya ayo pulang sekarang, udah gelap langitnya!',
    },
  },
  {
    who: 'jm_tetua', name: 'Pak Haji', trait: 'elder', x: -27.2, z: -17.8,
    hours: [[4.5, 6.2], [11.5, 13.5], [17.7, 20.2]],
    lines: {
      subuh: 'Alhamdulillah, udara Subuh masih berkabut sejuk. Ayo sholat Subuh, Nak!',
      rush: 'Habis Subuh langsung semangat cari rezeki ya, Nak!',
      siang: 'Jangan lupa sandalnya diingat warnanya ya sebelum masuk masjid.',
      maghrib: 'Sudah masuk Maghrib, yuk segera ambil wudhu di dalam.',
      malam: 'Habis Isya hati-hati pulang, malam ini mulai turun kabut.',
    },
  },
  {
    who: 'jm_pak', name: 'Pak RT', trait: 'elder', x: -32.8, z: -17.5,
    hours: [[4.5, 6.2], [11.5, 13.5], [17.7, 20.2]],
    lines: {
      subuh: 'Subuh berkah! Jangan lupa ronda nanti malam ya warga!',
      siang: 'Alhamdulillah adem banget habis sholat Dzuhur.',
      maghrib: 'Sudah Maghrib, anak-anak suruh pulang ke rumah dulu ya.',
      malam: 'Malam ini aman terkendali, nanti saya cek ke Pos Ronda.',
    },
  },
  {
    who: 'sultan', name: 'Pak Pendeta', trait: 'elder', x: 46.0, z: -92.5,
    hours: [[6.5, 12.0], [15.8, 20.5]],
    lines: {
      rush: 'Selamat pagi, Dimas! Damai sejahtera, semangat beraktivitas hari ini!',
      siang: 'Selamat siang! Halaman Gereja teduh, silakan mampir berteduh.',
      sore: 'Sore ini ada latihan paduan suara di Gereja Kasih Sukamaju.',
      maghrib: 'Selamat petang! Hati-hati di jalan, lampu kendaraan jangan lupa dinyalakan.',
      malam: 'Ibadah malam selesai dengan damai. Selamat beristirahat, warga Sukamaju!',
    },
  },
  {
    who: 'apoteker', name: 'Pak Apoteker', trait: 'merchant', x: 13.0, z: 8.6,
    hours: [[7.0, 21.5]],
    lines: {
      rush: 'Pagi! Sebelum kerja jangan lupa sarapan biar maag nggak kumat.',
      siang: 'Minum 3x sehari sesudah makan, bukan sesudah galau.',
      sore: 'Kalau kehujanan atau masuk angin sore gini, sedia vitamin ya.',
      malam: 'Apotek buka sampai jam setengah sepuluh malam, Mas.',
    },
  },
  {
    who: 'dokter', name: 'Dokter Puskesmas', trait: 'friendly', x: 10.8, z: 46.0,
    hours: [[7.0, 16.0]],
    lines: {
      rush: 'Puskesmas baru buka! Nomor antrean ambil di loket depan ya.',
      siang: 'Bapak-bapak yang cuma cek tensi antre sebelah kiri ya!',
      sore: 'Pelayanan poli sore ini sebentar lagi selesai, jaga kesehatan!',
    },
  },
  {
    who: 'parkir', name: 'Kang Parkir', trait: 'merchant', x: 31.0, z: 8.2,
    hours: [[7.5, 21.5]],
    lines: {
      siang: 'Terus... terus... hop! Dua ribu aja, Mas!',
      sore: 'Sore gini parkiran Supermarket rame banget, pelan-pelan ya!',
      malam: 'Malam Mas! Helmnya ditaruh di spion aman, saya jagain.',
    },
  },
  {
    who: 'rentenir', name: 'Bang Tagih', trait: 'debt', x: 13.4, z: -7.5,
    hours: [[8.0, 17.0]],
    lines: {
      siang: 'Tanggal muda ATM rame, tanggal tua saya yang rame.',
      sore: 'Bank mau tutup nih, buruan tarik tunai sebelum antre panjang!',
    },
  },
  {
    who: 'darto', name: 'Bang Darto', trait: 'merchant', x: -41.2, z: -8.0,
    hours: [[5.5, 21.5]],
    lines: {
      rush: 'Ojek pagi Mas?! Jam segini jalanan lagi padat, naik ojek lebih ngebut!',
      siang: 'Ojek Mas? Atau mau denger gosip terbaru Sukamaju?',
      sore: 'Mau pulang kerja Mas? Sini saya antar lewat jalan tikus!',
      malam: 'Masih narik sampai jam 9 malam, abis itu ngopi di Pos Ronda.',
    },
  },
  {
    who: 'ibu', name: 'Bu Sayur', trait: 'merchant', x: 74.0, z: -20.5,
    hours: [[4.75, 13.5]],
    lines: {
      subuh: 'Ayo sayur segar baru turun dari truk! Subuh-subuh masih lengkap!',
      rush: 'Mari Bu, Mas! Cabai, tempe, bayam segar buat masak pagi!',
      siang: 'Ayo dihabisin sayurnya, sebentar lagi pasar mau beres-beres!',
    },
  },
  {
    who: 'tetua', name: 'Pak Ronda', trait: 'nightguard', x: -64.0, z: 36.6,
    hours: [[18.25, 5.65]], // 18:15 walks from house -> Pos Ronda; 05:12-05:39 walks home after Subuh!
    commute: {
      homeX: -52.5, homeZ: 42.0,
      toWork: [18.25, 18.55],
      toHome: [5.20, 5.65],
      toWorkLine: 'Waktunya piket ronda malam! Bawa senter sama kopi dulu.',
      toHomeLine: 'Alhamdulillah semalaman aman! Pulang ke rumah dulu ah mau tidur...',
    },
    lines: {
      maghrib: 'Baru mau mulai piket ronda malam ini, ngopi dulu biar melek.',
      malam: 'Ngopi dulu sini Mas, malam ini anginnya dingin berkabut...',
      larut: 'Udah tengah malam Mas Dimas, jangan lewat TPU sendirian ya!',
      subuh: 'Alhamdulillah semalaman aman. Sebentar lagi azan Subuh, abis itu pulang!',
    },
  },
  {
    who: 'anak', name: 'Bocil SD', trait: 'kid', x: 34.2, z: 65.8, scale: 0.76,
    hours: [[5.75, 7.5], [12.0, 14.5]],
    lines: {
      rush: 'Aduh hampir telat upacara! Beli cilok bentar dulu ah!',
      siang: 'Hore pulang sekolah! Bang ciloknya seribu, sausnya dibanyakin ya!',
    },
  },
  {
    who: 'petani', name: 'Pak Tani', trait: 'elder', x: -118.4, z: 36.5,
    hours: [[5.5, 16.5]],
    lines: {
      rush: 'Pagi-pagi ke sawah udara masih seger, mumpung belum terik!',
      siang: 'Padi bentar lagi panen, awas kambing suka lepas!',
      sore: 'Udah sore, bentar lagi pulang sebelum langit gelap.',
    },
  },
  {
    who: 'kambing', name: 'Kambing Lepas', trait: 'animal', x: -118.2, z: 46.5, scale: 0.70,
    hours: [[6.0, 17.0]],
    lines: {
      rush: 'Mbeeeek! (sarapan rumput berembun)',
      siang: 'Mbeeeek! (ngunyah rumput pinggir jalan)',
      sore: 'Mbeek! (waktunya digiring balik ke kandang)',
    },
  },
  {
    who: 'nelayan', name: 'Mang Mancing', trait: 'elder', x: -91.5, z: -8.5,
    hours: [[6.0, 17.65]],
    lines: {
      rush: 'Pagi gini ikan kali lagi lahap-lahapnya nih!',
      siang: 'Ingat mitosnya: jangan mancing pas Maghrib di Kali Sukamaju!',
      sore: 'Bentar lagi Maghrib, saya mau beres-beres pancingan dulu ah!',
    },
  },
  {
    who: 'kucing', name: 'Kucing Angker?', trait: 'animal', x: -75.6, z: -71.5, scale: 0.62,
    hours: [[18.0, 6.0]],
    lines: {
      maghrib: 'Meong... (mulai keluar dari balik semak rumah tua)',
      malam: 'Meong... (ternyata suara horor cuma aku)',
      larut: 'Hssss... meong! (nongkrong di kabut malam)',
    },
  },
];

// Strolling townsfolk with realistic WIB shift schedules & personalities
const WALKERS = [
  {
    who: 'anak', name: 'Siswa SD', trait: 'kid', scale: 0.76, ax: 10, az: 65.8, bx: 36, bz: 65.8, speed: 1.85,
    hours: [[5.6, 7.4], [12.0, 14.0]],
    lines: { rush: 'Berangkat sekolah pagi! Jangan sampai telat masuk kelas!', siang: 'Asyik pulang sekolah, jalan kaki bareng teman!' },
  },
  {
    who: 'joko', name: 'Joko', trait: 'friendly', ax: -5.4, az: -70, bx: -5.4, bz: -18, speed: 1.65,
    hours: [[5.5, 8.0], [15.5, 18.2]],
    lines: { rush: 'Lagi buru-buru ke Kampus nih, kuliah pagi jam 7!', sore: 'Baru pulang dari kampus, capek banget.' },
  },
  {
    who: 'ibu', name: 'Ibu Belanja', trait: 'merchant', ax: 60.8, az: -42, bx: 60.8, bz: -8, speed: 1.25,
    hours: [[5.2, 11.5]],
    lines: { subuh: 'Ke Pasar pagi-pagi biar dapat sayur paling segar!', rush: 'Belanja pagi buat masak sarapan keluarga!', siang: 'Harga cabai naik lagi hari ini...' },
  },
  {
    who: 'pemuda', name: 'Pekerja Pagi', trait: 'friendly', ax: -82, az: -5.8, bx: -18, bz: -5.8, speed: 1.75,
    hours: [[5.5, 8.5], [15.5, 19.0]],
    lines: { rush: 'Jam setengah 7 udah ramai banget Jl. Raya Sukamaju!', siang: 'Lagi jalan cari makan siang.', sore: 'Sore-sore pulang kerja enak jalan di Jl. Raya!', maghrib: 'Buru-buru pulang udah Maghrib nih!' },
  },
  {
    who: 'rina', name: 'Rina', trait: 'couple', ax: 18, az: 5.8, bx: 58, bz: 5.8, speed: 1.45,
    hours: [[8.5, 20.5]],
    lines: { siang: 'Abis belanja diskon di Supermarket Hemat!', sore: 'Sore gini udara makin adem buat jalan santai.', malam: 'Habis beli camilan, langsung pulang ah udah malam.' },
  },
  {
    who: 'jm_pemuda', name: 'Warga Gang', trait: 'friendly', ax: -82, az: 39.2, bx: -14, bz: 39.2, speed: 1.35,
    hours: [[6.0, 21.5]],
    lines: { rush: 'Pagi! Mau beli nasi uduk di Warteg Bahagia!', siang: 'Mau beli makan siang di Warteg Bahagia ah.', sore: 'Sore-sore nongkrong di depan gang asyik nih.', malam: 'Mau ke Minimarket 24 Jam beli kopi sachet.' },
  },
  {
    who: 'anak', name: 'Anak Bola', trait: 'kid', scale: 0.80, ax: 54, az: 74.0, bx: 88, bz: 74.0, speed: 1.9,
    hours: [[15.3, 17.8]],
    lines: { sore: 'Ayo main tarkam di lapangan bola sebelum Maghrib!' },
  },
  {
    who: 'jm_bapak', name: 'Bapak Ronda', trait: 'nightguard', ax: -54, az: 39.2, bx: -12, bz: 39.2, speed: 1.15,
    hours: [[20.0, 4.5]],
    lines: { malam: 'Keliling ronda dulu, pastikan pintu rumah warga terkunci.', larut: 'Kota hening berkabut, ronda terus sampai Subuh!' },
  },
];

function pickIdleLine(cfg, phase) {
  if (!cfg.lines) return cfg.line || '';
  return cfg.lines[phase] || cfg.lines.siang || cfg.lines.malam || Object.values(cfg.lines)[0] || '';
}

function getIdleExpression(n, phase, dPlayer) {
  // Late-night fatigue / personality-aware baseline mood!
  if (phase === 'larut' || (phase === 'malam' && (n.cfg.trait === 'nightguard' || n.cfg.name === 'Bayu'))) {
    return 'tired';
  }
  if (n.cfg.trait === 'debt') return 'suspicious';
  if (n.cfg.name === 'Pak Dosen' && dPlayer < 6.0) return 'suspicious';
  if (n.kind === 'resident' && dPlayer < 6.5 && n.cfg.trait !== 'strict') return 'smile';
  return 'idle';
}

function pickReaction(n, eventKey, stepIndex = 0) {
  const custom = CUSTOM_REACTIONS[n.cfg.name]?.[eventKey];
  const fallback = ARCHETYPE_REACTIONS[n.cfg.trait || 'friendly']?.[eventKey];
  const list = custom || fallback;
  if (!list || !list.length) return null;
  return list[Math.min(stepIndex, list.length - 1)];
}

export function buildNPCs(THREE, scene, town = null, onReaction = null) {
  let lastReactSfxAt = 0;
  const group = new THREE.Group();
  scene.add(group);
  const groundAt = (x, z) => (town && town.getSurfaceY ? town.getSurfaceY(x, z, 2.5) : 0.08);

  const shadowGeo = new THREE.CircleGeometry(0.36, 12);
  shadowGeo.rotateX(-Math.PI / 2);
  const shadowMat = new THREE.MeshBasicMaterial({ color: '#1b2418', transparent: true, opacity: 0.28, depthWrite: false });

  // True 1:1 Human Scale: adult card = 1.68m tall, kids scaled ~0.76 (1.28m)
  const makeCardGeo = (scale = 1) => {
    const w = 1.01 * scale, h = 1.68 * scale;
    const g = new THREE.PlaneGeometry(w, h);
    g.translate(0, h * (1000 - 975) / 1000 * -1 + h / 2, 0);
    return g;
  };

  const npcs = [];
  let lastPhase = 'siang';

  function createNpcRecord(kind, cfg, i) {
    const sc = cfg.scale || 1;
    const canvas = document.createElement('canvas');
    canvas.width = 300; canvas.height = 500;
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    renderNpcCanvas(canvas, tex, cfg.who, 'idle', 0);

    const startX = kind === 'walker' ? cfg.ax : cfg.x;
    const startZ = kind === 'walker' ? cfg.az : cfg.z;
    const startY = groundAt(startX, startZ);

    const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, alphaTest: 0.05, side: THREE.DoubleSide });
    const mesh = new THREE.Mesh(makeCardGeo(sc), mat);
    mesh.position.set(startX, startY, startZ);
    group.add(mesh);

    const sh = new THREE.Mesh(shadowGeo, shadowMat);
    sh.scale.setScalar(sc);
    sh.position.set(startX, startY + 0.015, startZ);
    group.add(sh);

    const idleLine = pickIdleLine(cfg, lastPhase);
    const bub = makeBubbleSprite(THREE, cfg.name, idleLine);
    bub.sp.position.set(startX, startY + 1.88 * sc + 0.32, startZ);
    group.add(bub.sp);

    const rec = {
      kind, cfg, mesh, mat, sh,
      canvas, tex,
      bubble: bub.sp, bubCanvas: bub.canvas, bubTex: bub.tex,
      sc, baseY: startY,
      homeX: startX, homeZ: startZ,
      phase: i * (kind === 'walker' ? 1.7 : 1.13),
      activeByTime: true,
      // Dynamic expression + Cause-and-Effect + Flee/Hide/Peek/Commute AI State Machine!
      lastDrawKey: 'idle:0',
      currentExpr: 'idle',
      aiState: 'normal', // 'normal' | 'flee' | 'peek' | 'return' | 'commute_home' | 'commute_work'
      hideX: startX, hideZ: startZ,
      peekX: startX, peekZ: startZ,
      path: null,
      pathIdx: 0,
      goalX: startX, goalZ: startZ,
      stuckTimer: 0,
      fleeCd: 0,
      peekToggleTimer: 0,
      peekingOut: true,
      lastHideCol: null,
      stateTimer: 0,
      reactTimer: 0,
      reactExpr: null,
      reactLine: '',
      greetCount: 0,
      jumpCount: 0,
      jumpResetTimer: 0,
      crowdTimer: 0,
      bumpCooldown: 0,
      greetedRecently: 0,
    };
    if (kind === 'walker') {
      rec.u = (i * 0.23) % 1;
      rec.dir = i % 2 === 0 ? 1 : -1;
      rec.pathLen = Math.hypot(cfg.bx - cfg.ax, cfg.bz - cfg.az) || 1;
    }
    return rec;
  }

  for (let i = 0; i < RESIDENTS.length; i++) npcs.push(createNpcRecord('resident', RESIDENTS[i], i));
  for (let i = 0; i < WALKERS.length; i++) npcs.push(createNpcRecord('walker', WALKERS[i], i));

  function setExpr(n, exprKey, stride = 0) {
    const key = `${exprKey}:${stride}`;
    if (key === n.lastDrawKey) return;
    n.lastDrawKey = key;
    n.currentExpr = exprKey;
    renderNpcCanvas(n.canvas, n.tex, n.cfg.who, exprKey, stride);
  }

  function applyReaction(n, exprKey, line, duration = 5.0) {
    n.reactExpr = exprKey;
    n.reactLine = line;
    n.reactTimer = duration;
    setExpr(n, exprKey, 0);
    drawBubbleCanvas(n.bubCanvas, n.cfg.name, line, exprKey, true);
    n.bubTex.needsUpdate = true;
    if (onReaction) {
      const nowMs = performance.now();
      if (nowMs - lastReactSfxAt > 550) {
        lastReactSfxAt = nowMs;
        onReaction(exprKey, n.cfg.name);
      }
    }
  }

  function clearReaction(n) {
    n.reactExpr = null;
    n.reactLine = '';
    n.reactTimer = 0;
    const idleLine = pickIdleLine(n.cfg, lastPhase);
    drawBubbleCanvas(n.bubCanvas, n.cfg.name, idleLine, 'idle', false);
    n.bubTex.needsUpdate = true;
  }

  // Collision check for NPCs (buildings, fences, walls, trees, river water — keeps bridges & roads clear!)
  function isNpcBlocked(x, z, pad = 0.58) {
    if (x < -174 || x > 154 || z < -146 || z > 146) return true;
    if (x > -107.5 && x < -92.5 && Math.abs(z) > 4.6 && Math.abs(z + 46) > 3.2) return true; // Kali Sukamaju river water!
    if (!town || !town.colliders) return false;
    return town.colliders.some(([a, b, c, d, maxY]) => {
      const top = maxY === undefined ? 99 : maxY;
      if (top < 0.65) return false;
      return x > a - pad && x < c + pad && z > b - pad && z < d + pad;
    });
  }

  // ---------------- Lightweight 2D Grid A* Navigation Mesh (2.0m cells, baked once in ~2ms!) ----------------
  const NAV_MIN_X = -174, NAV_MIN_Z = -146, NAV_CELL = 2.0;
  const NAV_W = Math.ceil((154 - NAV_MIN_X) / NAV_CELL); // 164
  const NAV_H = Math.ceil((146 - NAV_MIN_Z) / NAV_CELL); // 146
  const navGrid = new Uint8Array(NAV_W * NAV_H);
  for (let gz = 0; gz < NAV_H; gz++) {
    const wz = NAV_MIN_Z + (gz + 0.5) * NAV_CELL;
    for (let gx = 0; gx < NAV_W; gx++) {
      const wx = NAV_MIN_X + (gx + 0.5) * NAV_CELL;
      if (isNpcBlocked(wx, wz, 0.72)) navGrid[gz * NAV_W + gx] = 1;
    }
  }
  const toGridX = x => Math.max(0, Math.min(NAV_W - 1, Math.floor((x - NAV_MIN_X) / NAV_CELL)));
  const toGridZ = z => Math.max(0, Math.min(NAV_H - 1, Math.floor((z - NAV_MIN_Z) / NAV_CELL)));
  const toWorldX = gx => NAV_MIN_X + (gx + 0.5) * NAV_CELL;
  const toWorldZ = gz => NAV_MIN_Z + (gz + 0.5) * NAV_CELL;

  function nearestFreeCell(x, z) {
    const sx = toGridX(x), sz = toGridZ(z);
    if (!navGrid[sz * NAV_W + sx]) return [sx, sz];
    for (let r = 1; r <= 6; r++) {
      for (let dz = -r; dz <= r; dz++) {
        for (let dx = -r; dx <= r; dx++) {
          if (Math.abs(dx) !== r && Math.abs(dz) !== r) continue;
          const nx = sx + dx, nz = sz + dz;
          if (nx >= 0 && nx < NAV_W && nz >= 0 && nz < NAV_H && !navGrid[nz * NAV_W + nx]) return [nx, nz];
        }
      }
    }
    return [sx, sz];
  }

  function lineWalkable(x1, z1, x2, z2) {
    const dist = Math.hypot(x2 - x1, z2 - z1);
    const steps = Math.max(2, Math.ceil(dist / 0.8));
    for (let i = 1; i < steps; i++) {
      const u = i / steps;
      if (isNpcBlocked(x1 + (x2 - x1) * u, z1 + (z2 - z1) * u, 0.62)) return false;
    }
    return true;
  }

  // Reusable scratch buffers for zero-GC fast A* queries (< 0.4ms!)
  const navG = new Float32Array(NAV_W * NAV_H);
  const navParent = new Int32Array(NAV_W * NAV_H);
  const navStamp = new Uint32Array(NAV_W * NAV_H);
  let curStamp = 0;

  function findNavPath(sx, sz, gx, gz, threatPos = null) {
    // Fast path: if straight line is completely clear AND not running straight through threat, go direct!
    if (lineWalkable(sx, sz, gx, gz)) {
      let runsNearThreat = false;
      if (threatPos) {
        const mx = (sx + gx) * 0.5, mz = (sz + gz) * 0.5;
        if (Math.hypot(mx - threatPos.x, mz - threatPos.z) < 4.5) runsNearThreat = true;
      }
      if (!runsNearThreat) return [[gx, gz]];
    }

    const [cSx, cSz] = nearestFreeCell(sx, sz);
    const [cGx, cGz] = nearestFreeCell(gx, gz);
    const startIdx = cSz * NAV_W + cSx;
    const goalIdx = cGz * NAV_W + cGx;
    if (startIdx === goalIdx) return [[gx, gz]];

    curStamp++;
    if (curStamp > 0xffffff00) { navStamp.fill(0); curStamp = 1; }
    const stamp = curStamp;

    // Tiny binary min-heap of [fScore, idx]
    const heapF = [], heapI = [];
    const push = (f, idx) => {
      heapF.push(f); heapI.push(idx);
      let i = heapF.length - 1;
      while (i > 0) {
        const p = (i - 1) >> 1;
        if (heapF[p] <= heapF[i]) break;
        [heapF[p], heapF[i]] = [heapF[i], heapF[p]];
        [heapI[p], heapI[i]] = [heapI[i], heapI[p]];
        i = p;
      }
    };
    const pop = () => {
      const top = heapI[0];
      const lf = heapF.pop(), li = heapI.pop();
      if (heapF.length) {
        heapF[0] = lf; heapI[0] = li;
        let i = 0, n = heapF.length;
        while (true) {
          let s = i, l = 2 * i + 1, r = 2 * i + 2;
          if (l < n && heapF[l] < heapF[s]) s = l;
          if (r < n && heapF[r] < heapF[s]) s = r;
          if (s === i) break;
          [heapF[s], heapF[i]] = [heapF[i], heapF[s]];
          [heapI[s], heapI[i]] = [heapI[i], heapI[s]];
          i = s;
        }
      }
      return top;
    };

    navStamp[startIdx] = stamp;
    navG[startIdx] = 0;
    navParent[startIdx] = -1;
    push(Math.hypot(cGx - cSx, cGz - cSz), startIdx);

    const DIRS = [
      [1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1],
      [1, 1, 1.414], [-1, 1, 1.414], [1, -1, 1.414], [-1, -1, 1.414],
    ];
    let found = -1, bestClosest = startIdx, bestDist = Math.hypot(cGx - cSx, cGz - cSz);
    let iters = 0;
    const tGx = threatPos ? toGridX(threatPos.x) : -999;
    const tGz = threatPos ? toGridZ(threatPos.z) : -999;

    while (heapF.length && iters++ < 1500) {
      const cur = pop();
      if (cur === goalIdx) { found = cur; break; }
      const cx = cur % NAV_W, cz = (cur / NAV_W) | 0;
      const gCur = navG[cur];

      for (let d = 0; d < 8; d++) {
        const dx = DIRS[d][0], dz = DIRS[d][1];
        const nx = cx + dx, nz = cz + dz;
        if (nx < 0 || nx >= NAV_W || nz < 0 || nz >= NAV_H) continue;
        const nIdx = nz * NAV_W + nx;
        if (navGrid[nIdx]) continue;
        // Prevent diagonal corner cutting through solid walls/fences!
        if (dx !== 0 && dz !== 0 && (navGrid[cz * NAV_W + nx] || navGrid[nz * NAV_W + cx])) continue;

        let stepCost = DIRS[d][2];
        // When fleeing, add strong danger penalty around Dimas so NPC routes AWAY around obstacles instead of into Dimas!
        if (threatPos) {
          const td = Math.hypot(nx - tGx, nz - tGz);
          if (td < 3.5) stepCost += (3.5 - td) * 3.8;
        }
        const ng = gCur + stepCost;
        if (navStamp[nIdx] !== stamp || ng < navG[nIdx]) {
          navStamp[nIdx] = stamp;
          navG[nIdx] = ng;
          navParent[nIdx] = cur;
          const h = Math.hypot(cGx - nx, cGz - nz);
          if (h < bestDist) { bestDist = h; bestClosest = nIdx; }
          push(ng + h * 1.15, nIdx);
        }
      }
    }

    const endNode = found >= 0 ? found : bestClosest;
    const raw = [];
    let p = endNode;
    while (p !== -1 && p !== startIdx) {
      raw.push([toWorldX(p % NAV_W), toWorldZ((p / NAV_W) | 0)]);
      p = navParent[p];
    }
    raw.reverse();
    if (found >= 0 && !isNpcBlocked(gx, gz, 0.5)) raw.push([gx, gz]);
    if (!raw.length) return [[gx, gz]];

    // String-pull smoothing: collapse clear intermediate grid nodes so walking around corners is silky smooth!
    const smooth = [];
    let ax = sx, az = sz, idx = 0;
    while (idx < raw.length) {
      let far = idx;
      for (let k = Math.min(raw.length - 1, idx + 8); k > idx; k--) {
        if (lineWalkable(ax, az, raw[k][0], raw[k][1])) { far = k; break; }
      }
      smooth.push(raw[far]);
      ax = raw[far][0]; az = raw[far][1];
      idx = far + 1;
    }
    return smooth;
  }

  function assignPath(n, gx, gz, threatPos = null) {
    n.goalX = gx; n.goalZ = gz;
    n.path = findNavPath(n.mesh.position.x, n.mesh.position.z, gx, gz, threatPos);
    n.pathIdx = 0;
    n.stuckTimer = 0;
  }

  // 2D segment-vs-AABB intersection test: confirms a wall/building actually blocks Dimas's line of sight!
  function segHitsBox(x1, z1, x2, z2, a, b, c, d) {
    let t0 = 0, t1 = 1;
    const dx = x2 - x1, dz = z2 - z1;
    const clip = (p, q) => {
      if (Math.abs(p) < 1e-6) return q >= 0;
      const r = q / p;
      if (p < 0) { if (r > t1) return false; if (r > t0) t0 = r; }
      else { if (r < t0) return false; if (r < t1) t1 = r; }
      return true;
    };
    return clip(-dx, x1 - a) && clip(dx, c - x1) && clip(-dz, z1 - b) && clip(dz, d - z1) && t0 <= t1;
  }

  // Pick a REAL hiding spot behind a nearby tall building/wall shielded FROM Dimas (guaranteed reachable on navGrid!)
  function pickWallHideSpot(nx, nz, threatX, threatZ, avoidCol = null) {
    let best = null, bestScore = 1e9;
    const cols = (town && town.colliders) ? town.colliders : [];
    const pad = 1.05;

    for (const col of cols) {
      if (col === avoidCol) continue;
      const [a, b, c, d, maxY] = col;
      const top = maxY === undefined ? 99 : maxY;
      const w = c - a, dep = d - b;
      if (top < 2.0 || w < 2.4 || dep < 2.4) continue;
      const cx = (a + c) * 0.5, cz = (b + d) * 0.5;
      const distNpc = Math.hypot(cx - nx, cz - nz);
      if (distNpc < 4.5 || distNpc > 42) continue;

      const candidates = [
        { coverX: a + Math.min(1.5, w * 0.3), coverZ: b - pad, cornerX: a - pad, cornerZ: b - pad * 0.45 },
        { coverX: c - Math.min(1.5, w * 0.3), coverZ: b - pad, cornerX: c + pad, cornerZ: b - pad * 0.45 },
        { coverX: a + Math.min(1.5, w * 0.3), coverZ: d + pad, cornerX: a - pad, cornerZ: d + pad * 0.45 },
        { coverX: c - Math.min(1.5, w * 0.3), coverZ: d + pad, cornerX: c + pad, cornerZ: d + pad * 0.45 },
        { coverX: a - pad, coverZ: b + Math.min(1.5, dep * 0.3), cornerX: a - pad * 0.45, cornerZ: b - pad },
        { coverX: a - pad, coverZ: d - Math.min(1.5, dep * 0.3), cornerX: a - pad * 0.45, cornerZ: d + pad },
        { coverX: c + pad, coverZ: b + Math.min(1.5, dep * 0.3), cornerX: c + pad * 0.45, cornerZ: b - pad },
        { coverX: c + pad, coverZ: d - Math.min(1.5, dep * 0.3), cornerX: c + pad * 0.45, cornerZ: d + pad },
      ];

      for (const cand of candidates) {
        if (isNpcBlocked(cand.coverX, cand.coverZ, 0.72) || isNpcBlocked(cand.cornerX, cand.cornerZ, 0.72)) continue;
        if (!lineWalkable(cand.cornerX, cand.cornerZ, cand.coverX, cand.coverZ)) continue;
        if (!segHitsBox(threatX, threatZ, cand.coverX, cand.coverZ, a, b, c, d)) continue;
        const dThreat = Math.hypot(cand.coverX - threatX, cand.coverZ - threatZ);
        if (dThreat < 10.5) continue;
        const dRun = Math.hypot(cand.cornerX - nx, cand.cornerZ - nz);
        const score = dRun - Math.min(dThreat, 24) * 0.32;
        if (score < bestScore) {
          bestScore = score;
          best = { ...cand, col };
        }
      }
    }

    if (best) return best;

    // Fallback in open field/sawah: pick a clear reachable cell 18m away from Dimas
    const baseAng = Math.atan2(nz - threatZ, nx - threatX);
    for (const off of [0, 0.5, -0.5, 1.0, -1.0, 1.6, -1.6]) {
      const cx = nx + Math.cos(baseAng + off) * 18, cz = nz + Math.sin(baseAng + off) * 18;
      if (!isNpcBlocked(cx, cz, 0.72)) return { cornerX: cx, cornerZ: cz, coverX: cx, coverZ: cz, col: null };
    }
    const [fx, fz] = nearestFreeCell(nx + Math.cos(baseAng) * 14, nz + Math.sin(baseAng) * 14);
    const wx = toWorldX(fx), wz = toWorldZ(fz);
    return { cornerX: wx, cornerZ: wz, coverX: wx, coverZ: wz, col: null };
  }

  const FLEE_LINES = {
    nightguard: 'TOLOOONG!! BENERAN POCONG KESAMBET!! SEMBUNYI BALIK TEMBOK!!',
    elder:      'ASTAGFIRULLAH!! KAGET BANGET, NGUMPET BALIK BANGUNAN DULU!!',
    couple:     'HIIIIIH!! ORANG ANEH, NGUMPET DULU YUK!!',
    strict:     'WADUH KESAMBET NIH ANAK!! CARI TEMBOK BUAT BERLINDUNG!!',
    debt:       'AMPUN!! JANGAN DEKET-DEKET, SAYA NGUMPET DULU!!',
    animal:     'MEOOONG!! (KABUR NGUMPET BALIK TEMBOK!!)',
    default:    'WAAAH SEREM BANGET!! SEMBUNYI BALIK TEMBOK DULU!!',
  };
  const PEEK_LINES = {
    nightguard: 'Hiiih... ngintip dari balik tembok dulu, masih loncat-loncat nggak ya dia?!',
    elder:      'Duh ngintip dari pojok bangunan dulu... udah tenang belum ya Nak Dimas?',
    couple:     'Ih aku ngintip dari balik tembok aja... serem banget sumpah...',
    animal:     'Meong... (ngintip dari balik pojok tembok sambil waspada)',
    default:    'Ngintip dari balik tembok dulu ah... udah normal belum sih dia?',
  };
  const RETURN_LINES = {
    nightguard: 'Fiuuh... kayaknya udah aman, keluar dari persembunyian balik ke Pos Ronda ah...',
    default:    'Fiuuh... kayaknya udah aman, keluar ah balik lagi...',
  };

  function startFlee(n, threatX, threatZ, customLine = null) {
    const spot = pickWallHideSpot(n.mesh.position.x, n.mesh.position.z, threatX, threatZ, n.lastHideCol);
    n.aiState = 'flee';
    n.peekX = spot.cornerX;
    n.peekZ = spot.cornerZ;
    n.hideX = spot.coverX;
    n.hideZ = spot.coverZ;
    n.lastHideCol = spot.col;
    n.fleeCd = 1.4; // cooldown prevents any frame-to-frame flee<->peek oscillation!
    n.stateTimer = 9.0;
    n.jumpCount = 0;
    // Compute full A* path around fences/houses away from Dimas -> corner -> tucked cover!
    assignPath(n, spot.cornerX, spot.cornerZ, { x: threatX, z: threatZ });
    if (Math.hypot(spot.coverX - spot.cornerX, spot.coverZ - spot.cornerZ) > 0.35) {
      n.path.push([spot.coverX, spot.coverZ]);
    }
    const line = customLine || FLEE_LINES[n.cfg.trait] || FLEE_LINES.default;
    applyReaction(n, 'fear2', line, 6.0);
  }

  // Cause-and-Effect Event Dispatcher called by explore.js when player acts!
  function triggerEvent(type, payload = {}) {
    const px = payload.x ?? 0;
    const pz = payload.z ?? 0;
    const radii = {
      greet: 5.8,
      horn: 12.0,
      drift: 11.5,
      speeding: 9.5,
      slow_car: 5.8,
      jump: 6.5,
      bump: 1.55,
      crowding: 1.35,
      steal_vehicle: 13.5,
      mount_parked: 8.0,
      walk_away: 9.0,
    };
    const maxR = payload.radius || radii[type] || 7.5;
    let affected = 0;

    // For targeted interactions like greet, pick the closest active NPC (plus partner Raka if Nisa greeted!)
    if (type === 'greet') {
      const target = getNearestNPC(px, pz, maxR);
      if (!target) return null;
      if (target.aiState === 'flee' || target.aiState === 'peek') {
        startFlee(target, px, pz, 'JANGAN DEKET-DEKET!! SAYA MASIH TAKUT!!');
        return { npc: target.cfg.name, expr: 'fear2', line: target.reactLine };
      }
      const rx = pickReaction(target, 'greet', target.greetCount);
      if (rx) {
        applyReaction(target, rx.expr, rx.line, 5.2);
        target.greetCount = (target.greetCount + 1) % 3;
        target.greetedRecently = 7.5;
        affected++;
        if (target.cfg.name === 'Nisa' && target.greetCount >= 2) {
          const raka = npcs.find(o => o.cfg.name === 'Raka' && o.activeByTime);
          if (raka) applyReaction(raka, 'suspicious', 'Hmm... kok nyapa Nisa melulu nih Mas Dimas?', 5.0);
        }
        return { npc: target.cfg.name, expr: rx.expr, line: rx.line };
      }
      return null;
    }

    for (const n of npcs) {
      if (!n.activeByTime || !n.mesh.visible) continue;
      if (payload.targetName && n.cfg.name !== payload.targetName) continue;
      const d = Math.hypot(n.mesh.position.x - px, n.mesh.position.z - pz);
      if (d > maxR) continue;

      let eventKey = type;
      let stepIdx = 0;
      if (type === 'jump') {
        if (n === companion) {
          applyReaction(n, n.scareLevel > 0.35 ? 'fear' : 'happy', n.scareLevel > 0.35 ? 'Jangan ngagetin loncat-loncat gitu dong, Dim!' : 'Haha semangat amat loncat-loncat, Dim!', 3.8);
          affected++;
          continue;
        }
        n.jumpCount = (n.jumpResetTimer > 0) ? n.jumpCount + 1 : 1;
        n.jumpResetTimer = 7.5;
        // >3 jumps (4th jump!) -> Panic, scream fear2, and FLEE to hide & peek from afar! (Kids just laugh instead)
        if (n.jumpCount > 3 && n.cfg.trait !== 'kid' && n.aiState !== 'flee') {
          startFlee(n, px, pz);
          affected++;
          continue;
        }
        eventKey = n.jumpCount >= 2 ? 'jumpSpam' : 'jump1';
      }

      // If NPC is already fleeing/peeking/companion-riding, don't overwrite with generic reactions
      if (n.aiState === 'flee' || n.aiState === 'peek' || n === companion) continue;

      // Don't overwrite a high-priority fresh reaction with low-priority slow_car
      if (type === 'slow_car' && n.reactTimer > 1.2) continue;
      if (type === 'speeding' && n.reactTimer > 2.5) continue;

      const rx = pickReaction(n, eventKey, stepIdx);
      if (rx) {
        applyReaction(n, rx.expr, rx.line, type === 'steal_vehicle' ? 6.0 : 4.8);
        affected++;
      }
    }
    return { type, affected };
  }

  function getNearestNPC(px, pz, maxDist = 5.8) {
    let best = null, bestD = maxDist;
    for (const n of npcs) {
      if (!n.activeByTime || !n.mesh.visible) continue;
      const d = Math.hypot(n.mesh.position.x - px, n.mesh.position.z - pz);
      if (d < bestD) { bestD = d; best = n; }
    }
    return best;
  }

  let schedTimer = 0;
  let lastHourCheck = -99;

  // Smoothly step NPC along their A* waypoint path — NEVER gets stuck bumping walls or vibrating!
  function stepToward(n, tx, tz, speed, dt, t, exprKey) {
    const x = n.mesh.position.x, z = n.mesh.position.z;
    const dx = tx - x, dz = tz - z;
    const dist = Math.hypot(dx, dz);
    if (dist < 0.25) return { arrived: true, moved: 0 };
    const step = Math.min(dist, speed * dt);
    const nx = x + (dx / dist) * step, nz = z + (dz / dist) * step;
    let fx = x, fz = z;
    if (!isNpcBlocked(nx, nz, 0.50)) { fx = nx; fz = nz; }
    else if (!isNpcBlocked(nx, z, 0.50)) { fx = nx; fz = z; }
    else if (!isNpcBlocked(x, nz, 0.50)) { fx = x; fz = nz; }
    const moved = Math.hypot(fx - x, fz - z);
    const gy = groundAt(fx, fz);
    const runFreq = speed > 3.5 ? 14 : 7.5;
    const bob = moved > 0.002 ? Math.abs(Math.sin(t * runFreq + n.phase)) * (speed > 3.5 ? 0.08 : 0.045) : 0;
    n.mesh.position.set(fx, gy + bob, fz);
    n.sh.position.set(fx, gy + 0.015, fz);
    n.bubble.position.set(fx, gy + 1.85 * n.sc + 0.32 + bob, fz);
    const stride = moved > 0.002 ? (Math.sin(t * runFreq + n.phase) >= 0 ? 1 : 2) : 0;
    setExpr(n, exprKey, stride);
    return { arrived: Math.hypot(tx - fx, tz - fz) < 0.45, moved };
  }

  function followPath(n, speed, dt, t, exprKey, threatPos = null) {
    if (!n.path || n.pathIdx >= n.path.length) return true;
    const wp = n.path[n.pathIdx];
    const res = stepToward(n, wp[0], wp[1], speed, dt, t, exprKey);
    if (res.arrived) {
      n.pathIdx++;
      n.stuckTimer = 0;
      return n.pathIdx >= n.path.length;
    }
    if (res.moved < speed * dt * 0.15) {
      n.stuckTimer += dt;
      if (n.stuckTimer > 0.45) {
        // Nudge slightly out of tight obstacle edge and recompute a clean A* path around the obstacle!
        const [cx, cz] = nearestFreeCell(n.mesh.position.x, n.mesh.position.z);
        const wx = toWorldX(cx), wz = toWorldZ(cz);
        const gx = n.mesh.position.x + (wx - n.mesh.position.x) * 0.35;
        const gz = n.mesh.position.z + (wz - n.mesh.position.z) * 0.35;
        if (!isNpcBlocked(gx, gz, 0.45)) n.mesh.position.set(gx, groundAt(gx, gz), gz);
        assignPath(n, n.goalX, n.goalZ, threatPos);
      }
    } else {
      n.stuckTimer = Math.max(0, n.stuckTimer - dt);
    }
    return false;
  }

  function refreshScheduleAndDialogues(hour) {
    const phase = getTimePhase(hour);
    const phaseChanged = phase !== lastPhase;
    lastPhase = phase;
    const h = ((hour % 24) + 24) % 24;
    for (const n of npcs) {
      const wasActive = n.activeByTime;
      n.activeByTime = inSchedule(hour, n.cfg.hours);
      if (n.cfg.commute && n.activeByTime && n.aiState !== 'flee' && n.aiState !== 'peek' && n.aiState !== 'return') {
        const cm = n.cfg.commute;
        const goingHome = h >= cm.toHome[0] && h < cm.toHome[1];
        const goingWork = h >= cm.toWork[0] && h < cm.toWork[1];
        if (goingHome && n.aiState !== 'commute_home') {
          n.aiState = 'commute_home';
          if (!wasActive) { n.mesh.position.set(n.homeX, groundAt(n.homeX, n.homeZ), n.homeZ); }
          assignPath(n, cm.homeX, cm.homeZ);
          drawBubbleCanvas(n.bubCanvas, n.cfg.name, cm.toHomeLine, 'tired', true);
          n.bubTex.needsUpdate = true;
        } else if (goingWork && n.aiState !== 'commute_work') {
          n.aiState = 'commute_work';
          if (!wasActive) { n.mesh.position.set(cm.homeX, groundAt(cm.homeX, cm.homeZ), cm.homeZ); }
          assignPath(n, n.homeX, n.homeZ);
          drawBubbleCanvas(n.bubCanvas, n.cfg.name, cm.toWorkLine, 'smile', true);
          n.bubTex.needsUpdate = true;
        } else if (!goingHome && !goingWork && (n.aiState === 'commute_home' || n.aiState === 'commute_work')) {
          n.aiState = 'normal';
          n.mesh.position.set(n.homeX, groundAt(n.homeX, n.homeZ), n.homeZ);
          n.sh.position.set(n.homeX, groundAt(n.homeX, n.homeZ) + 0.015, n.homeZ);
          n.bubble.position.set(n.homeX, groundAt(n.homeX, n.homeZ) + 1.85 * n.sc + 0.32, n.homeZ);
          drawBubbleCanvas(n.bubCanvas, n.cfg.name, pickIdleLine(n.cfg, phase), 'idle', false);
          n.bubTex.needsUpdate = true;
        }
      }
      if (phaseChanged && n.reactTimer <= 0 && n.aiState === 'normal') {
        drawBubbleCanvas(n.bubCanvas, n.cfg.name, pickIdleLine(n.cfg, phase), 'idle', false);
        n.bubTex.needsUpdate = true;
      }
    }
  }

  // ============================================================================
  // COMPANION SYSTEM: ALL NPCs (including Kocheng 3D on Motor!) with Rich
  // Dynamic Personalities, Camera-Free Follow/Wander, & Non-Obstructing Subtitles
  // ============================================================================
  const NPC_SHIRT_COL = {
    bayu: '#3b82f6', ibukos: '#d95b7a', satpam: '#2c4270', dosen: '#8c6d53',
    lurah: '#c9a96e', raka: '#2f9e5a', nisa: '#e879a0', jm_tetua: '#e2e8f0',
    jm_pak: '#475569', sultan: '#334155', apoteker: '#e0f2fe', dokter: '#f1f5f9',
    parkir: '#f97316', rentenir: '#2b2d38', darto: '#1f7a4c', ibu: '#c0527a',
    tetua: '#d4c8b0', anak: '#ef4444', petani: '#65a30d', nelayan: '#0284c7',
    joko: '#2563eb', pemuda: '#475569', rina: '#a855f7', jm_pemuda: '#0d9488',
    jm_bapak: '#64748b', kucing: '#f0943a', kambing: '#f3efe6',
  };

  // Dynamic personality voice bank for EVERY NPC archetype + animals!
  const COMP_VOICE = {
    friendly: {
      invite: ['Ayo Dim! Aku ikut jalan-jalan, mau ke mana kita nih?', 'Gas lah bro! Bosen juga diem mulu, aku ikut!'],
      board: ['Eh naik kendaraan? Tunggu bentar Dim, aku ikut naik!', 'Asyik dibonceng! Bentar aku jalan ke situ!'],
      boardScared: ['TUNGGUIN AKU DIM!! AKU IKUT NAIK SEKARANG!!', 'JANGAN DITINGGAL!! Aku ikut naik nih!'],
      boarded: ['Sip udah naik! Yuk jalan, Dim!', 'Udah aman di belakang, gas bro!'],
      boardedScared: ['Udah naik! GAS CEPETAN PERGI DARI SINI DIM!!'],
      stay: ['Oke siap Dim! Aku jalan santai di sekitar sini dulu ya.', 'Siap bro, aku tunggu deket kamu kok!'],
      stayScared: ['Y-yaudah aku tetap di deket kamu, tapi JANGAN tinggalin aku sendirian ya, Dim!!'],
      leave: ['Oke Dim, aku pulang duluan ya! Kapan-kapan ajak jalan lagi!', 'Sip bro, aku balik dulu ya, hati-hati!'],
      leaveScared: ['ALHAMDULILLAH! Makasih Dim, aku langsung cabut pulang dulu ya!!'],
      idleAsk: ['Eh Dim, kok berhenti? Ada apa nih? Apa aku balik pulang duluan aja?', 'Lagi mikirin apa, Dim? Mau lanjut jalan atau aku balik aja?'],
      idleAskHorror: ['D-Dim... kok berhenti di tempat seserem ini sih?! Ada apa?! Aku balik pulang duluan aja deh ya?!'],
      exitVeh: ['Oke turun! Lanjut jalan kaki nih, Dim?'],
      exitVehHorror: ['Ngapain kita turun di tempat seserem ini malam-malam sih, Dim?!'],
    },
    strict: {
      invite: ['Hmm baiklah, saya ikut sebentar ya Dimas. Jangan aneh-aneh!', 'Oke saya ikut jalan, sekalian ngawasin kamu biar tertib!'],
      board: ['Pelan-pelan ya Dimas, tunggu saya naik dulu!', 'Tunggu! Jangan langsung ngegas sebelum saya duduk!'],
      boardScared: ['Dimas tunggu!! Cepat saya ikut naik, merinding di sini!!'],
      boarded: ['Baik, jalan yang rapi sesuai aturan lalu lintas ya Dimas!'],
      boardedScared: ['Sudah duduk! Cepat jalan keluar dari daerah gelap ini, Dimas!!'],
      stay: ['Baik, saya tunggu di sekitar sini. Jangan kelamaan ya Dimas.'],
      stayScared: ['I-iya saya nggak takut kok... cuma yaudah saya di deket kamu aja dulu!'],
      leave: ['Baik, saya kembali ke pos saya dulu ya Dimas. Jaga sikap!'],
      leaveScared: ['Bagus! Saya balik duluan, lain kali jangan ajak ke tempat angker lagi!!'],
      idleAsk: ['Kenapa berhenti mendadak, Dimas? Ada perlu apa, atau saya balik saja?'],
      idleAskHorror: ['Dimas!! Kenapa malah berhenti di kuburan malam-malam?! Saya pulang duluan saja ya?!'],
      exitVeh: ['Oke sudah turun. Parkirnya yang rapi ya Dimas.'],
      exitVehHorror: ['Astaga Dimas, kamu beneran turun di tempat angker begini?!'],
    },
    nightguard: {
      invite: ['Siap Mas Dimas! Sekalian Bapak patroli keliling kota nih!', 'Ayo Mas, malam-malam gini aman kalau ada Bapak!'],
      board: ['Wah dibonceng Mas Dimas! Bentar Bapak naik dulu ya!'],
      boardScared: ['Waduh Mas tunggu!! Senter Bapak mau mati, ikut naik cepat!!'],
      boarded: ['Sip Mas! Ayo keliling cek keamanan kampung!'],
      boardedScared: ['Gas Mas Dimas! Aura di sini nggak enak banget beneran!!'],
      stay: ['Siap Mas, Bapak jaga-jaga di sekitar sini dulu ya!'],
      stayScared: ['W-waduh Mas... Bapak kan berani, tapi yaudah nempel deket Mas dulu deh!'],
      leave: ['Oke Mas Dimas, Bapak balik ke Pos Ronda dulu ya!'],
      leaveScared: ['Alhamdulillah! Bapak balik ke Pos Ronda aja deh, kopi masih hangat!!'],
      idleAsk: ['Ada yang mencurigakan ya Mas kok berhenti? Apa Bapak balik ronda aja?'],
      idleAskHorror: ['M-Mas Dimas... kenapa berhenti di sini?! Bapak merinding nih, balik ke Pos aja ya?!'],
      exitVeh: ['Oke Mas, turun sini! Aman terkendali nggak nih?'],
      exitVehHorror: ['Waduh Mas Dimas, ini kan area angker yang sering diceritain warga!!'],
    },
    elder: {
      invite: ['Wah boleh, Nak Dimas! Sekalian jalan santai cari angin segar.', 'Ayo Nak, Bapak ikut jalan-jalan lihat suasana kota!'],
      board: ['Pelan-pelan ya Nak, Bapak naik dulu!'],
      boardScared: ['Astagfirullah Nak, tunggu Bapak ikut naik cepat!'],
      boarded: ['Sudah naik Nak, nyetirnya santai aja ya!'],
      boardedScared: ['Ayo Nak kita keluar dari sini, suasananya dingin aneh!'],
      stay: ['Iya Nak, Bapak istirahat santai di sekitar sini dulu ya.'],
      stayScared: ['Astagfirullah... yaudah Bapak di deket Nak Dimas dulu sambil baca doa!'],
      leave: ['Baik Nak Dimas, Bapak pamit pulang dulu ya. Hati-hati!'],
      leaveScared: ['Alhamdulillah, Bapak pulang duluan ya Nak, jangan lama-lama di sini!'],
      idleAsk: ['Lho kok berhenti, Nak? Ada apa? Apa Bapak pulang duluan saja?'],
      idleAskHorror: ['Nak Dimas... kok malah berhenti di tempat gelap begini? Bapak pulang dulu ya?'],
      exitVeh: ['Alhamdulillah sampai. Terima kasih tumpangannya, Nak!'],
      exitVehHorror: ['Astagfirullah, kenapa berhenti di sini malam-malam, Nak Dimas?!'],
    },
    merchant: {
      invite: ['Gas Mas! Kebetulan lagi sepi, sekalian cari bahan gosip baru!', 'Ayuk Mas Dimas! Asal pulangnya mampir jajan ya haha!'],
      board: ['Asyik numpang gratis! Bentar Mas aku naik!'],
      boardScared: ['WOY MAS TUNGGU!! Aku ikut naik, serem banget di sini!!'],
      boarded: ['Mantap udah naik! Mau muter ke mana kita bos?'],
      boardedScared: ['GAS POL MAS!! Nggak kuat aku merinding banget!!'],
      stay: ['Oke Mas, aku liat-liat sekitar sini dulu ya sambil santai!'],
      stayScared: ['Duh Mas... yaudah aku di deket Mas aja deh, jangan ditinggal lho!!'],
      leave: ['Oke Mas Dimas, aku balik jaga lapak dulu ya!'],
      leaveScared: ['MAKASIH MAS!! Aku cabut balik ke tempat rame sekarang juga!!'],
      idleAsk: ['Napa berhenti Mas? Lagi nungguin siapa? Apa aku balik dulu aja?'],
      idleAskHorror: ['Mas Dimas... jangan iseng berhenti di sini dong!! Aku balik dulu aja ya?!'],
      exitVeh: ['Sip turun! Enak juga dibonceng Mas Dimas.'],
      exitVehHorror: ['Lah kok turun di tempat horor gini sih Mas?!'],
    },
    debt: {
      invite: ['Boleh lah Dim, sekalian gua cari angin. Jangan kabur lho ya!', 'Oke gua ikut! Asal jangan ngajak ke tempat aneh-aneh!'],
      board: ['Sip, bentar gua naik!'],
      boardScared: ['WOY DIM TUNGGU!! Gua ikut naik, merinding beneran nih!!'],
      boarded: ['Udah naik, gas jalan!'],
      boardedScared: ['Cabut Dim cabut!! Gua berani sama orang, bukan sama gituan!!'],
      stay: ['Oke gua tunggu di deket sini.'],
      stayScared: ['G-gua bukan takut ya... cuma yaudah gua deket-deket lu dulu deh!'],
      leave: ['Yaudah gua cabut balik dulu ya Dim.'],
      leaveScared: ['Oke gua cabut duluan!! Kapok ikut lu malem-malem!!'],
      idleAsk: ['Ngapain diem aja Dim? Ada urusan? Gua balik aja nih?'],
      idleAskHorror: ['Woy Dim!! Ngapain berhenti di kuburan?! Gua cabut duluan aja ya?!'],
      exitVeh: ['Oke turun.'],
      exitVehHorror: ['Beneran lu turun di sini Dim?! Gila lu ya!!'],
    },
    couple: {
      invite: ['Wah ayuk Dim! Sekalian jalan santai keliling Sukamaju!', 'Boleh banget Dim, aku ikut jalan ya!'],
      board: ['Tunggu bentar Dim, aku ikut naik ya!'],
      boardScared: ['DIM TUNGGUIN AKU!! Aku ikut naik jangan ditinggal!!'],
      boarded: ['Udah naik Dim! Jalan santai aja ya biar seru!'],
      boardedScared: ['Cepetan pergi dari sini Dim, aku takut banget!!'],
      stay: ['Oke Dim, aku jalan-jalan kecil di sekitar sini dulu ya!'],
      stayScared: ['Huhu yaudah aku tetap deket kamu ya Dim, serem banget di sini...'],
      leave: ['Oke Dim, aku pulang duluan ya! Makasih udah diajak jalan!'],
      leaveScared: ['Makasih Dim!! Aku langsung pulang sekarang ya, bye!!'],
      idleAsk: ['Eh Dim, kok berhenti? Ada apa? Apa aku balik duluan aja?'],
      idleAskHorror: ['Dim... kok berhenti di sini sih?! Aku merinding banget, aku pulang aja ya?!'],
      exitVeh: ['Oke udah turun! Enak nih anginnya.'],
      exitVehHorror: ['Ih Dim, kok turun di tempat gelap kayak gini sih?!'],
    },
    kid: {
      invite: ['HOREEE!! Ayo Bang Dimas, aku mau ikut jalan-jalan!!', 'Asyik diajak Bang Dimas! Gas jalan yuk!'],
      board: ['WUIHH NAIK MOTOR!! Tunggu Bang aku ikut naik!!'],
      boardScared: ['BANG DIMAS TUNGGUIN!! AKU TAKUT, IKUT NAIK!!'],
      boarded: ['YEEEY udah naik!! Ngebut dikit dong Bang!!'],
      boardedScared: ['CEPETAN GAS BANG!! Ada hantu kayaknya di belakang!!'],
      stay: ['Oke Bang! Aku main-main di sekitar sini dulu ya!'],
      stayScared: ['Huhu Bang Dimas jangan jauh-jauh ya... aku mepet Abang aja!'],
      leave: ['Oke Bang Dimas, aku pulang dulu ya sebelum dicariin Ibu!'],
      leaveScared: ['YEEEY PULANG!! Dadaaah Bang Dimas, aku lari pulang!!'],
      idleAsk: ['Bang Dimas kok diem aja? Ada apa? Apa aku pulang dulu aja?'],
      idleAskHorror: ['Bang... aku takut di sini, pengen pulang ke Ibu aja boleh nggak?!'],
      exitVeh: ['Asyik udah nyampe! Turun nih Bang?'],
      exitVehHorror: ['Ih gelap banget Bang, kok kita turun di kuburan?!'],
    },
    kucing: {
      invite: ['Meong! 🐾 (seneng diajak jalan, ekor langsung tegak!)', 'Mrrr~ meong! (ngikutin langkah Dimas dengan santai)'],
      board: ['Meong!! (lari kecil mau lompat naik ke jok!)'],
      boardScared: ['HSSS!! MEOOONG!! (lompat buru-buru ikut naik!)'],
      boarded: ['Meong~ 🐾 (duduk manis di jok, ekor goyang-goyang menikmati angin!)'],
      boardedScared: ['Mrrr... meong! (jongkok rapat di jok sambil melotot ke belakang!)'],
      stay: ['Meong~ (duduk santai lalu jalan-jalan muter mengendus sekitar)'],
      stayScared: ['Mrrr... meong! (bulu masih agak merinding, tetap di dekat kaki Dimas!)'],
      leave: ['Meong! (melambai pakai ekor, lalu jalan santai pulang ke teras)'],
      leaveScared: ['MEONG!! (langsung ngibrit pulang dari tempat serem!)'],
      idleAsk: ['Meong? (nengok ke Dimas: kok berhenti? Mau kasih ikan atau aku pulang aja?)'],
      idleAskHorror: ['Mrrr... meoong?! (kuping turun, bulu merinding — ngajak pulang sekarang!)'],
      exitVeh: ['Meong! (lompat turun lincah dari kendaraan)'],
      exitVehHorror: ['Hsss... meong! (turun pelan, langsung waspada lihat sekitar yang gelap!)'],
    },
    kambing: {
      invite: ['Mbeeeek! (ikut jalan sambil ngunyah rumput!)'],
      board: ['Mbeek! (jalan cepet mau ikut naik kendaraan!)'],
      boardScared: ['MBEEEEK!! (kaget, langsung lari mau ikut naik!)'],
      boarded: ['Mbeek~ (nongkrong santai di jok kendaraan!)'],
      boardedScared: ['MBEEK!! (pegangan kenceng sambil gemeter!)'],
      stay: ['Mbeek~ (jalan muter-muter nyari rumput di deket Dimas)'],
      stayScared: ['M-mbeek... (tetap di deket Dimas sambil lihat kanan-kiri!)'],
      leave: ['Mbeeeek! (jalan balik ke pinggir sawah)'],
      leaveScared: ['MBEEEK!! (lari pulang ke kandang!)'],
      idleAsk: ['Mbeek? (kok berhenti? Ada rumput enak atau balik ke sawah aja?)'],
      idleAskHorror: ['M-mbeeek?! (merinding di kuburan, ngajak balik ke sawah!)'],
      exitVeh: ['Mbeek! (turun dengan santai)'],
      exitVehHorror: ['Mbeeek?! (kaget turun di tempat gelap!)'],
    },
  };

  function getCompVoice(n) {
    if (!n) return COMP_VOICE.friendly;
    if (n.cfg.who === 'kucing') return COMP_VOICE.kucing;
    if (n.cfg.who === 'kambing') return COMP_VOICE.kambing;
    return COMP_VOICE[n.cfg.trait] || COMP_VOICE.friendly;
  }

  const COMP_PLACE_LINES = {
    tpu_night: [
      'Eh Dim... ini beneran kita ke TPU Sukamaju malam-malam?! Bulu kudukku langsung berdiri semua...',
      'Kuburannya sepi banget, Dim... lampu makamnya aja kedip-kedip serem gitu!',
      'D-Dim, jangan jalan terlalu jauh dari aku ya... merinding pol di sini!',
    ],
    rumahtua_night: [
      'Rumah kosong tua itu kan yang katanya angker banget, Dim?! Jangan deket-deket banget dong...',
      'Jendelanya gelap banget, kayak ada yang ngintip dari dalam, Dim...',
    ],
    bambu_night: [
      'Kebun bambunya gelap banget, Dim... denger gesekan daunnya aja udah bikin merinding!',
      'Katanya jangan lewat kebun bambu malam-malam, Dim... kamu sengaja nakut-nakutin aku ya?!',
    ],
    tpu_day: ['Oh lewat TPU Sukamaju ya, kalau siang sih adem, coba malam pasti serem banget!'],
    rumahtua_day: ['Itu rumah Belanda tua yang kosong puluhan tahun ya? Siang aja aura-nya udah agak mistis...'],
    bambu_day: ['Rimbun banget kebun bambunya, anginnya semilir enak sih kalau siang!'],
    alun: ['Alun-Alun Sukamaju rame banget ya, pohon beringin kembarnya gede banget!', 'Enak nih jalan-jalan di Alun-Alun, nanti mampir jajan bakso yuk!'],
    warteg: ['Lewat Warteg Bahagia! Jadi pengen makan nasi rames sama kerupuk nih, Dim.'],
    pasar: ['Pasar Sukamaju selalu ramai ya, bau gorengannya kecium sampai sini!'],
    kampus: ['Wah Universitas Suka Maju! Kampus kita kelihatan megah banget dari sini.'],
    kos: ['Balik ke sekitar Kos Bu Ratmi nih, suasananya selalu bikin kangen!'],
    supermarket: ['Supermarket Hemat! Ingat nggak waktu diskon kemarin antreannya panjang banget?'],
    minimarket: ['Minimarket 24 Jam, enak nih kalau malam-malam pengen beli kopi dingin.'],
    stasiun: ['Stasiun Sukamaju! Relnya panjang banget, semoga keretanya nggak bikin kaget ya.'],
    sungai: ['Kali Sukamaju airnya deras juga ya, dari atas jembatan pemandangannya cakep!'],
    sawah: ['Sawahnya luas dan seger banget dilihat, angin desanya berasa banget, Dim!'],
    masjid: ['Masjid Agung Al-Ikhlas kelihatan teduh dan adem banget ya halamannya.'],
    gereja: ['Gereja Kasih Sukamaju arsitekturnya klasik banget ya, rapi halamannya.'],
    warnet: ['Warnet & Rental PS! Dulu sering banget nongkrong main bola sampai lupa waktu di sini.'],
    spbu: ['SPBU Sukamaju, jangan lupa cek bensin kalau lagi muter-muter jauh, Dim!'],
    menara: ['Menara BTS tinggi amat ya, pantes sinyal di daerah sini penuh terus.'],
  };

  const COMP_HORROR_AUDIO_LINES = {
    crack_branch: [
      'AAA!! Suara ranting patah barusan!! Ada yang nginjek di semak-semak, Dim!!',
      'KREK!! KAMU DENGER NGGAK BARUSAN?! Ada sesuatu di balik semak, aku deket kamu ya Dim!!',
    ],
    whispering_lady: [
      'Ssst... Dim, kamu denger nggak?! Kayak ada suara cewek bisik-bisik di belakang kita!!',
      'Hiiih... ada yang bisik-bisik lirih banget di sampingku, Dim!! Jangan tinggalin aku!!',
    ],
    crying_lady: [
      'Hiiih... itu suara perempuan nangis kan?! Jangan bilang itu... Dim, aku di deket kamu aja deh!!',
      'Dim... kok ada suara cewek nangis pelan banget dari arah gelap sana?! Merinding banget!!',
    ],
    ghost_laugh: [
      'WAAAH!! BARUSAN ADA YANG KETAWA LIRIH BANGET!! Merinding pol aku, Dim!!',
      'ITU BUKAN SUARA ORANG, DIM!! Ada yang ketawa pelan di deket sini!!',
    ],
    tpu_lamp_flicker: [
      'Lampu makamnya kedip-kedip mati sendiri!! Biasanya di film horor abis ini muncul sesuatu, Dim!!',
      'Aduh lampunya mati-nyala lagi!! Jangan bercanda deh Dim, serem beneran ini!!',
    ],
    thunder_clap: [
      'ASTAGA PETIRNYA!! Kaget banget, jantungku mau copot, Dim!!',
      'WAAH GELEDEKNYA KERAS BANGET!! Mana langitnya gelap banget lagi!!',
    ],
    owl: ['Huuuh... itu cuma suara burung hantu kan... kan, Dim?!'],
  };

  const CAT_HORROR_AUDIO_LINES = {
    crack_branch: ['HSSS!! MEOONG!! (kuping tegak denger ranting patah, bulu langsung ngembang!)'],
    whispering_lady: ['Mrrrr... hsss!! (melotot ke ruang kosong seolah melihat sesuatu di belakang Dimas!)'],
    crying_lady: ['Meooong... (telinga turun, gemetar di dekat kaki Dimas!)'],
    ghost_laugh: ['HSSSS!! MEOOONG!! (ekor mengembang gede banget, langsung waspada!)'],
    tpu_lamp_flicker: ['Meong?! (mendongak curiga ke lampu makam yang kedip-kedip!)'],
    thunder_clap: ['MEONG!! (loncat kaget denger suara petir keras!)'],
    owl: ['Mrrr... (nengok ke atas pohon denger burung hantu!)'],
  };

  let companion = null;
  let compPathTimer = 0;
  let compCommentTimer = 11;
  let compLastPlace = '';
  let compLastWeather = 0;
  let compIdleSince = 0;
  let compIdleAskUntil = 0;
  let compLastPx = 0, compLastPz = 0;
  let compDriveCommentCd = 0;
  let compAudioReactCd = 0;
  let compLampReactCd = 0;
  let compFlinchTimer = 0;
  // Camera-free idle random wander state around Dimas!
  let compWanderX = 0, compWanderZ = 0;
  let compWanderActive = false;
  let compWanderWait = 1.8;
  const pickRand = arr => arr[Math.floor(Math.random() * arr.length)];

  function pickWanderSpot(px, pz, minR, maxR, camPos = null) {
    // Prefer spots NOT directly between player & camera (so tiny cats stay visible instead of under camera!)
    const camDx = camPos ? (camPos.x - px) : 0;
    const camDz = camPos ? (camPos.z - pz) : 1;
    const camAng = Math.atan2(camDz, camDx);
    for (let tries = 0; tries < 10; tries++) {
      const ang = Math.random() * Math.PI * 2;
      // Avoid 40-deg cone right behind player's heels toward camera
      let diff = Math.abs(Math.atan2(Math.sin(ang - camAng), Math.cos(ang - camAng)));
      if (diff < 0.65 && tries < 6) continue;
      const r = minR + Math.random() * (maxR - minR);
      const wx = px + Math.cos(ang) * r;
      const wz = pz + Math.sin(ang) * r;
      if (!isNpcBlocked(wx, wz, 0.52) && lineWalkable(px, pz, wx, wz)) return [wx, wz];
    }
    return null;
  }

  function inviteCompanion(npcRef) {
    if (!npcRef || npcRef === companion) return false;
    if (companion) dismissCompanion(true);
    companion = npcRef;
    companion.activeByTime = true;
    companion.aiState = 'companion';
    companion.scareLevel = 0;
    companion.path = null;
    companion.pathIdx = 0;
    companion.ridingVeh = false;
    compPathTimer = 0;
    compCommentTimer = 9 + Math.random() * 6;
    compLastPlace = '';
    compIdleSince = 0;
    compIdleAskUntil = performance.now() + 2600;
    compDriveCommentCd = 0;
    compAudioReactCd = 0;
    compLampReactCd = 0;
    compFlinchTimer = 0;
    compWanderActive = false;
    compWanderWait = 2.0;
    const v = getCompVoice(companion);
    applyReaction(companion, 'happy', pickRand(v.invite), 5.0);
    return true;
  }

  function companionStay(isHorror = false) {
    if (!companion) return;
    compIdleSince = 0;
    compIdleAskUntil = performance.now() + 18000;
    if (companion.aiState === 'wait_here') {
      companion.aiState = 'companion';
      companion.path = null;
      compWanderActive = false;
      const isCat = companion.cfg.who === 'kucing';
      applyReaction(
        companion,
        (isHorror || (companion.scareLevel || 0) > 0.35) ? 'happy2' : 'happy',
        isCat ? 'Meong!! (seneng akhirnya dipanggil ikut lagi!)' : ((isHorror || (companion.scareLevel || 0) > 0.35) ? 'AKHIRNYA!! Ayo cepat ikut kamu lagi Dim, ngeri sendirian di sini!!' : 'Oke siap Dim, ayo kita jalan lagi!'),
        4.6
      );
      return;
    }
    const v = getCompVoice(companion);
    if (isHorror || (companion.scareLevel || 0) > 0.35) {
      applyReaction(companion, 'fear', pickRand(v.stayScared), 5.2);
    } else {
      applyReaction(companion, 'smile', pickRand(v.stay), 4.5);
    }
  }

  // Command companion to STAY / WAIT at their current world spot until Dimas tells them to follow again or go home!
  function companionWaitHere(isHorror = false, dismountPos = null) {
    if (!companion) return false;
    compIdleSince = 0;
    compIdleAskUntil = performance.now() + 24000;
    compWanderActive = false;
    if (companion.aiState === 'riding' || companion.ridingVeh) {
      companion.ridingVeh = false;
      const sx = dismountPos ? dismountPos.x : companion.mesh.position.x;
      const sz = dismountPos ? dismountPos.z : companion.mesh.position.z;
      const sy = groundAt(sx, sz);
      companion.mesh.position.set(sx, sy, sz);
      companion.sh.position.set(sx, sy + 0.015, sz);
      companion.mesh.visible = true;
      companion.sh.visible = true;
    }
    companion.aiState = 'wait_here';
    companion.waitX = companion.mesh.position.x;
    companion.waitZ = companion.mesh.position.z;
    companion.waitAbandonedSpoke = false;
    companion.path = null;
    const scared = isHorror || (companion.scareLevel || 0) > 0.30;
    const isCat = companion.cfg.who === 'kucing';
    const isGoat = companion.cfg.who === 'kambing';
    if (isCat) {
      applyReaction(companion, scared ? 'fear2' : 'smile', scared ? 'MEOOONG!! (duduk kaku gemetar disuruh nunggu di tempat serem!)' : 'Meong~ (duduk manis menunggu di tempat ini!)', 5.2);
    } else if (isGoat) {
      applyReaction(companion, scared ? 'fear' : 'smile', scared ? 'M-MBEEEK!! (berdiri kaku ketakutan disuruh diem di sini!)' : 'Mbeek~ (diem santai di sini sambil ngunyah rumput!)', 5.0);
    } else if (scared) {
      applyReaction(companion, 'fear2', pickRand([
        'SERIUSAN AKU DISURUH DIEM DI KUBURAN SENDIRIAN DIM?! Jangan lama-lama ya, merinding pol ini!!',
        'W-WAAAH!! Masa aku disuruh nunggu di tempat horor gini sih, Dim?! Cepet jemput balik ya!!',
        'D-Dimas kamu tega banget nyuruh aku diem di sini!! Oke aku nggak gerak, tapi jangan tinggalin lama-lama!!',
      ]), 5.8);
    } else {
      applyReaction(companion, 'smile', pickRand([
        'Oke Dim, aku diem tunggu di sini ya! Panggil lagi kalau mau lanjut atau boleh pulang!',
        'Siap Dim! Aku tunggu di tempat ini, jangan lupa balik ya!',
      ]), 4.8);
    }
    return true;
  }

  function dismissCompanion(silent = false, dismountPos = null) {
    if (!companion) return null;
    const old = companion;
    companion = null;
    compWanderActive = false;
    if (old.aiState === 'riding' || old.ridingVeh) {
      old.ridingVeh = false;
      const sx = dismountPos ? dismountPos.x : old.mesh.position.x;
      const sz = dismountPos ? dismountPos.z : old.mesh.position.z;
      const sy = groundAt(sx, sz);
      old.mesh.position.set(sx, sy, sz);
      old.sh.position.set(sx, sy + 0.015, sz);
      old.mesh.visible = true;
      old.sh.visible = true;
    }
    const wasScared = (old.scareLevel || 0) > 0.35;
    old.scareLevel = 0;
    old.aiState = 'return';
    const homeX = old.kind === 'walker' ? (old.cfg.ax + (old.cfg.bx - old.cfg.ax) * old.u) : old.homeX;
    const homeZ = old.kind === 'walker' ? (old.cfg.az + (old.cfg.bz - old.cfg.az) * old.u) : old.homeZ;
    assignPath(old, homeX, homeZ);
    if (!silent) {
      const v = getCompVoice(old);
      if (wasScared) applyReaction(old, 'happy2', pickRand(v.leaveScared), 5.0);
      else applyReaction(old, 'smile', pickRand(v.leave), 5.0);
    }
    return old;
  }

  function onPlayerBoardVehicle(vehPos) {
    if (!companion) return;
    if (companion.aiState === 'riding' || companion.aiState === 'wait_here') return;
    companion.aiState = 'boarding';
    companion.path = null;
    compWanderActive = false;
    compIdleSince = 0;
    const scared = (companion.scareLevel || 0) > 0.35;
    const v = getCompVoice(companion);
    applyReaction(companion, scared ? 'fear2' : 'happy', pickRand(scared ? v.boardScared : v.board), 4.0);
    if (vehPos) assignPath(companion, vehPos.x, vehPos.z);
  }

  function onPlayerExitVehicle(exitPos, isHorror = false) {
    if (!companion) return;
    if (companion.aiState === 'riding' || companion.aiState === 'boarding') {
      companion.ridingVeh = false;
      companion.aiState = 'companion';
      companion.path = null;
      compWanderActive = false;
      compWanderWait = 2.0;
      const sx = exitPos ? exitPos.x + 1.25 : companion.mesh.position.x;
      const sz = exitPos ? exitPos.z + 0.75 : companion.mesh.position.z;
      const fx = isNpcBlocked(sx, sz, 0.5) ? (exitPos ? exitPos.x : sx) : sx;
      const fz = isNpcBlocked(sx, sz, 0.5) ? (exitPos ? exitPos.z : sz) : sz;
      const sy = groundAt(fx, fz);
      companion.mesh.position.set(fx, sy, fz);
      companion.sh.position.set(fx, sy + 0.015, fz);
      companion.bubble.position.set(fx, sy + 1.85 * companion.sc + 0.32, fz);
      companion.mesh.visible = true;
      companion.sh.visible = true;
      compIdleSince = 0;
      const v = getCompVoice(companion);
      if (isHorror) {
        companion.scareLevel = Math.max(companion.scareLevel || 0, 0.65);
        applyReaction(companion, 'fear', pickRand(v.exitVehHorror), 5.2);
      } else {
        applyReaction(companion, 'smile', pickRand(v.exitVeh), 3.8);
      }
    }
  }

  function notifyCompanionAudioEvent(eventType, isNightNow = true) {
    if (!companion) return false;
    // Separate cooldown for TPU lamp flicker so blinking lamps NEVER block ghost voices or branch cracks!
    if (eventType === 'tpu_lamp_flicker') {
      if (compLampReactCd > 0) return false;
      compLampReactCd = 28;
    } else if (compAudioReactCd > 0) {
      return false;
    }
    const isCat = companion.cfg.who === 'kucing';
    const isGoat = companion.cfg.who === 'kambing';
    const lines = isCat ? CAT_HORROR_AUDIO_LINES[eventType] : COMP_HORROR_AUDIO_LINES[eventType];
    if (!isGoat && (!lines || !lines.length)) return false;
    if (eventType !== 'thunder_clap' && !isNightNow) return false;
    const isMajor = (eventType === 'crack_branch' || eventType === 'ghost_laugh' || eventType === 'crying_lady' || eventType === 'whispering_lady' || eventType === 'thunder_clap');
    const boost = isMajor ? 0.45 : (eventType === 'tpu_lamp_flicker' ? 0.30 : 0.22);
    companion.scareLevel = Math.min(1.0, (companion.scareLevel || 0) + boost);
    const expr = (eventType === 'crack_branch' || eventType === 'thunder_clap' || isMajor || companion.scareLevel > 0.65) ? 'fear2' : 'fear';
    const text = isGoat ? 'MBEEEK!! (kaget denger suara aneh di kegelapan!)' : pickRand(lines);
    applyReaction(companion, expr, text, 5.4);
    if (isMajor) compFlinchTimer = 0.55;
    if (eventType !== 'tpu_lamp_flicker') compAudioReactCd = isMajor ? 1.8 : 4.5;
    compCommentTimer = Math.max(compCommentTimer, 9);
    return true;
  }

  function getCompanionShirtColor() {
    if (!companion) return '#3b82f6';
    if (companion.cfg.who === 'kucing' && companion.cfg.name.includes('Angker')) return '#485060';
    return NPC_SHIRT_COL[companion.cfg.who] || '#3b82f6';
  }

  function getCompanionWho() {
    return companion ? companion.cfg.who : 'human';
  }

  const DYNAMIC_SOCIAL_LINES = [
    'Eh, harga cabai di Pasar Sukamaju naik lagi ya hari ini?',
    'Sore-sore gini Alun-Alun adem banget buat nongkrong!',
    'Udah lihat Gereja baru di Jl. Kampus belum? Megah banget!',
    'Tadi KRL lewat kenceng banget, palang pintu sampe bunyi terus!',
    'Yuk nanti mampir makan di Warteg Bahagia, sambelnya juara!',
    'Syukur sekarang perempatan ada lampu merah, udah nggak macet lagi!',
    'Katanya Terminal Bus sekarang puterannya makin luas ya!',
    'Hati-hati ya, langitnya kayaknya bentar lagi mau mendung nih.',
  ];
  const DYNAMIC_RAIN_LINES = [
    'Waduh hujan deres!! Buruan cari tempat neduh dulu!',
    'Aduh lupa bawa payung! Bisa basah kuyup nih!',
    'Hujannya turun tiba-tiba banget, lari dulu ah!',
    'Brrr... dingin banget kehujanan di Sukamaju!',
  ];
  const DYNAMIC_DODGE_LINES = [
    'Woi pelan-pelan Mas!! Hampir keserempet nih!',
    'Awas!! Minggir dulu deh daripada ketabrak!',
    'Waduh ngebut amat sih Dimas, remnya masih pakem kan?!',
    'Eh minggir-minggir!! Ada pembalap Sukamaju lewat!',
  ];
  let socialScanTimer = 2.0;

  function update(dt, t, playerPos, cameraPos, isNight, hideBubbles = false, hour = 10.5, playerState = {}) {
    schedTimer -= dt;
    if (schedTimer <= 0 || Math.abs(hour - lastHourCheck) > 0.12) {
      schedTimer = 1.0;
      lastHourCheck = hour;
      refreshScheduleAndDialogues(hour);
    }

    let closestNpc = null, closestDist = 7.4;
    let priorityReactNpc = null, priorityReactDist = 24.0;
    let idleCheckIn = null;
    let companionBoardedNow = false;
    const CULL_DIST = 82;
    const onFoot = !playerState.driving;
    const horrorProx = playerState.horrorProx || 0;
    const nearPlaceId = playerState.nearPlaceId || '';
    const weatherMode = playerState.weatherMode || 0;
    const dialogOpen = !!playerState.dialogOpen;

    // Companion timers: idle detection (> 3.2s stationary!), surroundings commentary, scare level!
    if (companion) {
      if (compDriveCommentCd > 0) compDriveCommentCd -= dt;
      if (compAudioReactCd > 0) compAudioReactCd -= dt;
      if (compLampReactCd > 0) compLampReactCd -= dt;
      if (compFlinchTimer > 0) compFlinchTimer = Math.max(0, compFlinchTimer - dt);

      // Update companion scareLevel based on night horror zone proximity (never flees — clings closer!)
      if (isNight && horrorProx > 0.16) {
        companion.scareLevel = Math.min(1.0, Math.max(companion.scareLevel || 0, horrorProx * 0.72) + dt * 0.045);
      } else {
        companion.scareLevel = Math.max(0, (companion.scareLevel || 0) - dt * 0.10);
      }

      // Track real wall-clock player idle duration (> 3.1s stationary -> companion checks in! Skipped when wait_here!)
      const nowMs = performance.now();
      const pMoved = Math.hypot(playerPos.x - compLastPx, playerPos.z - compLastPz);
      compLastPx = playerPos.x; compLastPz = playerPos.z;
      const vehSpd = playerState.vehSpd || 0;
      const isStationary = pMoved < 0.045 && Math.abs(vehSpd) < 0.45 && companion.aiState !== 'boarding' && companion.aiState !== 'wait_here';
      if (isStationary && !dialogOpen) {
        if (!compIdleSince) compIdleSince = nowMs;
        if (nowMs - compIdleSince >= 3100 && nowMs >= compIdleAskUntil) {
          const isHorrorNow = isNight && (horrorProx > 0.16 || (companion.scareLevel || 0) > 0.32);
          const v = getCompVoice(companion);
          const q = pickRand(isHorrorNow ? v.idleAskHorror : v.idleAsk);
          idleCheckIn = {
            name: companion.cfg.name,
            isHorror: isHorrorNow,
            scareLevel: companion.scareLevel || 0,
            question: q,
          };
          applyReaction(companion, isHorrorNow ? 'fear' : 'suspicious', q, 5.5);
          compIdleSince = 0;
          compIdleAskUntil = nowMs + 18000;
        }
      } else {
        compIdleSince = 0;
      }

      // Real-time driving reactions (speeding / drifting!)
      if (companion.aiState === 'riding' && compDriveCommentCd <= 0) {
        const isCat = companion.cfg.who === 'kucing';
        if (playerState.vehDrifting) {
          applyReaction(companion, 'shocked', isCat ? 'MEOOONG!! (cakar nancap erat di jok pas nge-drift!)' : 'ANJIR NGE-DRIFT!! Pegangan erat-erat nih aku, Dim!!', 4.4);
          compDriveCommentCd = 14;
          compCommentTimer = Math.max(compCommentTimer, 10);
        } else if (Math.abs(vehSpd) > 13.5) {
          applyReaction(companion, 'surprised2', isCat ? 'Meooong!! (kuping terbang kena angin kenceng!)' : 'WOOY PELAN-PELAN DIM!! Ngebut amat mau terbang apa?!', 4.4);
          compDriveCommentCd = 16;
          compCommentTimer = Math.max(compCommentTimer, 10);
        }
      }

      // Real-time surroundings commentary (natural non-spammy cadence: every 16-25s!)
      compCommentTimer -= dt;
      if (compCommentTimer <= 0 && !dialogOpen && companion.reactTimer <= 0.2) {
        let spoke = false;
        const isCat = companion.cfg.who === 'kucing';
        const isGoat = companion.cfg.who === 'kambing';
        if (isCat) {
          const catLine = (isNight && horrorProx > 0.20)
            ? pickRand(['Mrrr... (bulu berdiri, ngeliatin bayangan di pojok gelap!)', 'Meong... (tetap nempel di dekat kaki Dimas!)'])
            : (weatherMode === 2 ? 'Meooong! (nggak suka bulu kena hujan deras!)' : pickRand(['Meong~ (mengendus bau gorengan sekitar)', 'Mrrr~ (jalan santai menikmati angin kota)', 'Meong! (ngeliatin burung di atas!)']));
          applyReaction(companion, (isNight && horrorProx > 0.20) ? 'fear' : 'smile', catLine, 4.6);
          spoke = true;
        } else if (isGoat) {
          applyReaction(companion, (isNight && horrorProx > 0.20) ? 'fear' : 'smile', (isNight && horrorProx > 0.20) ? 'M-mbeek... (kaki gemeter di tempat gelap!)' : 'Mbeeeek~ (asik jalan-jalan lihat rumput kota!)', 4.4);
          spoke = true;
        } else if (weatherMode !== compLastWeather && weatherMode > 0) {
          compLastWeather = weatherMode;
          const wLine = weatherMode === 2
            ? 'Waduh hujan deras banget, Dim! Langitnya gelap mendung lagi, hati-hati!'
            : 'Eh mulai gerimis nih, Dim! Adem sih tapi awas licin ya.';
          applyReaction(companion, weatherMode === 2 ? 'surprised' : 'smile', wLine, 5.2);
          spoke = true;
        } else if (nearPlaceId && nearPlaceId !== compLastPlace) {
          const key = (nearPlaceId === 'tpu' || nearPlaceId === 'rumahtua' || nearPlaceId === 'bambu')
            ? `${nearPlaceId}_${isNight ? 'night' : 'day'}`
            : nearPlaceId;
          const pool = COMP_PLACE_LINES[key];
          if (pool && pool.length) {
            compLastPlace = nearPlaceId;
            const scaryPlace = isNight && (nearPlaceId === 'tpu' || nearPlaceId === 'rumahtua' || nearPlaceId === 'bambu');
            applyReaction(companion, scaryPlace ? 'fear' : 'smile', pickRand(pool), 5.6);
            spoke = true;
          }
        } else if (isNight && horrorProx > 0.22) {
          applyReaction(companion, 'fear', pickRand([
            'Kok suasananya makin mencekam sih, Dim... kita beneran nggak pulang aja?',
            'Dim, jangan jauh-jauh dari aku ya... merinding banget rasanya!',
            'Kamu sengaja bawa aku ke tempat angker buat nakut-nakutin aku kan, Dim?!',
          ]), 5.2);
          spoke = true;
        } else if (hour >= 16.5 && hour <= 18.1) {
          applyReaction(companion, 'happy', 'Langit sorenya cakep banget ya, Dim, warna jingga gitu!', 4.8);
          spoke = true;
        }
        compCommentTimer = spoke ? (16 + Math.random() * 10) : 5.0;
      }
    }

    // Periodic lightweight NPC-to-NPC Socializing scanner (pairs passing within 2..4.2m stop & chat!)
    socialScanTimer -= dt;
    if (socialScanTimer <= 0 && weatherMode < 2) {
      socialScanTimer = 2.4;
      for (let i = 0; i < npcs.length; i++) {
        const a = npcs[i];
        if (a === companion || !a.mesh.visible || a.aiState !== 'normal' || a.cfg.trait === 'animal') continue;
        if ((a.socialTimer || 0) > 0 || (a.socialCd || 0) > 0 || a.reactTimer > 0) continue;
        for (let j = i + 1; j < npcs.length; j++) {
          const b = npcs[j];
          if (b === companion || !b.mesh.visible || b.aiState !== 'normal' || b.cfg.trait === 'animal') continue;
          if ((b.socialTimer || 0) > 0 || (b.socialCd || 0) > 0 || b.reactTimer > 0) continue;
          const distAB = Math.hypot(a.mesh.position.x - b.mesh.position.x, a.mesh.position.z - b.mesh.position.z);
          if (distAB >= 1.4 && distAB <= 4.3 && Math.random() < 0.45) {
            const line = pickRand(DYNAMIC_SOCIAL_LINES);
            a.socialTimer = 5.2; b.socialTimer = 5.2;
            a.socialCd = 26 + Math.random() * 14; b.socialCd = 26 + Math.random() * 14;
            a.roamActive = false; b.roamActive = false;
            applyReaction(a, Math.random() < 0.5 ? 'happy' : 'smile2', line, 5.0);
            applyReaction(b, 'happy2', pickRand(['Iya bener banget tuh!', 'Wah masa sih? Baru tau aku!', 'Setuju banget, mantap!', 'Haha iya, keren banget sekarang!']), 4.8);
            break;
          }
        }
      }
    }

    for (const n of npcs) {
      const isComp = (n === companion);
      let x = n.mesh.position.x, z = n.mesh.position.z;
      const dPlayer = Math.hypot(playerPos.x - x, playerPos.z - z);

      // Special handling for companion riding aboard Dimas's vehicle! (Uses sleek HUD subtitle — never blocks road!)
      if (isComp && n.aiState === 'riding') {
        n.mesh.visible = false;
        n.sh.visible = false;
        n.bubble.visible = false;
        n.mesh.position.set(playerPos.x, playerPos.y, playerPos.z);
        if (n.reactTimer > 0) {
          n.reactTimer -= dt;
          if (n.reactTimer <= 0) clearReaction(n);
        }
        continue;
      }

      const visibleNow = (isComp || n.activeByTime) && (isComp || dPlayer < CULL_DIST);

      n.mesh.visible = visibleNow;
      n.sh.visible = visibleNow;
      if (!visibleNow) { n.bubble.visible = false; continue; }

      if (n.jumpResetTimer > 0) n.jumpResetTimer -= dt;
      if (n.bumpCooldown > 0) n.bumpCooldown -= dt;
      if (n.fleeCd > 0) n.fleeCd -= dt;
      if (n.greetedRecently > 0) {
        n.greetedRecently -= dt;
        if (onFoot && n.aiState === 'normal' && dPlayer > 6.5 && dPlayer < 10.5 && n.reactTimer <= 2.6) {
          n.greetedRecently = 0;
          const rx = pickReaction(n, 'walk_away', 0);
          if (rx) applyReaction(n, rx.expr, rx.line, 4.2);
        }
      }
      if (n.reactTimer > 0 && n.aiState !== 'flee' && n.aiState !== 'peek') {
        n.reactTimer -= dt;
        if (n.reactTimer <= 0) clearReaction(n);
      }

      // ---- AI STATE MACHINE (WAIT_HERE / COMPANION / BOARDING / FLEE / PEEK / RETURN / COMMUTE) ----
      if (isComp && n.aiState === 'wait_here') {
        // Companion stays rooted right at (waitX, waitZ) until Dimas tells them to follow again or go home!
        const wx = n.waitX !== undefined ? n.waitX : x;
        const wz = n.waitZ !== undefined ? n.waitZ : z;
        const scared = (n.scareLevel || 0) > 0.25 || (isNight && horrorProx > 0.16);
        // If Dimas walks/drives away leaving them alone in a horror zone -> hilarious panicked shout!
        if (scared && dPlayer > 9.5 && !n.waitAbandonedSpoke) {
          n.waitAbandonedSpoke = true;
          const isCat = n.cfg.who === 'kucing';
          applyReaction(
            n,
            'fear2',
            isCat ? 'MEOOOOONG!! (panik ditinggal sendirian di tempat gelap!)' : 'WOOOY DIMAS!! KAMU BENERAN NINGGALIN AKU SENDIRIAN DI SINI?! BALIK WOOOY!!',
            5.8
          );
        }
        const shiver = scared ? Math.sin(t * 32) * 0.032 : 0;
        const flinchHop = compFlinchTimer > 0 ? Math.sin((compFlinchTimer / 0.55) * Math.PI) * 0.24 : 0;
        const gy = groundAt(wx, wz);
        n.mesh.position.set(wx + shiver, gy + Math.sin(t * 2.4 + n.phase) * 0.01 + flinchHop, wz);
        n.sh.position.set(wx, gy + 0.015, wz);
        n.bubble.position.set(wx, gy + 1.85 * n.sc + 0.32, wz);
        const exprWait = n.reactTimer > 0 && n.reactExpr ? n.reactExpr : (scared ? 'fear' : 'idle');
        setExpr(n, exprWait, 0);
      } else if (isComp && n.aiState === 'boarding') {
        const vx = playerPos.x, vz = playerPos.z;
        const dv = Math.hypot(vx - x, vz - z);
        if (dv < 2.25 || Math.abs(playerState.vehSpd || 0) > 4.2 || dv > 34) {
          // Hop onto the vehicle passenger seat!
          n.aiState = 'riding';
          n.ridingVeh = true;
          n.path = null;
          companionBoardedNow = true;
          const scared = (n.scareLevel || 0) > 0.35;
          const v = getCompVoice(n);
          applyReaction(n, scared ? 'fear' : 'happy', pickRand(scared ? v.boardedScared : v.boarded), 3.8);
          n.mesh.visible = false;
          n.sh.visible = false;
        } else {
          compPathTimer -= dt;
          if (compPathTimer <= 0 || !n.path) {
            compPathTimer = 0.65;
            if (lineWalkable(x, z, vx, vz)) { n.path = [[vx, vz]]; n.pathIdx = 0; }
            else assignPath(n, vx, vz);
          }
          followPath(n, 5.8, dt, t, (n.scareLevel || 0) > 0.35 ? 'fear2' : 'happy');
        }
      } else if (isComp && n.aiState === 'companion') {
        // CAMERA-FREE NATURAL COMPANION AI:
        // - NEVER depends on playerPos.yaw (swinging camera NEVER drags/orbits the companion!)
        // - Follows behind Dimas's real world movement when Dimas walks/runs (slightly offset off-center so small cats stay clearly visible!)
        // - Wanders casually around Dimas when idle (normal: 1.6-3.7m; scared: stays close 1.05-1.95m with gentle nervous steps!)
        const scared = (n.scareLevel || 0) > 0.25;
        const maxLeash = scared ? 1.95 : 3.9;
        const followStop = scared ? 1.25 : 2.15;
        const playerMoving = !!playerState.walking;

        if (dPlayer > 44) {
          // Smooth catch-up after fast-travel teleport (spawn visibly beside Dimas, NOT behind camera!)
          const spot = pickWanderSpot(playerPos.x, playerPos.z, scared ? 1.15 : 1.7, scared ? 1.6 : 2.4, cameraPos);
          const tx = spot ? spot[0] : playerPos.x + 1.5;
          const tz = spot ? spot[1] : playerPos.z;
          const ty = groundAt(tx, tz);
          n.mesh.position.set(tx, ty, tz);
          n.sh.position.set(tx, ty + 0.015, tz);
          n.bubble.position.set(tx, ty + 1.85 * n.sc + 0.32, tz);
          n.path = null;
          compWanderActive = false;
        } else if (dPlayer > maxLeash || (playerMoving && dPlayer > followStop + 0.55)) {
          // Follow Dimas naturally in pure WORLD SPACE along the vector from Dimas -> Companion!
          compWanderActive = false;
          const vx = (x - playerPos.x) / (dPlayer || 1);
          const vz = (z - playerPos.z) / (dPlayer || 1);
          // Slight lateral nudge for small animals so they stay beside Dimas instead of hidden under bottom of screen
          const lat = n.sc < 0.8 ? 0.55 : 0.22;
          const gx = playerPos.x + vx * followStop - vz * lat;
          const gz = playerPos.z + vz * followStop + vx * lat;
          const moveSpd = dPlayer > 6.5 ? 8.2 : (playerState.sprinting ? 9.6 : (scared ? 5.0 : 4.35));
          const exprMove = n.reactTimer > 0 && n.reactExpr ? n.reactExpr : (scared ? 'fear' : 'smile');
          if (lineWalkable(x, z, gx, gz)) {
            n.path = null;
            stepToward(n, gx, gz, moveSpd, dt, t, exprMove);
          } else {
            compPathTimer -= dt;
            if (compPathTimer <= 0 || !n.path) {
              compPathTimer = 0.7;
              assignPath(n, gx, gz);
            }
            followPath(n, moveSpd, dt, t, exprMove);
          }
        } else if (!playerMoving) {
          // Player is idle -> companion stays in place OR casually wanders random spots nearby (never orbits with camera!)
          if (compWanderActive) {
            const dw = Math.hypot(compWanderX - x, compWanderZ - z);
            if (dw < 0.38 || Math.hypot(compWanderX - playerPos.x, compWanderZ - playerPos.z) > maxLeash + 0.6) {
              compWanderActive = false;
              compWanderWait = scared ? (3.2 + Math.random() * 2.8) : (2.2 + Math.random() * 3.0);
            } else {
              const wSpd = scared ? 1.55 : 1.75;
              const exprW = n.reactTimer > 0 && n.reactExpr ? n.reactExpr : (scared ? 'fear' : 'smile');
              const res = stepToward(n, compWanderX, compWanderZ, wSpd, dt, t, exprW);
              if (res.moved < 0.002) { compWanderActive = false; compWanderWait = 2.0; }
            }
          } else {
            compWanderWait -= dt;
            if (compWanderWait <= 0) {
              const spot = pickWanderSpot(playerPos.x, playerPos.z, scared ? 1.05 : 1.55, scared ? 1.85 : 3.65, cameraPos);
              if (spot) {
                compWanderX = spot[0]; compWanderZ = spot[1];
                compWanderActive = true;
              } else {
                compWanderWait = 2.5;
              }
            }
            const shiver = scared ? Math.sin(t * 28) * 0.022 : 0;
            const flinchHop = compFlinchTimer > 0 ? Math.sin((compFlinchTimer / 0.55) * Math.PI) * 0.22 : 0;
            const gy = groundAt(x, z);
            n.mesh.position.set(x + shiver, gy + Math.sin(t * 2.6 + n.phase) * 0.01 + flinchHop, z);
            n.bubble.position.set(x, gy + 1.85 * n.sc + 0.32, z);
            const exprIdle = n.reactTimer > 0 && n.reactExpr ? n.reactExpr : (scared ? 'fear' : 'smile');
            setExpr(n, exprIdle, 0);
          }
        } else {
          // Within comfortable follow range while Dimas walks slowly -> stay smoothly in place!
          const gy = groundAt(x, z);
          n.mesh.position.set(x, gy + Math.sin(t * 2.6 + n.phase) * 0.01, z);
          n.bubble.position.set(x, gy + 1.85 * n.sc + 0.32, z);
          const exprIdle = n.reactTimer > 0 && n.reactExpr ? n.reactExpr : (scared ? 'fear' : 'smile');
          setExpr(n, exprIdle, 0);
        }
      } else if (n.aiState === 'flee') {
        n.stateTimer -= dt;
        const arrived = followPath(n, 5.2, dt, t, 'fear2', playerPos);
        if (arrived || n.stateTimer <= 0) {
          if (dPlayer < 6.0 && n.fleeCd <= 0) {
            // Dimas is still right next to them -> pick a DIFFERENT farther wall cover and keep running!
            startFlee(n, playerPos.x, playerPos.z, 'WAAAH JANGAN NGEJAR TERUS!! KABUR LAGI!!');
          } else {
            n.aiState = 'peek';
            n.stateTimer = 8.5;
            n.fleeCd = 1.1; // smooth grace window so they never jitter on arrival!
            n.peekingOut = true;
            n.peekToggleTimer = 2.4;
            const peekLine = PEEK_LINES[n.cfg.trait] || PEEK_LINES.default;
            applyReaction(n, 'fear', peekLine, 9.0);
          }
        }
      } else if (n.aiState === 'peek') {
        // If Dimas chases them to their hiding spot (after grace cooldown), immediately A*-flee to ANOTHER building!
        if (dPlayer < 5.2 && n.fleeCd <= 0) {
          startFlee(n, playerPos.x, playerPos.z, 'WAAAH KETAHUAN!! KABUR KE TEMBOK LAIN!!');
        } else {
          // Smoothly walk (NEVER teleport-snap!) between tucked wall cover & corner edge to peek out nervously!
          n.peekToggleTimer -= dt;
          if (n.peekToggleTimer <= 0) {
            n.peekingOut = !n.peekingOut;
            n.peekToggleTimer = n.peekingOut ? 2.6 : 1.7;
          }
          const tx = n.peekingOut ? n.peekX : n.hideX;
          const tz = n.peekingOut ? n.peekZ : n.hideZ;
          const exprNow = dPlayer < 11 ? 'fear' : 'suspicious';
          const res = stepToward(n, tx, tz, 1.5, dt, t, exprNow);
          if (res.arrived) setExpr(n, exprNow, 0);

          n.stateTimer -= dt;
          if (n.stateTimer <= 0) {
            n.aiState = 'return';
            const homeX = n.kind === 'walker' ? (n.cfg.ax + (n.cfg.bx - n.cfg.ax) * n.u) : n.homeX;
            const homeZ = n.kind === 'walker' ? (n.cfg.az + (n.cfg.bz - n.cfg.az) * n.u) : n.homeZ;
            // Full A* path back around every building, fence & obstacle all the way to original post!
            assignPath(n, homeX, homeZ);
            const retLine = RETURN_LINES[n.cfg.trait] || RETURN_LINES.default;
            applyReaction(n, 'suspicious', retLine, 5.0);
          }
        }
      } else if (n.aiState === 'return') {
        const homeX = n.kind === 'walker' ? (n.cfg.ax + (n.cfg.bx - n.cfg.ax) * n.u) : n.homeX;
        const homeZ = n.kind === 'walker' ? (n.cfg.az + (n.cfg.bz - n.cfg.az) * n.u) : n.homeZ;
        const arrived = followPath(n, 2.35, dt, t, 'tired');
        if (arrived) {
          n.aiState = 'normal';
          n.lastHideCol = null;
          n.path = null;
          n.baseY = groundAt(homeX, homeZ);
          n.mesh.position.set(homeX, n.baseY, homeZ);
          n.sh.position.set(homeX, n.baseY + 0.015, homeZ);
          n.bubble.position.set(homeX, n.baseY + 1.85 * n.sc + 0.32, homeZ);
          clearReaction(n);
        }
      } else if (n.aiState === 'commute_home' && n.cfg.commute) {
        if (!n.path) assignPath(n, n.cfg.commute.homeX, n.cfg.commute.homeZ);
        const arrived = followPath(n, 1.55, dt, t, 'tired');
        if (arrived) setExpr(n, 'tired', 0);
      } else if (n.aiState === 'commute_work' && n.cfg.commute) {
        if (!n.path) assignPath(n, n.homeX, n.homeZ);
        const arrived = followPath(n, 1.65, dt, t, 'smile');
        if (arrived) {
          n.aiState = 'normal';
          n.path = null;
          n.baseY = groundAt(n.homeX, n.homeZ);
          clearReaction(n);
        }
      } else {
        // ---- DYNAMIC LIVING-TOWN NORMAL STATE (Autonomous Roaming, Socializing, Rain Shelter & Vehicle Dodge!) ----
        if ((n.socialTimer || 0) > 0) n.socialTimer -= dt;
        if ((n.socialCd || 0) > 0) n.socialCd -= dt;
        if ((n.dodgeTimer || 0) > 0) n.dodgeTimer -= dt;
        if ((n.dodgeCd || 0) > 0) n.dodgeCd -= dt;
        if ((n.rainCd || 0) > 0) n.rainCd -= dt;
        if ((n.autoGreetCd || 0) > 0) n.autoGreetCd -= dt;

        // 1) Dynamic Vehicle Dodge: if Dimas drives fast nearby, NPC swiftly sidesteps out of harm's way!
        const fastVehNear = playerState.driving && Math.abs(playerState.vehSpd || 0) > 3.2 && dPlayer < 6.2;
        if (fastVehNear && (n.dodgeCd || 0) <= 0 && (n.dodgeTimer || 0) <= 0) {
          const awayX = (x - playerPos.x) / (dPlayer || 1);
          const awayZ = (z - playerPos.z) / (dPlayer || 1);
          const sideSign = ((n.phase * 10) % 2 > 1) ? 1 : -1;
          const dxTarget = x + (awayX * 1.4 - awayZ * 1.6 * sideSign);
          const dzTarget = z + (awayZ * 1.4 + awayX * 1.6 * sideSign);
          if (!isNpcBlocked(dxTarget, dzTarget, 0.55)) {
            n.dodgeX = dxTarget; n.dodgeZ = dzTarget;
            n.dodgeTimer = 1.35;
            n.dodgeCd = 9.0;
            n.roamActive = false;
            n.socialTimer = 0;
            if (n.cfg.trait !== 'animal') {
              applyReaction(n, Math.random() < 0.5 ? 'surprised' : 'angry', pickRand(DYNAMIC_DODGE_LINES), 3.6);
            } else {
              applyReaction(n, 'fear', n.cfg.who === 'kucing' ? 'MEONG!! (lompat minggir!)' : 'MBEEK!! (lari minggir!)', 3.2);
            }
          }
        }

        if (onFoot) {
          if (playerState.sprinting && dPlayer < 1.38 && n.bumpCooldown <= 0) {
            n.bumpCooldown = 4.5;
            const rx = pickReaction(n, 'bump', 0);
            if (rx) applyReaction(n, rx.expr, rx.line, 4.4);
          } else if (dPlayer < 1.25 && !playerState.walking) {
            n.crowdTimer += dt;
            if (n.crowdTimer > 2.0) {
              n.crowdTimer = -3.5;
              const rx = pickReaction(n, 'crowding', 0);
              if (rx) applyReaction(n, rx.expr, rx.line, 4.8);
            }
          } else {
            n.crowdTimer = Math.max(0, n.crowdTimer - dt * 1.5);
            // Spontaneous warm micro-smile/nod when Dimas walks calmly past nearby friendly residents
            if (dPlayer < 3.6 && dPlayer > 1.6 && (n.autoGreetCd || 0) <= 0 && n.reactTimer <= 0 && (n.cfg.trait === 'friendly' || n.cfg.trait === 'elder' || n.cfg.trait === 'merchant')) {
              n.autoGreetCd = 34 + Math.random() * 16;
              setExpr(n, 'smile2', 0);
            }
          }
        } else {
          n.crowdTimer = 0;
        }

        const reacting = n.reactTimer > 0 && n.reactExpr;
        const heavyRain = weatherMode === 2;

        // Execute active dodge sidestep first!
        if ((n.dodgeTimer || 0) > 0) {
          const res = stepToward(n, n.dodgeX, n.dodgeZ, 3.8, dt, t, n.reactExpr || 'surprised');
          if (res.arrived || res.moved < 0.002) n.dodgeTimer = 0;
        } else if ((n.socialTimer || 0) > 0) {
          // Animated socializing chat pause (happy expressive bobbing!)
          const gy = groundAt(x, z);
          const chatBob = Math.abs(Math.sin(t * 5.2 + n.phase)) * 0.025;
          n.mesh.position.set(x, gy + chatBob, z);
          n.sh.position.set(x, gy + 0.015, z);
          n.bubble.position.set(x, gy + 1.85 * n.sc + 0.32 + chatBob, z);
          setExpr(n, reacting ? n.reactExpr : 'happy', 0);
        } else if (n.kind === 'walker') {
          // Dynamic Walker AI: natural pauses at endpoints, time-of-day speed, & fast jogging in heavy rain!
          if ((n.walkPause || 0) > 0 && !heavyRain) {
            n.walkPause -= dt;
            const gy = groundAt(x, z);
            n.mesh.position.set(x, gy + Math.sin(t * 2.5 + n.phase) * 0.01, z);
            setExpr(n, reacting ? n.reactExpr : getIdleExpression(n, lastPhase, dPlayer), 0);
          } else if (dPlayer > 2.5 && (!reacting || heavyRain)) {
            const paceMult = heavyRain ? 1.62 : (lastPhase === 'rush' ? 1.22 : (lastPhase === 'sore' ? 0.92 : 1.0));
            n.u += (n.cfg.speed * paceMult * dt / n.pathLen) * n.dir;
            if (n.u >= 1) { n.u = 1; n.dir = -1; n.walkPause = heavyRain ? 0 : (1.5 + Math.random() * 2.5); }
            else if (n.u <= 0) { n.u = 0; n.dir = 1; n.walkPause = heavyRain ? 0 : (1.5 + Math.random() * 2.5); }
            x = n.cfg.ax + (n.cfg.bx - n.cfg.ax) * n.u;
            z = n.cfg.az + (n.cfg.bz - n.cfg.az) * n.u;
            const gy = groundAt(x, z);
            const bobFreq = heavyRain ? 11.5 : 7.5;
            const bob = Math.abs(Math.sin(t * bobFreq + n.phase)) * (heavyRain ? 0.075 : 0.05);
            n.mesh.position.set(x, gy + bob, z);
            n.sh.position.set(x, gy + 0.015, z);
            n.bubble.position.set(x, gy + 1.85 * n.sc + 0.32 + bob, z);
            const stride = Math.sin(t * bobFreq + n.phase) >= 0 ? 1 : 2;
            if (heavyRain && (n.rainCd || 0) <= 0 && dPlayer < 16 && n.reactTimer <= 0) {
              n.rainCd = 28 + Math.random() * 18;
              applyReaction(n, 'surprised', pickRand(DYNAMIC_RAIN_LINES), 3.8);
            }
            setExpr(n, reacting ? n.reactExpr : (heavyRain ? 'surprised' : getIdleExpression(n, lastPhase, dPlayer)), stride);
          } else {
            const expr = reacting ? n.reactExpr : getIdleExpression(n, lastPhase, dPlayer);
            setExpr(n, expr, 0);
          }
        } else {
          // Dynamic Resident AI: autonomous local neighborhood roaming, rain shelter return, & expressive idle!
          const roamR = n.cfg.trait === 'animal' ? 4.8 : (n.cfg.trait === 'couple' ? 5.2 : 3.6);
          if (heavyRain) {
            // In heavy rain, hurry back under home porch/shelter!
            const distHome = Math.hypot(x - n.homeX, z - n.homeZ);
            if (distHome > 0.65) {
              n.roamActive = false;
              stepToward(n, n.homeX, n.homeZ, 2.5, dt, t, reacting ? n.reactExpr : 'surprised');
            } else {
              const gy = groundAt(x, z);
              n.mesh.position.set(x, gy + Math.sin(t * 2.8 + n.phase) * 0.01, z);
              setExpr(n, reacting ? n.reactExpr : 'surprised', 0);
            }
            if ((n.rainCd || 0) <= 0 && dPlayer < 14 && n.reactTimer <= 0 && n.cfg.trait !== 'animal') {
              n.rainCd = 32 + Math.random() * 20;
              applyReaction(n, 'surprised', pickRand(DYNAMIC_RAIN_LINES), 4.0);
            }
          } else if (n.roamActive && dPlayer > 2.4 && !reacting) {
            const spd = n.cfg.trait === 'animal' ? 1.45 : 1.38;
            const res = stepToward(n, n.roamX, n.roamZ, spd, dt, t, getIdleExpression(n, lastPhase, dPlayer));
            if (res.arrived || res.moved < 0.002) {
              n.roamActive = false;
              n.roamWait = 3.8 + Math.random() * 5.2;
              n.baseY = groundAt(n.mesh.position.x, n.mesh.position.z);
            }
          } else {
            if (n.roamWait === undefined) n.roamWait = 2.0 + Math.random() * 6.0;
            if (!reacting && dPlayer > 2.8) {
              n.roamWait -= dt;
              if (n.roamWait <= 0) {
                const spot = pickWanderSpot(n.homeX, n.homeZ, 1.1, roamR);
                if (spot && lineWalkable(x, z, spot[0], spot[1])) {
                  n.roamX = spot[0]; n.roamZ = spot[1];
                  n.roamActive = true;
                } else {
                  n.roamWait = 3.5 + Math.random() * 3.0;
                }
              }
            }
            const reactHop = reacting && (n.reactExpr === 'angry2' || n.reactExpr === 'happy' || n.reactExpr === 'fear2')
              ? Math.abs(Math.sin(t * 14 + n.phase)) * 0.055 : 0;
            const gy = groundAt(x, z);
            const baseY = gy + Math.sin(t * 2.6 + n.phase) * 0.010 + reactHop;
            n.mesh.position.y = baseY;
            n.sh.position.set(x, gy + 0.015, z);
            n.bubble.position.set(x, baseY + 1.85 * n.sc + 0.32, z);
            const expr = reacting ? n.reactExpr : getIdleExpression(n, lastPhase, dPlayer);
            setExpr(n, expr, 0);
          }
        }
      }

      n.mesh.lookAt(cameraPos.x, n.mesh.position.y, cameraPos.z);

      const isUrgent = isComp || (n.aiState === 'flee' || n.aiState === 'peek' || n.aiState === 'return') || (n.reactTimer > 0 && dPlayer < 12.0);
      if (isUrgent && dPlayer < priorityReactDist) {
        priorityReactDist = dPlayer;
        priorityReactNpc = n;
      }
      if (dPlayer < closestDist) { closestDist = dPlayer; closestNpc = n; }
      n.bubble.visible = false;
    }

    // Route active companion speech & close NPC speech to sleek non-obstructing top-center HUD subtitle bar
    // (NEVER covers the road or center screen with giant 3D sprites!)
    let activeSubtitle = null;
    if (companion && companion.reactTimer > 0 && companion.reactLine && !hideBubbles) {
      const m = MOOD_META[companion.reactExpr] || MOOD_META.idle;
      activeSubtitle = {
        name: companion.cfg.name,
        emoji: m.emoji || '',
        text: companion.reactLine,
        scared: (companion.scareLevel || 0) > 0.35 || companion.reactExpr === 'fear' || companion.reactExpr === 'fear2',
      };
    }

    const showBubbleNpc = priorityReactNpc || closestNpc;
    if (showBubbleNpc && !hideBubbles) {
      if (showBubbleNpc === companion) {
        // Companion uses the sleek HUD subtitle bar instead of a blocking 3D billboard!
        showBubbleNpc.bubble.visible = false;
      } else {
        const dCam = Math.hypot(showBubbleNpc.mesh.position.x - cameraPos.x, showBubbleNpc.mesh.position.z - cameraPos.z);
        if (dCam < 3.6 && !activeSubtitle) {
          // Very close NPC -> show cleanly in HUD subtitle bar so it doesn't cover the camera!
          const exprK = showBubbleNpc.reactTimer > 0 ? showBubbleNpc.reactExpr : 'idle';
          const m = MOOD_META[exprK] || MOOD_META.idle;
          const txt = showBubbleNpc.reactTimer > 0 ? showBubbleNpc.reactLine : pickIdleLine(showBubbleNpc.cfg, lastPhase);
          activeSubtitle = { name: showBubbleNpc.cfg.name, emoji: m.emoji || '', text: txt, scared: exprK === 'fear' || exprK === 'fear2' };
          showBubbleNpc.bubble.visible = false;
        } else if (dCam >= 3.6) {
          showBubbleNpc.bubble.visible = true;
        }
      }
    }
    return { idleCheckIn, companionBoardedNow, activeSubtitle };
  }

  // Helper for QA / debug: directly inspect or preview any expression on any NPC
  function previewExpression(name, exprKey, customLine) {
    const n = npcs.find(o => o.cfg.name === name);
    if (!n) return false;
    applyReaction(n, exprKey, customLine || `Ekspresi: ${exprKey}`, 10.0);
    return true;
  }

  return {
    group,
    npcs,
    update,
    triggerEvent,
    getNearestNPC,
    previewExpression,
    inviteCompanion,
    dismissCompanion,
    companionStay,
    companionWaitHere,
    onPlayerBoardVehicle,
    onPlayerExitVehicle,
    notifyCompanionAudioEvent,
    getCompanion: () => companion,
    getCompanionShirtColor,
    getCompanionWho,
  };
}
