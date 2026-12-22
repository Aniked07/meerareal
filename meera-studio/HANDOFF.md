# HANDOFF: Love story reel "Meera" (Hindi, 2:38, 1080x1920, 30 fps)

Paste this file into a new AI chat together with: `ricks-clips.skill`, `three-0_170_0.tgz`, the voice MP3, the SRT. Then say: "Continue from HANDOFF.md".

## Story (voice = master, never trim or re-time)
Old husband (narrator) meets his wife Meera every evening in the same park. She has lost her memory, so he pretends to be a stranger and falls in love with her again, every day. The reel shows the two as YOUNG until the photo twist, then shows the real OLD couple.

- Voice file: `ElevenLabs_2026-12-21T13_27_51_Samar_-_Deep___Romantic_Lover_Boy_pvc_s50_sim75_v4.mp3` (157.96 s, mono, 44.1 kHz). The file ending `_1.mp3` is the same size, so treat it as a duplicate.
- Correct SRT: `..._Samar_-_Deep_Romantic_Lover_Boy_..._hin.srt` (32 cues, ends 2:37.86). IGNORE the `Niraj ... Horror` SRT: it belongs to the other (horror) project.
- Captions: Hindi voice means Roman Hindi captions (as people type in comments, numbers as digits). The SRT text is the script; use it for spelling when aligning.

## Shot plan (times from the SRT)
| # | Time | Voice (gist) | Visual | Set / light |
|---|---|---|---|---|
| 1 | 0:00-0:04 | "Aaj shaam meri zindagi ki sabse khaas date" | Young husband at his door/mirror, hands trembling, looks to cam | home, warm morning |
| 2 | 0:04-0:14 | three shirts, family laughing | quick cuts of shirt change x3, family (gramin chars) laughing | home |
| 3 | 0:14-0:16 | "par darr tha" | close-up worried | home |
| 4 | 0:16-0:23 | a year she was far, looked as if she didn't know me | sepia flashback: she looks past him | `sepia` extra |
| 5 | 0:23-0:28 | white gajra, 2 butterscotch ice creams | market stall buys (india bazaar kit) | golden |
| 6 | 0:28-0:35 | 5 pm park, first-meeting spot, she alone on a far bench | wide park, he walks up | PARK (new set) golden |
| 7 | 0:35-0:40 | "Excuse me, can I sit here?" | two-shot, she turns | park |
| 8 | 0:40-0:46 | her hesitant look, "Ji, bilkul." | CU her smile | park |
| 9 | 0:46-0:55 | ice cream + gajra, she laughs, "how do you know I like both?" | two-shot | park |
| 10 | 0:55-1:08 | she likes rain smell, light tea, bends fingers when shy | CU her fingers, him listening | park |
| 11 | 1:08-1:20 | she goes quiet: "Strange... what is your name?" | CU both | park |
| 12 | 1:20-1:29 | handkerchief, old B&W photo falls, she freezes | insert on photo falling | park |
| 13 | 1:29-1:36 | photo 1986: shy young boy + bride with white gajra | B&W photo CU | photo insert |
| 14 | 1:36-1:45 | **TWIST**: "white hair, wrinkles, silver in my own hair" | she looks from photo to him; characters DISSOLVE young to OLD (`oldman` + `grandma`, kurta/saree, white hair); camera pulls back | park, light cools slightly |
| 15 | 1:45-1:53 | tear, "ye meri shaadi ki photo hai aur aap?" | CU her face (old) | park |
| 16 | 1:53-2:11 | "Haan Meera, 40 saal... roz sham main tumse phir milunga" | CU him, holds her hands | park |
| 17 | 2:11-2:23 | she smiles, head on his shoulder, "ice cream pighal rahi hai" | two-shot, golden sunset | park |
| 18 | 2:24-2:38 | end card: "Asli pyaar wo hai jo bhoolne ke baad bhi roz naye sire se chahe." + comment/share CTA | text over slow pull-back | sunset |

Casting: young husband `youngman` (drop the boater, give him slick hair and kurta/shirt), young Meera `youngwoman` (new saree-or-dupatta look), old husband `oldman` (white hair, glasses), old Meera `grandma` with `saree`. Extra family for beat 2: `gramin1-6`.
Twist rule: keep EVERY young beat identical in framing to the old beats (same bench, same two-shot) so the swap reads as a reveal. Do the swap on the words "mere safed baal" (about 1:38-1:41).

## Needs to be built (not in the kit)
- A PARK set: bench, 3-4 trees, lamp post, path, golden-hour sky. Reuse flat toon materials and dark ink outlines. No coplanar faces.
- Young/old variants of the husband and Meera in `charparts.ts`, and a swap that stays on the same frame as the camera cut.
- A B&W 1986 photo prop for beats 12-13.

## Environment findings (sandbox, 1 CPU, 4 GB RAM)
- `npm install` in `ricks-clips/code` works.
- `remotion browser ensure` FAILS (remotion.media is blocked). Workaround that WORKS:
  `mkdir chrome && cd chrome && npm init -y && npm i @sparticuz/chromium`, then `node -e "import('@sparticuz/chromium').then(async m=>console.log(await m.default.executablePath()))"` gives `/tmp/chromium`.
  Render with `--browser-executable=/tmp/chromium --gl=swangle`. A test still rendered correctly.
- Whisper: `pip install --break-system-packages sherpa-onnx`, model from GitHub releases (`sherpa-onnx-whisper-medium.tar.bz2`, 1.9 GB). It is slow here (about 10x realtime), so prefer SRT timings plus `align_phrases.py` instead of re-transcribing.
- Render cost: 158 s x 30 fps = 4,739 frames at about 2.6 s/frame, so 3-4 hours on one worker. Plan: (1) draft at 540x960 for quick checks, (2) final 1080x1920 with `tools/render_frames.py` (resumable; keep the bundle outside `/tmp`, poll in the foreground with `sleep` <= 9.5 min).

## Voice level
Raw voice peaks at -4.7 dBFS, so gain is capped at +4 dB (peak -0.7 dBFS, about -20 LUFS). `public/meera/voice.wav` is already levelled; `raw.wav` is the untouched original. Do not push the gain higher.

## Defaults to keep (from the skill)
Voice untouched (gain only), Lite light, SFX at 30% of the voice level and about one every 2-3 s, each on the exact frame its action appears, whooshes only on cuts, final 1080x1920 at 30 fps, run `final_check.py` before delivering.

## Status (updated)
- [x] Whole story built in `meera-studio/src/videos/03_meera/` (cast.ts, set.tsx park + photo prop, stage.ts, takes.ts, look.ts, sfx.ts, timeline.ts). Gates: PASS (hard=0).
- [x] Sample stills checked (arrive, smile, photo, twist, ending): young couple -> old couple swap works with a flash on the words "mere safed baal".
- [ ] FINAL MP4 NOT rendered here: this sandbox has 1 CPU and software GL (25-35 s/frame, 4,739 frames = 30+ h). Render on the user's computer with `meera-studio/render.command` or the npx command in `README_RENDER.md` (GPU machine: roughly 20-60 min).
- Next AI session: only needed if the user wants camera / SFX / look changes after seeing the render.
