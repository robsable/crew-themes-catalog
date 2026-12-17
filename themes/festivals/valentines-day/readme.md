# 💝 Valentine's Day

Rose red and cream paper on a deep wine evening. Light mode is blush card stock with rose-red ink.

![Valentine's Day: dark and light colors, chat, art and idle scene](../../../docs/cards/valentines-day.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | VALENTINE CREW |
| Text font | Quicksand (400, 500, 600, 700; variable font, one file) |
| Code font | Victor Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Quicksand + Victor Mono | `styles/fonts/` |
| Bot name | VALENTINE CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Three faint paper hearts rest in the bottom-right corner; now and then a small heart floats up from them and fades; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a quiet sitting room on Valentine's evening; an arched window shows a rosy moon over the city lights; two strings of paper hearts swag across the top; on a long wooden table stand two lit candles, a stack of handmade valentines, a vase of red roses with petals on the cloth, and a heart-shaped chocolate box tied in gold; the ghost floats by the window holding a sealed valentine. Moving: the paper-heart strings (slow sway), 2 candle flames (soft flicker), 2 paper hearts drift up from the cards (fade once), the ghost's envelope (small bob). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Three faint paper hearts rest in the bottom-right corner; now and then a small heart floats up from them and fades; the middle stays empty. | always on |
| `scene`: a quiet sitting room on Valentine's evening; an arched window shows a rosy moon over the city lights; two strings of paper hearts swag across the top; on a long wooden table stand two lit candles, a stack of handmade valentines, a vase of red roses with petals on the cloth, and a heart-shaped chocolate box tied in gold; the ghost floats by the window holding a sealed valentine. Moving: the paper-heart strings (slow sway), 2 candle flames (soft flicker), 2 paper hearts drift up from the cards (fade once), the ghost's envelope (small bob). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `valentines-day`.
- **From a zip:** Settings → Display → Install theme → upload `valentines-day.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
