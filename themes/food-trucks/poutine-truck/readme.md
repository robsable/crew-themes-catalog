# 🍟 Poutine Truck

Maple amber on snowy spruce night. Light mode is a crisp snow morning.

![Poutine Truck: dark and light colors, chat, art and idle scene](../../../docs/cards/poutine-truck.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | POUTINE CREW |
| Text font | Nunito (400, 500, 600, 700; variable font, one file) |
| Code font | IBM Plex Mono (400, 700; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Nunito + IBM Plex Mono | `styles/fonts/` |
| Bot name | POUTINE CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A snowy spruce night at the edges: three faint snow-capped pines and a soft drift rest in the bottom-right corner under a short string of warm lights, one bulb glows softly now and then, and a single snowflake drifts slowly across the upper right; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a winter evening settles over a snowy clearing among pine trees; the string lights warm up bulb by bulb; the snow-capped truck's window glows, the fryer starts to bubble, and the ghost leans out holding a steaming tray of poutine (fries, cheese curds, gravy) and a little fork, with more trays and a cocoa mug on the counter. Moving: steam curls over the fryer, trays and chimney (slow rise), 6 snowflakes drifting in a small band near the top, 18 string-light bulbs (soft twinkle, opacity only). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A snowy spruce night at the edges: three faint snow-capped pines and a soft drift rest in the bottom-right corner under a short string of warm lights, one bulb glows softly now and then, and a single snowflake drifts slowly across the upper right; the middle stays empty. | always on |
| `scene`: a winter evening settles over a snowy clearing among pine trees; the string lights warm up bulb by bulb; the snow-capped truck's window glows, the fryer starts to bubble, and the ghost leans out holding a steaming tray of poutine (fries, cheese curds, gravy) and a little fork, with more trays and a cocoa mug on the counter. Moving: steam curls over the fryer, trays and chimney (slow rise), 6 snowflakes drifting in a small band near the top, 18 string-light bulbs (soft twinkle, opacity only). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `poutine-truck`.
- **From a zip:** Settings → Display → Install theme → upload `poutine-truck.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
