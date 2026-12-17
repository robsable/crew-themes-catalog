# 🐉 Dragon Peak

Emerald on ember dark with gold glints. Light mode is pale mint.

![Dragon Peak: dark and light colors, chat, art and idle scene](../../../docs/cards/dragon-peak.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | DRAGON CREW |
| Text font | Fredoka (400, 500, 600, 700; variable font, one file) |
| Code font | DM Mono (400, 500; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Fredoka + DM Mono | `styles/fonts/` |
| Bot name | DRAGON CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint dragon peak with a softly glowing gold cave sits in the bottom-right corner under a pale green crescent moon, a low ridge line runs along the bottom, and now and then a faint smoke ring drifts up from the peak; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | stars and a pale green moon come out over far ridges; the peak rises and its cave glows; gold coins, a little chest and two gems spill out of the cave; a small friendly green dragon drapes itself over the summit, folds a wing and rests its chin on the slope; it puffs a smoke ring; the ghost floats up holding a marshmallow the dragon just toasted. Moving: tail flick, the smoke ring drifting up and fading, coin glints, a few ember sparks. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint dragon peak with a softly glowing gold cave sits in the bottom-right corner under a pale green crescent moon, a low ridge line runs along the bottom, and now and then a faint smoke ring drifts up from the peak; the middle stays empty. | always on |
| `scene`: stars and a pale green moon come out over far ridges; the peak rises and its cave glows; gold coins, a little chest and two gems spill out of the cave; a small friendly green dragon drapes itself over the summit, folds a wing and rests its chin on the slope; it puffs a smoke ring; the ghost floats up holding a marshmallow the dragon just toasted. Moving: tail flick, the smoke ring drifting up and fading, coin glints, a few ember sparks. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `dragon-peak`.
- **From a zip:** Settings → Display → Install theme → upload `dragon-peak.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
