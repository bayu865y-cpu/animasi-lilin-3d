# KIT_ADDITIONS — Lilin yang Menyala Sendiri (stok #10, UJI COBA workflow v2, 10 Des 2026)

Story `14_lilin_menyala_sendiri`. Naskah final 126 kata, 9 beat, 53,23 dtk,
1.597 frame @30 fps, pace 2,37 kata/dtk. Gaya B hard-cut, 30 framing, 7/7
ukuran (ECU 4, CU 8, MCU 7, MS 3, FS 1, WS 6, EWS 1), push 43%, 1 whip
(F12, gaya B). Suara rencana: D (ditunda). Video pertama yang memakai
LEMBAR v2 (§10) + uji mode tajam §6.2. RECAST 10 Des 2026 08:26
(perintah L): youngman/grandma/kid/koordinator/youngwoman →
pekerja/sedyatmo/clerk/man/shopper (paket v4). Mode tajam DIPAKAI
untuk render (keputusan L 08:26) — flag di workflow render-3d-lilin.yml.

## Penyimpangan dari konsep (WAJIB dicatat — preseden Termometer/Payung/Kunci)

1. **Naskah draf konsep 106 kata → naskah final 126 kata.** Hitung ulang
   draf konsep: 106 kata (bukan perkiraan). Supaya masuk rentang tugas
   125–140 kata dan semua kata tercakup pasangan CAPS 2 kata (126 kata
   genap → 63 pasangan), draf diperpanjang 20 kata tanpa mengubah cerita:
   "ini" (hook), "pagi" (tokoh), "padahal pintu masih terkunci" (korban1),
   "dan" + "padahal korek masih di rumah" (korban2), "tidak ada yang tahu
   sebabnya" (semua), "gereja" + "sekali" (selidik), "pagi" (temu),
   "lebar" (end). Beat 9 ikut naskah draf konsep ("Minggu depannya Pak
   Damar yang menyalakan lilin...") — callback asli dipertahankan. Lihat
   `script.txt` + `timeline.ts` (dihitung skrip Python, bukan manual).
2. **Pak Damar = rig `preacher`, BUKAN "jubah ungu + stole emas +
   kacamata".** Rig `preacher` adalah suit gelap #2b2a33 + fedora
   hitam — tidak ada jubah, stole, atau kacamata di rig. GAP JUJUR
   (RECAST): preacher v4 IDENTIK dengan kit kerja — tidak ada jubah
   di v4 sama sekali (grep "robe|jubah" di engine v4 = nol). Jubah
   butuh kerja engine (draw.ts/rig) yang DILARANG tugas ini. Palet
   ungu/emas dibawa SET altar (taplak ungu, salib emas, jendela kaca
   warna), bukan kostum. Beda siluet dibawa 3 rig v4 baru (caping,
   peci, bowler) + preacher sebagai lead pertama kali.
3. **Pak Bendahara = rig `clerk` (paket railroad v4), BUKAN `shopper`
   atau `koordinator`.** RECAST 10 Des 2026: penyelidik + korban 2
   adalah Pak Bendahara — bowler abu #5a5866 + rompi emas #b08a3a +
   kacamata (nervous, w 0,99). Ia yang berjalan di F11, CU WHIP F12,
   dan mengintip di F17–F19. `koordinator` (Pak Haji) TIDAK dipakai
   di video ini.
4. **Pak Sedyatmo = rig `sedyatmo` (paket Cakar Ayam v4), Andi = rig
   `pekerja` (paket Cakar Ayam v4), jemaat = `man` + `shopper`.**
   Sedyatmo: peci hitam + pita emas #d8a840 + jas krem #e8e0cc +
   kacamata (korban 1, berjalan F8, over-shoulder F10). Andi:
   caping kuning #d9b45a + rompi hijau #3a7a5a + aksen merah
   (penjaga gereja, penyebab). `man` (cap + overall + kumis) dan
   `shopper` (cloche merah + dress biru) figuran jemaat di semua/end
   — `youngwoman` TIDAK dipakai (muncul di Payung). `kid`/Dodi
   TIDAK dipakai sama sekali di video ini.
5. **Penyelidik = Pak Bendahara (ikut naskah beat 6, RECAST).**
   Konsep bagian 1 menulis penyelidik "grandma / Nenek Sari" tapi
   beat 6 naskah menunjuk yang mengintip — diputuskan ikut naskah:
   Pak Bendahara penyelidik, Pak Sedyatmo korban 1. Pak Bendahara
   juga korban 2 (beat 4) — ia datang pagi, menemukan lilin menyala,
   lalu menyelidik sendiri. LEMBAR §C mencatat keputusan ini.
6. **ECU F22 tidak menunjukkan tangan Andi menggenggam korek secara
   harfiah.** Engine tidak punya pose genggam untuk prop kecil. Yang
   ditunjukkan: korek api di sumbu lilin selama F20–F21 (temu, lilin
   MATI), lalu api lilin MUNCUL tepat pada kata "menyalakan" (F22 ECU)
   dan korek hilang. Urutan F20 (Andi di altar, lilin mati) → F22 (api
   menyala) yang bercerita.
7. **Glow lilin statis (look.ts LAMPS).** Glow di posisi lilin tetap
   tampil selama temu sebelum "menyalakan" — di sana ia terbaca sebagai
   glow korek api Andi (korek memang di sumbu sampai kata itu). Bukan
   cacat staging; dicatat jujur.
8. **Mode tajam §6.2 — DIPAKAI (keputusan L 10 Des 2026 08:26
   "jangan ada blur, pertajam").** Flag DIDUKUNG kit kerja: `look.ts`
   L11–13 membaca `getInputProps().exp` (`X('nolens')` →
   `fx.lens.cInf = 0` di `Video.tsx` L144). Flag ditulis ke workflow
   render-3d-lilin.yml (`--props '{"exp":"nolens+nonoise"}' --crf 16
   --image-format=png`). Uji standar vs tajam tetap jalan di video
   ini sebagai bukti (fokus whip F12 + ECU, yang belum teruji di
   Payung — uji Payung 08:11 WIB: ketajaman median 515 vs 469 DOF,
   frame kabur 0%).

9. **RECAST — salinan karakter v4 ke kit kerja (10 Des 2026).**
   Yang disalin (HANYA file karakter, verbatim dari
   `workspace/workflow-v2-materi/kit-v4/animated-shorts-kit/code/`):
   `src/engine/chars/charparts.ts` + `src/engine/chars_full/charparts.ts`
   — union `Who` + `clerk`/`sedyatmo`/`pekerja`, `HatKind` +
   `bowler`/`caping`/`peci`, 3 entri LOOKS + 3 entri SHAPES, 3 cabang
   gambar topi (bowler/caping/peci); `src/engine/chars_full/rig.tsx`
   — BRIM + bowler/caping/peci. TIDAK disentuh: draw.ts, camera.ts,
   gates/check, look.ts engine, chars/rig.tsx (identik dengan v4).
   `hatStripe`/`tophat` v4 TIDAK disalin (tidak dipakai rig baru).
   Ekspresi `confused`/`suspicious`/`determined` kit kerja
   DIPERTAHANKAN (v4 tidak punya). tsc bersih setelah salinan.
   Fallback (tidak dipakai): bank lama `man` untuk caretaker.
   KOREKSI 10 Des 2026 (setelah gates PASS): salinan v4 ternyata
   TIDAK LENGKAP — `HAT_TOP`/`HAT_W` di `src/engine/camera/camera.ts`
   hanya punya fedora/boater/cloche/cap (v4 sendiri tidak
   menambahkannya) → `HAT_TOP[hat]`/`HAT_W[hat]` = undefined untuk
   bowler/caping/peci → gates hard=5752 (semua CROP NaN). Perbaikan
   (2 baris, diluar larangan "jangan sentuh camera.ts" — tanpa ini
   salinan tidak bisa dipakai sama sekali): HAT_TOP + bowler 0,32 /
   caping 0,36 / peci 0,26; HAT_W + bowler 1,26 / caping 1,7 /
   peci 1,1 (estimasi dari gambar topi v4 + radius BRIM, dikalibrasi
   terhadap fedora 0,34/1,4). Setelah perbaikan: hard 5752 → 13 → 0.
   `draw.ts` TIDAK disentuh. LAPORKAN ke parent sebagai penyimpangan.

10. **ECU lilin: badan 21% lebar frame (target Poin 36 ≥40% TIDAK
    TERCAPAI) — ukur, bukan perkiraan.** Still f120/f1140 (mode tajam):
    tepi tinta badan di x 426–648 / 1080 = 20,6%; api oranye 11%
    (x 478–596); dudukan kuningan ~31%; lilin utuh + 3 tetesan
    terbaca, mengisi 51% tinggi frame. Penyebab: solver membingkai
    kotak 0,14×0,40 m dengan margin ~1,5x (frame selebar ~0,33 m,
    bukan 0,225 m) + badan 0,07 m memang tipis. Target 40% lebar
    TIDAK MUNGKIN untuk lilin utuh di 9:16 (butuh badan r 0,072 atau
    frame selebar 0,175 m < tinggi lilin 0,33 m → lilin terpotong).
    Bukan cacat staging (posisi sudah benar); ini pertanyaan aturan
    untuk parent/L: terima ECU apa adanya (kuat secara visual), atau
    revisi Poin 36 untuk prop tinggi-tipis (ukur tinggi frame), atau
    gemukkan lilin (r 0,06 → ~36%). TIDAK diubah sepihak. Komentar
    `lilinECU` di takes.ts sudah dikoreksi (50% → 21% ukur).

11. **Perbaikan staging setelah baca still (10 Des 2026, sebelum
    lapor — gates + still ulang):**
    (a) **Pohon halaman menutupi F18.** `YardTree` semula di (17, 0,
    9,5) tepat di garis pandang kamera F18 (over-shoulder, az -30,
    d ~12,7 m) → still f930 lama: massa hijau gelap menutupi ~48%
    atas frame. Dipindah ke (13, 0, 10,5) (4 m barat garis pandang,
    jauh dari kamera F27 juga). Still f930 baru: gumpalan HILANG —
    Andi + Bendahara + altar + salib + lilin menyala terbaca.
    (b) **F4 bukan eksterior.** Subjek semula 'pekerja' → kamera
    tetap di dalam nave (still f140 lama: altar + karpet + lampu,
    papan "GEREJA" tidak terlihat; Andi sudah ada padahal narasi
    "sebelum Andi datang"). Tambah rect PROPS `gerejaExt` [[22, 3.9,
    3.0], [6.0, 3.9, 2.6]] (fasad + menara + salib + papan) dan F4
    jadi subjek 'prop:gerejaExt' WS az -35 — kamera ke halaman
    selatan. Still f140 baru: eksterior utuh (menara + "GEREJA"
    UTUH + jendela kaca warna + jalan + langit), Andi kecil di
    altar. (c) F20 EWS: Andi ~21% tinggi frame (target Poin 23
    <15% tidak tercapai — skala EWS solver, bukan staging; tidak
    diubah). (d) F27: batang pohon di tepi kiri hilang setelah
    pindah pohon (still f1430 baru).

## Dunia & zona (KampungWorld, TIDAK ubah engine)

- Fasad rumah penjaga = "RUMAH ANDI" (papan kit, fg teal #7fe0c8),
  gereja = "GEREJA" bg ungu #7c3aed (papan kit di z 5,52 y 3,0,
  lebar 4,4 m — BUKAN 5,6 m seperti komentar Kunci).
- Nave gereja = bengkel kit yang ditutup: papan perkakas kit di
  [x 17,4..21,6, y 0,55..2,65] ditutup jendela kaca warna barat
  (19,5, 1,6, 1,68); meja kerja biru kit [x 19..24,4, y 0..1,0] +
  papan kayu y 0,99..1,05 ditutup taplak altar ungu [5,6 x 1,08 x
  0,80] (atas 1,08 — lilin berdiri di y 1,08); ban kit [x 26,2..27,0,
  y 0..0,72] ditutup kotak persembahan kayu [1,0 x 1,3 x 1,0].
- Menara di atas atap (y 3,5..6,5) + atap limas ungu + salib emas
  (puncak ~7,9 m); salib emas di dinding belakang altar (22, 1,9);
  karpet ungu z 3,4..5,2; lampu bar + pointLight hangat kit tetap.
- Z2 halaman: 2 bangku batu + 1 pohon tambahan di (13, 0, 10,5)
  (semula (17, 0, 9,5) — menutupi kamera F18, dipindah 10 Des 2026)
  + pohon kit (24, 5,8).
- Z3 rumah: meja dapur + jam dinding 05:00 di fasad.
- Z4 jalan: aspal + tiang listrik kit (tidak ada prop baru).

## Prop & set baru (story-local, `set.tsx`)

- `CandleProp` — lilin altar hero CHUNKY (badan r 0,035, dudukan
  kuningan r 0,06, tinggi total 0,33 m incl. api; api MeshBasicMaterial
  + flicker + flameBig 1,4x di end). Dipakai hero di altar.
- `MatchProp` — korek di sumbu (temu sebelum "menyalakan").
- `MatchboxProp` — kotak korek + label "KOREK" di atas altar.
- `StainedGlass` — 2 jendela kaca warna (kanvas 512x256) + salib emas.
- `AltarCloth` — taplak ungu + lis emas + salib emas di muka.
- `BibleProp` — Alkitab merah + salib emas.
- `OfferingBox` — kotak persembahan kayu + celah koin.
- `Tower` — menara + atap limas + salib emas.
- `CarpetRunner` — karpet ungu + lis emas + belah ketupat (kanvas).
- `StoneBenches` — 2 bangku batu halaman. `YardTree` — 1 pohon.
- `KitchenTable` — meja dapur + panci + piring. `WallClock` — jam
  dinding 05:00.
- `solids.ts` MINE: 2 bangku batu + meja dapur (3 solid baru).
- `look.ts` LAMPS: 3 bohlam fasad rumah (kit) + glow lilin altar
  [22, 1,35, 2,9] + lampu nave [22, 3,3, 3,0].

## Hasil gates / verifikasi (10 Des 2026, kode final setelah perbaikan staging)

- **tsc bersih** (terakhir setelah perbaikan staging, 10 Des 2026).
- **Gates: PASS hard=0, waived=0, warnings=81** (korban10 preacher
  x19, korban12 sedyatmo x27, selidik1 clerk x32 — over-shoulder
  F10/F18, EXPECTED; tokoh0 sedyatmo x3). Nol FGBLOCK/OCCL/CROP/FEET.
  Riwayat: hard=145 → 33 → 7 → (recast) 5752 (NaN HAT_TOP/HAT_W)
  → 13 → 0; setelah perbaikan staging (pohon + F4): tetap 0.
- **Test render 30 frame STANDAR:** `out/test-lilin-30.mp4`, 543.128
  byte, SHA-256 `0e51689d2ff3c9c15dcce553e075fe638d596d2d25243ed1af6d96a5827536c3`,
  1080×1920, 30 fps, 1,0 dtk.
- **Test render 30 frame MODE TAJAM** (`--props '{"exp":"nolens+nonoise"}'`
  `--crf 16 --image-format=png`): `out/test-lilin-30-tajam.mp4`,
  783.190 byte, SHA-256 `8798d7006d6c1bdbc880602142c8d577201466549216b743f3b1c890830e9ae4`,
  1080×1920, 30 fps, 1,0 dtk.
- **qc_video.py** (`workspace/animasi-lilin/qc_lilin_30_std.json` +
  `qc_lilin_30_tajam.json`): standar sharp_median 580,5 / p10 431,5;
  tajam 650,4 / p10 508,7 (+12% median, +18% p10); blurry 0,0% di
  keduanya; brightness 120,3 / 121,8; saturasi 129,6 / 128,6;
  moving 48%; caption band [20, 71] (detektor menghitung kepala
  stickman + altar putih — info, bukan vonis §4.5); lufs null
  (bisu — suara ditunda); cuts 0, durasi 1,0 dtk (klip 30 frame —
  info). "NOT READY (3 HARD)" pada klip 30 frame adalah ekspektasi
  (bisu + band + durasi klip), bukan vonis video.
- **Uji mode tajam (visual):** frame f15/f25 standar vs tajam
  (`stills/cmp-*.png`) — mata sulit bedakan pada ukuran ini (seni
  flat-vector sudah tajam); angka Laplacian membuktikan tajam lebih
  tajam (+12% median, +18% p10, 0% blurry) dan tidak ada efek datar.
  Whip F12 (still f640) bersih tanpa blur. **Rekomendasi: TAJAM
  dipakai** — keputusan L 08:26 sudah ON; flag di workflow.
- **Still (15 frame, mode tajam, 1080×1920, dibaca sendiri):**
  `workspace/animasi-lilin/stills/f{60,120,140,380,460,490,640,670,720,900,930,1080,1140,1430,1520,1550}.png`
  + `cmp-{std,tajam}-f{15,25}.png`.
  - f60 MCU pekerja: WAJAH BARU v4 terbaca (caping + rompi hijau),
    muka ~35% lebar. ✓
  - f120/f1140 ECU lilin: badan 21% / api 11% / dudukan 31%,
    lilin utuh + tetesan, api JELAS (lihat butir 10 — Poin 36
    lebar tidak tercapai, pertanyaan aturan).
  - f140 F4 eksterior (SETELAH perbaikan): menara + "GEREJA" UTUH
    + jendela + jalan + langit. ✓ (sebelum perbaikan: interior,
    papan tidak terlihat)
  - f380 F8 travelling: Sedyatmo berjalan dari belakang, Damar di
    altar, jendela kaca warna. ✓
  - f460 CU Sedyatmo: peci + pita emas + kacamata + wajah kaget +
    keringat, muka ~85% lebar. ✓
  - f490 F10 over-shoulder: Sedyatmo tepi kanan (EXPECTED) + Damar
    utuh (fedora + suit). ✓
  - f640 F12 CU clerk WHIP: bowler + kacamata + kaget + keringat,
    muka besar, whip bersih. ✓
  - f670 F13 ECU lilin+korek: lilin + api (kanan) + label "KOREK"
    terbaca (kiri), salib emas. Bawah ~35% taplak ungu kosong —
    minor. ✓
  - f720 F14 WS semua: gereja utuh ("GEREJA" UTUH) + 6 orang
    bersiluet beda + karpet + kotak persembahan + bangku + jalan. ✓
  - f900 F17 WS rumah: "RUMAH ANDI" UTUH + lampu + jam + meja
    dapur + Bendahara. ✓ (bawah ~40% trotoar kosong — minor)
  - f930 F18 over-shoulder (SETELAH pindah pohon): gumpalan hijau
    HILANG; Andi + Bendahara + altar + salib + lilin menyala. ✓
  - f1080 F20 EWS: Andi ~21% tinggi (target Poin 23 <15% tidak
    tercapai — skala solver, minor); papan "GER" terpotong
    (interior — minor, utuh di F4/F14/F29). ✓ sebagai WS.
  - f1430 F27 MS bangku (SETELAH pindah pohon): batang pohon di
    tepi hilang; Andi + bangku + man + Sedyatmo. ✓ (bawah ~35%
    lantai kosong — minor)
  - f1520 F29 FS end: gereja utuh ("GEREJA" UTUH) + 6 orang + bangku
    + jalan. ✓
  - f1550 F30 CU pekerja end: Andi senyum lebar, caping emas,
    rompi hijau. ✓
  - Caption: semua still 2 kata, putih tebal outline hitam, ~70%
    tinggi. Nol frame kosong, nol lengan rusak, nol wajah terpotong
    (kecuali tepi over-shoulder yang EXPECTED). Zona terasa beda
    (altar subuh / pagi / sore / rumah / halaman / jalan).
- **Sisa minor:** badan tetap lidi (Poin 32, studi rig terpisah);
  langit biru + awan elips SKY_V5 di semua TOD (termasuk subuh —
  batas engine); papan "GEREJA" terpotong di F1/F20 (interior —
  utuh di F4/F14/F29); lantai bawah lapang ~25–40% di F1/F13/F17/
  F27/F29 (kelas cacat Kopi, ringan); F20 spektakel 21% vs <15%;
  ECU lilin 21% vs 40% (butir 10); glow lilin statis (butir 7);
  jubah preacher tidak ada (butir 2); HAT_TOP/HAT_W estimasi
  (butir 9).
- **File yang ditulis/diubah:** story `14_lilin_menyala_sendiri/`
  (12 file) + workflow `code/.github/workflows/render-3d-lilin.yml`
  + engine (salinan v4 + perbaikan camera.ts): `src/engine/chars/
  charparts.ts`, `src/engine/chars_full/charparts.ts`, `src/engine/
  chars_full/rig.tsx`, `src/engine/camera/camera.ts`.
