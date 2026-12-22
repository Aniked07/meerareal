// CAST - "Meera": young/old versions reuse four ids of the Indian cast (look overrides, applied once at import).
// lalbihari = young husband, chacha = OLD husband, patni = young Meera, grandma = OLD Meera.
import {LOOKS} from '../../engine/chars/charparts';
Object.assign(LOOKS.lalbihari, {skin: '#d9a77c', hair: '#1e1612', hairStyle: 'part', outfit: 'kurta', main: '#6fa3c9', second: '#6fa3c9', accent: '#d9c9a0', pants: '#efe8da', mustache: false, glasses: false, jacket: undefined, shoe: '#4a2f1c'});
Object.assign(LOOKS.chacha, {skin: '#d9a77c', hair: '#ecebf0', hairStyle: 'part', outfit: 'kurta', main: '#6fa3c9', second: '#6fa3c9', accent: '#d9c9a0', pants: '#efe8da', mustache: false, glasses: true, jacket: undefined, wide: 1.0, scale: 0.97, shoe: '#4a2f1c'});
Object.assign(LOOKS.patni, {skin: '#e2b48c', hair: '#1e1612', hairStyle: 'bun', outfit: 'saree', main: '#b83a4b', second: '#f2e3c0', accent: '#f2e3c0', scale: 0.95, glasses: false, shoe: '#7a3b22'});
Object.assign(LOOKS.grandma, {skin: '#e2b48c', hair: '#ecebf0', hairStyle: 'bun', outfit: 'saree', main: '#b83a4b', second: '#f2e3c0', accent: '#f2e3c0', lace: false, glasses: true, scale: 0.93, shoe: '#7a3b22'});
export const YH = 'lalbihari' as const, OH = 'chacha' as const, YW = 'patni' as const, OW = 'grandma' as const;
