# 🕯️ Frankincense

Glowing amber resin on warm desert-stone brown. Light mode is pale parchment with deep resin amber.

![Frankincense: dark and light colors, chat, art and idle scene](../../../docs/cards/frankincense.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | FRANKINCENSE CREW |
| Text font | Crimson Pro (400, 500, 600, 700; variable font, one file) |
| Code font | IBM Plex Mono (400, 700; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Crimson Pro + IBM Plex Mono | `styles/fonts/` |
| Bot name | FRANKINCENSE CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | In the bottom-right corner above the message box, the oil's own items sit in front of a small glass sphere diffuser with a soft mist column; now and then a puff drifts up from the nozzle. The middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a stone room in the Omani desert at night; a twisted frankincense tree stands on the dunes outside the arched window; on the rug a low table holds a bowl of amber resin tears and two beeswax candles; the ghost floats in holding a glowing resin tear, the diffuser lights amber and a warm smoky mist slowly fills the room. Cost: about 110 small soft puffs, each fading in once and then staying; no full-screen layer moves or fades. Moving: ghost bob (1), 4 plume puffs, mist puffs (about 110, once each), 2 candle flames (small flicker), 3 sparkles. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: In the bottom-right corner above the message box, the oil's own items sit in front of a small glass sphere diffuser with a soft mist column; now and then a puff drifts up from the nozzle. The middle stays empty. | always on |
| `scene`: a stone room in the Omani desert at night; a twisted frankincense tree stands on the dunes outside the arched window; on the rug a low table holds a bowl of amber resin tears and two beeswax candles; the ghost floats in holding a glowing resin tear, the diffuser lights amber and a warm smoky mist slowly fills the room. Cost: about 110 small soft puffs, each fading in once and then staying; no full-screen layer moves or fades. Moving: ghost bob (1), 4 plume puffs, mist puffs (about 110, once each), 2 candle flames (small flicker), 3 sparkles. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `frankincense`.
- **From a zip:** Settings → Display → Install theme → upload `frankincense.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
