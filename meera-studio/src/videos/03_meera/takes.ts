// CAMERA - "Meera": one take per beat; pushes on emotion, arcs between the two, one pull-back reveal on the twist.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
const PX = 75;
export const PROPS: Props = {
  photoHeld: [[PX + 0.38, 0.98, 2.62], [0.12, 0.15, 0.03]],
  photoFall: [[PX - 0.1, 0.5, 2.45], [0.3, 0.5, 0.1]],
};
const H = 'lalbihari', W = 'patni', OH = 'chacha', OW = 'grandma';
export const TAKES: Take[] = [
  {name: 'home', why: 'MS on him at the door, nervous; push to MCU', keys: [K(R.home, H, 'MS', 8, 3, 38, {push: 1.05}), K(2.3, H, 'MCU', -4, 3, 36, {move: 'dolly', lead: 0.2, dur: 0.8, push: 1.04})]},
  {name: 'shirts', why: 'family laughs while he changes shirts: wide, then him, then arc', keys: [K(R.shirts, [H, 'gramin1', 'gramin3'], 'MS', -14, 5, 40, {push: 1.03}), K(7.3, H, 'MCU', 10, 3, 36, {move: 'dolly', lead: 0.2, dur: 0.7, push: 1.04}), K(10.3, [H, 'gramin1'], 'MS', 16, 5, 38, {move: 'arc', lead: 0.2, dur: 0.9}), K(12.6, H, 'MCU', -6, 3, 36, {move: 'dolly', lead: 0.2, dur: 0.6, push: 1.05})]},
  {name: 'worry', why: 'but the fear: close on his face', keys: [K(R.worry, H, 'CU', 0, 2, 34, {push: 1.06})]},
  {name: 'flash', why: 'sepia flashback: she looks past him', keys: [K(R.flash, [H, W], 'WS', -16, 6, 40, {push: 1.03}), K(19.6, W, 'MCU', -8, 3, 36, {move: 'dolly', lead: 0.2, dur: 0.9, push: 1.04}), K(21.6, H, 'MCU', 8, 3, 36, {move: 'arc', lead: 0.2, dur: 0.8, push: 1.04})]},
  {name: 'stall', why: 'buying the gajra and ice creams at the stall', keys: [K(R.stall, [H, 'gramin1'], 'MS', 12, 4, 38, {push: 1.04}), K(26.2, H, 'MCU', -6, 3, 36, {move: 'dolly', lead: 0.2, dur: 0.8, push: 1.05})]},
  {name: 'arrive', why: 'he walks into the park; camera tracks, then reveals her alone on the bench', keys: [K(R.arrive, H, 'FS', -20, 5, 40, {push: 1.02, track: 8}), K(R.arrive + 3, H, 'MS', -12, 4, 38, {move: 'dolly', lead: 0.2, dur: 0.9, track: 14}), K(R.arrive + 5.2, [H, W], 'WS', 10, 6, 42, {move: 'pullpush', bump: 0.15, lead: 0.2, dur: 1.0, push: 1.03})]},
  {name: 'excuse', why: 'he asks to sit; she turns', keys: [K(R.excuse, [H, W], 'MS', -14, 4, 38, {push: 1.03}), K(38.1, W, 'MCU', -6, 3, 36, {move: 'dolly', lead: 0.2, dur: 0.7, push: 1.05})]},
  {name: 'smile', why: 'her smile, then both on the bench', keys: [K(R.smile, W, 'CU', 6, 2, 34, {push: 1.05}), K(43.4, [H, W], 'MS', 12, 4, 38, {move: 'arc', lead: 0.2, dur: 0.9})]},
  {name: 'gift', why: 'ice cream and gajra; she laughs', keys: [K(R.gift, [H, W], 'MS', -10, 4, 38, {push: 1.04}), K(50.4, W, 'MCU', 8, 3, 36, {move: 'dolly', lead: 0.2, dur: 0.7, push: 1.05})]},
  {name: 'chat', why: 'she talks; he listens', keys: [K(R.chat, W, 'MCU', -8, 3, 36, {push: 1.04}), K(61, [H, W], 'MS', 14, 4, 38, {move: 'arc', lead: 0.2, dur: 0.9}), K(64.6, W, 'CU', 4, 2, 34, {move: 'dolly', lead: 0.2, dur: 0.7, push: 1.05})]},
  {name: 'name', why: 'she goes quiet and asks his name', keys: [K(R.name, [H, W], 'MS', -12, 4, 38, {push: 1.03}), K(72.2, W, 'CU', 0, 2, 32, {move: 'dolly', lead: 0.2, dur: 0.8, push: 1.06}), K(77.2, H, 'MCU', -6, 3, 34, {move: 'arc', lead: 0.2, dur: 0.8, push: 1.04})]},
  {name: 'photodrop', why: 'his voice breaks; the photo falls; she picks it up', keys: [K(R.photodrop, H, 'MCU', 8, 3, 36, {push: 1.04}), K(85.2, 'prop:photoFall', 'MCU', 0, 28, 34, {move: 'arc', lead: 0.2, dur: 0.7}), K(88.4, W, 'MCU', -6, 3, 34, {move: 'dolly', lead: 0.15, dur: 0.5, push: 1.05})]},
  {name: 'photo', why: 'the 1986 photo, then her stunned face', keys: [K(R.photo, 'prop:photoHeld', 'CU', 0, 0, 32, {push: 1.05}), K(93.2, [W, 'prop:photoHeld'], 'MCU', -4, 3, 34, {move: 'pullpush', bump: 0.1, lead: 0.2, dur: 0.8}), K(97.6, W, 'CU', 0, 2, 32, {move: 'dolly', lead: 0.2, dur: 0.8, push: 1.06})]},
  {name: 'twist', why: 'TWIST: flash, same bench, now the old couple; pull back to show both', keys: [K(R.twist, OH, 'CU', -4, 2, 34, {push: 1.04}), K(102.4, [OH, OW], 'WS', -8, 5, 44, {move: 'pullpush', bump: 0.2, lead: 0.2, dur: 1.2, push: 1.02})]},
  {name: 'tear', why: 'her tear, whisper: it is my wedding photo and you?', keys: [K(R.tear, OW, 'CU', 6, 2, 32, {push: 1.06}), K(109.2, [OH, OW], 'MS', -10, 4, 38, {move: 'arc', lead: 0.2, dur: 0.9})]},
  {name: 'reveal', why: 'he takes her hands and tells the truth', keys: [K(R.reveal, OH, 'MCU', -8, 3, 34, {push: 1.05}), K(120.4, [OH, OW], 'MS', 10, 4, 38, {move: 'arc', lead: 0.2, dur: 0.9}), K(125.6, OW, 'CU', -4, 2, 32, {move: 'dolly', lead: 0.2, dur: 0.8, push: 1.05})]},
  {name: 'rest', why: 'she rests her head on his shoulder', keys: [K(R.rest, [OH, OW], 'MS', -6, 4, 38, {push: 1.03}), K(137.9, OW, 'MCU', 8, 3, 36, {move: 'dolly', lead: 0.2, dur: 0.9, push: 1.04})]},
  {name: 'endcard', why: 'slow pull-back on the old couple at golden hour', keys: [K(R.endcard, [OH, OW], 'MS', 0, 5, 40, {push: 1.02}), K(151, [OH, OW], 'WS', 6, 8, 48, {move: 'pullpush', bump: 0.2, lead: 0.3, dur: 3.5, push: 1.02})]},
];
export const KICKS: Kick[] = [{t: 100.28, a: 0.6, z: 0.012}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [{t: 100.24, a: 0.9}];
