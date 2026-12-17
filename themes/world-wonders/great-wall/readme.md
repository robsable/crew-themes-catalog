# 🧱 Great Wall of China

Brick tan and lantern red over misty green mountains. Light mode is rice-paper cream with deep brick.

![Great Wall of China: dark and light colors, chat, art and idle scene](../../../docs/cards/great-wall.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | GREAT WALL CREW |
| Text font | Outfit (400, 500, 600, 700; variable font, one file) |
| Code font | DM Mono (400, 500; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Outfit + DM Mono | `styles/fonts/` |
| Bot name | GREAT WALL CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint stretch of the brick wall runs over a misty ridge in the bottom-right corner, with one small watchtower whose lantern glows softly; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | layered mountain ridges fade into morning mist; the brick wall winds over the middle ridge, up to watchtowers, with pines on the near hills; the ghost stands on the front ridge flying a red paper kite. Moving: 4 tower lanterns light one by one (small glows), the kite bobs on its string (1), 2 birds glide past. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint stretch of the brick wall runs over a misty ridge in the bottom-right corner, with one small watchtower whose lantern glows softly; the middle stays empty. | always on |
| `scene`: layered mountain ridges fade into morning mist; the brick wall winds over the middle ridge, up to watchtowers, with pines on the near hills; the ghost stands on the front ridge flying a red paper kite. Moving: 4 tower lanterns light one by one (small glows), the kite bobs on its string (1), 2 birds glide past. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `great-wall`.
- **From a zip:** Settings → Display → Install theme → upload `great-wall.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
