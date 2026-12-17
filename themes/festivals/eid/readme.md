# 🌙 Eid

Emerald and gold with geometric tiles. Light mode is warm sand and ivory.

![Eid: dark and light colors, chat, art and idle scene](../../../docs/cards/eid.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | EID CREW |
| Text font | Mulish (400, 500, 600, 700; variable font, one file) |
| Code font | Inconsolata (400, 600; variable font, one file) |
| Code colors | everforest-dark (dark), everforest-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Mulish + Inconsolata | `styles/fonts/` |
| Bot name | EID CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A golden crescent moon glows softly in the upper right corner below the top bar with a few slow-twinkling stars around it, while a faint band of geometric star tiles runs along the bottom edge with a slow gold glint travelling across it; light mode swaps to sand-and-ivory tints, a paler moon and no stars. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | Geometric star tiles fill in one by one across a wall, a crescent moon rises in the night sky, a table with dates and sweets, the ghost holds a plate of sweets. No writing, no scripture, no people. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A golden crescent moon glows softly in the upper right corner below the top bar with a few slow-twinkling stars around it, while a faint band of geometric star tiles runs along the bottom edge with a slow gold glint travelling across it; light mode swaps to sand-and-ivory tints, a paler moon and no stars. | always on |
| `scene`: Geometric star tiles fill in one by one across a wall, a crescent moon rises in the night sky, a table with dates and sweets, the ghost holds a plate of sweets. No writing, no scripture, no people. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `eid`.
- **From a zip:** Settings → Display → Install theme → upload `eid.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
