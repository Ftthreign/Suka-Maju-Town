import type {
  NpcConfig,
  NpcRecord,
  NpcTrait,
  ReactionEntry,
} from "@/types/npc";

export const ARCHETYPE_REACTIONS: Record<
  NpcTrait,
  Record<string, ReactionEntry[]>
> = {
  friendly: {
    greet: [
      { expr: "happy2", line: "Halo Dimas! Ramah banget hari ini, sehat selalu ya!" },
      { expr: "smile2", line: "Eh ketemu lagi! Semangat terus jalan-jalannya!" },
    ],
    horn: [{ expr: "angry", line: "Woi kaget! Klaksonnya jangan kenceng-kenceng dong!" }],
    drift: [{ expr: "fear", line: "Aduh awas!! Jangan nge-drift di deket orang jalan!" }],
    speeding: [{ expr: "surprised", line: "Wuss! Kenceng banget, hati-hati di jalan Mas!" }],
    slow_car: [{ expr: "smile", line: "Nah gitu dong pelan-pelan, sopan banget Mas Dimas!" }],
    jump1: [{ expr: "surprised", line: "Eh?! Ngapain loncat-loncat di depan saya, Mas?" }],
    jumpSpam: [{ expr: "suspicious", line: "Kamu lagi olahraga apa gimana sih loncat mulu?" }],
    bump: [{ expr: "shocked", line: "Eh aduh! Hati-hati dong Mas kalau lari!" }],
    crowding: [{ expr: "disgust", line: "Ih deket banget sih Mas? Mundur dikit dong!" }],
    steal_vehicle: [{ expr: "shocked", line: "ASTAGA!! Kok main ambil kendaraan orang di jalan?!" }],
    mount_parked: [{ expr: "smile", line: "Hati-hati di jalan ya Mas Dimas!" }],
    walk_away: [{ expr: "sad", line: "Lho kok langsung pergi? Padahal baru mau ngobrol..." }],
  },
  strict: {
    greet: [
      { expr: "smile", line: "Pagi Mas Dimas! Yang tertib dan disiplin ya hari ini." },
      { expr: "suspicious", line: "Hmm... nyapa terus, lagi ada maunya ya?" },
    ],
    horn: [{ expr: "angry2", line: "WOI BERISIK!! Ini bukan pasar malam, jangan klakson terus!" }],
    drift: [{ expr: "angry2", line: "HEH!! Ini jalanan umum bukan sirkuit balap!!" }],
    speeding: [{ expr: "angry", line: "Pelan-pelan woi! Banyak warga nyeberang jalan!" }],
    slow_car: [{ expr: "smile2", line: "Bagus! Pengendara tertib kayak gini yang kita butuh!" }],
    jump1: [{ expr: "surprised", line: "Lho, kenapa loncat-loncat di sini?" }],
    jumpSpam: [{ expr: "puff", line: "Heh! Jangan iseng loncat-loncat depan saya!" }],
    bump: [{ expr: "angry", line: "Aduh! Pake mata dong kalau lari, nabrak nih!" }],
    crowding: [{ expr: "suspicious", line: "Ngapain berdiri sedeket ini? Ada perlu apa?" }],
    steal_vehicle: [{ expr: "angry2", line: "WOI MALING!! Berhenti! Jangan rampas kendaraan warga!" }],
    mount_parked: [{ expr: "suspicious", line: "Helm dipakai, surat-surat lengkap nggak tuh?" }],
    walk_away: [{ expr: "puff", line: "Heh! Diajak ngomong malah ngeloyor pergi!" }],
  },
  elder: {
    greet: [
      { expr: "happy2", line: "Alhamdulillah, sopan banget Nak Dimas! Sehat terus ya!" },
      { expr: "smile2", line: "Seneng Bapak lihat anak muda ramah begini!" },
    ],
    horn: [{ expr: "shocked", line: "Astagfirullah!! Kaget banget, jantung Bapak mau copot!" }],
    drift: [{ expr: "fear2", line: "Ya ampun awas ketabrak!! Pelan-pelan Nak!!" }],
    speeding: [{ expr: "fear", line: "Aduh ngeri! Ngebut banget anak zaman sekarang!" }],
    slow_car: [{ expr: "happy2", line: "Terima kasih Nak, sopan sekali melambat di depan orang tua!" }],
    jump1: [{ expr: "surprised", line: "Lho Nak, kok loncat? Ada kecoa di bawah ya?" }],
    jumpSpam: [{ expr: "shocked", line: "Aduh Nak jangan loncat terus, nanti keseleo kakinya!" }],
    bump: [{ expr: "fear", line: "Aduh pelan-pelan Nak, encok Bapak kumat nih!" }],
    crowding: [{ expr: "surprised", line: "Lho kok deket banget Nak? Mau salim apa nanya jalan?" }],
    steal_vehicle: [{ expr: "shocked", line: "Astaga! Nak Dimas jangan ambil kendaraan orang lain!" }],
    mount_parked: [{ expr: "smile", line: "Baca doa dulu sebelum berangkat ya Nak!" }],
    walk_away: [{ expr: "sad", line: "Yah sudah pergi lagi, hati-hati ya Nak..." }],
  },
  merchant: {
    greet: [
      { expr: "happy2", line: "Halo Mas Dimas! Mampir dong, lagi banyak promo nih!" },
      { expr: "smile2", line: "Pelanggan setia datang! Mau beli apa hari ini?" },
    ],
    horn: [{ expr: "puff", line: "Heh! Klakson terus, beli nggak nih?!" }],
    drift: [{ expr: "angry2", line: "WOI!! Dagangan saya kena debu semua gara-gara drift!" }],
    speeding: [{ expr: "fear", line: "Waduh kenceng banget! Awas nyerempet gerobak!" }],
    slow_car: [{ expr: "happy2", line: "Nah berhenti sini Mas, parkir aman saya bantu!" }],
    jump1: [{ expr: "surprised", line: "Eh kenapa loncat? Lagi seneng habis gajian ya?" }],
    jumpSpam: [{ expr: "puff", line: "Hadeh... daripada loncat mulu mending jajan sini!" }],
    bump: [{ expr: "angry", line: "Aduh Mas! Hampir tumpah nih barang dagangan!" }],
    crowding: [{ expr: "suspicious", line: "Ngapain mepet-mepet? Mau nyomot gorengan gratis ya?" }],
    steal_vehicle: [{ expr: "shocked", line: "WADUH!! Main rampas kendaraan di siang bolong?!" }],
    mount_parked: [{ expr: "smile2", line: "Hati-hati di jalan Mas! Besok mampir lagi ya!" }],
    walk_away: [{ expr: "sad", line: "Yah nggak jadi beli... padahal udah dikasih senyum!" }],
  },
  kid: {
    greet: [
      { expr: "happy", line: "Halo Kak Dimas!! Keren banget bajunya kuning!" },
      { expr: "smile2", line: "Kak Dimas! Kapan bikin video lucu lagi kak?!" },
    ],
    horn: [{ expr: "happy", line: "OM TELOLET OM!! Lagi dong kak klaksonnya!!" }],
    drift: [{ expr: "happy", line: "WOOOW KEREN!! Kayak Fast & Furious kak!!" }],
    speeding: [{ expr: "surprised2", line: "Wih ngebut banget kak! Mau ke mana tuh?!" }],
    slow_car: [{ expr: "happy2", line: "Wah kendaraannya keren kak! Boleh foto nggak?" }],
    jump1: [{ expr: "happy", line: "Wah tinggi banget lompatannya kak! Lagi kak!" }],
    jumpSpam: [{ expr: "happy", line: "Hahaha ayo lomba lompat paling tinggi kak!!" }],
    bump: [{ expr: "surprised", line: "Aduh kak! Badan kakak gede banget kayak tiang!" }],
    crowding: [{ expr: "surprised", line: "Kakak kok liatin aku deket banget? Mau jajanin cilok ya?" }],
    steal_vehicle: [{ expr: "surprised2", line: "WAAAH!! Kok kayak main GTA sih kak?!" }],
    mount_parked: [{ expr: "happy2", line: "Dadah Kak Dimas! Hati-hati naik kendaraannya!" }],
    walk_away: [{ expr: "sad", line: "Yah Kak Dimas udah pergi... dadah kak!" }],
  },
  couple: {
    greet: [
      { expr: "smile2", line: "Halo Mas Dimas! Lagi jalan-jalan sore juga ya?" },
      { expr: "puff", line: "Eh... jangan ganggu orang lagi ngobrol dong hehehe." },
    ],
    horn: [{ expr: "angry", line: "Ih berisik banget sih klaksonnya! Ganggu suasana aja!" }],
    drift: [{ expr: "disgust", line: "Hueek! Bau ban kebakar sama asap knalpot! Jauh-jauh sana!" }],
    speeding: [{ expr: "surprised", line: "Wuss! Kenceng banget anginnya, rambut berantakan deh!" }],
    slow_car: [{ expr: "smile", line: "Makasih udah pelan-pelan ya Mas!" }],
    jump1: [{ expr: "surprised", line: "Eh? Kok tiba-tiba lompat di depan kita?" }],
    jumpSpam: [{ expr: "disgust", line: "Ih aneh banget sih loncat-loncat terus, keringetan lagi..." }],
    bump: [{ expr: "shocked", line: "Eh aduh! Kaget aku, hampir jatuh tau!" }],
    crowding: [{ expr: "disgust", line: "Ih deket banget sih?! Belum mandi ya? Mundur dikit!" }],
    steal_vehicle: [{ expr: "shocked", line: "ASTAGA!! Kok main ambil mobil orang di tengah jalan?!" }],
    mount_parked: [{ expr: "smile", line: "Hati-hati di jalan ya Mas Dimas!" }],
    walk_away: [{ expr: "sad", line: "Lho kok tiba-tiba pergi? Kirain mau fotoin kita..." }],
  },
  nightguard: {
    greet: [
      { expr: "tired", line: "Hoaam... halo Mas Dimas, masih melek aja jam segini..." },
      { expr: "smile", line: "Makasih udah nyapa, lumayan ngilangin ngantuk pas ronda." },
    ],
    horn: [{ expr: "angry", line: "Hush! Jangan klakson-klakson, warga udah pada tidur!" }],
    drift: [{ expr: "angry2", line: "WOI!! Malem-malem bikin ribut! Saya pentung kentongan nih!" }],
    speeding: [{ expr: "angry", line: "Pelan-pelan Mas! Malam berkabut, pandangan terbatas!" }],
    slow_car: [{ expr: "smile", line: "Aman Mas, terus aja pelan-pelan. Hati-hati kabut." }],
    jump1: [{ expr: "surprised", line: "Eh?! Kirain pocong loncat, ternyata Mas Dimas!" }],
    jumpSpam: [{ expr: "fear", line: "Aduh jangan loncat-loncat terus Mas, merinding beneran nih!!" }],
    bump: [{ expr: "shocked", line: "Waduh kaget! Hampir saya pukul pake kentongan!" }],
    crowding: [{ expr: "puff", line: "Deket amat Mas, bukan setan kan nih?" }],
    steal_vehicle: [{ expr: "angry2", line: "MALING!! TONG TONG TONG!! Warga bangun ada maling!!" }],
    mount_parked: [{ expr: "tired", line: "Hati-hati ya Mas... jangan lupa nyalain lampu kendaraan." }],
    walk_away: [{ expr: "tired", line: "Hooaam... sendirian lagi deh jaga pos..." }],
  },
  debt: {
    greet: [
      { expr: "suspicious", line: "Eh halo Mas Dimas... kok makin akrab, butuh dana cepat?" },
      { expr: "smile2", line: "Hehehe mantap! Cicilan bunga ringan mau nggak?" },
    ],
    horn: [{ expr: "angry", line: "Woi! Klaksonnya kayak suara nasabah kabur aja!" }],
    drift: [{ expr: "shocked", line: "WADUH! Jangan nabrak saya, urusan kita belum kelar!" }],
    speeding: [{ expr: "suspicious", line: "Heh ngebut-ngebut, mau kabur dari tagihan ya?!" }],
    slow_car: [{ expr: "smile2", line: "Wih punya kendaraan baru? Bisa digadai BPKB-nya nih!" }],
    jump1: [{ expr: "surprised", line: "Lho kok loncat? Dompetnya enteng banget ya?" }],
    jumpSpam: [{ expr: "suspicious", line: "Berhenti loncat, bikin pusing liatnya!" }],
    bump: [{ expr: "angry2", line: "HEH! Nabrak-nabrak! Bayar ganti rugi sekarang!" }],
    crowding: [{ expr: "suspicious", line: "Ngapain mepet-mepet? Mau pinjam duit apa mau bayar?" }],
    steal_vehicle: [{ expr: "fear", line: "Waduh seram nih anak, jangan ambil motor saya juga!" }],
    mount_parked: [{ expr: "suspicious", line: "Kendaraan bagus tuh... kredit apa lunas?" }],
    walk_away: [{ expr: "puff", line: "Heh! Baru disapa kok langsung kabur?! Takut ditagih ya?!" }],
  },
  animal: {
    greet: [{ expr: "happy", line: "Meong~ (purring manja dielus Dimas!)" }],
    horn: [{ expr: "fear2", line: "MEOOONG!! (loncat kaget denger klakson!)" }],
    drift: [{ expr: "fear2", line: "HSSSS!! (bulu berdiri ketakutan denger ban decit!)" }],
    speeding: [{ expr: "fear", line: "Meong?! (minggir cepet-cepet ke pinggir!)" }],
    slow_car: [{ expr: "smile", line: "Meong~ (duduk tenang ngeliatin mobil lewat)" }],
    jump1: [{ expr: "surprised2", line: "Meong?! (melotot heran lihat Dimas loncat!)" }],
    jumpSpam: [{ expr: "suspicious", line: "Mrrrow... (mikir ini manusia lagi ngapain sih)" }],
    bump: [{ expr: "angry", line: "HSSS!! (ekor hampir keinjek!)" }],
    crowding: [{ expr: "happy", line: "Meong~ (malah gesek-gesek kaki Dimas!)" }],
    steal_vehicle: [{ expr: "fear", line: "Meoong! (kaget denger ribut-ribut!)" }],
    mount_parked: [{ expr: "surprised", line: "Meong? (pengen ikut naik juga!)" }],
    walk_away: [{ expr: "sad", line: "Meong... (ditinggal pergi tanpa dikasih ikan)" }],
  },
};

