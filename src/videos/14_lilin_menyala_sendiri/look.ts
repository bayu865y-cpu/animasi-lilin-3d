// Look — Lilin yang Menyala Sendiri
// Dunia: gereja kampung (KampungWorld, fasad "GEREJA" ungu +
// rumah penjaga "RUMAH ANDI").
// Perubahan waktu (Poin 25 — perubahan warna total):
//   subuh (hook): TOD workshop + MOOD 0,85 (gelap, cahaya lilin
//      + jendela kaca warna menyala — lilin sudah menyala sendiri)
//   -> pagi (tokoh–korban2): TOD day + MOOD 0,30 (pagi terang)
//   -> siang (semua): TOD day + MOOD 0,30 (tetap terang, jam 10)
//   -> sore golden (selidik): TOD golden + MOOD 0,50 (sore hangat)
//   -> subuh (temu): TOD workshop + MOOD 0,85 (gelap, Andi
//      menyalakan lilin diam-diam sebelum ayam berkokok)
//   -> pagi cerah (penjelasan–end): TOD day + MOOD 0,30.
// Batas engine: tidak ada TOD malam penuh — subuh pakai workshop +
// MOOD 0,85 (pola Koran). Langit biru SKY_V5 tetap tampil di wide
// (batas engine) — dipecah menara + pohon halaman + kabel listrik.
import type {Tod} from '../../engine/look/look';
import {LAMPS as KIT_LAMPS} from '../../engine/kits/spbu/spbuData';

export const TOD: [number, Tod][] = [
  [0, 'workshop'],
  [6.05, 'day'],
  [29.65, 'golden'],
  [35.55, 'workshop'],
  [41.45, 'day'],
];

export const INTERIOR = {
  shots: [] as string[],
  centre: [0, 0] as [number, number],
  pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number],
  lampPt: [0, 2.25, 0] as [number, number, number],
  cool: [0, 2.2, 0] as [number, number, number],
  warm: [0, 2.7, 0] as [number, number, number],
};

export const MOOD = (f: number) => {
  const t = f / 30;
  if (t < 6.05) return 0.85; // subuh — lilin menyala sendiri
  if (t < 29.65) return 0.3; // pagi–siang terang
  if (t < 35.55) return 0.5; // sore golden
  if (t < 41.45) return 0.85; // subuh — Andi menyalakan lilin
  return 0.3; // pagi cerah
};

// 3 bohlam fasad rumah (kit) + glow api lilin altar + lampu nave.
// CATATAN: glow lilin statis — di temu sebelum "menyalakan" ia
// tetap tampil redup di sumbu; di sana ia terbaca sebagai glow
// korek api Andi (korek memang di sumbu sampai kata itu).
export const LAMPS: [number, number, number][] = [
  ...KIT_LAMPS.slice(3),
  [22, 1.35, 2.9],
  [22, 3.3, 3.0],
];

export const SHAFTS: [number, number][] = [];
