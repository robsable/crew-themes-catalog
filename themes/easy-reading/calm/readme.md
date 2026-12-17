# 🪨 Calm

For anxiety, sensory overload and motion sensitivity: soft lilac-grey pastels, nothing bright, nothing moving. Still, no motion anywhere. Light first; dark mode is a quiet dusk.

![Calm: dark and light colors, chat, art and idle scene](../../../docs/cards/calm.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | CALM CREW |
| Text font | Nunito (400, 500, 600, 700; variable font, one file) |
| Code font | DM Mono (400, 500; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Nunito + DM Mono | `styles/fonts/` |
| Bot name | CALM CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A still picture with no movement: a small lilac stone cairn sits faintly in the bottom-right corner and a pale crescent moon (a soft day disc in light mode) rests at the top right; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | Still, no motion: a quiet dusk lake with a stone cairn and the ghost resting on its cushion. Nothing builds or moves; the scene simply appears and stays. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A still picture with no movement: a small lilac stone cairn sits faintly in the bottom-right corner and a pale crescent moon (a soft day disc in light mode) rests at the top right; the middle stays empty. | always on |
| `scene`: Still, no motion: a quiet dusk lake with a stone cairn and the ghost resting on its cushion. Nothing builds or moves; the scene simply appears and stays. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `calm`.
- **From a zip:** Settings → Display → Install theme → upload `calm.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
