# 🌊 Sydney

Harbour blue and sunset coral. Light mode is a sunny beach day.

![Sydney: dark and light colors, chat, art and idle scene](../../../docs/cards/sydney.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | SYDNEY CREW |
| Text font | Lexend (400, 500, 600, 700; variable font, one file) |
| Code font | Red Hat Mono (400, 600; variable font, one file) |
| Code colors | night-owl (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Lexend + Red Hat Mono | `styles/fonts/` |
| Bot name | SYDNEY CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Gentle harbour waves roll through the bottom-left corner while the sunglasses ghost rocks on its surfboard, a cockatoo perches on a beach railing in the bottom-right and now and then tilts its head, and a soft coral-and-gold sunset glows in the upper-right corner with a few faint sparkles. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | Ferries cross a sparkling harbour, surfers ride waves at the beach, a cockatoo lands on a railing, the sun sets in coral and gold. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Gentle harbour waves roll through the bottom-left corner while the sunglasses ghost rocks on its surfboard, a cockatoo perches on a beach railing in the bottom-right and now and then tilts its head, and a soft coral-and-gold sunset glows in the upper-right corner with a few faint sparkles. | always on |
| `scene`: Ferries cross a sparkling harbour, surfers ride waves at the beach, a cockatoo lands on a railing, the sun sets in coral and gold. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `sydney`.
- **From a zip:** Settings → Display → Install theme → upload `sydney.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
