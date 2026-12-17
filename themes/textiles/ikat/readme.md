# 🪡 Ikat

Feathered teal, madder and saffron on deep teal-black. Light mode is undyed linen with dark teal.

![Ikat: dark and light colors, chat, art and idle scene](../../../docs/cards/ikat.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | IKAT CREW |
| Text font | Manrope (400, 500, 600; one file per weight) |
| Code font | IBM Plex Mono (400, 700; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Manrope + IBM Plex Mono | `styles/fonts/` |
| Bot name | IKAT CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | One big feathered ikat diamond in faint teal with a saffron heart rises from the bottom-right corner, its edges stepped like resist-dyed threads, and one small saffron glint glows and fades beside it; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a dyer's room; a finished cloth hangs on the left with feathered madder and saffron diamonds; in the middle a frame of warp threads shows the trick of ikat, the threads dyed in stepped sections before weaving with some white resist ties still bound; skeins dry on a line over an indigo-teal vat and a basket of yarn; the ghost floats in wearing an ikat headwrap. Moving: one drop falls from the teal skein, one tie on the frame unwinds. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: One big feathered ikat diamond in faint teal with a saffron heart rises from the bottom-right corner, its edges stepped like resist-dyed threads, and one small saffron glint glows and fades beside it; the middle stays empty. | always on |
| `scene`: a dyer's room; a finished cloth hangs on the left with feathered madder and saffron diamonds; in the middle a frame of warp threads shows the trick of ikat, the threads dyed in stepped sections before weaving with some white resist ties still bound; skeins dry on a line over an indigo-teal vat and a basket of yarn; the ghost floats in wearing an ikat headwrap. Moving: one drop falls from the teal skein, one tie on the frame unwinds. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `ikat`.
- **From a zip:** Settings → Display → Install theme → upload `ikat.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
