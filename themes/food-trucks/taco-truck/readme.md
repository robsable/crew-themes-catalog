# 🌮 Taco Truck

Fresh lime on deep dusk teal. Light mode is a bright market morning.

![Taco Truck: dark and light colors, chat, art and idle scene](../../../docs/cards/taco-truck.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | TACO CREW |
| Text font | Rubik (400, 500, 600, 700; variable font, one file) |
| Code font | DM Mono (400, 500; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Rubik + DM Mono | `styles/fonts/` |
| Bot name | TACO CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A quiet market lot at dusk: a short string of cut-paper bunting hangs faintly in the bottom-right corner and sways very slowly, with a few warm string-light bulbs along the bottom edge glowing softly; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | dusk settles over a quiet market lot; the string lights come on bulb by bulb; cut-paper bunting unrolls between the poles; the painted truck's window lights up, the griddle starts to sizzle, and the ghost leans out of the window holding up a fresh taco, with a lime and a bowl of salsa on the counter. Moving: 2 steam curls over the griddle (slow rise), 10 bunting flags (gentle sway), 22 string-light bulbs (soft twinkle, opacity only). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A quiet market lot at dusk: a short string of cut-paper bunting hangs faintly in the bottom-right corner and sways very slowly, with a few warm string-light bulbs along the bottom edge glowing softly; the middle stays empty. | always on |
| `scene`: dusk settles over a quiet market lot; the string lights come on bulb by bulb; cut-paper bunting unrolls between the poles; the painted truck's window lights up, the griddle starts to sizzle, and the ghost leans out of the window holding up a fresh taco, with a lime and a bowl of salsa on the counter. Moving: 2 steam curls over the griddle (slow rise), 10 bunting flags (gentle sway), 22 string-light bulbs (soft twinkle, opacity only). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `taco-truck`.
- **From a zip:** Settings → Display → Install theme → upload `taco-truck.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
