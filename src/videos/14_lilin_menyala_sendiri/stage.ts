// stage.ts — Lilin yang Menyala Sendiri (10 Des 2026)
// 3D Engine v1 · 1 DUNIA (gereja kampung, KampungWorld, fasad
// "GEREJA" ungu + rumah penjaga "RUMAH ANDI") + 4 ZONA + perubahan
// waktu (subuh workshop/MOOD 0,85 -> pagi day -> siang day ->
// sore golden -> subuh workshop/MOOD 0,85 -> pagi day).
// Zona: Z1 altar gereja (lilin + salib + jendela kaca warna, di
// dalam bengkel kit yang dijadikan nave: papan perkakas ditutup
// jendela kaca warna, meja kerja biru ditutup taplak altar ungu,
// ban ditutup kotak persembahan), Z2 halaman gereja (bangku batu +
// pohon + menara salib), Z3 rumah penjaga (dapur kecil + korek +
// jam dinding), Z4 jalan kampung (aspal + tiang listrik).
//
// Peta dunia (KampungWorld): fasad rumah x -29..-19 (z 1,2..1,7,
// papan "RUMAH ANDI" di z 1,73 y 2,45), trotoar z 0..12, jalan z
// 12..21,2, gereja x 15..29 (muka selatan terbuka, papan "GEREJA"
// di z 5,52 y 3,0, altar di z 2,6..3,2, menara di atap).
//
// Lilin altar hero (prop berdetail, Poin 36): badan putih chunky
// (r 0,035 — 50% lebar frame ECU) + tetesan lilin + dudukan
// kuningan + API MENYALA (kerucut oranye + kuning + inti putih,
// MeshBasicMaterial supaya terbaca di TOD subuh yang gelap).
// Di atas altar (22, 1,08, 2,9) selama hook–penjelasan + end;
// di temu (subuh) ia MATI sampai kata "menyalakan" — korek api
// terlihat di sumbu sampai saat itu, lalu api muncul.
// Korek api di atas altar (21,45, 1,08, 3,0) adalah petunjuk
// (papan bukti, Poin 28 — korek masih ada di altar padahal Pak Bendahara
// bilang korek masih di rumah).
//
// Pemeran (RECAST 10 Des 2026, perintah L "karakternya sama terus,
// bosen" — wajah BARU paket v4, bukan Kunci/Payung): preacher = Pak
// Damar (utama, BARU — suit gelap + fedora hitam; jubah TIDAK ADA di
// v4, preacher v4 identik dengan kit kerja — lihat KIT_ADDITIONS);
// pekerja = Andi si penjaga gereja (penyebab, caping + rompi hijau);
// sedyatmo = Pak Sedyatmo (korban 1, peci + jas krem + kacamata);
// clerk = Pak Bendahara (korban 2 + penyelidik, bowler + rompi emas
// + kacamata); man + shopper = jemaat figuran (bukan youngwoman —
// youngwoman muncul di Payung).
// Poin 33: CU/MCU HANYA idle/proud/lookSide; pose `talk` DILARANG
// di CU/MCU; `talk: true` (viseme mulut) terpisah dan tetap boleh.
// Aksi 'walk' hanya di WS/MS (bukan CU/MCU).
import {TOTAL, shotAt, W, cl, sm01} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {seq, type PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';

export {TOTAL, shotAt};
export type Stage = {
  people: PersonP[];
  carts: CartP[];
  extra: string[];
  cars: CarP[];
  meters: MeterP[];
  things: Things;
  clock: number;
  nStoryCars: number;
  /** lilin altar hero: posisi (asal di bawah dudukan, y = atas altar) + api menyala/tidak + api besar (end) */
  lilin: {p: [number, number, number]; lit: boolean; flameBig: boolean};
  /** korek api di sumbu lilin — hanya di temu sebelum "menyalakan" */
  korek: boolean;
};

type V3 = [number, number, number];

// Pergerakan berjalan: lerp garis lurus selama [a, b] (lf lokal).
function walkP(x0: number, z0: number, x1: number, z1: number, a: number, b: number, lf: number): V3 {
  const u = cl((lf - a) / (b - a), 0, 1);
  return [x0 + (x1 - x0) * u, 0, z0 + (z1 - z0) * u];
}

// Lilin hero di atas altar (asal bawah dudukan, y = atas taplak altar 1,08).
const ALTAR: V3 = [22, 1.08, 2.9];
// Bangku batu halaman gereja Z2 (Andi di end) — Andi berdiri 0,45 m
// di SELATAN bangku (18, 0, 8,7), bukan di atasnya (solid bangku
// z 7,75..8,25 — berdiri di dalamnya = LOGIC).
const BANGKU: V3 = [18, 0, 8.7];

export function stage(f: number): Stage {
  const s = shotAt(f);
  const shot = s.name;
  const lf = s.lf;
  const P: PersonP[] = [];
  const K: CarP[] = [];
  const Mt: MeterP[] = [];
  let clock = 7; // pagi
  let lilin: Stage['lilin'] = {p: ALTAR, lit: true, flameBig: false};
  let korek = false;

  if (shot === 'hook') {
    // Z1 altar (subuh gelap, workshop/MOOD 0,85): WS interior altar
    // (Andi + lilin menyala + jendela kaca warna — lilin sudah
    // menyala padahal belum ada yang datang); MCU Andi saat "satu";
    // ECU lilin saat "menyala" (motif hero, Poin 20); WS eksterior
    // gereja saat "sebelum" (menara + salib + papan GEREJA, halaman
    // masih sepi — pendeta belum datang).
    clock = 5;
    P.push(
      {
        who: 'pekerja', p: [20.5, 0, 4.6],
        talk: lf >= W('hook', 'menyala'),
        ...seq(lf, [[0, 'idle', 'neutral'], [W('hook', 'menyala'), 'idle', 'happy']]),
      },
    );
  } else if (shot === 'tokoh') {
    // Z1 altar (pagi): MCU Pak Damar ("Lilin itu ada di altar");
    // MS Damar + Andi saat "Pak"; CU lilin saat "berkhotbah".
    clock = 7;
    P.push(
      {
        who: 'preacher', p: [22.5, 0, 4.6],
        talk: lf >= W('tokoh', 'Lilin'),
        ...seq(lf, [[0, 'idle', 'neutral'], [W('tokoh', 'Damar'), 'idle', 'proud']]),
      },
      {
        who: 'pekerja', p: [20.5, 0, 4.6],
        ...seq(lf, [[0, 'idle', 'neutral'], [W('tokoh', 'berkhotbah'), 'lookSide', 'neutral']]),
      },
      {who: 'sedyatmo', p: [23.5, 0, 4.8], ...seq(lf, [[0, 'idle', 'neutral']])},
    );
  } else if (shot === 'korban1') {
    // Z2 -> Z1 (pagi): WS travelling mengikuti Pak Sedyatmo berjalan
    // dari halaman ke altar (4,4 m / sampai pada "sudah"); CU Pak Sedyatmo
    // saat "sudah" (kaget — lilin sudah menyala); MCU OVER-SHOULDER
    // Pak Sedyatmo -> Pak Damar saat "padahal" (pola Payung F10: pengamat
    // 1,5 m di barat subjek, kamera az -90 fov 22 — Pak Sedyatmo teleport
    // ke (21,0, 5,0) tepat pada cut F9->F10, key F9 dan F10
    // track: 0). Andi di (16,0, 4,8) — di BELAKANG kamera F10,
    // supaya tidak jadi elips raksasa di bidang samping kamera
    // (pola Kunci REV gates v1).
    clock = 7;
    const sedyatmoP = walkP(24.0, 9.0, 23.5, 4.6, 0, W('korban1', 'sudah'), lf);
    const diAltar = lf >= W('korban1', 'padahal');
    P.push(
      {
        who: 'sedyatmo', p: diAltar ? [21.0, 0, 5.0] : sedyatmoP,
        talk: lf >= W('korban1', 'sudah'),
        ...seq(lf, [
          [0, 'walk', 'neutral'],
          [W('korban1', 'sudah'), 'idle', 'worried'],
          [W('korban1', 'padahal'), 'idle', 'shock'],
        ]),
        sweat: lf >= W('korban1', 'sudah'),
      },
      {
        who: 'preacher', p: [22.5, 0, 4.6],
        ...seq(lf, [[0, 'idle', 'neutral'], [W('korban1', 'padahal'), 'lookSide', 'neutral']]),
      },
      {who: 'pekerja', p: [16.0, 0, 4.8], ...seq(lf, [[0, 'idle', 'neutral']])},
    );
  } else if (shot === 'korban2') {
    // Z2 -> Z1 (pagi): MS travelling mengikuti Pak Bendahara berjalan dari
    // halaman ke altar (3,9 m / sampai pada "menyala,"); CU Pak Bendahara
    // WHIP PAN saat "menyala," (gaya B — 1 whip video ini); ECU
    // lilin + korek saat "korek" (papan bukti, Poin 28 — korek ada
    // di altar padahal Pak Bendahara bilang korek masih di rumah).
    clock = 7;
    const bendaharaP = walkP(20.0, 9.5, 19.5, 5.6, 0, W('korban2', 'menyala,'), lf);
    P.push(
      {
        who: 'clerk', p: bendaharaP,
        talk: lf >= W('korban2', 'menyala,'),
        ...seq(lf, [
          [0, 'walk', 'neutral'],
          [W('korban2', 'menyala,'), 'idle', 'worried'],
          [W('korban2', 'korek'), 'idle', 'shock'],
        ]),
        sweat: lf >= W('korban2', 'menyala,'),
      },
      {
        who: 'preacher', p: [23.0, 0, 8.0],
        ...seq(lf, [[0, 'idle', 'neutral'], [W('korban2', 'menyala,'), 'lookSide', 'neutral']]),
      },
      {who: 'pekerja', p: [22.0, 0, 8.2], ...seq(lf, [[0, 'idle', 'neutral']])},
      {who: 'sedyatmo', p: [24.5, 0, 8.1], ...seq(lf, [[0, 'idle', 'worried']])},
    );
  } else if (shot === 'semua') {
    // Z1 altar (siang): WS semua jemaat heran (6 orang, busur
    // dangkal); MCU Andi saat "hanya" (ia melirik ke lilin — ia
    // tahu rahasianya); CU lilin saat "menyala".
    clock = 10;
    P.push(
      {
        who: 'preacher', p: [22.5, 0, 4.6],
        talk: lf >= W('semua', 'Semua'),
        ...seq(lf, [[0, 'idle', 'neutral'], [W('semua', 'heran,'), 'idle', 'confused']]),
      },
      {
        who: 'pekerja', p: [20.5, 0, 4.6],
        ...seq(lf, [[0, 'idle', 'neutral'], [W('semua', 'hanya'), 'lookSide', 'neutral']]),
      },
      {who: 'sedyatmo', p: [23.5, 0, 4.8], ...seq(lf, [[0, 'idle', 'worried']])},
      {who: 'clerk', p: [24.0, 0, 5.0], ...seq(lf, [[0, 'idle', 'worried']])},
      {who: 'man', p: [26.0, 0, 4.8], ...seq(lf, [[0, 'idle', 'confused']])},
      {who: 'shopper', p: [25.0, 0, 4.6], ...seq(lf, [[0, 'idle', 'worried']])},
    );
  } else if (shot === 'selidik') {
    // Z3 -> Z1 (sore golden): WS rumah penjaga (Pak Bendahara di depan
    // rumah Andi — Andi tidak ada di rumah); Pak Bendahara "menyebrang
    // ke gereja" di antara cut F17->F18 (teleport pada cut, pola
    // Payung F17->F18); WS OVER-SHOULDER Pak Bendahara -> Andi saat
    // "mengintip" (pola Payung F18: pengamat 2,0 m di selatan
    // subjek, kamera az -30 fov 22, ukuran WS supaya kamera jauh
    // ~12,7 m dan pengamat masuk di tepi kanan frame); CU Pak Bendahara
    // saat "melihat" (gaze cam).
    clock = 17;
    const diGereja = lf >= W('selidik', 'mengintip');
    P.push(
      {
        who: 'clerk', p: diGereja ? [20.5, 0, 6.6] : [-24.0, 0, 3.6],
        ...seq(lf, [
          [0, 'idle', 'neutral'],
          [W('selidik', 'mengintip'), 'idle', 'suspicious'],
          [W('selidik', 'melihat'), 'idle', 'determined'],
        ]),
        gaze: lf >= W('selidik', 'melihat') ? 'cam' : undefined,
      },
      {
        who: 'pekerja', p: [20.5, 0, 4.6],
        ...seq(lf, [[0, 'idle', 'neutral'], [W('selidik', 'mengintip'), 'lookSide', 'neutral']]),
      },
      {who: 'preacher', p: [23.5, 0, 4.6], ...seq(lf, [[0, 'idle', 'neutral']])},
      {who: 'sedyatmo', p: [24.5, 0, 4.8], ...seq(lf, [[0, 'idle', 'neutral']])},
      {who: 'man', p: [22.5, 0, 5.0], ...seq(lf, [[0, 'idle', 'neutral']])},
    );
  } else if (shot === 'temu') {
    // Z1 altar (SUBUH, workshop/MOOD 0,85): EWS spektakel Andi
    // kecil di bawah atap gereja besar + cahaya lilin (Poin 23);
    // CU LOW-ANGLE Andi saat "penjaga" (el -2 — sudut ekstrem
    // video ini, Poin 24); ECU lilin saat "menyalakan" — api BARU
    // muncul di kata itu (lilin mati + korek di sumbu sebelumnya,
    // key track: 0); MCU Andi saat "setiap".
    // Lilin: mati sampai W('temu','menyalakan'), lalu menyala.
    clock = 5;
    const menyala = lf >= W('temu', 'menyalakan');
    lilin = {p: ALTAR, lit: menyala, flameBig: false};
    korek = !menyala;
    P.push(
      {
        who: 'pekerja', p: [20.5, 0, 4.6],
        talk: lf >= W('temu', 'Ternyata'),
        ...seq(lf, [
          [0, 'idle', 'neutral'],
          [W('temu', 'penjaga'), 'idle', 'worried'],
          [W('temu', 'menyalakan'), 'idle', 'happy'],
        ]),
      },
    );
  } else if (shot === 'penjelasan') {
    // Z1 altar (pagi): MCU Pak Damar menjelaskan "Yang menyalakan
    // lilin itu bukan keajaiban"; CU Andi saat "tangan" (bangga —
    // tangannya yang tidak mau gereja gelap); MCU Pak Damar dari
    // sisi lain saat "gelap" (az -15 — rotasi sudut).
    clock = 7;
    P.push(
      {
        who: 'preacher', p: [22.5, 0, 4.6], talk: true,
        ...seq(lf, [[0, 'idle', 'neutral'], [W('penjelasan', 'tangan'), 'idle', 'proud']]),
      },
      {
        who: 'pekerja', p: [20.5, 0, 4.6],
        ...seq(lf, [[0, 'idle', 'neutral'], [W('penjelasan', 'tangan'), 'idle', 'proud'], [W('penjelasan', 'gelap'), 'idle', 'happy']]),
      },
      // REV gates v1: Pak Sedyatmo di (23,5, 4,4) wajahnya terpotong tepi frame
      // F24 (EDGE x39) — ia pindah ke strip utara altar (25,5, 2,0),
      // di luar frame F24/F25/F26. Pak Bendahara tidak ada di beat ini (pulang).
      {who: 'sedyatmo', p: [25.5, 0, 2.0], ...seq(lf, [[0, 'idle', 'happy']])},
    );
  } else if (shot === 'end') {
    // Z2 -> Z1 (pagi cerah): MS Andi di bangku batu halaman saat
    // "Minggu depannya"; ECU lilin api BESAR saat "lilin," (api
    // 1,4x — lilin tidak pernah padam lagi); FS grup 6 orang saat
    // "dan" (Andi teleport bangku -> gereja tepat pada cut F28->F29,
    // key F28 dan F29 track: 0); CU Andi tersenyum ke kamera saat
    // "lebar" (penutup, pola Payung).
    // Grup SATU BUSUR DANGKAL (z 4,6..5,0, tanpa yang berdiri di
    // depan subjek CU): Pak Bendahara + Pak Sedyatmo + Damar + Andi + Pak Bendahara +
    // jemaat (pola Payung end — FGBLOCK 74-100% bila ada yang di
    // depan subjek CU).
    clock = 7;
    lilin = {p: ALTAR, lit: true, flameBig: true};
    const diGereja = lf >= W('end', 'dan');
    P.push(
      {
        who: 'pekerja', p: diGereja ? [24.0, 0, 4.6] : BANGKU,
        gaze: diGereja ? 'cam' : undefined,
        talk: lf >= W('end', 'Andi'),
        ...seq(lf, [
          [0, 'idle', 'neutral'],
          [W('end', 'dan'), 'idle', 'happy'],
        ]),
      },
      {who: 'preacher', p: [22.5, 0, 4.6], gaze: 'cam', talk: lf >= W('end', 'Pak'), ...seq(lf, [[0, 'idle', 'happy']])},
      {who: 'sedyatmo', p: [21.0, 0, 4.8], gaze: 'cam', ...seq(lf, [[0, 'idle', 'happy']])},
      {who: 'clerk', p: [25.0, 0, 4.8], gaze: 'cam', ...seq(lf, [[0, 'idle', 'happy']])},
      {who: 'shopper', p: [25.8, 0, 5.0], gaze: 'cam', ...seq(lf, [[0, 'idle', 'happy']])},
      {who: 'man', p: [19.5, 0, 5.0], gaze: 'cam', ...seq(lf, [[0, 'idle', 'happy']])},
    );
  }

  autoGaze(P, Mt);
  return {
    people: P,
    carts: [],
    extra: [],
    cars: K,
    meters: Mt,
    things: {},
    clock,
    nStoryCars: K.length,
    lilin,
    korek,
  };
}