export const CUSTOM_REACTIONS: Record<
  string,
  Record<string, ReactionEntry[]>
> = {
  "Bu Ratmi": {
    greet: [
      { expr: "happy2", line: "Eh Dimas tumben sopan nyapa Ibu! Jangan lupa bayar kos ya~" },
      { expr: "puff", line: "Halah manis-manis terus, mau nunda uang kos lagi ya?!" },
    ],
    horn: [{ expr: "angry2", line: "DIMAS!! Klakson depan kos bikin jemuran Ibu kaget semua!!" }],
    drift: [{ expr: "angry2", line: "HEH DIMAS!! Rusak aspal depan kos, Ibu siram air ember nih!!" }],
    crowding: [{ expr: "disgust", line: "Hiiih bau keringet! Mandi dulu sana Dimas, jorok amat!" }],
    mount_parked: [{ expr: "suspicious", line: "Mau ke mana naik motor itu? Jangan pulang lewat jam 10 ya!" }],
    walk_away: [{ expr: "puff", line: "Heh! Baru ditanya uang kos langsung kabur!!" }],
  },
  Bayu: {
    greet: [
      { expr: "happy", line: "Woi bro Dimas!! Nongkrong yuk, traktir es teh dong!" },
      { expr: "kiss", line: "Muach~ bestie terbaik emang, traktir gorengan ya wkwk!" },
    ],
    drift: [{ expr: "surprised2", line: "ANJAY DRIFT!! Keren parah bro, ajarin gue dong!!" }],
    jump1: [{ expr: "happy2", line: "Wih atletis bro! Latihan basket apa seneng dapat duit?" }],
    jumpSpam: [{ expr: "disgust", line: "Bro udahan napa loncatnya, malu diliatin warga tuh wkwk!" }],
    crowding: [{ expr: "puff", line: "Bro... personal space bro, napasmu kerasa banget nih!" }],
    mount_parked: [{ expr: "sad", line: "Yah jalan-jalan sendiri? Nggak ngajak gue bro? :(" }],
    steal_vehicle: [{ expr: "surprised2", line: "WADUH BRO?! Neqat banget nyetop kendaraan orang tengah jalan!" }],
  },
  Nisa: {
    greet: [
      { expr: "smile2", line: "Halo Dimas! Ramah banget hari ini~" },
      { expr: "kiss", line: "Hehe makasih udah sopan, salam buat Bu Ratmi ya!" },
      { expr: "puff", line: "Eh udah dong nyapanya, Raka udah melotot di sebelah tuh!" },
    ],
    jumpSpam: [{ expr: "disgust", line: "Ih aneh banget sih loncat-loncat terus depan orang..." }],
    crowding: [{ expr: "disgust", line: "Ih jauh-jauh dong! Belum mandi ya?!" }],
  },
  Raka: {
    greet: [
      { expr: "smile", line: "Eh halo Mas Dimas, lagi jalan-jalan keliling Sukamaju?" },
      { expr: "suspicious", line: "Hmm... kok bolak-balik nyapa di sini terus nih?" },
    ],
    crowding: [{ expr: "puff", line: "Woi bro, jangan mepet-mepet dong, lagi sama Nisa nih!" }],
  },
  "Pak Dosen": {
    greet: [
      { expr: "suspicious", line: "Hmm... nyapa sopan banget, revisi Bab 3 sudah selesai?!" },
      { expr: "angry", line: "Jangan cuma nyapa Mas Dimas, kumpulkan draf skripsinya!" },
    ],
    jumpSpam: [{ expr: "disgust", line: "Mahasiswa kok kelakuannya loncat-loncat begini... geleng-geleng saya." }],
    walk_away: [{ expr: "puff", line: "Heh! Baru ditanya skripsi langsung kabur!" }],
  },
  "Bang Darto": {
    greet: [
      { expr: "happy2", line: "Woi Mas Dimas! Mau ngojek apa denger gosip hangat Sukamaju?" },
      { expr: "kiss", line: "Siap bosku! Langganan paling ganteng se-Sukamaju!" },
    ],
    drift: [{ expr: "surprised2", line: "EDAAAN DRIFT!! Kalah skill ojek saya Mas!!" }],
  },
  "Kambing Lepas": {
    greet: [{ expr: "happy", line: "Mbeeeek~ (seneng dikasih rumput sama Dimas!)" }],
    horn: [{ expr: "fear2", line: "MBEEEEK!! (lompat kaget lari ke sawah!)" }],
    drift: [{ expr: "fear2", line: "MBEEEEK!! (kambing panik denger suara knalpot!)" }],
    bump: [{ expr: "angry", line: "MBEK!! (siap-siap nyeruduk Dimas!)" }],
    crowding: [{ expr: "disgust", line: "Mbeek... (kambing malah buang muka)" }],
  },
};

