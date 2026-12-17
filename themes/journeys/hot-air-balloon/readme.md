# 🎈 Hot Air Balloon

Candy-pink balloons in a lilac sunrise. Light mode is a clear morning sky.

![Hot Air Balloon: dark and light colors, chat, art and idle scene](../../../docs/cards/hot-air-balloon.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | BALLOON CREW |
| Text font | Fredoka (400, 500, 600, 700; variable font, one file) |
| Code font | DM Mono (400, 500; one file per weight) |
| Code colors | rose-pine (dark), rose-pine-dawn (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Fredoka + DM Mono | `styles/fonts/` |
| Bot name | BALLOON CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Three small striped balloons bob slowly in the upper-right corner below the top bar while a few birds flap past; a patchwork hill with a swaying tree and a pink-roofed farmhouse sits in the bottom-left corner, and in the bottom-right the goggled ghost bobs in its wicker basket next to a tethered balloon and a drifting little cloud. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | Balloons in many stripes rise one by one over a patchwork valley at sunrise; birds fly past, the ghost waves from its basket. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Three small striped balloons bob slowly in the upper-right corner below the top bar while a few birds flap past; a patchwork hill with a swaying tree and a pink-roofed farmhouse sits in the bottom-left corner, and in the bottom-right the goggled ghost bobs in its wicker basket next to a tethered balloon and a drifting little cloud. | always on |
| `scene`: Balloons in many stripes rise one by one over a patchwork valley at sunrise; birds fly past, the ghost waves from its basket. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `hot-air-balloon`.
- **From a zip:** Settings → Display → Install theme → upload `hot-air-balloon.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
