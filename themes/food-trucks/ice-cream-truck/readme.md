# 🍦 Ice Cream Truck

Mint scoop on blueberry dusk. Light mode is a bright summer sky.

![Ice Cream Truck: dark and light colors, chat, art and idle scene](../../../docs/cards/ice-cream-truck.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | SCOOP CREW |
| Text font | Varela Round (400; one file per weight) |
| Code font | DM Mono (400, 500; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Varela Round + DM Mono | `styles/fonts/` |
| Bot name | SCOOP CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A blueberry dusk park: a faint pastel hill line rests along the bottom, a small double-scoop cone and a few sprinkles sit still in the bottom-right corner, and a pale lilac balloon sways very slowly in the upper right; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | the sun sets behind the park hill and the sky turns blueberry to pink; a pastel ice cream truck rolls in under a giant cone sign; the striped awning drops and the window lights up; the ghost leans out of the window with a double-scoop cone; a balloon tied to the cab floats up; sprinkles drift in the air. Moving: 1 drip (slow fall and reset), 8 sprinkles and 3 sparkles (twinkle, opacity only), 1 balloon bob. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A blueberry dusk park: a faint pastel hill line rests along the bottom, a small double-scoop cone and a few sprinkles sit still in the bottom-right corner, and a pale lilac balloon sways very slowly in the upper right; the middle stays empty. | always on |
| `scene`: the sun sets behind the park hill and the sky turns blueberry to pink; a pastel ice cream truck rolls in under a giant cone sign; the striped awning drops and the window lights up; the ghost leans out of the window with a double-scoop cone; a balloon tied to the cab floats up; sprinkles drift in the air. Moving: 1 drip (slow fall and reset), 8 sprinkles and 3 sparkles (twinkle, opacity only), 1 balloon bob. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `ice-cream-truck`.
- **From a zip:** Settings → Display → Install theme → upload `ice-cream-truck.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
