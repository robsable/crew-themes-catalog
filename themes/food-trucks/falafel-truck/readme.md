# 🧆 Falafel Truck

Tahini sand on deep olive. Light mode is a sunlit tiled counter.

![Falafel Truck: dark and light colors, chat, art and idle scene](../../../docs/cards/falafel-truck.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | FALAFEL CREW |
| Text font | Nunito (400, 500, 600, 700; variable font, one file) |
| Code font | Fira Mono (400, 500; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Nunito + Fira Mono | `styles/fonts/` |
| Bot name | FALAFEL CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint strip of glazed star tiles runs along the bottom-right edge with a lemon, a lemon half and a sprig of parsley resting on it, a soft low evening sun glows in the upper right, and one thin curl of steam rises slowly by the tiles; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a low evening sun warms a quiet street; the falafel truck's awning rolls out and its fringe catches the breeze; the window lights up over a tiled counter, the fryer starts to bubble with golden falafel, and the ghost leans out holding a stuffed pita, with lemons, fresh herbs and a basket of warm pita on the counter. Moving: 7 fryer bubbles (slow rise and pop, opacity), 3 steam curls over the fryer and roof vent (slow rise), 22 awning-fringe tassels (gentle sway). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint strip of glazed star tiles runs along the bottom-right edge with a lemon, a lemon half and a sprig of parsley resting on it, a soft low evening sun glows in the upper right, and one thin curl of steam rises slowly by the tiles; the middle stays empty. | always on |
| `scene`: a low evening sun warms a quiet street; the falafel truck's awning rolls out and its fringe catches the breeze; the window lights up over a tiled counter, the fryer starts to bubble with golden falafel, and the ghost leans out holding a stuffed pita, with lemons, fresh herbs and a basket of warm pita on the counter. Moving: 7 fryer bubbles (slow rise and pop, opacity), 3 steam curls over the fryer and roof vent (slow rise), 22 awning-fringe tassels (gentle sway). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `falafel-truck`.
- **From a zip:** Settings → Display → Install theme → upload `falafel-truck.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
