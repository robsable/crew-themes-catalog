# 🌼 Ylang-ylang

Golden ylang-ylang petals on a warm plum night. Light mode is soft cream with deep honey gold.

![Ylang-ylang: dark and light colors, chat, art and idle scene](../../../docs/cards/ylang-ylang.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | YLANG-YLANG CREW |
| Text font | Quicksand (400, 500, 600, 700; variable font, one file) |
| Code font | Victor Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Quicksand + Victor Mono | `styles/fonts/` |
| Bot name | YLANG-YLANG CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | In the bottom-right corner above the message box, the oil's own items sit in front of a small glass sphere diffuser with a soft mist column; now and then a puff drifts up from the nozzle. The middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a shuttered island veranda on a plum night; a flowering ylang-ylang branch hangs in from the corner, a moon and a palm show through the arched window and a lantern glows; the ghost floats in with a flower behind its ear, the diffuser lights gold and a honey mist slowly fills the room. Cost: about 110 small soft puffs, each fading in once and then staying; no full-screen layer moves or fades; glows are static gradients. Moving: ghost bob (1), 4 plume puffs, mist puffs (about 110, once each), 2 falling petals, lantern flicker (1 small), 3 sparkles. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: In the bottom-right corner above the message box, the oil's own items sit in front of a small glass sphere diffuser with a soft mist column; now and then a puff drifts up from the nozzle. The middle stays empty. | always on |
| `scene`: a shuttered island veranda on a plum night; a flowering ylang-ylang branch hangs in from the corner, a moon and a palm show through the arched window and a lantern glows; the ghost floats in with a flower behind its ear, the diffuser lights gold and a honey mist slowly fills the room. Cost: about 110 small soft puffs, each fading in once and then staying; no full-screen layer moves or fades; glows are static gradients. Moving: ghost bob (1), 4 plume puffs, mist puffs (about 110, once each), 2 falling petals, lantern flicker (1 small), 3 sparkles. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `ylang-ylang`.
- **From a zip:** Settings → Display → Install theme → upload `ylang-ylang.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
