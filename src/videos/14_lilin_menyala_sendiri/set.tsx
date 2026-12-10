// Set & hero props for "Lilin yang Menyala Sendiri" (10 Des 2026)
// 1 dunia: gereja kampung (KampungWorld, fasad "GEREJA" ungu +
// rumah penjaga "RUMAH ANDI").
// NEW props (story-local, bergaya kit — primitif + warna datar):
//   CandleProp   — lilin altar hero CHUNKY: badan putih r 0,035 +
//                  tetesan lilin + dudukan kuningan + API MENYALA
//                  (kerucut oranye + kuning + inti putih,
//                  MeshBasicMaterial supaya terbaca di TOD subuh
//                  yang gelap; flicker dari f; flameBig 1,4x di end).
//   MatchProp    — korek api di sumbu lilin (hanya di temu sebelum
//                  "menyalakan") + api kecil di ujungnya.
//   MatchboxProp — kotak korek di atas altar + label "KOREK"
//                  (petunjuk, Poin 28).
//   StainedGlass — 2 jendela kaca warna di dinding belakang altar
//                  (barat MENUTUP papan perkakas kit [x 17,4..21,6];
//                  timur deco di dinding polos) + salib emas di
//                  tengah, tepat di belakang lilin.
//   AltarCloth   — taplak altar ungu MENUTUP meja kerja biru kit
//                  [x 19..24,4, y 0..1,0 + papan kayu y 0,99..1,05]
//                  + salib emas di muka + lis emas.
//   BibleProp    — Alkitab merah + salib emas di atas altar.
//   OfferingBox  — kotak persembahan kayu MENUTUP ban kit
//                  [x 26,2..27,0, y 0..0,72].
//   Tower        — menara + atap limas + salib emas di atas atap
//                  gereja (terbaca di WS eksterior).
//   CarpetRunner — karpet ungu + lis emas dari altar ke pintu
//                  (Poin 35 — lantai berpola).
//   StoneBench   — 2 bangku batu halaman gereja Z2.
//   YardTree     — 1 pohon tambahan di halaman Z2.
//   KitchenTable — meja dapur kecil Z3 (rumah penjaga).
//   WallClock    — jam dinding di fasad rumah (menunjuk 05:00, subuh).
// Reused: <KampungWorld>, kit <Bengkel> pointLight hangat + lampu
// bar, kit <Warung> pointLight + 11 bohlam fasad.
// Zona: Z1 altar gereja, Z2 halaman gereja, Z3 rumah penjaga,
// Z4 jalan kampung.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {KampungWorld} from '../../engine/kits/spbu/spbu';
import {drawWood} from '../../engine/look/draw';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => null;

type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

// ---- jendela kaca warna (kanvas 512x256: petak warna + garis timah) ----
let glassTexCache: THREE.Texture | null = null;
const glassTex = () => {
  if (glassTexCache) return glassTexCache;
  const c = document.createElement('canvas');
  c.width = 512; c.height = 256;
  const g = c.getContext('2d')!;
  g.fillStyle = '#241726'; g.fillRect(0, 0, 512, 256);
  const cols = ['#7c3aed', '#facc15', '#3b82f6', '#b2391f', '#2f6f73', '#f4ead6'];
  let seed = 7;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  for (let r = 0; r < 4; r++) for (let col = 0; col < 8; col++) {
    g.fillStyle = cols[Math.floor(rnd() * cols.length)];
    g.fillRect(col * 64 + 3, r * 64 + 3, 58, 58);
  }
  g.strokeStyle = '#241726'; g.lineWidth = 6;
  for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64, 256); g.stroke(); }
  for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(0, i * 64); g.lineTo(512, i * 64); g.stroke(); }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  glassTexCache = t;
  return t;
};

// ---- label "KOREK" di kotak korek ----
let korekTexCache: THREE.Texture | null = null;
const korekTex = () => {
  if (korekTexCache) return korekTexCache;
  const c = document.createElement('canvas');
  c.width = 128; c.height = 48;
  const g = c.getContext('2d')!;
  g.fillStyle = '#f4ead6'; g.fillRect(0, 0, 128, 48);
  g.strokeStyle = '#b2391f'; g.lineWidth = 4; g.strokeRect(3, 3, 122, 42);
  g.fillStyle = '#241726'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '900 26px "Archivo Black", Impact, sans-serif';
  g.fillText('KOREK', 64, 26);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  korekTexCache = t;
  return t;
};

