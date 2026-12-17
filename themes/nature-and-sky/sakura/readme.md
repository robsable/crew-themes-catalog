# 🌸 Sakura

Plum night and blossom pink; light mode is rice paper and ink. Petals drift when you step away.

![Sakura: dark and light colors, chat, art and idle scene](../../../docs/cards/sakura.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | SAKURA CREW |
| Text font | Outfit (400, 500, 600, 700; variable font, one file) |
| Code font | Martian Mono (400, 600; variable font, one file) |
| Code colors | rose-pine (dark), rose-pine-dawn (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Outfit + Martian Mono | `styles/fonts/` |
| Bot name | SAKURA CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A single ink-brush blossom branch reaches in from the top-right corner and sways a hair, letting only two to four petals fall at a time; in the bottom-left corner a paper lantern glows softly with the blossom ghost's silhouette drifting behind its paper. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | A blossom branch draws itself in from the top corner, buds open, and petals drift down and settle. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A single ink-brush blossom branch reaches in from the top-right corner and sways a hair, letting only two to four petals fall at a time; in the bottom-left corner a paper lantern glows softly with the blossom ghost's silhouette drifting behind its paper. | always on |
| `scene`: A blossom branch draws itself in from the top corner, buds open, and petals drift down and settle. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `sakura`.
- **From a zip:** Settings → Display → Install theme → upload `sakura.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
