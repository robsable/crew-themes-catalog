# 🌷 Iznik

Turquoise and tomato-red tulips with saz leaves on bright white slip. Dark mode is a deep teal evening pavilion.

![Iznik: dark and light colors, chat, art and idle scene](../../../docs/cards/iznik.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | IZNIK CREW |
| Text font | Jost (400, 500, 600, 700; variable font, one file) |
| Code font | Victor Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Jost + Victor Mono | `styles/fonts/` |
| Bot name | IZNIK CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Two long saz leaves in turquoise and a tomato-red tulip rise faintly from the bottom-right corner, and one small turquoise glint glows and fades beside them; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a potter's pavilion at dusk; three pointed arches open onto a cypress garden under a turquoise sky; a dado of tulip and carnation tiles fills in under the arches (the last few still bare bisque); a big dish with a cobalt wave border stands on the left; a jug and a stack of new tiles wait on a shelf; a domed brick kiln glows on the right; the ghost floats in holding a fresh tulip tile. Moving: 3 turquoise motes drift, the kiln spy-holes flicker (2 small), the newest tile fades in (1), the ghost bobs. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Two long saz leaves in turquoise and a tomato-red tulip rise faintly from the bottom-right corner, and one small turquoise glint glows and fades beside them; the middle stays empty. | always on |
| `scene`: a potter's pavilion at dusk; three pointed arches open onto a cypress garden under a turquoise sky; a dado of tulip and carnation tiles fills in under the arches (the last few still bare bisque); a big dish with a cobalt wave border stands on the left; a jug and a stack of new tiles wait on a shelf; a domed brick kiln glows on the right; the ghost floats in holding a fresh tulip tile. Moving: 3 turquoise motes drift, the kiln spy-holes flicker (2 small), the newest tile fades in (1), the ghost bobs. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `iznik`.
- **From a zip:** Settings → Display → Install theme → upload `iznik.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
