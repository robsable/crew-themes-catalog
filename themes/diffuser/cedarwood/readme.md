# 🌲 Cedarwood

Brick red-brown cedar in a snowy-night cabin. Light mode is sanded pale wood with deep brick.

![Cedarwood: dark and light colors, chat, art and idle scene](../../../docs/cards/cedarwood.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | CEDARWOOD CREW |
| Text font | Bitter (400, 500, 600, 700; variable font, one file) |
| Code font | IBM Plex Mono (400, 700; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Bitter + IBM Plex Mono | `styles/fonts/` |
| Bot name | CEDARWOOD CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | the cut end of a cedar log, two cedar sprays and cones rest in the bottom-right corner, with a small faint glass-sphere diffuser behind them and a soft rosy glow of mist; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a cedar-plank cabin at night; through the window snowy cedars stand under the moon; a small fire burns in a fieldstone hearth with split logs beside it; on a cedar stump table the Spheres-style glass diffuser's brick-red ring lights up and warm rosy mist slowly fills the cabin; the ghost floats in holding a cedar sprig with two cones. Cheap mist: about 54 small soft puffs, each its own element that fades in once and drifts up about 12px, then stays (no full-screen mist layer). Moving: 54 mist puffs (one at a time), 2 fire flames (small flicker), the diffuser ring breathes, the ghost bobs. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: the cut end of a cedar log, two cedar sprays and cones rest in the bottom-right corner, with a small faint glass-sphere diffuser behind them and a soft rosy glow of mist; the middle stays empty. | always on |
| `scene`: a cedar-plank cabin at night; through the window snowy cedars stand under the moon; a small fire burns in a fieldstone hearth with split logs beside it; on a cedar stump table the Spheres-style glass diffuser's brick-red ring lights up and warm rosy mist slowly fills the cabin; the ghost floats in holding a cedar sprig with two cones. Cheap mist: about 54 small soft puffs, each its own element that fades in once and drifts up about 12px, then stays (no full-screen mist layer). Moving: 54 mist puffs (one at a time), 2 fire flames (small flicker), the diffuser ring breathes, the ghost bobs. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `cedarwood`.
- **From a zip:** Settings → Display → Install theme → upload `cedarwood.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
