# 🪐 Saturn

Pale gold and ice blue on deep ring-shadow slate. Light mode is bright high-orbit daylight.

![Saturn: dark and light colors, chat, art and idle scene](../../../docs/cards/saturn.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | SATURN CREW |
| Text font | Jost (400, 500, 600, 700; variable font, one file) |
| Code font | Martian Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Jost + Martian Mono | `styles/fonts/` |
| Bot name | SATURN CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint golden Saturn with its rings tilted across it rises out of the bottom-right corner, a single ice chunk rests in the ring dust beside it, and a few faint stars sit along the right edge, two of them glinting now and then; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | up close among Saturn's rings, the planet's golden curve rises behind with the ring shadow across it; ring dust settles into a glittering band and tumbling ice chunks drift through it, glinting as they turn; the ghost floats by in a ring-shaped swim float. Moving: 4 ice chunks (slow drift in the band), 6 glints (opacity only), the ghost's bob. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint golden Saturn with its rings tilted across it rises out of the bottom-right corner, a single ice chunk rests in the ring dust beside it, and a few faint stars sit along the right edge, two of them glinting now and then; the middle stays empty. | always on |
| `scene`: up close among Saturn's rings, the planet's golden curve rises behind with the ring shadow across it; ring dust settles into a glittering band and tumbling ice chunks drift through it, glinting as they turn; the ghost floats by in a ring-shaped swim float. Moving: 4 ice chunks (slow drift in the band), 6 glints (opacity only), the ghost's bob. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `saturn`.
- **From a zip:** Settings → Display → Install theme → upload `saturn.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
