// Continuous camera takes for "Lilin yang Menyala Sendiri" (10 Des 2026)
// Aturan tonton ulang (TONTON_ULANG.md + WORKFLOW_GABUNGAN §3.2/§3.3/§3.6):
//   - 1 DUNIA (gereja kampung) + 4 ZONA + perubahan waktu (subuh
//     workshop/MOOD 0,85 -> pagi day -> siang day -> sore golden ->
//     subuh workshop/MOOD 0,85 -> pagi day).
//   - GAYA B hard-cut: 1 beat = 3-4 framing; total 30 framing,
//     rata-rata ~1,77 dtk/framing; travelling internal antar key di
//     dalam take (dolly/arc), snap cut antar zona/subjek; TANPA
//     dissolve (engine tidak punya dissolve).
//   - Rotasi skala: 7 dari 7 ukuran dipakai (ECU 4, CU 8, MCU 7, MS 3,
//     FS 1, WS 6, EWS 1).
//   - 2 framing berurutan harus beda minimal 1 dari skala/sudut/gerak;
//     boleh mirip bila subjek/detail berubah, maksimal 2 berturut-turut.
//   - Kosakata move engine: 'arc' | 'pullpush' | 'pan' | 'dolly' | 'whip';
//     push-in/crane/tilt adalah PARAMETER (push, crane, el), bukan move.
//   - Caption 1-2 kata (engine sudah benar); kuning BELUM ADA di engine 3D.
//   - Push-in (push >= 1,05): 13/30 framing (43%, maks 50%). Move eksplisit:
//     dolly x19, arc x1, whip x1 = 21; 9 kunci pertama tiap take tanpa move.
//     'crane' di F29 FS end adalah PARAMETER (crane 2), bukan move.
//   - ATURAN smooth/track: SETIAP key memakai smooth: 0 (tanpa blend antar
//     key). Key yang subjek/anggota grupnya teleport di/±2 frame dari
//     waktu key wajib track: 0 — di sini F9 + F10 (Pak Sedyatmo teleport ke
//     (21,0, 5,0) tepat pada cut F9->F10), F17 + F18 (Pak Bendahara teleport
//     rumah -> gereja tepat pada cut F17->F18), F22 (api lilin BARU
//     muncul tepat pada kata "menyalakan"), F28 + F29 (Andi teleport
//     bangku -> gereja tepat pada cut F28->F29).
//     Key lain memakai track: 2.
//   - EWS hanya untuk subjek TUNGGAL/rapat (pola Pesulap: EWS selidik =
//     1 orang, fov 22). Grup LEBAR di EWS fov 22 mendorong kamera
//     melewati far plane 80 m sehingga wajah ter-CROP. Establishing grup
//     = WS fov 55, dan grup dirapatkan. EWS di sini: F20 Andi sendiri,
//     fov 50 (bukan 22 — aman dari far plane).
//   - Lilin hero adalah PROP (bukan karakter): rect per posisi —
//     lilin (altar, CU F7/F16), lilinECU (rect KHUSUS ECU, F3/F22/F28),
//     korekECU (lilin + korek di altar, F13), rumahAndi (fasad rumah
//     penjaga, F17 WS, digabung dengan Pak Bendahara).
//     Posisi stage HARUS sama dengan rect itu pada key yang memakainya.
//     REV Poin 36: lilin dibuat CHUNKY (badan r 0,035 = 0,07 m lebar,
//     dudukan kuningan 0,12 m, tinggi total 0,33 m incl. api) supaya di
//     ECU badan + api = ~50% lebar frame — lilin asli yang kurus TIDAK
//     BISA utuh + >=40% lebar dalam frame 9:16. Rect ECU 0,14 x 0,40 m
//     (badan 0,07/0,14 = 50% lebar frame saat tinggi memenuhi frame).
//     Api (kerucut oranye r 0,022) = ~31% lebar frame ECU + glow.
//   - Over-shoulder F10 (pola Payung F10): subjek Pak Damar,
//     pengamat Pak Sedyatmo 1,5 m di baratnya di az -90, kamera az -90
//     fov 22 (TELE) — pengamat di tepi frame, pipi tidak meledak. EDGE
//     warning di sini EXPECTED — jangan "memperbaiki" sampai efek
//     over-shoulder-nya hilang. Verifikasi dengan still.
//   - Over-shoulder F18 (pola Payung F18, dibalik: subjek ORANG,
//     bukan prop): subjek Andi, pengamat Pak Bendahara 2,0 m di SELATAN
//     Andi (20,5, 6,6) di az 0, kamera az -30 fov 22 — 30° selisih.
//     Ukuran WS (bukan MCU) supaya kamera jauh ~12,7 m dan pengamat
//     masuk di tepi kanan frame (MCU fov 22 hanya 4 m — pengamat 2,4 m
//     dari kamera akan di luar frame). Verifikasi dengan still.
//   - Framing kunci (over-shoulder, ECU reveal) minimal ~1,2 dtk;
//     ECU insert WAJIB hold >= 0,3 dtk, ideal >= 0,5 dtk (pelajaran
//     Kapur: ECU hold 0,09 dtk jadi flash, prop keluar frame).
//     Hold ECU di sini: F3 0,8 dtk, F13 1,6 dtk, F22 1,2 dtk, F28 0,4 dtk
//     (F28 minimum 0,3 dtk — api besar 1,4x terbaca cepat).
//   - Setiap key set arc: 0 (pola Keranjang v2 — ARC_DRIFT ±5° berbahaya
//     di dekat fasad dan atap gereja), termasuk F21 (move 'arc', arc: 0
//     — sama seperti kode Kunci F21 yang terverifikasi; angka "arc 1,2"
//     hanya ada di komentar Kunci, bukan di kodenya).
//   - Travelling LAMBAT hanya di dalam satu zona/subjek (F8 WS mengikuti
//     Pak Sedyatmo berjalan 4,4 m; F11 MS mengikuti Pak Bendahara berjalan 3,9 m);
//     pindah zona/subjek = SNAP CUT (dolly 0,15-0,5 dtk).
//
// DAFTAR FRAMING per beat (zona | skala | az/el | gerak):
//   hook       Z1 subuh  WS altar az 0 el 10 fov 55 hold
//                        -> MCU Andi az 20 el 4 dolly 0,5
//                        -> ECU lilin az 0 el 5 dolly 0,15 (snap)
//                        -> WS eksterior az -35 el 6 fov 55 dolly 0,3 (snap)
//   tokoh      Z1 pagi   MCU Pak Damar az -20 el 4 hold
//                        -> MS Damar+Andi az 20 el 4 dolly 0,8
//                        -> CU lilin az 0 el 5 dolly 0,5
//   korban1    Z2->Z1    WS Pak Sedyatmo berjalan az 0 el 6 fov 55 hold (travelling)
//                        -> CU Pak Sedyatmo az 15 el 4 dolly 0,3 (snap)
//                        -> MCU over-shoulder Damar az -90 el 4 fov 22 dolly 0,3
//   korban2    Z2->Z1    MS Pak Bendahara berjalan az -15 el 4 hold (travelling)
//                        -> CU Pak Bendahara WHIP az 15 el 4 whip 0,3
//                        -> ECU lilin+korek az 0 el 5 dolly 0,5
//   semua      Z1 siang  WS jemaat az 0 el 12 fov 55 hold
//                        -> MCU Andi az -20 el 4 dolly 0,5
//                        -> CU lilin az 0 el 5 dolly 0,6
//   selidik    Z3->Z1    WS rumah Andi az 45 el 6 fov 55 hold
//                        -> WS over-shoulder Andi az -30 el 4 fov 22 dolly 0,15 (snap)
//                        -> CU Pak Bendahara az 20 el 4 dolly 0,3 (snap)
//   temu       Z1 subuh  EWS Andi az 0 el 12 fov 50 hold (spektakel Poin 23)
//                        -> CU low-angle Andi az 30 el -2 move arc (sudut ekstrem Poin 24)
//                        -> ECU lilin dinyalakan az 0 el 5 dolly 0,15 (snap)
//                        -> MCU Andi az -15 el 4 dolly 0,3
//   penjelasan Z1 pagi   MCU Pak Damar az 25 el 4 hold
//                        -> CU Andi az 20 el 4 dolly 0,4
//                        -> MCU Pak Damar az -15 el 4 dolly 0,3
//   end        Z2->Z1    MS Andi di bangku az -15 el 4 hold
//                        -> ECU lilin api besar az 0 el 5 dolly 0,5 (snap)
//                        -> FS grup az -10 el 5 fov 56 crane 2 dolly 0,5
//                        -> CU Andi az 15 el 4 dolly 0,5 (penutup)
// Zona: Z1 altar gereja, Z2 halaman gereja, Z3 rumah penjaga, Z4 jalan kampung.
// Pindah zona: Z2->Z1 (korban1 F8), Z2->Z1 (korban2 F11), Z1->Z3 (selidik F17),
// Z3->Z1 (selidik F18), Z2->Z1 (end F28) = 5x.
// Waktu: subuh (hook) -> pagi (tokoh–korban2) -> siang (semua) ->
// sore golden (selidik) -> subuh (temu) -> pagi (penjelasan–end).
//
// Wajib ada (TONTON_ULANG §5): wide/establishing ✓ (WS hook/tokoh/korban1/
// semua/selidik, FS end, EWS temu), low angle ✓ (temu F21 el -2), high
// angle/crane ✓ (crane 2 end, el 10-14 hook/semua/temu),
// over-shoulder ✓ (korban1 F10, selidik F18), ECU insert prop ✓ (F3,
// F13, F22, F28 — ecu: true).
//
// ECU pada prop memakai rect GROUP — framing ketat yang benar; opsi
// ecu: true membebaskan checker head-box. Rect ECU HARUS mencakup prop
// UTUH + konteks (pola Kopi: rect tepat sebesar prop membuat kamera
// terlalu dekat dan prop jadi dinding blur).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {
  // Lilin altar hero di atas taplak altar (22, 1,08, 2,9) — badan
  // putih r 0,035 (y 1,10..1,32), dudukan kuningan r 0,06 (y
  // 1,08..1,10), api oranye+kuning (y 1,34..1,41).
  // Rect ini dipakai CU (F7, F16) — framing lebar + konteks altar.
  // CATATAN (temuan Payung): PROPS[1] adalah HALF-EXTENT (engine
  // memakai p ± h sebagai titik-titik framing) — BUKAN ukuran penuh.
  lilin: [[22, 1.25, 2.9], [0.11, 0.21, 0.06]],
  // Rect KHUSUS ECU untuk lilin (F3, F22, F28): half-extent
  // [0,07, 0,20, 0,05] → kotak 0,14 x 0,40 m → kamera d ~0,53 m.
  // UKURAN NYATA (still f120/f1140, 10 Des 2026): badan 21% lebar
  // frame, api 11% — BUKAN 50% seperti perkiraan awal. Poin 36
  // (≥40% lebar) TIDAK TERCAPAI untuk badan: lilin utuh setinggi
  // 0,33 m di frame 9:16 tidak bisa selebar 40% tanpa dipotong
  // (butuh badan r 0,072 / frame selebar 0,175 m < tinggi lilin).
  // ECU tetap kuat: lilin utuh + tetesan + dudukan terbaca, api
  // jelas, mengisi 51% tinggi frame. Lihat KIT_ADDITIONS butir 10.
  lilinECU: [[22, 1.25, 2.9], [0.07, 0.20, 0.05]],
  // Lilin + korek api di altar (21,45, 1,08, 3,0) — kotak korek
  // 0,09 x 0,04 x 0,06 + label "KOREK" (petunjuk, Poin 28).
  // Hanya dipakai F13 (ECU), jadi rect-nya langsung half-extent
  // [0,35, 0,20, 0,12] → kotak 0,70 x 0,40 m → lilin di tepi
  // kanan, korek di tepi kiri, keduanya utuh.
  korekECU: [[21.7, 1.25, 2.95], [0.35, 0.20, 0.12]],
  // Rumah penjaga Andi Z3 (-24, 0, 1,5) — fasad kayu + papan
  // "RUMAH ANDI" + jam dinding. Hanya dipakai F17 (WS, digabung
  // dengan Pak Bendahara).
  rumahAndi: [[-24, 1.6, 1.5], [5, 1.6, 0.5]],
  // Fasad + menara gereja Z1 untuk F4 (WS eksterior, hook "sebelum"):
  // kotak x 16..28, y 0..7,8, z 0,4..5,6 — menara + salib emas +
  // papan "GEREJA" (22, 3,0, 5,52) + jendela kaca warna. Kamera dari
  // halaman selatan (az -35) membingkai kotak ini dari luar, jadi
  // Andi (di dalam nave) TIDAK terlihat — benar secara narasi
  // ("sebelum Andi datang": gereja masih sepi). PERBAIKAN 10 Des
  // 2026: F4 semula subjek 'pekerja' → kamera tetap di dalam nave
  // (still f140: altar + karpet + lampu langit-langit, papan tidak
  // terlihat) — rect ini memaksa kamera ke luar.
  gerejaExt: [[22, 3.9, 3.0], [6.0, 3.9, 2.6]],
};