export const RESIDENTS: NpcConfig[] = [
  {
    who: "ibukos",
    name: "Bu Ratmi",
    trait: "strict",
    x: -33.2,
    z: 44.0,
    hours: [[5.5, 21.5]],
    lines: {
      rush: "Dimas! Bangun, udah jam berangkat kuliah! Jemuran jangan lupa!",
      siang: "Bayar kos jangan telat ya Dimas, ember masih siap sedia!",
      sore: "Sore-sore gini enaknya nyapu teras, jangan lupa angkat jemuran!",
      maghrib: "Udah Maghrib, masuk rumah dulu jangan keluyuran terus!",
      malam: "Jam 10 gerbang kos Ibu kunci ya, jangan begadang terus!",
    },
  },
  {
    who: "bayu",
    name: "Bayu",
    trait: "friendly",
    x: -39.0,
    z: 43.8,
    hours: [[6.2, 23.5]],
    lines: {
      rush: "Bro buruan! Jalanan udah macet, bentar lagi kelas jam 7!",
      siang: "Bro, nitip gorengan dong... dompet lagi koma nih.",
      sore: "Sore gini enaknya nongkrong di Alun-Alun apa main PS ya?",
      maghrib: "Maghrib dulu bro, abis itu gas cari nasi goreng!",
      malam: "Begadang di Warnet yuk, mumpung Bu Ratmi udah masuk kamar!",
      larut: "Ngantuk berat bro... balik ke kos yuk...",
    },
  },
  {
    who: "kucing",
    name: "Kocheng Kos",
    trait: "animal",
    x: -34.7,
    z: 43.2,
    scale: 0.62,
    hours: [[0, 24]],
    lines: {
      rush: "Meong! (nungguin sisa ikan sarapan dari Warteg)",
      siang: "Meong~ (tidur siang di teras adem)",
      malam: "Meooong... (patroli malam cari tikus gang)",
      larut: "Mrrr... (mata menyala di gelapnya gang)",
    },
  },
  {
    who: "satpam",
    name: "Pak Satpam",
    trait: "strict",
    x: 10.2,
    z: -96.5,
    hours: [[5.5, 23.0]],
    lines: {
      rush: "Ayo mahasiswa jangan telat! Helm dipakai, KTM ditunjukkan!",
      siang: "Parkir motor yang rapi ya Mas, jangan nutupin gerbang kampus!",
      sore: "Hati-hati pulang kuliah, jalanan sore lagi padat!",
      malam: "Kampus udah tutup malam ini Mas, besok pagi baru buka lagi.",
    },
  },
  {
    who: "dosen",
    name: "Pak Dosen",
    trait: "strict",
    x: -5.5,
    z: -107.5,
    hours: [[6.5, 16.5]],
    lines: {
      rush: "Pagi Mas Dimas! Pagi-pagi gini enak langsung bimbingan skripsi.",
      siang: "Skripsinya kapan revisi, Mas Dimas? Jangan ditunda terus!",
      sore: "Saya mau pulang dulu, revisi Bab 3 dikumpul besok pagi ya!",
    },
  },
  {
    who: "lurah",
    name: "Pak Lurah",
    trait: "elder",
    x: -66.6,
    z: -17.2,
    hours: [[7.5, 16.0]],
    lines: {
      siang:
        "Warga Sukamaju! Rapat dimulai jam 9... atau jam 11 kalau pada datang.",
      sore: "Kantor Kelurahan sebentar lagi tutup, urus KTP besok pagi ya!",
    },
  },
  {
    who: "raka",
    name: "Raka",
    trait: "couple",
    x: 31.5,
    z: -22.5,
    hours: [
      [6.0, 8.2],
      [15.2, 18.4],
    ],
    lines: {
      rush: "Pagi-pagi olahraga di Alun-Alun seger banget ya, Nis!",
      sore: "Nisa, katanya beringin kembar ini angker kalau udah malam lho...",
      maghrib:
        "Yuk pulang Nis, udah mau Maghrib nih, takut dicariin orang tua!",
    },
  },
  {
    who: "nisa",
    name: "Nisa",
    trait: "couple",
    x: 33.4,
    z: -22.5,
    hours: [
      [6.0, 8.2],
      [15.2, 18.4],
    ],
    lines: {
      rush: "Iya nih, udara pagi Sukamaju masih sejuk banget!",
      sore: "Halah, bilang aja kamu mau jajan bakso di pojokan!",
      maghrib: "Iya ayo pulang sekarang, udah gelap langitnya!",
    },
  },
  {
    who: "jm_tetua",
    name: "Pak Haji",
    trait: "elder",
    x: -27.2,
    z: -17.8,
    hours: [
      [4.5, 6.2],
      [11.5, 13.5],
      [17.7, 20.2],
    ],
    lines: {
      subuh:
        "Alhamdulillah, udara Subuh masih berkabut sejuk. Ayo sholat Subuh, Nak!",
      rush: "Habis Subuh langsung semangat cari rezeki ya, Nak!",
      siang: "Jangan lupa sandalnya diingat warnanya ya sebelum masuk masjid.",
      maghrib: "Sudah masuk Maghrib, yuk segera ambil wudhu di dalam.",
      malam: "Habis Isya hati-hati pulang, malam ini mulai turun kabut.",
    },
  },
  {
    who: "jm_pak",
    name: "Pak RT",
    trait: "elder",
    x: -32.8,
    z: -17.5,
    hours: [
      [4.5, 6.2],
      [11.5, 13.5],
      [17.7, 20.2],
    ],
    lines: {
      subuh: "Subuh berkah! Jangan lupa ronda nanti malam ya warga!",
      siang: "Alhamdulillah adem banget habis sholat Dzuhur.",
      maghrib: "Sudah Maghrib, anak-anak suruh pulang ke rumah dulu ya.",
      malam: "Malam ini aman terkendali, nanti saya cek ke Pos Ronda.",
    },
  },
  {
    who: "sultan",
    name: "Pak Pendeta",
    trait: "elder",
    x: 46.0,
    z: -92.5,
    hours: [
      [6.5, 12.0],
      [15.8, 20.5],
    ],
    lines: {
      rush: "Selamat pagi, Dimas! Damai sejahtera, semangat beraktivitas hari ini!",
      siang: "Selamat siang! Halaman Gereja teduh, silakan mampir berteduh.",
      sore: "Sore ini ada latihan paduan suara di Gereja Kasih Sukamaju.",
      maghrib:
        "Selamat petang! Hati-hati di jalan, lampu kendaraan jangan lupa dinyalakan.",
      malam:
        "Ibadah malam selesai dengan damai. Selamat beristirahat, warga Sukamaju!",
    },
  },
  {
    who: "apoteker",
    name: "Pak Apoteker",
    trait: "merchant",
    x: 13.0,
    z: 8.6,
    hours: [[7.0, 21.5]],
    lines: {
      rush: "Pagi! Sebelum kerja jangan lupa sarapan biar maag nggak kumat.",
      siang: "Minum 3x sehari sesudah makan, bukan sesudah galau.",
      sore: "Kalau kehujanan atau masuk angin sore gini, sedia vitamin ya.",
      malam: "Apotek buka sampai jam setengah sepuluh malam, Mas.",
    },
  },
  {
    who: "dokter",
    name: "Dokter Puskesmas",
    trait: "friendly",
    x: 10.8,
    z: 46.0,
    hours: [[7.0, 16.0]],
    lines: {
      rush: "Puskesmas baru buka! Nomor antrean ambil di loket depan ya.",
      siang: "Bapak-bapak yang cuma cek tensi antre sebelah kiri ya!",
      sore: "Pelayanan poli sore ini sebentar lagi selesai, jaga kesehatan!",
    },
  },
  {
    who: "parkir",
    name: "Kang Parkir",
    trait: "merchant",
    x: 31.0,
    z: 8.2,
    hours: [[7.5, 21.5]],
    lines: {
      siang: "Terus... terus... hop! Dua ribu aja, Mas!",
      sore: "Sore gini parkiran Supermarket rame banget, pelan-pelan ya!",
      malam: "Malam Mas! Helmnya ditaruh di spion aman, saya jagain.",
    },
  },
  {
    who: "rentenir",
    name: "Bang Tagih",
    trait: "debt",
    x: 13.4,
    z: -7.5,
    hours: [[8.0, 17.0]],
    lines: {
      siang: "Tanggal muda ATM rame, tanggal tua saya yang rame.",
      sore: "Bank mau tutup nih, buruan tarik tunai sebelum antre panjang!",
    },
  },
  {
    who: "darto",
    name: "Bang Darto",
    trait: "merchant",
    x: -41.2,
    z: -8.0,
    hours: [[5.5, 21.5]],
    lines: {
      rush: "Ojek pagi Mas?! Jam segini jalanan lagi padat, naik ojek lebih ngebut!",
      siang: "Ojek Mas? Atau mau denger gosip terbaru Sukamaju?",
      sore: "Mau pulang kerja Mas? Sini saya antar lewat jalan tikus!",
      malam: "Masih narik sampai jam 9 malam, abis itu ngopi di Pos Ronda.",
    },
  },
  {
    who: "ibu",
    name: "Bu Sayur",
    trait: "merchant",
    x: 74.0,
    z: -20.5,
    hours: [[4.75, 13.5]],
    lines: {
      subuh: "Ayo sayur segar baru turun dari truk! Subuh-subuh masih lengkap!",
      rush: "Mari Bu, Mas! Cabai, tempe, bayam segar buat masak pagi!",
      siang: "Ayo dihabisin sayurnya, sebentar lagi pasar mau beres-beres!",
    },
  },
  {
    who: "tetua",
    name: "Pak Ronda",
    trait: "nightguard",
    x: -64.0,
    z: 36.6,
    hours: [[18.25, 5.65]],
    commute: {
      homeX: -52.5,
      homeZ: 42.0,
      toWork: [18.25, 18.55],
      toHome: [5.2, 5.65],
      toWorkLine: "Waktunya piket ronda malam! Bawa senter sama kopi dulu.",
      toHomeLine:
        "Alhamdulillah semalaman aman! Pulang ke rumah dulu ah mau tidur...",
    },
    lines: {
      maghrib: "Baru mau mulai piket ronda malam ini, ngopi dulu biar melek.",
      malam: "Ngopi dulu sini Mas, malam ini anginnya dingin berkabut...",
      larut: "Udah tengah malam Mas Dimas, jangan lewat TPU sendirian ya!",
      subuh:
        "Alhamdulillah semalaman aman. Sebentar lagi azan Subuh, abis itu pulang!",
    },
  },
  {
    who: "anak",
    name: "Bocil SD",
    trait: "kid",
    x: 34.2,
    z: 65.8,
    scale: 0.76,
    hours: [
      [5.75, 7.5],
      [12.0, 14.5],
    ],
    lines: {
      rush: "Aduh hampir telat upacara! Beli cilok bentar dulu ah!",
      siang: "Hore pulang sekolah! Bang ciloknya seribu, sausnya dibanyakin ya!",
    },
  },
  {
    who: "petani",
    name: "Pak Tani",
    trait: "elder",
    x: -118.4,
    z: 36.5,
    hours: [[5.5, 16.5]],
    lines: {
      rush: "Pagi-pagi ke sawah udara masih seger, mumpung belum terik!",
      siang: "Padi bentar lagi panen, awas kambing suka lepas!",
      sore: "Udah sore, bentar lagi pulang sebelum langit gelap.",
    },
  },
  {
    who: "kambing",
    name: "Kambing Lepas",
    trait: "animal",
    x: -118.2,
    z: 46.5,
    scale: 0.7,
    hours: [[6.0, 17.0]],
    lines: {
      rush: "Mbeeeek! (sarapan rumput berembun)",
      siang: "Mbeeeek! (ngunyah rumput pinggir jalan)",
      sore: "Mbeek! (waktunya digiring balik ke kandang)",
    },
  },
  {
    who: "nelayan",
    name: "Mang Mancing",
    trait: "elder",
    x: -91.5,
    z: -8.5,
    hours: [[6.0, 17.65]],
    lines: {
      rush: "Pagi gini ikan kali lagi lahap-lahapnya nih!",
      siang: "Ingat mitosnya: jangan mancing pas Maghrib di Kali Sukamaju!",
      sore: "Bentar lagi Maghrib, saya mau beres-beres pancingan dulu ah!",
    },
  },
  {
    who: "kucing",
    name: "Kucing Angker?",
    trait: "animal",
    x: -75.6,
    z: -71.5,
    scale: 0.62,
    hours: [[18.0, 6.0]],
    lines: {
      maghrib: "Meong... (mulai keluar dari balik semak rumah tua)",
      malam: "Meong... (ternyata suara horor cuma aku)",
      larut: "Hssss... meong! (nongkrong di kabut malam)",
    },
  },
];

