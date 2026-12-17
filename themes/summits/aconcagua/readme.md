# 🌄 Aconcagua

Argentina's Andes at dusk: rust rock and violet sky over a dry high desert. Light mode is warm sand-white with deep violet.

![Aconcagua: dark and light colors, chat, art and idle scene](../../../docs/cards/aconcagua.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | ACONCAGUA CREW |
| Text font | Work Sans (400, 500, 600, 700; variable font, one file) |
| Code font | Space Mono (400, 700; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Work Sans + Space Mono | `styles/fonts/` |
| Bot name | ACONCAGUA CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | The faint broad ridge of Aconcagua rests in the bottom-right corner in dusk violet, with one soft evening star glowing above it; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | violet dusk settles over Aconcagua's broad two-topped summit ridge, its west flank glowing rust and its south face in violet shadow with thin snow streaks; a dry valley with bunch grass and a pale stream bed fills the foreground; stone cairns mark a trail and the ghost climbs it a step at a time with a trekking pole; an Andean condor soars overhead. Moving: ghost (1, steps up the trail in 4 hops), stars (3, appear one by one then twinkle), evening star (1, small glow brightens), condor (1, slow glide and bank), grass tufts (2, small sway). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: The faint broad ridge of Aconcagua rests in the bottom-right corner in dusk violet, with one soft evening star glowing above it; the middle stays empty. | always on |
| `scene`: violet dusk settles over Aconcagua's broad two-topped summit ridge, its west flank glowing rust and its south face in violet shadow with thin snow streaks; a dry valley with bunch grass and a pale stream bed fills the foreground; stone cairns mark a trail and the ghost climbs it a step at a time with a trekking pole; an Andean condor soars overhead. Moving: ghost (1, steps up the trail in 4 hops), stars (3, appear one by one then twinkle), evening star (1, small glow brightens), condor (1, slow glide and bank), grass tufts (2, small sway). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `aconcagua`.
- **From a zip:** Settings → Display → Install theme → upload `aconcagua.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
