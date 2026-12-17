# 🍋 Porch Swing

Pink lemonade and screen-door amber on a summer-evening blue. Light mode is a sunny painted porch with deep raspberry.

![Porch Swing: dark and light colors, chat, art and idle scene](../../../docs/cards/porch-swing.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | PORCH SWING CREW |
| Text font | Nunito (400, 500, 600, 700; variable font, one file) |
| Code font | DM Mono (400, 500; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Nunito + DM Mono | `styles/fonts/` |
| Bot name | PORCH SWING CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | The seat of a slatted porch swing hangs faintly on its chains in the bottom-right corner, and two fireflies glow by it; one slowly blinks. The middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a painted front porch on a summer evening; the screen door glows amber from the hall and spills warm light on the boards; the porch lantern clicks on, then the window behind the flower box; a cushion and a striped pillow appear on the slatted swing, then a pitcher of pink lemonade on the side table; the ghost settles onto the swing with a tall glass; past the railing the sky fades to a crescent moon and the first fireflies show over the lawn, one at a time (all glows are still gradients). Moving: the swing's slow sway with the ghost (1), 3 firefly dots blink (4 px each), the hanging fern's tip (1, a slow nod). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: The seat of a slatted porch swing hangs faintly on its chains in the bottom-right corner, and two fireflies glow by it; one slowly blinks. The middle stays empty. | always on |
| `scene`: a painted front porch on a summer evening; the screen door glows amber from the hall and spills warm light on the boards; the porch lantern clicks on, then the window behind the flower box; a cushion and a striped pillow appear on the slatted swing, then a pitcher of pink lemonade on the side table; the ghost settles onto the swing with a tall glass; past the railing the sky fades to a crescent moon and the first fireflies show over the lawn, one at a time (all glows are still gradients). Moving: the swing's slow sway with the ghost (1), 3 firefly dots blink (4 px each), the hanging fern's tip (1, a slow nod). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `porch-swing`.
- **From a zip:** Settings → Display → Install theme → upload `porch-swing.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