export const WALKERS: NpcConfig[] = [
  {
    who: "anak",
    name: "Siswa SD",
    trait: "kid",
    scale: 0.76,
    ax: 10,
    az: 65.8,
    bx: 36,
    bz: 65.8,
    speed: 1.85,
    hours: [
      [5.6, 7.4],
      [12.0, 14.0],
    ],
    lines: {
      rush: "Berangkat sekolah pagi! Jangan sampai telat masuk kelas!",
      siang: "Asyik pulang sekolah, jalan kaki bareng teman!",
    },
  },
  {
    who: "joko",
    name: "Joko",
    trait: "friendly",
    ax: -5.4,
    az: -70,
    bx: -5.4,
    bz: -18,
    speed: 1.65,
    hours: [
      [5.5, 8.0],
      [15.5, 18.2],
    ],
    lines: {
      rush: "Lagi buru-buru ke Kampus nih, kuliah pagi jam 7!",
      sore: "Baru pulang dari kampus, capek banget.",
    },
  },
  {
    who: "ibu",
    name: "Ibu Belanja",
    trait: "merchant",
    ax: 60.8,
    az: -42,
    bx: 60.8,
    bz: -8,
    speed: 1.25,
    hours: [[5.2, 11.5]],
    lines: {
      subuh: "Ke Pasar pagi-pagi biar dapat sayur paling segar!",
      rush: "Belanja pagi buat masak sarapan keluarga!",
      siang: "Harga cabai naik lagi hari ini...",
    },
  },
  {
    who: "pemuda",
    name: "Pekerja Pagi",
    trait: "friendly",
    ax: -82,
    az: -5.8,
    bx: -18,
    bz: -5.8,
    speed: 1.75,
    hours: [
      [5.5, 8.5],
      [15.5, 19.0],
    ],
    lines: {
      rush: "Jam setengah 7 udah ramai banget Jl. Raya Sukamaju!",
      siang: "Lagi jalan cari makan siang.",
      sore: "Sore-sore pulang kerja enak jalan di Jl. Raya!",
      maghrib: "Buru-buru pulang udah Maghrib nih!",
    },
  },
  {
    who: "rina",
    name: "Rina",
    trait: "couple",
    ax: 18,
    az: 5.8,
    bx: 58,
    bz: 5.8,
    speed: 1.45,
    hours: [[8.5, 20.5]],
    lines: {
      siang: "Abis belanja diskon di Supermarket Hemat!",
      sore: "Sore gini udara makin adem buat jalan santai.",
      malam: "Habis beli camilan, langsung pulang ah udah malam.",
    },
  },
  {
    who: "jm_pemuda",
    name: "Warga Gang",
    trait: "friendly",
    ax: -82,
    az: 39.2,
    bx: -14,
    bz: 39.2,
    speed: 1.35,
    hours: [[6.0, 21.5]],
    lines: {
      rush: "Pagi! Mau beli nasi uduk di Warteg Bahagia!",
      siang: "Mau beli makan siang di Warteg Bahagia ah.",
      sore: "Sore-sore nongkrong di depan gang asyik nih.",
      malam: "Mau ke Minimarket 24 Jam beli kopi sachet.",
    },
  },
  {
    who: "anak",
    name: "Anak Bola",
    trait: "kid",
    scale: 0.8,
    ax: 54,
    az: 74.0,
    bx: 88,
    bz: 74.0,
    speed: 1.9,
    hours: [[15.3, 17.8]],
    lines: { sore: "Ayo main tarkam di lapangan bola sebelum Maghrib!" },
  },
  {
    who: "jm_bapak",
    name: "Bapak Ronda",
    trait: "nightguard",
    ax: -54,
    az: 39.2,
    bx: -12,
    bz: 39.2,
    speed: 1.15,
    hours: [[20.0, 4.5]],
    lines: {
      malam: "Keliling ronda dulu, pastikan pintu rumah warga terkunci.",
      larut: "Kota hening berkabut, ronda terus sampai Subuh!",
    },
  },
];

