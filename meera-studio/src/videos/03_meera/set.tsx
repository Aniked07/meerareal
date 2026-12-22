// SET - "Meera": Azamgarh bazaar (home door + chai/ice-cream stall) + a PARK built here, 75 m east of the bazaar, + the 1986 photo prop.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {Azamgarh, IndiaProps} from '../../engine/kits/india/azamgarh';
import type {Stage} from './stage';
import './cast';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'meera/voice.wav', bed: null};
export const useSetData = () => null;
export const PX = 75;                       // park centre x
export const BENCH: [number, number, number] = [PX, 0, 2.0];
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
const M: React.FC<{c: string; e?: string; ei?: number}> = ({c, e, ei}) => <meshStandardMaterial color={c} roughness={1} metalness={0} emissive={e ?? '#000'} emissiveIntensity={ei ?? 0} />;
const Tree: React.FC<{x: number; z: number; s?: number; c?: string}> = ({x, z, s = 1, c = '#5a9444'}) => (
  <group position={[PX + x, 0, z]} scale={s}>
    <mesh position={[0, 1.2, 0]}><cylinderGeometry args={[0.22, 0.3, 2.4, 10]} /><M c="#6b4a2f" /></mesh>
    <mesh position={[0, 3.1, 0]}><sphereGeometry args={[1.5, 16, 12]} /><M c={c} /></mesh>
    <mesh position={[0.9, 2.6, 0.3]}><sphereGeometry args={[1.0, 14, 10]} /><M c="#4c8a3d" /></mesh>
    <mesh position={[-0.9, 2.7, -0.2]}><sphereGeometry args={[1.1, 14, 10]} /><M c="#66a24c" /></mesh>
  </group>);
