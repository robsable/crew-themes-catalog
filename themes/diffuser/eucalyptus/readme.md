# 🍃 Eucalyptus

Blue-silver eucalyptus teal on a rainy cabin morning. Light mode is pale misty blue-grey paper with deep eucalyptus teal.

![Eucalyptus: dark and light colors, chat, art and idle scene](../../../docs/cards/eucalyptus.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | EUCALYPTUS CREW |
| Text font | Mulish (400, 500, 600, 700; variable font, one file) |
| Code font | Fira Mono (400, 500; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Mulish + Fira Mono | `styles/fonts/` |
| Bot name | EUCALYPTUS CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint eucalyptus corner: three silver-dollar eucalyptus sprigs lean in from the bottom-right beside a small glass-sphere diffuser half off the edge, and a pale blue wisp rises from it now and then; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a board-walled cabin on a rainy morning; through the window pale-barked eucalyptus trees stand in blue-grey fog; a eucalyptus bundle hangs from a peg rail and a blanket sits in a basket; on the bench a candle glows, a small glass-sphere diffuser lights its blue-teal ring beside a dropper bottle and a vase of round-leaf branches, and the room slowly fills with cool blue-silver mist; the ghost floats in holding a sprig. Cheap mist: 56 small puffs, each fades in once, drifts up 12 px and stays (no full-screen layer). Moving: 56 mist puffs (one at a time), 3 raindrops slide down the window, the candle flame flickers (1), the diffuser ring breathes (1), the ghost bobs (1). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint eucalyptus corner: three silver-dollar eucalyptus sprigs lean in from the bottom-right beside a small glass-sphere diffuser half off the edge, and a pale blue wisp rises from it now and then; the middle stays empty. | always on |
| `scene`: a board-walled cabin on a rainy morning; through the window pale-barked eucalyptus trees stand in blue-grey fog; a eucalyptus bundle hangs from a peg rail and a blanket sits in a basket; on the bench a candle glows, a small glass-sphere diffuser lights its blue-teal ring beside a dropper bottle and a vase of round-leaf branches, and the room slowly fills with cool blue-silver mist; the ghost floats in holding a sprig. Cheap mist: 56 small puffs, each fades in once, drifts up 12 px and stays (no full-screen layer). Moving: 56 mist puffs (one at a time), 3 raindrops slide down the window, the candle flame flickers (1), the diffuser ring breathes (1), the ghost bobs (1). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `eucalyptus`.
- **From a zip:** Settings → Display → Install theme → upload `eucalyptus.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