export const NPC_SHIRT_COL: Record<string, string> = {
  bayu: "#3b82f6",
  ibukos: "#d95b7a",
  satpam: "#2c4270",
  dosen: "#8c6d53",
  lurah: "#c9a96e",
  raka: "#2f9e5a",
  nisa: "#e879a0",
  jm_tetua: "#e2e8f0",
  jm_pak: "#475569",
  sultan: "#334155",
  apoteker: "#e0f2fe",
  dokter: "#f1f5f9",
  parkir: "#f97316",
  rentenir: "#2b2d38",
  darto: "#1f7a4c",
  ibu: "#c0527a",
  tetua: "#d4c8b0",
  anak: "#ef4444",
  petani: "#65a30d",
  nelayan: "#0284c7",
  joko: "#2563eb",
  pemuda: "#475569",
  rina: "#a855f7",
  jm_pemuda: "#0d9488",
  jm_bapak: "#64748b",
  kucing: "#f0943a",
  kambing: "#f3efe6",
};

export interface CompanionVoiceBank {
  invite: string[];
  board: string[];
  boardScared: string[];
  boarded: string[];
  boardedScared: string[];
  stay: string[];
  stayScared: string[];
  leave: string[];
  leaveScared: string[];
  idleAsk: string[];
  idleAskHorror: string[];
  exitVeh: string[];
  exitVehHorror: string[];
}

