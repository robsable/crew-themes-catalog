# ⛰️ Vancouver

Sea glass green between mountains and ocean. Light mode is a bright seawall day.

![Vancouver: dark and light colors, chat, art and idle scene](../../../docs/cards/vancouver.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | VANCOUVER CREW |
| Text font | Exo 2 (400, 500, 600, 700; variable font, one file) |
| Code font | Fira Code (400, 600; variable font, one file) |
| Code colors | everforest-dark (dark), everforest-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Exo 2 + Fira Code | `styles/fonts/` |
| Bot name | VANCOUVER CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A soft sun peeks through slowly drifting clouds in the upper-right corner with a light shower passing now and then, snowy mountains and pines rise in the bottom-left corner, and in the bottom-right the ghost bobs in its kayak on a calm strip of sea. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | Mountains rise behind glass towers, a seaplane lands on the water, kayaks paddle by, a cyclist rides the seawall, rain then sun. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A soft sun peeks through slowly drifting clouds in the upper-right corner with a light shower passing now and then, snowy mountains and pines rise in the bottom-left corner, and in the bottom-right the ghost bobs in its kayak on a calm strip of sea. | always on |
| `scene`: Mountains rise behind glass towers, a seaplane lands on the water, kayaks paddle by, a cyclist rides the seawall, rain then sun. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `vancouver`.
- **From a zip:** Settings → Display → Install theme → upload `vancouver.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
