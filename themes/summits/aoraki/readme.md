# 🌠 Aoraki / Mount Cook

Glacial turquoise and starlight on deep alpine night. Light mode is icy morning white with deep lake teal.

![Aoraki / Mount Cook: dark and light colors, chat, art and idle scene](../../../docs/cards/aoraki.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | AORAKI CREW |
| Text font | Josefin Sans (400, 500, 600, 700; variable font, one file) |
| Code font | Fira Code (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Josefin Sans + Fira Code | `styles/fonts/` |
| Bot name | AORAKI CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Aoraki's snowy summit ridge sits faint in the bottom-right corner under a scatter of small stars, and one star twinkles softly; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | Aoraki / Mount Cook under a clear southern night, its long summit ridge stepping down to the right, mirrored in a turquoise glacial lake with small icebergs; a soft Milky Way band and the Southern Cross sit over the range; tussock and moraine fill the foreground; the ghost climbs the moraine trail with a warm lantern in three steps, cairn to cairn; stars appear one at a time. Moving: the ghost (1, steps up the trail), the lantern flame (1, small flicker), 1 kea hopping on a boulder, 4 Southern Cross stars and 6 small stars appearing one by one. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Aoraki's snowy summit ridge sits faint in the bottom-right corner under a scatter of small stars, and one star twinkles softly; the middle stays empty. | always on |
| `scene`: Aoraki / Mount Cook under a clear southern night, its long summit ridge stepping down to the right, mirrored in a turquoise glacial lake with small icebergs; a soft Milky Way band and the Southern Cross sit over the range; tussock and moraine fill the foreground; the ghost climbs the moraine trail with a warm lantern in three steps, cairn to cairn; stars appear one at a time. Moving: the ghost (1, steps up the trail), the lantern flame (1, small flicker), 1 kea hopping on a boulder, 4 Southern Cross stars and 6 small stars appearing one by one. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `aoraki`.
- **From a zip:** Settings → Display → Install theme → upload `aoraki.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