export const COMP_VOICE: Record<string, CompanionVoiceBank> = {
  friendly: {
    invite: [
      "Ayo Dim! Aku ikut jalan-jalan, mau ke mana kita nih?",
      "Gas lah bro! Bosen juga diem mulu, aku ikut!",
    ],
    board: [
      "Eh naik kendaraan? Tunggu bentar Dim, aku ikut naik!",
      "Asyik dibonceng! Bentar aku jalan ke situ!",
    ],
    boardScared: [
      "TUNGGUIN AKU DIM!! AKU IKUT NAIK SEKARANG!!",
      "JANGAN DITINGGAL!! Aku ikut naik nih!",
    ],
    boarded: [
      "Sip udah naik! Yuk jalan, Dim!",
      "Udah aman di belakang, gas bro!",
    ],
    boardedScared: ["Udah naik! GAS CEPETAN PERGI DARI SINI DIM!!"],
    stay: [
      "Oke siap Dim! Aku jalan santai di sekitar sini dulu ya.",
      "Siap bro, aku tunggu deket kamu kok!",
    ],
    stayScared: [
      "Y-yaudah aku tetap di deket kamu, tapi JANGAN tinggalin aku sendirian ya, Dim!!",
    ],
    leave: [
      "Oke Dim, aku pulang duluan ya! Kapan-kapan ajak jalan lagi!",
      "Sip bro, aku balik dulu ya, hati-hati!",
    ],
    leaveScared: [
      "ALHAMDULILLAH! Makasih Dim, aku langsung cabut pulang dulu ya!!",
    ],
    idleAsk: [
      "Eh Dim, kok berhenti? Ada apa nih? Apa aku balik pulang duluan aja?",
      "Lagi mikirin apa, Dim? Mau lanjut jalan atau aku balik aja?",
    ],
    idleAskHorror: [
      "D-Dim... kok berhenti di tempat seserem ini sih?! Ada apa?! Aku balik pulang duluan aja deh ya?!",
    ],
    exitVeh: ["Oke turun! Lanjut jalan kaki nih, Dim?"],
    exitVehHorror: [
      "Ngapain kita turun di tempat seserem ini malam-malam sih, Dim?!",
    ],
  },
  strict: {
    invite: [
      "Hmm baiklah, saya ikut sebentar ya Dimas. Jangan aneh-aneh!",
      "Oke saya ikut jalan, sekalian ngawasin kamu biar tertib!",
    ],
    board: [
      "Pelan-pelan ya Dimas, tunggu saya naik dulu!",
      "Tunggu! Jangan langsung ngegas sebelum saya duduk!",
    ],
    boardScared: [
      "Dimas tunggu!! Cepat saya ikut naik, merinding di sini!!",
    ],
    boarded: [
      "Baik, jalan yang rapi sesuai aturan lalu lintas ya Dimas!",
    ],
    boardedScared: [
      "Sudah duduk! Cepat jalan keluar dari daerah gelap ini, Dimas!!",
    ],
    stay: ["Baik, saya tunggu di sekitar sini. Jangan kelamaan ya Dimas."],
    stayScared: [
      "I-iya saya nggak takut kok... cuma yaudah saya di deket kamu aja dulu!",
    ],
    leave: ["Baik, saya kembali ke pos saya dulu ya Dimas. Jaga sikap!"],
    leaveScared: [
      "Bagus! Saya balik duluan, lain kali jangan ajak ke tempat angker lagi!!",
    ],
    idleAsk: [
      "Kenapa berhenti mendadak, Dimas? Ada perlu apa, atau saya balik saja?",
    ],
    idleAskHorror: [
      "Dimas!! Kenapa malah berhenti di kuburan malam-malam?! Saya pulang duluan saja ya?!",
    ],
    exitVeh: ["Oke sudah turun. Parkirnya yang rapi ya Dimas."],
    exitVehHorror: [
      "Astaga Dimas, kamu beneran turun di tempat angker begini?!",
    ],
  },
  nightguard: {
    invite: [
      "Siap Mas Dimas! Sekalian Bapak patroli keliling kota nih!",
      "Ayo Mas, malam-malam gini aman kalau ada Bapak!",
    ],
    board: ["Wah dibonceng Mas Dimas! Bentar Bapak naik dulu ya!"],
    boardScared: [
      "Waduh Mas tunggu!! Senter Bapak mau mati, ikut naik cepat!!",
    ],
    boarded: ["Sip Mas! Ayo keliling cek keamanan kampung!"],
    boardedScared: [
      "Gas Mas Dimas! Aura di sini nggak enak banget beneran!!",
    ],
    stay: ["Siap Mas, Bapak jaga-jaga di sekitar sini dulu ya!"],
    stayScared: [
      "W-waduh Mas... Bapak kan berani, tapi yaudah nempel deket Mas dulu deh!",
    ],
    leave: ["Oke Mas Dimas, Bapak balik ke Pos Ronda dulu ya!"],
    leaveScared: [
      "Alhamdulillah! Bapak balik ke Pos Ronda aja deh, kopi masih hangat!!",
    ],
    idleAsk: [
      "Ada yang mencurigakan ya Mas kok berhenti? Apa Bapak balik ronda aja?",
    ],
    idleAskHorror: [
      "M-Mas Dimas... kenapa berhenti di sini?! Bapak merinding nih, balik ke Pos aja ya?!",
    ],
    exitVeh: ["Oke Mas, turun sini! Aman terkendali nggak nih?"],
    exitVehHorror: [
      "Waduh Mas Dimas, ini kan area angker yang sering diceritain warga!!",
    ],
  },
  elder: {
    invite: [
      "Wah boleh, Nak Dimas! Sekalian jalan santai cari angin segar.",
      "Ayo Nak, Bapak ikut jalan-jalan lihat suasana kota!",
    ],
    board: ["Pelan-pelan ya Nak, Bapak naik dulu!"],
    boardScared: ["Astagfirullah Nak, tunggu Bapak ikut naik cepat!"],
    boarded: ["Sudah naik Nak, nyetirnya santai aja ya!"],
    boardedScared: [
      "Ayo Nak kita keluar dari sini, suasananya dingin aneh!",
    ],
    stay: ["Iya Nak, Bapak istirahat santai di sekitar sini dulu ya."],
    stayScared: [
      "Astagfirullah... yaudah Bapak di deket Nak Dimas dulu sambil baca doa!",
    ],
    leave: ["Baik Nak Dimas, Bapak pamit pulang dulu ya. Hati-hati!"],
    leaveScared: [
      "Alhamdulillah, Bapak pulang duluan ya Nak, jangan lama-lama di sini!",
    ],
    idleAsk: [
      "Lho kok berhenti, Nak? Ada apa? Apa Bapak pulang duluan saja?",
    ],
    idleAskHorror: [
      "Nak Dimas... kok malah berhenti di tempat gelap begini? Bapak pulang dulu ya?",
    ],
    exitVeh: ["Alhamdulillah sampai. Terima kasih tumpangannya, Nak!"],
    exitVehHorror: [
      "Astagfirullah, kenapa berhenti di sini malam-malam, Nak Dimas?!",
    ],
  },
  merchant: {
    invite: [
      "Gas Mas! Kebetulan lagi sepi, sekalian cari bahan gosip baru!",
      "Ayuk Mas Dimas! Asal pulangnya mampir jajan ya haha!",
    ],
    board: ["Asyik numpang gratis! Bentar Mas aku naik!"],
    boardScared: [
      "WOY MAS TUNGGU!! Aku ikut naik, serem banget di sini!!",
    ],
    boarded: ["Mantap udah naik! Mau muter ke mana kita bos?"],
    boardedScared: ["GAS POL MAS!! Nggak kuat aku merinding banget!!"],
    stay: ["Oke Mas, aku liat-liat sekitar sini dulu ya sambil santai!"],
    stayScared: [
      "Duh Mas... yaudah aku di deket Mas aja deh, jangan ditinggal lho!!",
    ],
    leave: ["Oke Mas Dimas, aku balik jaga lapak dulu ya!"],
    leaveScared: [
      "MAKASIH MAS!! Aku cabut balik ke tempat rame sekarang juga!!",
    ],
    idleAsk: [
      "Napa berhenti Mas? Lagi nungguin siapa? Apa aku balik dulu aja?",
    ],
    idleAskHorror: [
      "Mas Dimas... jangan iseng berhenti di sini dong!! Aku balik dulu aja ya?!",
    ],
    exitVeh: ["Sip turun! Enak juga dibonceng Mas Dimas."],
    exitVehHorror: ["Lah kok turun di tempat horor gini sih Mas?!"],
  },
  debt: {
    invite: [
      "Boleh lah Dim, sekalian gua cari angin. Jangan kabur lho ya!",
      "Oke gua ikut! Asal jangan ngajak ke tempat aneh-aneh!",
    ],
    board: ["Sip, bentar gua naik!"],
    boardScared: [
      "WOY DIM TUNGGU!! Gua ikut naik, merinding beneran nih!!",
    ],
    boarded: ["Udah naik, gas jalan!"],
    boardedScared: [
      "Cabut Dim cabut!! Gua berani sama orang, bukan sama gituan!!",
    ],
    stay: ["Oke gua tunggu di deket sini."],
    stayScared: [
      "G-gua bukan takut ya... cuma yaudah gua deket-deket lu dulu deh!",
    ],
    leave: ["Yaudah gua cabut balik dulu ya Dim."],
    leaveScared: [
      "Oke gua cabut duluan!! Kapok ikut lu malem-malem!!",
    ],
    idleAsk: ["Ngapain diem aja Dim? Ada urusan? Gua balik aja nih?"],
    idleAskHorror: [
      "Woy Dim!! Ngapain berhenti di kuburan?! Gua cabut duluan aja ya?!",
    ],
    exitVeh: ["Oke turun."],
    exitVehHorror: ["Beneran lu turun di sini Dim?! Gila lu ya!!"],
  },
  couple: {
    invite: [
      "Wah ayuk Dim! Sekalian jalan santai keliling Sukamaju!",
      "Boleh banget Dim, aku ikut jalan ya!",
    ],
    board: ["Tunggu bentar Dim, aku ikut naik ya!"],
    boardScared: ["DIM TUNGGUIN AKU!! Aku ikut naik jangan ditinggal!!"],
    boarded: ["Udah naik Dim! Jalan santai aja ya biar seru!"],
    boardedScared: ["Cepetan pergi dari sini Dim, aku takut banget!!"],
    stay: ["Oke Dim, aku jalan-jalan kecil di sekitar sini dulu ya!"],
    stayScared: [
      "Huhu yaudah aku tetap deket kamu ya Dim, serem banget di sini...",
    ],
    leave: ["Oke Dim, aku pulang duluan ya! Makasih udah diajak jalan!"],
    leaveScared: ["Makasih Dim!! Aku langsung pulang sekarang ya, bye!!"],
    idleAsk: [
      "Eh Dim, kok berhenti? Ada apa? Apa aku balik duluan aja?",
    ],
    idleAskHorror: [
      "Dim... kok berhenti di sini sih?! Aku merinding banget, aku pulang aja ya?!",
    ],
    exitVeh: ["Oke udah turun! Enak nih anginnya."],
    exitVehHorror: [
      "Ih Dim, kok turun di tempat gelap kayak gini sih?!",
    ],
  },
  kid: {
    invite: [
      "HOREEE!! Ayo Bang Dimas, aku mau ikut jalan-jalan!!",
      "Asyik diajak Bang Dimas! Gas jalan yuk!",
    ],
    board: ["WUIHH NAIK MOTOR!! Tunggu Bang aku ikut naik!!"],
    boardScared: ["BANG DIMAS TUNGGUIN!! AKU TAKUT, IKUT NAIK!!"],
    boarded: ["YEEEY udah naik!! Ngebut dikit dong Bang!!"],
    boardedScared: [
      "CEPETAN GAS BANG!! Ada hantu kayaknya di belakang!!",
    ],
    stay: ["Oke Bang! Aku main-main di sekitar sini dulu ya!"],
    stayScared: [
      "Huhu Bang Dimas jangan jauh-jauh ya... aku mepet Abang aja!",
    ],
    leave: ["Oke Bang Dimas, aku pulang dulu ya sebelum dicariin Ibu!"],
    leaveScared: ["YEEEY PULANG!! Dadaaah Bang Dimas, aku lari pulang!!"],
    idleAsk: [
      "Bang Dimas kok diem aja? Ada apa? Apa aku pulang dulu aja?",
    ],
    idleAskHorror: [
      "Bang... aku takut di sini, pengen pulang ke Ibu aja boleh nggak?!",
    ],
    exitVeh: ["Asyik udah nyampe! Turun nih Bang?"],
    exitVehHorror: [
      "Ih gelap banget Bang, kok kita turun di kuburan?!",
    ],
  },
  kucing: {
    invite: [
      "Meong! 🐾 (seneng diajak jalan, ekor langsung tegak!)",
      "Mrrr~ meong! (ngikutin langkah Dimas dengan santai)",
    ],
    board: ["Meong!! (lari kecil mau lompat naik ke jok!)"],
    boardScared: ["HSSS!! MEOOONG!! (lompat buru-buru ikut naik!)"],
    boarded: [
      "Meong~ 🐾 (duduk manis di jok, ekor goyang-goyang menikmati angin!)",
    ],
    boardedScared: [
      "Mrrr... meong! (jongkok rapat di jok sambil melotot ke belakang!)",
    ],
    stay: ["Meong~ (duduk santai lalu jalan-jalan muter mengendus sekitar)"],
    stayScared: [
      "Mrrr... meong! (bulu masih agak merinding, tetap di dekat kaki Dimas!)",
    ],
    leave: [
      "Meong! (melambai pakai ekor, lalu jalan santai pulang ke teras)",
    ],
    leaveScared: [
      "MEONG!! (langsung ngibrit pulang dari tempat serem!)",
    ],
    idleAsk: [
      "Meong? (nengok ke Dimas: kok berhenti? Mau kasih ikan atau aku pulang aja?)",
    ],
    idleAskHorror: [
      "Mrrr... meoong?! (kuping turun, bulu merinding — ngajak pulang sekarang!)",
    ],
    exitVeh: ["Meong! (lompat turun lincah dari kendaraan)"],
    exitVehHorror: [
      "Hsss... meong! (turun pelan, langsung waspada lihat sekitar yang gelap!)",
    ],
  },
  kambing: {
    invite: ["Mbeeeek! (ikut jalan sambil ngunyah rumput!)"],
    board: ["Mbeek! (jalan cepet mau ikut naik kendaraan!)"],
    boardScared: ["MBEEEEK!! (kaget, langsung lari mau ikut naik!)"],
    boarded: ["Mbeek~ (nongkrong santai di jok kendaraan!)"],
    boardedScared: ["MBEEK!! (pegangan kenceng sambil gemeter!)"],
    stay: ["Mbeek~ (jalan muter-muter nyari rumput di deket Dimas)"],
    stayScared: [
      "M-mbeek... (tetap di deket Dimas sambil lihat kanan-kiri!)",
    ],
    leave: ["Mbeeeek! (jalan balik ke pinggir sawah)"],
    leaveScared: ["MBEEEK!! (lari pulang ke kandang!)"],
    idleAsk: [
      "Mbeek? (kok berhenti? Ada rumput enak atau balik ke sawah aja?)",
    ],
    idleAskHorror: [
      "M-mbeeek?! (merinding di kuburan, ngajak balik ke sawah!)",
    ],
    exitVeh: ["Mbeek! (turun dengan santai)"],
    exitVehHorror: ["Mbeeek?! (kaget turun di tempat gelap!)"],
  },
};

