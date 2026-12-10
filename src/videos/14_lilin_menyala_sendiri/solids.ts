// Solids — Lilin yang Menyala Sendiri
// KEEP kit: 'bldg warung' (fasad RUMAH ANDI), 'bldg bengkel'
// (GEREJA — dinding belakang + dinding samping + atap),
// 'counter' (meja kerja biru = altar, x 19..24,4, z 2,6..3,2),
// 'tyres' (ban = di dalam kotak persembahan).
// MINE: hanya solid yang TIDAK diduduki orang (check_logic: PS =
// footprint 2D, tanpa cek y).
// JANGAN didaftarkan: taplak altar (di dalam solid counter),
// jendela kaca warna + salib (menempel dinding belakang, di atas
// kepala), menara (di atas atap), karpet (di lantai, dilewati
// orang), Alkitab + kotak korek (di atas altar), lilin hero +
// korek (di atas altar), jam dinding (menempel fasad, di atas
// kepala), pohon halaman (tidak diduduki orang, staging menjaga
// orang tidak menembusnya), bangku batu 1 — Andi berdiri 0,45 m
// di SELATAN bangku (18, 0, 8,7), di luar kotak solidnya.
import {spbuSolids} from '../../engine/kits/spbu/spbuData';

const KEEP = ['bldg warung', 'bldg bengkel', 'counter', 'tyres'];

const MINE: [number, number, number, number, number, number, string][] = [
  // bangku batu 1 halaman gereja (x 17,4..18,6, y 0..0,45, z 7,75..8,25)
  [17.4, 18.6, 0, 0.45, 7.75, 8.25, 'bangku batu 1'],
  // bangku batu 2 halaman gereja (x 25,4..26,6, y 0..0,45, z 8,25..8,75)
  [25.4, 26.6, 0, 0.45, 8.25, 8.75, 'bangku batu 2'],
  // meja dapur kecil rumah penjaga (x -21,6..-20,8, y 0..0,8, z 3,0..3,6)
  [-21.6, -20.8, 0, 0.8, 3.0, 3.6, 'meja dapur'],
];

export const SOLIDS = [...spbuSolids().filter((b) => KEEP.includes(b[6])), ...MINE];
export const LOGIC_SOLIDS = SOLIDS.filter((b) => b[2] < 1.0);
// GATE_WAIVERS — diisi setelah gates berjalan (hanya false positive yang
// dibuktikan still; cacat nyata TIDAK di-waive, diperbaiki stagingnya).
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