export const TAKES: Take[] = [
  {
    name: 'hook',
    why: 'Z1 altar (subuh, workshop/MOOD 0,85): WS interior altar sebagai establishing (Andi + lilin menyala + jendela kaca warna, fasad GEREJA), MCU Andi saat "satu", ECU lilin saat "menyala" (motif hero, Poin 20), WS eksterior gereja sudut lain saat "sebelum" (menara + salib, halaman masih sepi — pendeta belum datang)',
    keys: [
      K(R.hook, ['pekerja', 'prop:lilin'], 'WS', 0, 10, 55, {push: 1.02, arc: 0, smooth: 0}),
      K(T('hook', 'satu'), 'pekerja', 'MCU', 20, 4, 40, {move: 'dolly', lead: 0.25, dur: 0.5, push: 1.05, arc: 0, smooth: 0, track: 2}),
      K(T('hook', 'menyala'), 'prop:lilinECU', 'ECU', 0, 5, 40, {ecu: true, move: 'dolly', lead: 0.2, dur: 0.15, push: 1.02, arc: 0, smooth: 0, track: 2}),
      K(T('hook', 'sebelum'), 'prop:gerejaExt', 'WS', -35, 6, 55, {move: 'dolly', lead: 0.2, dur: 0.3, push: 1.02, arc: 0, smooth: 0, track: 2}),
    ],
  },
  {
    name: 'tokoh',
    why: 'Z1 altar (pagi): MCU Pak Damar ("Lilin itu ada di altar", az -20 — rotasi sudut dari hook), MS Damar + Andi saat "Pak", CU lilin saat "berkhotbah"',
    keys: [
      K(R.tokoh, 'preacher', 'MCU', -20, 4, 40, {push: 1.03, arc: 0, smooth: 0}),
      K(T('tokoh', 'Pak'), ['preacher', 'pekerja'], 'MS', 20, 4, 44, {move: 'dolly', lead: 0.2, dur: 0.8, push: 1.06, arc: 0, smooth: 0, track: 2}),
      K(T('tokoh', 'berkhotbah'), 'prop:lilin', 'CU', 0, 5, 40, {move: 'dolly', lead: 0.2, dur: 0.5, push: 1.02, arc: 0, smooth: 0, track: 2}),
    ],
  },
  {
    name: 'korban1',
    why: 'Z2 -> Z1 (pagi): WS travelling mengikuti Pak Sedyatmo berjalan dari halaman ke altar (4,4 m / sampai pada "sudah"); CU Pak Sedyatmo saat "sudah"; MCU OVER-SHOULDER Pak Sedyatmo -> Pak Damar saat "padahal" (pola Payung F10: pengamat az -90, kamera az -90 fov 22 — Pak Sedyatmo teleport ke (21,0, 5,0) tepat pada cut F9->F10, key F9 dan F10 track: 0)',
    keys: [
      K(R.korban1, 'sedyatmo', 'WS', 0, 6, 55, {push: 1.02, arc: 0, smooth: 0}),
      K(T('korban1', 'sudah'), 'sedyatmo', 'CU', 15, 4, 40, {move: 'dolly', lead: 0.25, dur: 0.3, push: 1.06, arc: 0, smooth: 0, track: 0}),
      K(T('korban1', 'padahal'), 'preacher', 'MCU', -90, 4, 22, {move: 'dolly', lead: 0.2, dur: 0.3, push: 1.05, arc: 0, smooth: 0, track: 0}),
    ],
  },
  {
    name: 'korban2',
    why: 'Z2 -> Z1 (pagi): MS travelling mengikuti Pak Bendahara berjalan dari halaman ke altar (3,9 m / sampai pada "menyala,"); CU Pak Bendahara WHIP PAN saat "menyala," (gaya B — 1 whip video ini); ECU lilin + korek saat "korek" (papan bukti, Poin 28)',
    keys: [
      K(R.korban2, 'clerk', 'MS', -15, 4, 44, {push: 1.02, arc: 0, smooth: 0}),
      K(T('korban2', 'menyala,'), 'clerk', 'CU', 15, 4, 40, {move: 'whip', lead: 0.2, dur: 0.3, push: 1.05, arc: 0, smooth: 0, track: 2}),
      K(T('korban2', 'korek'), 'prop:korekECU', 'ECU', 0, 5, 40, {ecu: true, move: 'dolly', lead: 0.2, dur: 0.5, push: 1.02, arc: 0, smooth: 0, track: 2}),
    ],
  },
  {
    name: 'semua',
    why: 'Z1 altar (siang): WS semua jemaat heran (6 orang, busur dangkal); MCU Andi saat "hanya" (ia melirik ke lilin — ia tahu rahasianya); CU lilin saat "menyala"',
    keys: [
      K(R.semua, ['preacher', 'pekerja', 'sedyatmo', 'clerk', 'man', 'shopper'], 'WS', 0, 12, 55, {push: 1.02, arc: 0, smooth: 0}),
      K(T('semua', 'hanya'), 'pekerja', 'MCU', -20, 4, 40, {move: 'dolly', lead: 0.2, dur: 0.5, push: 1.05, arc: 0, smooth: 0, track: 2}),
      K(T('semua', 'menyala'), 'prop:lilin', 'CU', 0, 5, 40, {move: 'dolly', lead: 0.2, dur: 0.6, push: 1.02, arc: 0, smooth: 0, track: 2}),
    ],
  },
  {
    name: 'selidik',
    why: 'Z3 -> Z1 (sore golden): WS rumah penjaga (Pak Bendahara di depan rumah Andi + papan RUMAH ANDI, Z3 dikenalkan); WS OVER-SHOULDER Pak Bendahara -> Andi saat "mengintip" (pola Payung F18: pengamat 2,0 m di selatan subjek, kamera az -30 fov 22, ukuran WS supaya kamera jauh ~12,7 m dan pengamat masuk di tepi kanan frame; Pak Bendahara teleport rumah -> gereja tepat pada cut F17->F18, key F17 dan F18 track: 0); CU Pak Bendahara saat "melihat" (gaze cam)',
    keys: [
      K(R.selidik, ['clerk', 'prop:rumahAndi'], 'WS', 45, 6, 55, {push: 1.02, arc: 0, smooth: 0, track: 0}),
      K(T('selidik', 'mengintip'), 'pekerja', 'WS', -30, 4, 22, {move: 'dolly', lead: 0.2, dur: 0.15, push: 1.06, arc: 0, smooth: 0, track: 0}),
      K(T('selidik', 'melihat'), 'clerk', 'CU', 20, 4, 40, {move: 'dolly', lead: 0.25, dur: 0.3, push: 1.05, arc: 0, smooth: 0, track: 2}),
    ],
  },
  {
    name: 'temu',
    why: 'Z1 altar (SUBUH, workshop/MOOD 0,85): EWS spektakel Andi kecil di bawah atap gereja besar + cahaya lilin (Poin 23 — manusia <15% tinggi frame vs dunia); CU LOW-ANGLE Andi saat "penjaga" (el -2 — sudut ekstrem video ini, Poin 24); ECU lilin saat "menyalakan" (api BARU muncul di kata itu — korek di sumbu sebelumnya, key track: 0); MCU Andi saat "setiap"',
    keys: [
      K(R.temu, 'pekerja', 'EWS', 0, 12, 50, {push: 1.02, arc: 0, smooth: 0, track: 2}),
      K(T('temu', 'penjaga'), 'pekerja', 'CU', 30, -2, 40, {move: 'arc', lead: 0.25, dur: 1.2, push: 1.05, arc: 0, smooth: 0, track: 2}),
      K(T('temu', 'menyalakan'), 'prop:lilinECU', 'ECU', 0, 5, 40, {ecu: true, move: 'dolly', lead: 0.2, dur: 0.15, push: 1.02, arc: 0, smooth: 0, track: 0}),
      K(T('temu', 'setiap'), 'pekerja', 'MCU', -15, 4, 40, {move: 'dolly', lead: 0.25, dur: 0.3, push: 1.06, arc: 0, smooth: 0, track: 2}),
    ],
  },
  {
    name: 'penjelasan',
    why: 'Z1 altar (pagi): MCU Pak Damar menjelaskan "Yang menyalakan lilin itu bukan keajaiban" (az 25 — latar jendela kaca warna); CU Andi saat "tangan" (bangga); MCU Pak Damar dari sisi lain saat "gelap" (az -15 — rotasi sudut)',
    keys: [
      K(R.penjelasan, 'preacher', 'MCU', 25, 4, 40, {push: 1.05, arc: 0, smooth: 0}),
      K(T('penjelasan', 'tangan'), 'pekerja', 'CU', 20, 4, 40, {move: 'dolly', lead: 0.2, dur: 0.4, push: 1.02, arc: 0, smooth: 0, track: 2}),
      K(T('penjelasan', 'gelap'), 'preacher', 'MCU', -15, 4, 40, {move: 'dolly', lead: 0.25, dur: 0.3, push: 1.06, arc: 0, smooth: 0, track: 2}),
    ],
  },
  {
    name: 'end',
    why: 'Z2 -> Z1 (pagi cerah): MS Andi di bangku batu halaman saat "Minggu depannya" (lookSide, happy); ECU lilin api BESAR saat "lilin," (api 1,4x — lilin tidak pernah padam lagi); FS grup 6 orang saat "dan" (fov 56, push 0,85 — kamera mundur supaya papan "GEREJA" UTUH di atas kepala; crane 2 mengangkat kamera; Andi teleport bangku -> gereja tepat pada cut F28->F29, key F28 dan F29 track: 0); CU Andi tersenyum ke kamera saat "lebar" (dolly 0,5 penutup)',
    keys: [
      K(R.end, 'pekerja', 'MS', -15, 4, 44, {push: 1.02, arc: 0, smooth: 0}),
      K(T('end', 'lilin,'), 'prop:lilinECU', 'ECU', 0, 5, 40, {ecu: true, move: 'dolly', lead: 0.2, dur: 0.5, push: 1.02, arc: 0, smooth: 0, track: 0}),
      K(T('end', 'dan'), ['man', 'sedyatmo', 'preacher', 'pekerja', 'clerk', 'shopper'], 'FS', -10, 5, 56, {crane: 2, push: 0.85, arc: 0, smooth: 0, track: 0, move: 'dolly', lead: 0.2, dur: 0.5}),
      K(T('end', 'lebar'), 'pekerja', 'CU', 15, 4, 40, {move: 'dolly', lead: 0.25, dur: 0.5, push: 1.06, arc: 0, smooth: 0, track: 2}),
    ],
  },
];

export const KICKS: Kick[] = [
  {t: T('temu', 'Ternyata'), a: 0.012, z: 0.012}, // rahasia terungkap: Andi yang menyalakan lilin tiap subuh (temu)
  {t: T('end', 'dan'), a: 0.01, z: 0.01}, // grup end: Andi tersenyum, semua berkumpul (end)
];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
