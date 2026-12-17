# 🌾 Passover

Spring barley green on a deep plum-brown seder night. Light mode is matzah cream with fresh green.

![Passover: dark and light colors, chat, art and idle scene](../../../docs/cards/passover.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | SEDER CREW |
| Text font | Manrope (400, 500, 600; one file per weight) |
| Code font | Courier Prime (400, 700; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Manrope + Courier Prime | `styles/fonts/` |
| Bot name | SEDER CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint row of spring barley ears stands in the bottom-right corner; now and then one ear sways; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a family seder table on a spring night; two candles glow in brass holders on a white cloth with a plum runner; matzah under a stitched cover, a round seder plate of six small dishes, a water pitcher and a vase of irises; an almond branch blossoms in the window; the door stands open onto a full moon over a barley field, and the ghost waits by it with a sheaf of barley. Moving: the 2 candle flames (soft flicker), the open door (1 slow sway), the barley outside (gentle sway), the ghost's sheaf (small nod). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint row of spring barley ears stands in the bottom-right corner; now and then one ear sways; the middle stays empty. | always on |
| `scene`: a family seder table on a spring night; two candles glow in brass holders on a white cloth with a plum runner; matzah under a stitched cover, a round seder plate of six small dishes, a water pitcher and a vase of irises; an almond branch blossoms in the window; the door stands open onto a full moon over a barley field, and the ghost waits by it with a sheaf of barley. Moving: the 2 candle flames (soft flicker), the open door (1 slow sway), the barley outside (gentle sway), the ghost's sheaf (small nod). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `passover`.
- **From a zip:** Settings → Display → Install theme → upload `passover.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
