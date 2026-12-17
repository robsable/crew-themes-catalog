# 🌺 Día de los Muertos

Papel picado in turquoise, magenta and marigold on deep night. Light mode is warm adobe.

![Día de los Muertos: dark and light colors, chat, art and idle scene](../../../docs/cards/dia-de-los-muertos.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | OFRENDA CREW |
| Text font | Rubik (400, 500, 600, 700; variable font, one file) |
| Code font | Space Mono (400, 700; one file per weight) |
| Code colors | houston (dark), one-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Rubik + Space Mono | `styles/fonts/` |
| Bot name | OFRENDA CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A short string of papel picado in turquoise, marigold, magenta, coral and violet hangs in the upper-right corner just below the top bar and flutters slowly; marigold petals lie scattered along the bottom corners with a few small marigolds, and a handful of loose petals drift gently along the bottom edge. Warm remembrance, never spooky. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | Strings of papel picado banners flutter, candles light one by one on a simple ofrenda table with marigolds and pan de muerto, a path of marigold petals. Warm and loving remembrance, never spooky; no skull face paint on the ghost. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A short string of papel picado in turquoise, marigold, magenta, coral and violet hangs in the upper-right corner just below the top bar and flutters slowly; marigold petals lie scattered along the bottom corners with a few small marigolds, and a handful of loose petals drift gently along the bottom edge. Warm remembrance, never spooky. | always on |
| `scene`: Strings of papel picado banners flutter, candles light one by one on a simple ofrenda table with marigolds and pan de muerto, a path of marigold petals. Warm and loving remembrance, never spooky; no skull face paint on the ghost. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `dia-de-los-muertos`.
- **From a zip:** Settings → Display → Install theme → upload `dia-de-los-muertos.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
