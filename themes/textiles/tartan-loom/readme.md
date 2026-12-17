# 🧶 Tartan Loom

Heather, moss and navy threads on a weaver's evening. Light mode is pale wool grey with deep heather.

![Tartan Loom: dark and light colors, chat, art and idle scene](../../../docs/cards/tartan-loom.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | TARTAN LOOM CREW |
| Text font | Space Grotesk (400, 500, 600, 700; variable font, one file) |
| Code font | JetBrains Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Space Grotesk + JetBrains Mono | `styles/fonts/` |
| Bot name | TARTAN LOOM CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint corner of an original moss, navy and heather sett fills the bottom-right and one heather glint beside it fades in and out now and then; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a weaver's room at dusk; a four-shaft floor loom fills the middle with its warp threads in moss, navy, heather and gold; below the beater an original sett grows and rolls onto the cloth beam; cones of wool line a rack, a finished bolt and a spool sit on the right under a window onto dark hills; the ghost floats in wearing a knitted tam. Moving: the shuttle crosses the shed, the beater swings forward once per pass. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint corner of an original moss, navy and heather sett fills the bottom-right and one heather glint beside it fades in and out now and then; the middle stays empty. | always on |
| `scene`: a weaver's room at dusk; a four-shaft floor loom fills the middle with its warp threads in moss, navy, heather and gold; below the beater an original sett grows and rolls onto the cloth beam; cones of wool line a rack, a finished bolt and a spool sit on the right under a window onto dark hills; the ghost floats in wearing a knitted tam. Moving: the shuttle crosses the shed, the beater swings forward once per pass. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `tartan-loom`.
- **From a zip:** Settings → Display → Install theme → upload `tartan-loom.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