export const COMP_PLACE_LINES: Record<string, string[]> = {
  tpu_night: [
    "Eh Dim... ini beneran kita ke TPU Sukamaju malam-malam?! Bulu kudukku langsung berdiri semua...",
    "Kuburannya sepi banget, Dim... lampu makamnya aja kedip-kedip serem gitu!",
    "D-Dim, jangan jalan terlalu jauh dari aku ya... merinding pol di sini!",
  ],
  rumahtua_night: [
    "Rumah kosong tua itu kan yang katanya angker banget, Dim?! Jangan deket-deket banget dong...",
    "Jendelanya gelap banget, kayak ada yang ngintip dari dalam, Dim...",
  ],
  bambu_night: [
    "Kebun bambunya gelap banget, Dim... denger gesekan daunnya aja udah bikin merinding!",
    "Katanya jangan lewat kebun bambu malam-malam, Dim... kamu sengaja nakut-nakutin aku ya?!",
  ],
  tpu_day: [
    "Oh lewat TPU Sukamaju ya, kalau siang sih adem, coba malam pasti serem banget!",
  ],
  rumahtua_day: [
    "Itu rumah Belanda tua yang kosong puluhan tahun ya? Siang aja aura-nya udah agak mistis...",
  ],
  bambu_day: [
    "Rimbun banget kebun bambunya, anginnya semilir enak sih kalau siang!",
  ],
  alun: [
    "Alun-Alun Sukamaju rame banget ya, pohon beringin kembarnya gede banget!",
    "Enak nih jalan-jalan di Alun-Alun, nanti mampir jajan bakso yuk!",
  ],
  warteg: [
    "Lewat Warteg Bahagia! Jadi pengen makan nasi rames sama kerupuk nih, Dim.",
  ],
  pasar: [
    "Pasar Sukamaju selalu ramai ya, bau gorengannya kecium sampai sini!",
  ],
  kampus: [
    "Wah Universitas Suka Maju! Kampus kita kelihatan megah banget dari sini.",
  ],
  kos: ["Balik ke sekitar Kos Bu Ratmi nih, suasananya selalu bikin kangen!"],
  supermarket: [
    "Supermarket Hemat! Ingat nggak waktu diskon kemarin antreannya panjang banget?",
  ],
  minimarket: [
    "Minimarket 24 Jam, enak nih kalau malam-malam pengen beli kopi dingin.",
  ],
  stasiun: [
    "Stasiun Sukamaju! Relnya panjang banget, semoga keretanya nggak bikin kaget ya.",
  ],
  sungai: [
    "Kali Sukamaju airnya deras juga ya, dari atas jembatan pemandangannya cakep!",
  ],
  sawah: [
    "Sawahnya luas dan seger banget dilihat, angin desanya berasa banget, Dim!",
  ],
  masjid: [
    "Masjid Agung Al-Ikhlas kelihatan teduh dan adem banget ya halamannya.",
  ],
  gereja: [
    "Gereja Kasih Sukamaju arsitekturnya klasik banget ya, rapi halamannya.",
  ],
  warnet: [
    "Warnet & Rental PS! Dulu sering banget nongkrong main bola sampai lupa waktu di sini.",
  ],
  spbu: [
    "SPBU Sukamaju, jangan lupa cek bensin kalau lagi muter-muter jauh, Dim!",
  ],
  menara: [
    "Menara BTS tinggi amat ya, pantes sinyal di daerah sini penuh terus.",
  ],
};

