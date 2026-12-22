# Meera: love story reel (Hindi, 2:38, 1080x1920, 30 fps)

Poori video (young couple -> twist: old couple) is is project me ready hai. Voice + SFX + captions sab andar hain.
Quality checks (gates) PASS hain. Bas aapke computer pe render karna hai.

## Mac (sabse aasaan)
1. Node.js LTS install karo (nodejs.org).
2. Is folder me `render.command` pe double-click (pehli baar right-click > Open).
3. Light: **1 (Lite)**, Size: **2 (Full HD)**. Video `out/` folder me save hogi.
   (Pehle quick check ke liye Size **1 (Preview)** chuno.)

## Windows / Linux (terminal, is folder me)
```
npm install
# Windows PowerShell:  $env:VIDEO="03_meera"      Mac/Linux:  export VIDEO=03_meera
npx remotion render src/index.ts Video out/meera.mp4 --codec h264 --concurrency=2
```
Chhota preview: `Video` ki jagah `Preview` likho (540x960).

## Kitna time
GPU wale laptop/PC pe lagbhag 20-60 minute. Bina GPU ke slow ho sakta hai (frame 4,739).

## Bachi hui polish (optional)
Camera/shot ka aur sound effects ka timing `src/videos/03_meera/takes.ts` aur `sfx.ts` me hai.
Kuch badalna ho to ye folder + `HANDOFF.md` kisi AI ko bhejo.


## Option B: bina GPU / bina Node ke (GitHub ke free cloud pe render)
Isme sirf ek browser chahiye (laptop ya computer; phone pe folder upload nahi hota).
1. github.com pe free account banao, **New repository** (Private chalega).
2. Is zip ko computer pe unzip karo. Repository ke page pe **Add file > Upload files** me `meera-studio` folder ke ANDAR ka sab kuch drag-drop karo (`.github` folder bhi, wo hidden ho sakta hai: Mac me Cmd+Shift+. dabao). Commit karo.
3. **Actions** tab > "Render Meera MP4" > **Run workflow**.
4. Lagbhag 1-2 ghante baad us run ke page ke neeche **Artifacts > meera-mp4** download karo. Usme `meera.mp4` hoga (1080x1920, 30 fps, voice + sound effects).
Free account ke monthly minutes lagte hain (about 1,500 min). Agar kam pade to repository Public bana do (public me unlimited).
