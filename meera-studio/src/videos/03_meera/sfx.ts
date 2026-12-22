// SOUND EFFECTS - "Meera": each cue on the exact frame of its on-screen event; whooshes 0.12 s before the cut. 30 % of the voice level.
import {type Sfx, cue} from '../../engine/audio/sfx_api';
export const SFX: Sfx[] = [
  cue(4.2, 'whoosh_soft', "cut to the shirt-change beats", 0.3),
  cue(7.4, 'boing', "he flaps at the shirt, family laughs", 0.3),
  cue(14.0, 'tick', "worried close-up", 0.3),
  cue(16.1, 'shutter', "cut into the sepia flashback", 0.3),
  cue(23.2, 'whoosh_soft', "cut to the stall", 0.3),
  cue(24.0, 'shop_bell', "the stall bell as he buys", 0.3),
  cue(28.5, 'whoosh_soft', "cut to the park", 0.3),
  cue(46.9, 'chime_up', "the ice cream and the white gajra", 0.3),
  cue(52.4, 'pop_soft', "she laughs: how do you know", 0.3),
  cue(80.8, 'whoosh_soft', "he turns away, throat tight", 0.3),
  cue(87.9, 'thud', "the old photo lands on the ground", 0.3),
  cue(88.3, 'pop_soft', "she picks the photo up", 0.3),
  cue(89.45, 'whoosh_soft', "cut onto the 1986 photo", 0.3),
  cue(97.2, 'riser', "tension before the reveal", 0.3),
  cue(100.2, 'impact', "TWIST: the old couple on the bench", 0.3),
  cue(105.4, 'chime_down', "her tear", 0.3),
  cue(131.8, 'chime_up', "she rests her head on his shoulder", 0.3),
  cue(144.0, 'chime_up', "the closing line begins", 0.3),
];
