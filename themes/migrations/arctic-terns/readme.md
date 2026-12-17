# 🕊️ Arctic Terns

Periwinkle evening light and white wings over a summer sea under a long low sun. Light mode is pale sea-mist paper with deep periwinkle.

![Arctic Terns: dark and light colors, chat, art and idle scene](../../../docs/cards/arctic-terns.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | ARCTIC TERNS CREW |
| Text font | Lexend (400, 500, 600, 700; variable font, one file) |
| Code font | Azeret Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Lexend + Azeret Mono | `styles/fonts/` |
| Bot name | ARCTIC TERNS CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A calm summer sea at evening: a faint sea line runs along the bottom edge, a low sun rests half-set in the bottom-right corner, a dotted flight route arcs faintly across the upper right with two terns on it, and now and then a third tern glides slowly along it; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a high-latitude summer evening; a long low sun rests on the horizon and lays a gold path across a cool sea with ice floes and a small berg; a dotted pole-to-pole route draws itself across the sky and a stream of terns follows it, shrinking into the distance; one tern hovers and dives by the skerry where others rest among sea pinks; the ghost stands on the rocks with a brass compass. Moving: the ghost (1), 1 tern joining the stream, 1 tern hovering then diving, 1 tern gliding, 3 sun glints on the water. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A calm summer sea at evening: a faint sea line runs along the bottom edge, a low sun rests half-set in the bottom-right corner, a dotted flight route arcs faintly across the upper right with two terns on it, and now and then a third tern glides slowly along it; the middle stays empty. | always on |
| `scene`: a high-latitude summer evening; a long low sun rests on the horizon and lays a gold path across a cool sea with ice floes and a small berg; a dotted pole-to-pole route draws itself across the sky and a stream of terns follows it, shrinking into the distance; one tern hovers and dives by the skerry where others rest among sea pinks; the ghost stands on the rocks with a brass compass. Moving: the ghost (1), 1 tern joining the stream, 1 tern hovering then diving, 1 tern gliding, 3 sun glints on the water. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `arctic-terns`.
- **From a zip:** Settings → Display → Install theme → upload `arctic-terns.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
