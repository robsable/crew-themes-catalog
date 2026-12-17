# 🚡 Cable Car

Sunny gondola yellow over alpine pine green. Light mode is a summer meadow.

![Cable Car: dark and light colors, chat, art and idle scene](../../../docs/cards/cable-car.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | CABLE CAR CREW |
| Text font | Merriweather Sans (400, 500, 600, 700; variable font, one file) |
| Code font | Red Hat Mono (400, 600; variable font, one file) |
| Code colors | everforest-dark (dark), everforest-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Merriweather Sans + Red Hat Mono | `styles/fonts/` |
| Bot name | CABLE CAR CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A small yellow gondola sways on a cable in front of a snowy peak with a few twinkling stars in the upper-right corner below the top bar; pines and wildflowers sway on a little meadow in the bottom-left corner, and in the bottom-right the ghost with an edelweiss on its head bobs beside a fence post where a cow bell gently swings among more flowers. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | A yellow gondola climbs a cable from meadow to peak; wildflowers bloom, cows with bells graze, a paraglider drifts down past a waterfall. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A small yellow gondola sways on a cable in front of a snowy peak with a few twinkling stars in the upper-right corner below the top bar; pines and wildflowers sway on a little meadow in the bottom-left corner, and in the bottom-right the ghost with an edelweiss on its head bobs beside a fence post where a cow bell gently swings among more flowers. | always on |
| `scene`: A yellow gondola climbs a cable from meadow to peak; wildflowers bloom, cows with bells graze, a paraglider drifts down past a waterfall. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `cable-car`.
- **From a zip:** Settings → Display → Install theme → upload `cable-car.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
