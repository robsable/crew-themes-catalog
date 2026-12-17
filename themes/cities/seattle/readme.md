# 🌧️ Seattle

Misty evergreen and rain grey. Light mode is a clear day with the mountain out.

![Seattle: dark and light colors, chat, art and idle scene](../../../docs/cards/seattle.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | SEATTLE CREW |
| Text font | DM Sans (400, 500, 600, 700; variable font, one file) |
| Code font | Victor Mono (400, 600; variable font, one file) |
| Code colors | night-owl (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | DM Sans + Victor Mono | `styles/fonts/` |
| Bot name | SEATTLE CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Soft rain drifts down in the bottom corners and under a small grey cloud in the upper-right corner; little evergreens stand on a misty shore in the bottom-left, and in the bottom-right the raincoat ghost floats beside a pine with a steaming coffee while raindrops ring the puddles. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | Soft rain falls over evergreens and the water, a ferry crosses the sound, clouds part to show a snowy mountain, a salmon jumps. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Soft rain drifts down in the bottom corners and under a small grey cloud in the upper-right corner; little evergreens stand on a misty shore in the bottom-left, and in the bottom-right the raincoat ghost floats beside a pine with a steaming coffee while raindrops ring the puddles. | always on |
| `scene`: Soft rain falls over evergreens and the water, a ferry crosses the sound, clouds part to show a snowy mountain, a salmon jumps. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `seattle`.
- **From a zip:** Settings → Display → Install theme → upload `seattle.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
