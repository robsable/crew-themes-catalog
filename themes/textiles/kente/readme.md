# 🧵 Kente

Gold, green and red strip-weave blocks on dark earth. Light mode is warm ivory with deep ochre.

![Kente: dark and light colors, chat, art and idle scene](../../../docs/cards/kente.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | KENTE CREW |
| Text font | Outfit (400, 500, 600, 700; variable font, one file) |
| Code font | Space Mono (400, 700; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Outfit + Space Mono | `styles/fonts/` |
| Bot name | KENTE CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Six faint sewn strips of gold, green and red blocks stand in the bottom-right corner and run off the bottom edge; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a shaded weaving shed; a narrow-strip treadle loom stands in the middle with its long warp stretched out to a weighted sled on the ground; a hand-wide strip of gold, green and red blocks grows at the front; a finished cloth of eight strips sewn edge to edge hangs on the back wall and more strips lie folded on a stool; the ghost floats in wearing a stole. Moving: the shuttle passes back and forth, the heddles rise and fall, the strip inches forward. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Six faint sewn strips of gold, green and red blocks stand in the bottom-right corner and run off the bottom edge; the middle stays empty. | always on |
| `scene`: a shaded weaving shed; a narrow-strip treadle loom stands in the middle with its long warp stretched out to a weighted sled on the ground; a hand-wide strip of gold, green and red blocks grows at the front; a finished cloth of eight strips sewn edge to edge hangs on the back wall and more strips lie folded on a stool; the ghost floats in wearing a stole. Moving: the shuttle passes back and forth, the heddles rise and fall, the strip inches forward. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `kente`.
- **From a zip:** Settings → Display → Install theme → upload `kente.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