export const COMP_HORROR_AUDIO_LINES: Record<string, string[]> = {
  crack_branch: [
    "AAA!! Suara ranting patah barusan!! Ada yang nginjek di semak-semak, Dim!!",
    "KREK!! KAMU DENGER NGGAK BARUSAN?! Ada sesuatu di balik semak, aku deket kamu ya Dim!!",
  ],
  whispering_lady: [
    "Ssst... Dim, kamu denger nggak?! Kayak ada suara cewek bisik-bisik di belakang kita!!",
    "Hiiih... ada yang bisik-bisik lirih banget di sampingku, Dim!! Jangan tinggalin aku!!",
  ],
  crying_lady: [
    "Hiiih... itu suara perempuan nangis kan?! Jangan bilang itu... Dim, aku di deket kamu aja deh!!",
    "Dim... kok ada suara cewek nangis pelan banget dari arah gelap sana?! Merinding banget!!",
  ],
  ghost_laugh: [
    "WAAAH!! BARUSAN ADA YANG KETAWA LIRIH BANGET!! Merinding pol aku, Dim!!",
    "ITU BUKAN SUARA ORANG, DIM!! Ada yang ketawa pelan di deket sini!!",
  ],
  tpu_lamp_flicker: [
    "Lampu makamnya kedip-kedip mati sendiri!! Biasanya di film horor abis ini muncul sesuatu, Dim!!",
    "Aduh lampunya mati-nyala lagi!! Jangan bercanda deh Dim, serem beneran ini!!",
  ],
  thunder_clap: [
    "ASTAGA PETIRNYA!! Kaget banget, jantungku mau copot, Dim!!",
    "WAAH GELEDEKNYA KERAS BANGET!! Mana langitnya gelap banget lagi!!",
  ],
  owl: ["Huuuh... itu cuma suara burung hantu kan... kan, Dim?!"],
};

export const CAT_HORROR_AUDIO_LINES: Record<string, string[]> = {
  crack_branch: [
    "HSSS!! MEOONG!! (kuping tegak denger ranting patah, bulu langsung ngembang!)",
  ],
  whispering_lady: [
    "Mrrrr... hsss!! (melotot ke ruang kosong seolah melihat sesuatu di belakang Dimas!)",
  ],
  crying_lady: [
    "Meooong... (telinga turun, gemetar di dekat kaki Dimas!)",
  ],
  ghost_laugh: [
    "HSSSS!! MEOOONG!! (ekor mengembang gede banget, langsung waspada!)",
  ],
  tpu_lamp_flicker: [
    "Meong?! (mendongak curiga ke lampu makam yang kedip-kedip!)",
  ],
  thunder_clap: ["MEONG!! (loncat kaget denger suara petir keras!)"],
  owl: ["Mrrr... (nengok ke atas pohon denger burung hantu!)"],
};

export const FLEE_LINES: Record<string, string> = {
  nightguard:
    "TOLOOONG!! BENERAN POCONG KESAMBET!! SEMBUNYI BALIK TEMBOK!!",
  elder: "ASTAGFIRULLAH!! KAGET BANGET, NGUMPET BALIK BANGUNAN DULU!!",
  couple: "HIIIIIH!! ORANG ANEH, NGUMPET DULU YUK!!",
  strict: "WADUH KESAMBET NIH ANAK!! CARI TEMBOK BUAT BERLINDUNG!!",
  debt: "AMPUN!! JANGAN DEKET-DEKET, SAYA NGUMPET DULU!!",
  animal: "MEOOONG!! (KABUR NGUMPET BALIK TEMBOK!!)",
  default: "WAAAH SEREM BANGET!! SEMBUNYI BALIK TEMBOK DULU!!",
};

export const PEEK_LINES: Record<string, string> = {
  nightguard:
    "Hiiih... ngintip dari balik tembok dulu, masih loncat-loncat nggak ya dia?!",
  elder:
    "Duh ngintip dari pojok bangunan dulu... udah tenang belum ya Nak Dimas?",
  couple: "Ih aku ngintip dari balik tembok aja... serem banget sumpah...",
  animal: "Meong... (ngintip dari balik pojok tembok sambil waspada)",
  default: "Ngintip dari balik tembok dulu ah... udah normal belum sih dia?",
};

export const RETURN_LINES: Record<string, string> = {
  nightguard:
    "Fiuuh... kayaknya udah aman, keluar dari persembunyian balik ke Pos Ronda ah...",
  default: "Fiuuh... kayaknya udah aman, keluar ah balik lagi...",
};

export const DYNAMIC_SOCIAL_LINES = [
  "Eh, harga cabai di Pasar Sukamaju naik lagi ya hari ini?",
  "Sore-sore gini Alun-Alun adem banget buat nongkrong!",
  "Udah lihat Gereja baru di Jl. Kampus belum? Megah banget!",
  "Tadi KRL lewat kenceng banget, palang pintu sampe bunyi terus!",
  "Yuk nanti mampir makan di Warteg Bahagia, sambelnya juara!",
  "Syukur sekarang perempatan ada lampu merah, udah nggak macet lagi!",
  "Katanya Terminal Bus sekarang puterannya makin luas ya!",
  "Hati-hati ya, langitnya kayaknya bentar lagi mau mendung nih.",
];

export const DYNAMIC_RAIN_LINES = [
  "Waduh hujan deres!! Buruan cari tempat neduh dulu!",
  "Aduh lupa bawa payung! Bisa basah kuyup nih!",
  "Hujannya turun tiba-tiba banget, lari dulu ah!",
  "Brrr... dingin banget kehujanan di Sukamaju!",
];

export const DYNAMIC_DODGE_LINES = [
  "Woi pelan-pelan Mas!! Hampir keserempet nih!",
  "Awas!! Minggir dulu deh daripada ketabrak!",
  "Waduh ngebut amat sih Dimas, remnya masih pakem kan?!",
  "Eh minggir-minggir!! Ada pembalap Sukamaju lewat!",
];

export function pickReaction(
  n: NpcRecord,
  eventKey: string,
  stepIndex = 0,
): ReactionEntry | null {
  const custom = CUSTOM_REACTIONS[n.cfg.name]?.[eventKey];
  const fallback =
    ARCHETYPE_REACTIONS[n.cfg.trait || "friendly"]?.[eventKey];
  const list = custom || fallback;
  if (!list || !list.length) return null;
  return list[Math.min(stepIndex, list.length - 1)];
}
