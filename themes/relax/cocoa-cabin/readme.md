# ☕ Cocoa Cabin

Cranberry knit and marshmallow cream on a cocoa-brown log cabin. Light mode is a snowy morning with deep cranberry.

![Cocoa Cabin: dark and light colors, chat, art and idle scene](../../../docs/cards/cocoa-cabin.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | COCOA CABIN CREW |
| Text font | Bitter (400, 500, 600, 700; variable font, one file) |
| Code font | Courier Prime (400, 700; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Bitter + Courier Prime | `styles/fonts/` |
| Bot name | COCOA CABIN CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint warm fireside glow rises from the bottom-right corner with a few snowflakes above it; one flake slowly fades in and out. The middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a snowed-in log cabin at blue hour; snow piles on the window sill outside the cranberry curtains, pines fading in the snowfall; the stone fireplace is lit and its glow warms the logs and the braided rug (still gradients); pinecones and a pine bough on the mantel, a little wall shelf with a jar of marshmallows and a plant; the ghost curls up in a green wingback chair wrapped in a knitted blanket; a mug of cocoa with marshmallows and two cookies appear on the stool. Moving: 2 small fire flames flicker, 1 steam curl from the mug, 5 snowflakes drift inside the window pane only. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint warm fireside glow rises from the bottom-right corner with a few snowflakes above it; one flake slowly fades in and out. The middle stays empty. | always on |
| `scene`: a snowed-in log cabin at blue hour; snow piles on the window sill outside the cranberry curtains, pines fading in the snowfall; the stone fireplace is lit and its glow warms the logs and the braided rug (still gradients); pinecones and a pine bough on the mantel, a little wall shelf with a jar of marshmallows and a plant; the ghost curls up in a green wingback chair wrapped in a knitted blanket; a mug of cocoa with marshmallows and two cookies appear on the stool. Moving: 2 small fire flames flicker, 1 steam curl from the mug, 5 snowflakes drift inside the window pane only. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `cocoa-cabin`.
- **From a zip:** Settings → Display → Install theme → upload `cocoa-cabin.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