// ---- karpet ungu + lis emas + belah ketupat ----
let carpetTexCache: THREE.Texture | null = null;
const carpetTex = () => {
  if (carpetTexCache) return carpetTexCache;
  const c = document.createElement('canvas');
  c.width = 256; c.height = 256;
  const g = c.getContext('2d')!;
  g.fillStyle = '#7c3aed'; g.fillRect(0, 0, 256, 256);
  g.strokeStyle = '#facc15'; g.lineWidth = 10; g.strokeRect(8, 8, 240, 240);
  g.strokeStyle = '#facc15'; g.lineWidth = 3; g.strokeRect(28, 28, 200, 200);
  g.fillStyle = '#facc15';
  for (let r = 0; r < 3; r++) for (let col = 0; col < 3; col++) {
    const x = 64 + col * 64, y = 64 + r * 64;
    g.beginPath(); g.moveTo(x, y - 18); g.lineTo(x + 18, y); g.lineTo(x, y + 18); g.lineTo(x - 18, y); g.closePath(); g.fill();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  carpetTexCache = t;
  return t;
};

// ---- tekstur kayu (cache, pola store.tsx) ----
const woodCache = new Map<string, THREE.Texture>();
const woodTex = (base: string, seed: number) => {
  const k = base + seed;
  if (!woodCache.has(k)) { const t = drawWood(base, {planks: 5, seed}); t.repeat.set(2, 1); woodCache.set(k, t); }
  return woodCache.get(k)!;
};

// ---- lilin altar hero (asal di BAWAH dudukan, y 0..0,33, menghadap +z) ----
// Dudukan kuningan r 0,06 (y 0..0,02), badan putih r 0,035 (y
// 0,02..0,24) + 3 tetesan lilin, sumbu (y 0,24..0,26), api:
// kerucut oranye r 0,022 h 0,07 + kerucut kuning r 0,013 h 0,05 +
// inti putih r 0,008 (y 0,26..0,33). Api MeshBasicMaterial —
// menyala sendiri di TOD subuh yang gelap. Flicker dari f.
// flameBig (end): api 1,4x.
const CandleProp: React.FC<{p: [number, number, number]; lit: boolean; flameBig: boolean; f: number}> = ({p, lit, flameBig, f}) => {
  const fl = (1 + 0.06 * Math.sin(f * 0.4)) * (flameBig ? 1.4 : 1);
  return (
    <group position={p} name="lilin_altar_1000">
      {/* dudukan kuningan */}
      <mesh position={[0, 0.01, 0]} castShadow>
        <cylinderGeometry args={[0.06, 0.065, 0.02, 16]} />
        <meshStandardMaterial color="#d4a017" metalness={0.7} roughness={0.3} />
      </mesh>
      {/* badan putih */}
      <mesh position={[0, 0.13, 0]} castShadow>
        <cylinderGeometry args={[0.035, 0.035, 0.22, 16]} />
        <meshStandardMaterial color="#f8f4ea" roughness={0.5} />
      </mesh>
      {/* 3 tetesan lilin di badan */}
      {[[0.032, 0.2, 0.012], [-0.03, 0.16, 0.01], [0.028, 0.09, 0.014]].map(([x, y, z], i) => (
        <mesh key={i} position={[x, y, z]}>
          <sphereGeometry args={[0.012, 8, 6]} />
          <meshStandardMaterial color="#f8f4ea" roughness={0.5} />
        </mesh>
      ))}
      {/* sumbu */}
      <mesh position={[0, 0.25, 0]}>
        <cylinderGeometry args={[0.003, 0.003, 0.02, 6]} />
        <meshStandardMaterial color="#241726" roughness={0.8} />
      </mesh>
      {/* api — hanya bila menyala */}
      {lit && (
        <group position={[0, 0.26, 0]} scale={[fl, fl, fl]}>
          <mesh position={[0, 0.035, 0]}>
            <coneGeometry args={[0.022, 0.07, 10]} />
            <meshBasicMaterial color="#ea580c" />
          </mesh>
          <mesh position={[0, 0.025, 0]}>
            <coneGeometry args={[0.013, 0.05, 10]} />
            <meshBasicMaterial color="#facc15" />
          </mesh>
          <mesh position={[0, 0.01, 0]}>
            <sphereGeometry args={[0.008, 8, 6]} />
            <meshBasicMaterial color="#fff7cc" />
          </mesh>
        </group>
      )}
    </group>
  );
};

// ---- korek api di sumbu (hanya di temu sebelum "menyalakan") ----
// Batang miring 35° (ujung bawah di sumbu, ujung atas api kecil).
const MatchProp: React.FC = () => (
  <group position={[22.03, 1.37, 2.93]} rotation={[0, 0, 0.6]} name="korek_sumbu_1000">
    <mesh castShadow>
      <boxGeometry args={[0.008, 0.09, 0.008]} />
      <meshStandardMaterial color="#d8a040" roughness={0.7} />
    </mesh>
    <mesh position={[0, -0.055, 0]}>
      <coneGeometry args={[0.012, 0.03, 8]} />
      <meshBasicMaterial color="#facc15" />
    </mesh>
  </group>
);

// ---- kotak korek di atas altar + label "KOREK" ----
const MatchboxProp: React.FC = () => (
  <group name="kotak_korek_1000">
    <mesh position={[21.45, 1.10, 3.0]} castShadow>
      <boxGeometry args={[0.09, 0.04, 0.06]} />
      <meshStandardMaterial color="#b2391f" roughness={0.6} />
    </mesh>
    <mesh position={[21.45, 1.10, 3.032]}>
      <planeGeometry args={[0.08, 0.035]} />
      <meshStandardMaterial map={korekTex()} roughness={0.6} />
    </mesh>
  </group>
);

// ---- 2 jendela kaca warna + salib emas di dinding belakang altar ----
// Barat (x 17,4..21,6) MENUTUP papan perkakas kit; timur
// (x 22,4..26,6) deco di dinding polos. Salib di tengah (x 22),
// tepat di belakang lilin. Kaca MeshBasicMaterial — bercahaya
// di TOD subuh yang gelap.
const StainedGlass: React.FC = () => (
  <group name="jendela_kaca_warna_1000">
    <mesh position={[19.5, 1.6, 1.68]}>
      <planeGeometry args={[4.2, 2.1]} />
      <meshBasicMaterial map={glassTex()} />
    </mesh>
    <mesh position={[24.5, 1.6, 1.63]}>
      <planeGeometry args={[4.2, 2.1]} />
      <meshBasicMaterial map={glassTex()} />
    </mesh>
    {/* salib emas di tengah dinding, di belakang lilin */}
    <mesh position={[22, 1.9, 1.66]}>
      <boxGeometry args={[0.07, 0.9, 0.03]} />
      <meshStandardMaterial color="#facc15" metalness={0.6} roughness={0.3} />
    </mesh>
    <mesh position={[22, 2.05, 1.66]}>
      <boxGeometry args={[0.5, 0.07, 0.03]} />
      <meshStandardMaterial color="#facc15" metalness={0.6} roughness={0.3} />
    </mesh>
  </group>
);

// ---- taplak altar ungu MENUTUP meja kerja biru kit ----
// Meja kit: biru [5,4 x 1,0 x 0,6] di (21,7, 0,5, 2,9) + papan
// kayu y 0,99..1,05. Taplak: [5,6 x 1,08 x 0,80] — 0,02 lebih
// tinggi dari papan kayu, 0,1 lebih lebar tiap sisi. Salib emas
// di muka + lis emas di tepi atas.
const AltarCloth: React.FC = () => (
  <group name="taplak_altar_1000">
    <mesh position={[21.7, 0.54, 2.9]} castShadow receiveShadow>
      <boxGeometry args={[5.6, 1.08, 0.8]} />
      <meshStandardMaterial color="#7c3aed" roughness={0.8} />
    </mesh>
    {/* lis emas tepi atas */}
    <mesh position={[21.7, 1.05, 2.9]}>
      <boxGeometry args={[5.62, 0.04, 0.82]} />
      <meshStandardMaterial color="#facc15" metalness={0.5} roughness={0.4} />
    </mesh>
    {/* salib emas di muka taplak */}
    <mesh position={[22, 0.55, 3.305]}>
      <boxGeometry args={[0.05, 0.35, 0.015]} />
      <meshStandardMaterial color="#facc15" metalness={0.5} roughness={0.4} />
    </mesh>
    <mesh position={[22, 0.65, 3.305]}>
      <boxGeometry args={[0.25, 0.05, 0.015]} />
      <meshStandardMaterial color="#facc15" metalness={0.5} roughness={0.4} />
    </mesh>
  </group>
);

// ---- Alkitab merah + salib emas di atas altar ----
const BibleProp: React.FC = () => (
  <group name="alkitab_1000">
    <mesh position={[22.8, 1.10, 2.85]} castShadow>
      <boxGeometry args={[0.17, 0.04, 0.12]} />
      <meshStandardMaterial color="#f4ead6" roughness={0.7} />
    </mesh>
    <mesh position={[22.8, 1.125, 2.85]} castShadow>
      <boxGeometry args={[0.18, 0.015, 0.13]} />
      <meshStandardMaterial color="#7f1d1d" roughness={0.6} />
    </mesh>
    <mesh position={[22.8, 1.135, 2.85]}>
      <boxGeometry args={[0.015, 0.06, 0.008]} />
      <meshStandardMaterial color="#facc15" metalness={0.6} roughness={0.3} />
    </mesh>
    <mesh position={[22.8, 1.145, 2.85]}>
      <boxGeometry args={[0.04, 0.015, 0.008]} />
      <meshStandardMaterial color="#facc15" metalness={0.6} roughness={0.3} />
    </mesh>
  </group>
);

// ---- kotak persembahan kayu MENUTUP ban kit (x 26,2..27,0, y 0..0,72) ----
const OfferingBox: React.FC = () => (
  <group name="kotak_persembahan_1000">
    <mesh position={[26.6, 0.65, 2.8]} castShadow>
      <boxGeometry args={[1.0, 1.3, 1.0]} />
      <meshStandardMaterial map={woodTex('#8a5a32', 21)} roughness={0.7} />
    </mesh>
    {/* celah koin di atas */}
    <mesh position={[26.6, 1.31, 2.8]}>
      <boxGeometry args={[0.3, 0.02, 0.05]} />
      <meshStandardMaterial color="#241726" roughness={0.6} />
    </mesh>
    {/* salib emas kecil di muka */}
    <mesh position={[26.6, 0.9, 3.305]}>
      <boxGeometry args={[0.04, 0.25, 0.015]} />
      <meshStandardMaterial color="#facc15" metalness={0.5} roughness={0.4} />
    </mesh>
    <mesh position={[26.6, 0.98, 3.305]}>
      <boxGeometry args={[0.16, 0.04, 0.015]} />
      <meshStandardMaterial color="#facc15" metalness={0.5} roughness={0.4} />
    </mesh>
  </group>
);

// ---- menara + atap limas + salib emas di atas atap gereja ----
const Tower: React.FC = () => (
  <group name="menara_gereja_1000">
    <mesh position={[22, 5.0, 1.0]} castShadow>
      <boxGeometry args={[1.6, 3.0, 1.6]} />
      <meshStandardMaterial color="#f4ead6" roughness={0.8} />
    </mesh>
    {/* jendela lengkung di muka menara */}
    <mesh position={[22, 5.3, 1.81]}>
      <planeGeometry args={[0.4, 0.8]} />
      <meshStandardMaterial color="#3b2f5e" roughness={0.7} />
    </mesh>
    {/* atap limas */}
    <mesh position={[22, 6.9, 1.0]} rotation={[0, Math.PI / 4, 0]} castShadow>
      <coneGeometry args={[1.25, 0.8, 4]} />
      <meshStandardMaterial color="#7c3aed" roughness={0.7} />
    </mesh>
    {/* salib emas di puncak */}
    <mesh position={[22, 7.6, 1.0]}>
      <boxGeometry args={[0.05, 0.6, 0.05]} />
      <meshStandardMaterial color="#facc15" metalness={0.6} roughness={0.3} />
    </mesh>
    <mesh position={[22, 7.75, 1.0]}>
      <boxGeometry args={[0.35, 0.05, 0.05]} />
      <meshStandardMaterial color="#facc15" metalness={0.6} roughness={0.3} />
    </mesh>
  </group>
);

// ---- karpet ungu dari altar ke pintu (Poin 35) ----
const CarpetRunner: React.FC = () => (
  <group name="karpet_altar_1000">
    <mesh position={[22, 0.012, 4.3]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[2.0, 1.8]} />
      <meshStandardMaterial map={carpetTex()} roughness={0.9} />
    </mesh>
  </group>
);

// ---- 2 bangku batu halaman gereja Z2 ----
const StoneBenches: React.FC = () => (
  <group name="bangku_batu_1000">
    {[[18, 8], [26, 8.5]].map(([x, z], i) => (
      <group key={i}>
        <mesh position={[x, 0.38, z]} castShadow>
          <boxGeometry args={[1.4, 0.12, 0.5]} />
          <meshStandardMaterial color="#9aa0a6" roughness={0.8} />
        </mesh>
        {[[-0.55], [0.55]].map(([dx], j) => (
          <mesh key={j} position={[x + dx, 0.19, z]}>
            <boxGeometry args={[0.12, 0.38, 0.45]} />
            <meshStandardMaterial color="#8a8f96" roughness={0.8} />
          </mesh>
        ))}
      </group>
    ))}
  </group>
);

// ---- 1 pohon tambahan di halaman Z2 ----
const YardTree: React.FC = () => (
  <group position={[13, 0, 10.5]} scale={1.2} name="pohon_halaman_1000">
    <mesh position={[0, 0.9, 0]} castShadow>
      <cylinderGeometry args={[0.14, 0.18, 1.8, 8]} />
      <meshStandardMaterial color="#6b4a32" roughness={0.8} />
    </mesh>
    <mesh position={[0, 2.5, 0]} castShadow>
      <sphereGeometry args={[1.0, 12, 10]} />
      <meshStandardMaterial color="#2f6b2f" roughness={0.8} />
    </mesh>
    <mesh position={[0.45, 2.1, 0.2]} castShadow>
      <sphereGeometry args={[0.7, 10, 8]} />
      <meshStandardMaterial color="#3f7d3a" roughness={0.8} />
    </mesh>
    <mesh position={[-0.4, 2.2, -0.1]} castShadow>
      <sphereGeometry args={[0.7, 10, 8]} />
      <meshStandardMaterial color="#3f7d3a" roughness={0.8} />
    </mesh>
  </group>
);

// ---- meja dapur kecil Z3 (rumah penjaga) + panci + piring ----
const KitchenTable: React.FC = () => (
  <group name="meja_dapur_1000">
    <mesh position={[-21.2, 0.75, 3.3]} castShadow>
      <boxGeometry args={[0.8, 0.06, 0.6]} />
      <meshStandardMaterial map={woodTex('#8a5a32', 23)} roughness={0.7} />
    </mesh>
    {[[-21.55, 3.05], [-20.85, 3.05], [-21.55, 3.55], [-20.85, 3.55]].map(([x, z], i) => (
      <mesh key={i} position={[x, 0.37, z]}>
        <boxGeometry args={[0.05, 0.74, 0.05]} />
        <meshStandardMaterial color="#6b4a32" roughness={0.8} />
      </mesh>
    ))}
    <mesh position={[-21.4, 0.86, 3.3]} castShadow>
      <cylinderGeometry args={[0.12, 0.1, 0.15, 12]} />
      <meshStandardMaterial color="#26222a" roughness={0.5} metalness={0.3} />
    </mesh>
    <mesh position={[-21.0, 0.8, 3.35]} castShadow>
      <cylinderGeometry args={[0.09, 0.09, 0.02, 12]} />
      <meshStandardMaterial color="#f4ead6" roughness={0.6} />
    </mesh>
  </group>
);

// ---- jam dinding di fasad rumah (menunjuk 05:00, subuh) ----
const WallClock: React.FC = () => (
  <group name="jam_dinding_1000">
    <mesh position={[-24, 2.0, 1.74]} rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[0.19, 0.19, 0.02, 20]} />
      <meshStandardMaterial color="#241726" roughness={0.6} />
    </mesh>
    <mesh position={[-24, 2.0, 1.75]} rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[0.17, 0.17, 0.02, 20]} />
      <meshStandardMaterial color="#f8f4ea" roughness={0.6} />
    </mesh>
    {/* jarum jam ke angka 5, jarum menit ke 12 */}
    <mesh position={[-24.04, 1.96, 1.765]} rotation={[0, 0, -2.1]}>
      <boxGeometry args={[0.015, 0.09, 0.005]} />
      <meshStandardMaterial color="#241726" roughness={0.6} />
    </mesh>
    <mesh position={[-24, 2.06, 1.765]}>
      <boxGeometry args={[0.015, 0.13, 0.005]} />
      <meshStandardMaterial color="#241726" roughness={0.6} />
    </mesh>
  </group>
);

export const SetBefore: React.FC<P> = ({f, st, cam}) => (
  <>
    <KampungWorld warung="RUMAH ANDI" bengkel="GEREJA" bengkelBg="#7c3aed" />
    {/* Z1 altar gereja */}
    <StainedGlass />
    <AltarCloth />
    <CandleProp p={st.lilin.p} lit={st.lilin.lit} flameBig={st.lilin.flameBig} f={f} />
    {st.korek && <MatchProp />}
    <MatchboxProp />
    <BibleProp />
    <OfferingBox />
    <Tower />
    <CarpetRunner />
    {/* Z2 halaman gereja */}
    <StoneBenches />
    <YardTree />
    {/* Z3 rumah penjaga */}
    <KitchenTable />
    <WallClock />
  </>
);

export const SetAfter: React.FC<P> = () => null;
