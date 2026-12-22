// STAGE - "Meera": who / what is where per frame. Identity timeline: frame f = voice time f / 30.
// Young husband YH + young Meera YW until the twist (100.28 s), then the OLD couple OH + OW on the same bench.
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import type {IndiaFx} from '../../engine/kits/india/azamgarh';
import {SHOT_REAL as R} from './timeline';
import {YH, OH, YW, OW} from './cast';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; fx: IndiaFx};
const PX = 75;
const ease = (t: number) => { t = Math.min(1, Math.max(0, t)); return t * t * (3 - 2 * t); };
const mix = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const inW = (t: number, w: [number, number][]) => w.some(([a, b]) => t >= a && t <= b);
// who is speaking (seconds): Meera's quoted lines; the narrator husband speaks everything else
const MEERA_SAYS: [number, number][] = [[44.4, 46.4], [51.9, 54.6], [57, 68], [72.4, 80.2], [108.6, 112.7], [136.3, 143.2]];
const HUSB_QUOTES: [number, number][] = [[36.6, 39.7], [118, 131]];
export const SEAT_H: V3 = [PX - 0.4, 0, 2.12], SEAT_W: V3 = [PX + 0.4, 0, 2.12];
export function stage(f: number): Stage {
  const t = f / 30, s = shotAt(f), lf = s.lf, P: PersonP[] = [], old = ['twist','tear','reveal','rest','endcard'].includes(shotAt(f).name), extra: string[] = [];
  const H = old ? OH : YH, W = old ? OW : YW;
  const husbTalk = !inW(t, MEERA_SAYS) && t < 157.5, meeraTalk = inW(t, MEERA_SAYS);
  switch (s.name) {
    case 'home': P.push({who: YH, p: [-16.6, 0, 2.9], ...seq(lf, [[0, 'idle', 'worried'], [30, 'talk', 'worried']]), talk: true, gaze: 'cam'});
      P.push({who: 'gramin1', p: [-18.6, 0, 2.5], act: 'idle', expr: 'smirk', bg: true}); break;
    case 'shirts': { const b = Math.floor(lf / 100) % 3;   // three shirt-change beats: he flaps, family laughs
      P.push({who: YH, p: [-16.6, 0, 2.9], ...seq(lf % 100, [[0, 'shrug', 'worried'], [45, 'bounce', 'worried'], [70, 'shrug', 'sad']]), talk: true, gaze: [-18, 1.5, 4]});
      P.push({who: 'gramin1', p: [-18.4, 0, 2.6], ...seq(lf, [[0, 'cheer', 'grin']]), expr: 'grin'});
      P.push({who: 'gramin3', p: [-17.5, 0, 1.3], act: 'bounce', expr: 'grin'}); void b; break; }
    case 'worry': P.push({who: YH, p: [-16.6, 0, 2.9], ...seq(lf, [[0, 'tired', 'worried']]), talk: true, gaze: 'cam'}); break;
    case 'flash': extra.push('sepia');
      P.push({who: YH, p: [-10.4, 0, 2.7], act: 'idle', expr: 'sad', talk: true, gaze: [-5.4, 1.5, 2.7]});
      P.push({who: YW, p: [-5.4, 0, 2.7], act: 'idle', expr: 'neutral', gaze: [2, 1.5, 6]}); break;
    case 'stall': P.push({who: YH, p: [-10.2, 0, 2.5], ...seq(lf, [[0, 'idle', 'happy'], [40, 'point', 'happy'], [90, 'cheer', 'grin']]), talk: true, gaze: [-10.2, 1.5, 1.0]});
      P.push({who: 'gramin1', p: [-8.9, 0, 1.3], ...seq(lf, [[0, 'idle', 'happy'], [50, 'cheer', 'grin']])}); break;
    case 'arrive': { const k = ease(lf / 150);
      P.push({who: YH, p: mix([PX - 9, 0, 4.7], [PX - 1.5, 0, 3.7], k), ...seq(lf, [[0, 'walk', 'happy'], [152, 'idle', 'happy']], 8), talk: true, view: 'auto', dir: 1});
      P.push({who: YW, p: SEAT_W, act: 'idle', expr: 'neutral', sit: true, gaze: [PX + 7, 1.2, 7]}); break; }
    case 'excuse': P.push({who: YH, p: [PX - 1.0, 0, 3.4], act: 'idle', expr: 'happy', talk: true, gaze: SEAT_W});
      P.push({who: YW, p: SEAT_W, ...seq(lf, [[0, 'idle', 'neutral'], [90, 'idle', 'surprised']]), sit: true, gaze: [PX - 1.0, 1.4, 3.4]}); break;
    case 'smile': { const k = ease((lf - 150) / 40);
      P.push({who: YH, p: mix([PX - 1.0, 0, 3.4], SEAT_H, k), act: 'idle', expr: 'happy', sit: k > 0.7, talk: false, gaze: SEAT_W});
      P.push({who: YW, p: SEAT_W, act: 'idle', expr: 'happy', talk: meeraTalk, sit: true, gaze: SEAT_H}); break; }
    case 'gift': P.push({who: YH, p: SEAT_H, ...seq(lf, [[0, 'point', 'happy'], [120, 'idle', 'happy']]), sit: true, talk: husbTalk, gaze: SEAT_W});
      P.push({who: YW, p: SEAT_W, ...seq(lf, [[0, 'idle', 'surprised'], [70, 'bounce', 'grin'], [140, 'talk', 'happy']]), sit: true, talk: meeraTalk, gaze: SEAT_H}); break;
    case 'chat': P.push({who: YH, p: SEAT_H, act: 'idle', expr: 'happy', sit: true, talk: false, gaze: SEAT_W});
      P.push({who: YW, p: SEAT_W, ...seq(lf, [[0, 'talk', 'happy'], [200, 'talk', 'smug'], [330, 'talk', 'happy']]), sit: true, talk: true, gaze: SEAT_H}); break;
    case 'name': P.push({who: YH, p: SEAT_H, act: 'idle', expr: 'happy', sit: true, talk: husbTalk, gaze: SEAT_W});
      P.push({who: YW, p: SEAT_W, ...seq(lf, [[0, 'idle', 'happy'], [60, 'idle', 'closed'], [150, 'talk', 'worried']]), sit: true, talk: meeraTalk, gaze: SEAT_H}); break;
    case 'photodrop': P.push({who: YH, p: SEAT_H, ...seq(lf, [[0, 'idle', 'sad'], [150, 'slump', 'sad']]), sit: true, talk: husbTalk, gaze: [PX, 0.2, 2.5]});
      P.push({who: YW, p: SEAT_W, ...seq(lf, [[0, 'idle', 'happy'], [170, 'idle', 'surprised'], [235, 'slump', 'shock']]), sit: true, gaze: [PX - 0.2, 0.3, 2.5]}); break;
    case 'photo': P.push({who: YH, p: SEAT_H, act: 'idle', expr: 'sad', sit: true, talk: husbTalk, gaze: SEAT_W});
      P.push({who: YW, p: SEAT_W, act: 'idle', expr: 'shock', sit: true, gaze: [PX + 0.38, 1.0, 2.6]}); break;
    case 'twist': case 'tear': case 'reveal': case 'rest': case 'endcard': {
      const swap = s.name === 'twist' ? lf : 999;
      const hx = s.name === 'rest' || s.name === 'endcard' ? PX - 0.3 : SEAT_H[0], wx = s.name === 'rest' || s.name === 'endcard' ? PX + 0.25 : SEAT_W[0];
      const hExpr = s.name === 'tear' ? 'sad' : s.name === 'reveal' ? 'sad' : s.name === 'twist' ? 'sad' : 'happy';
      const wExpr = s.name === 'twist' ? 'shock' : s.name === 'tear' ? 'sad' : s.name === 'reveal' ? 'worried' : s.name === 'rest' ? 'closed' : 'happy';
      P.push({who: H, p: [hx, 0, 2.12], act: 'idle', expr: hExpr, sit: true, talk: husbTalk || inW(t, HUSB_QUOTES), gaze: [wx, 1.2, 2.12]});
      P.push({who: W, p: [wx, 0, 2.12], act: 'idle', expr: wExpr, sit: true, talk: meeraTalk, gaze: s.name === 'twist' ? [hx, 1.2, 2.12] : [hx, 1.2, 2.12]}); void swap; break; }
  }
  void W; void H;
  return {people: P, carts: [], extra, cars: [], meters: [], things: {}, clock: 17, nStoryCars: 0, fx: {}};
}