const Flower: React.FC<{x: number; z: number; c: string}> = ({x, z, c}) => (<mesh position={[PX + x, 0.12, z]}><sphereGeometry args={[0.07, 8, 6]} /><M c={c} /></mesh>);
export const Park: React.FC = () => (<group>
  <mesh rotation={[-Math.PI / 2, 0, 0]} position={[PX, 0.03, -2]}><planeGeometry args={[90, 70]} /><M c="#78a84e" /></mesh>
  <mesh rotation={[-Math.PI / 2, 0, 0]} position={[PX, 0.045, 5.2]}><planeGeometry args={[90, 2.6]} /><M c="#dcbc8c" /></mesh>
  <mesh rotation={[-Math.PI / 2, 0, 0]} position={[PX - 5.5, 0.045, 1.0]}><planeGeometry args={[1.6, 9]} /><M c="#dcbc8c" /></mesh>
  {/* bench */}
  <group position={BENCH}>
    <mesh position={[0, 0.46, 0]}><boxGeometry args={[1.7, 0.07, 0.5]} /><M c="#9a6a3c" /></mesh>
    <mesh position={[0, 0.78, -0.24]} rotation={[-0.12, 0, 0]}><boxGeometry args={[1.7, 0.42, 0.06]} /><M c="#9a6a3c" /></mesh>
    <mesh position={[-0.78, 0.22, 0]}><boxGeometry args={[0.07, 0.46, 0.5]} /><M c="#2a2a30" /></mesh>
    <mesh position={[0.78, 0.22, 0]}><boxGeometry args={[0.07, 0.46, 0.5]} /><M c="#2a2a30" /></mesh>
  </group>
  {/* hedge + trees + lamp */}
  <mesh position={[PX, 0.45, -2.2]}><boxGeometry args={[30, 0.9, 0.9]} /><M c="#3f7a38" /></mesh>
  <Tree x={-7} z={-4} s={1.2} /><Tree x={-3.2} z={-5} s={1.4} c="#6aa84f" /><Tree x={3.6} z={-4.5} s={1.3} /><Tree x={8} z={-3.5} s={1.1} c="#6aa84f" /><Tree x={13} z={-5} s={1.4} /><Tree x={-12} z={-5} s={1.3} />
  <group position={[PX + 2.4, 0, 1.0]}>
    <mesh position={[0, 1.4, 0]}><cylinderGeometry args={[0.05, 0.07, 2.8, 8]} /><M c="#2a2a30" /></mesh>
    <mesh position={[0, 2.9, 0]}><sphereGeometry args={[0.22, 12, 10]} /><M c="#ffe6a8" e="#ffcf70" ei={0.9} /></mesh>
  </group>
  <Flower x={-1.6} z={3.1} c="#e9506a" /><Flower x={-1.3} z={3.3} c="#ffffff" /><Flower x={1.6} z={3.0} c="#f2b234" /><Flower x={1.9} z={3.2} c="#e9506a" /><Flower x={2.6} z={3.4} c="#ffffff" />
</group>);
/** the 1986 black-and-white wedding photo: hidden, falling, held by Meera, hidden */
export const PHOTO_P = (f: number): {p: [number, number, number]; rot: [number, number, number]; vis: boolean} => {
  const t = f / 30;
  if (t < 84.6 || t > 112.5) return {p: [0, -5, 0], rot: [0, 0, 0], vis: false};
  if (t < 88.2) { const k = (t - 84.6) / 3.6; return {p: [PX - 0.15, 0.95 - 0.93 * k * k, 2.45], rot: [0, 0.3, k * 5], vis: true}; }
  if (t < 89.6) { const k = (t - 88.2) / 1.4, e = k * k * (3 - 2 * k); return {p: [PX - 0.15 + 0.5 * e, 0.03 + 0.95 * e, 2.45 + 0.1 * e], rot: [0, 0.3 * (1 - e), 0], vis: true}; }
  return {p: [PX + 0.38, 0.98, 2.62], rot: [0, 0, 0.03 * Math.sin(t * 6)], vis: true};
};
const photoTex = () => {
  const c = document.createElement('canvas'); c.width = 256; c.height = 320; const g = c.getContext('2d')!;
  g.fillStyle = '#d8d4cc'; g.fillRect(0, 0, 256, 320); g.fillStyle = '#bdb8ae'; g.fillRect(14, 14, 228, 292);
  g.fillStyle = '#8f8a82'; g.fillRect(14, 210, 228, 96);
  const head = (x: number, y: number, r: number) => { g.fillStyle = '#efece6'; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.strokeStyle = '#2a2a2a'; g.lineWidth = 5; g.stroke(); g.fillStyle = '#222'; g.beginPath(); g.arc(x - r * 0.35, y - 2, 4, 0, 7); g.arc(x + r * 0.35, y - 2, 4, 0, 7); g.fill(); g.beginPath(); g.arc(x, y + 6, r * 0.35, 0.2, Math.PI - 0.2); g.stroke(); };
  g.fillStyle = '#3a3a3a'; g.fillRect(52, 160, 56, 100); g.fillStyle = '#f2f0ea'; g.fillRect(150, 160, 56, 100);   // groom dark, bride light
  head(80, 128, 34); head(178, 128, 34);
  g.fillStyle = '#ffffff'; for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(150 + i * 12, 100 + (i % 2) * 4, 5, 0, 7); g.fill(); }  // white gajra
  g.fillStyle = '#222'; g.fillRect(52, 100, 56, 18);   // hair
  g.strokeStyle = '#2a2a2a'; g.lineWidth = 8; g.strokeRect(6, 6, 244, 308);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
};
const Photo: React.FC<{f: number}> = ({f}) => {
  const tex = useMemo(photoTex, []); const q = PHOTO_P(f);
  return <mesh position={q.p} rotation={q.rot} visible={q.vis}><planeGeometry args={[0.24, 0.3]} /><meshBasicMaterial map={tex} side={THREE.DoubleSide} /></mesh>;
};
export const SetBefore: React.FC<P> = ({f, st, tod}) => (<><Azamgarh tod={tod} /><IndiaProps fx={st.fx} f={f} /><Park /><Photo f={f} /></>);
export const SetAfter: React.FC<P> = () => null;
