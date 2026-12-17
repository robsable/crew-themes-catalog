# 🍒 Retro Diner

Chrome black and cherry red; light mode is mint and cream. A record spins on the jukebox when you step away.

![Retro Diner: dark and light colors, chat, art and idle scene](../../../docs/cards/retro-diner.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | DINER CREW |
| Text font | Josefin Sans (400, 500, 600, 700; variable font, one file) |
| Code font | Fira Mono (400, 500; one file per weight) |
| Code colors | dracula (dark), one-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Josefin Sans + Fira Mono | `styles/fonts/` |
| Bot name | DINER CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A small cherry neon EAT sign hums in the top-left corner over a booth window where the soda-jerk ghost pops up and waves now and then; a thin checker strip runs along the bottom edge. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | A checkerboard floor strip along the bottom, a vinyl record spinning in a corner with notes floating up, a cherry milkshake with a straw. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A small cherry neon EAT sign hums in the top-left corner over a booth window where the soda-jerk ghost pops up and waves now and then; a thin checker strip runs along the bottom edge. | always on |
| `scene`: A checkerboard floor strip along the bottom, a vinyl record spinning in a corner with notes floating up, a cherry milkshake with a straw. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `retro-diner`.
- **From a zip:** Settings → Display → Install theme → upload `retro-diner.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
