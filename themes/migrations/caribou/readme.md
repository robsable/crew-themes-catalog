# 🦌 Caribou

Tundra amber and bearberry red under a low autumn sun. Light mode is pale birch paper with deep rust.

![Caribou: dark and light colors, chat, art and idle scene](../../../docs/cards/caribou.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | CARIBOU CREW |
| Text font | Outfit (400, 500, 600, 700; variable font, one file) |
| Code font | JetBrains Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Outfit + JetBrains Mono | `styles/fonts/` |
| Bot name | CARIBOU CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A quiet autumn tundra: a faint line of rolling hills runs along the bottom edge, a low amber sun glows in the bottom-right corner, a small line of caribou walks the far hill there, and now and then a raven glides slowly across the upper right; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | autumn on the Arctic tundra; a low sun hangs over a range with its first snow; rolling hills turn amber, olive and bearberry red; a worn trail winds out of the far hills and fills in toward the viewer, and a long line of caribou follows it, growing larger as they come closer; kettle ponds catch the light; a bull and a calf lead at the front; the ghost waits on a lichen boulder beside a wooden trail marker. Moving: the ghost (1), 2 caribou joining the end of the line (one at a time), 1 calf trotting, 1 raven gliding, 3 glints on the ponds. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A quiet autumn tundra: a faint line of rolling hills runs along the bottom edge, a low amber sun glows in the bottom-right corner, a small line of caribou walks the far hill there, and now and then a raven glides slowly across the upper right; the middle stays empty. | always on |
| `scene`: autumn on the Arctic tundra; a low sun hangs over a range with its first snow; rolling hills turn amber, olive and bearberry red; a worn trail winds out of the far hills and fills in toward the viewer, and a long line of caribou follows it, growing larger as they come closer; kettle ponds catch the light; a bull and a calf lead at the front; the ghost waits on a lichen boulder beside a wooden trail marker. Moving: the ghost (1), 2 caribou joining the end of the line (one at a time), 1 calf trotting, 1 raven gliding, 3 glints on the ponds. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `caribou`.
- **From a zip:** Settings → Display → Install theme → upload `caribou.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
