# 📖 Read Easy

For dyslexia and reading fatigue: tinted cream paper, soft off-black ink, Lexend type with wide letter shapes. Light first; dark mode is warm lamplight.

![Read Easy: dark and light colors, chat, art and idle scene](../../../docs/cards/read-easy.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | READ EASY CREW |
| Text font | Lexend (400, 500, 600, 700; variable font, one file) |
| Code font | Atkinson Hyperlegible Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Lexend + Atkinson Hyperlegible Mono | `styles/fonts/` |
| Bot name | READ EASY CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A quiet reading corner: in the bottom-right a faint little shelf of three books sits in a soft lamplight glow, a bookmark ribbon hangs at the top right and sways very slowly, and two dust motes fade in and out; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | Gentle: the ghost slides one book onto the shelf every few seconds until ten stand in a row (one small moving book at a time; the lamp and room are still). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A quiet reading corner: in the bottom-right a faint little shelf of three books sits in a soft lamplight glow, a bookmark ribbon hangs at the top right and sways very slowly, and two dust motes fade in and out; the middle stays empty. | always on |
| `scene`: Gentle: the ghost slides one book onto the shelf every few seconds until ten stand in a row (one small moving book at a time; the lamp and room are still). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `read-easy`.
- **From a zip:** Settings → Display → Install theme → upload `read-easy.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
