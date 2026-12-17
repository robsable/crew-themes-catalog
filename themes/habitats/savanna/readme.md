# 🦒 Savanna

Dry-grass straw on red laterite earth at sunset. Light mode is pale straw at noon. A giraffe strolls up to nibble the acacia when you step away.

![Savanna: dark and light colors, chat, art and idle scene](../../../docs/cards/savanna.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | SAVANNA CREW |
| Text font | Outfit (400, 500, 600, 700; variable font, one file) |
| Code font | Red Hat Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Outfit + Red Hat Mono | `styles/fonts/` |
| Bot name | SAVANNA CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Sunset grassland: in the bottom-right corner a faint flat-topped acacia stands over dry grass in a low red-gold glow, a few straw grass tufts line the bottom-left, two tufts sway gently and a handful of warm dust motes twinkle slowly above the grass; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | the sun sinks to the horizon, grass tufts and the acacia rise, then a giraffe walks in and stretches up to nibble the leaves. Moving: the giraffe (walk, then a slow head bob), two birds, the sun sinking once. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Sunset grassland: in the bottom-right corner a faint flat-topped acacia stands over dry grass in a low red-gold glow, a few straw grass tufts line the bottom-left, two tufts sway gently and a handful of warm dust motes twinkle slowly above the grass; the middle stays empty. | always on |
| `scene`: the sun sinks to the horizon, grass tufts and the acacia rise, then a giraffe walks in and stretches up to nibble the leaves. Moving: the giraffe (walk, then a slow head bob), two birds, the sun sinking once. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `savanna`.
- **From a zip:** Settings → Display → Install theme → upload `savanna.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
