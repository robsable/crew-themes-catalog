# 📺 Saturday Cartoons

Cereal brights (sunny yellow, tomato red, sky blue) on early-morning grape. Light mode is milk-white with berry-pink buttons.

![Saturday Cartoons: dark and light colors, chat, art and idle scene](../../../docs/cards/saturday-cartoons.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | CARTOON CREW |
| Text font | Fredoka (400, 500, 600, 700; variable font, one file) |
| Code font | Victor Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Fredoka + Victor Mono | `styles/fonts/` |
| Bot name | CARTOON CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A Saturday-morning room at the edges: a faint bowl of bright cereal loops and two stars sit at the bottom-right corner (the stars just above the bowl), a few loops and wallpaper diamonds float at the top right, and two little stars glow softly now and then; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | early sun pinks the window behind orange curtains; a squishy couch, a shag rug and a wood-grain TV with rabbit ears settle in; the screen lights up with a smiling sun, a cloud and a bouncing ball; a cereal box and a bowl of bright loops land on the rug; the ghost plops down in footie pajamas to watch. Moving: the TV glow flickers, a cereal loop drops into the bowl, the ball bounces on screen. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A Saturday-morning room at the edges: a faint bowl of bright cereal loops and two stars sit at the bottom-right corner (the stars just above the bowl), a few loops and wallpaper diamonds float at the top right, and two little stars glow softly now and then; the middle stays empty. | always on |
| `scene`: early sun pinks the window behind orange curtains; a squishy couch, a shag rug and a wood-grain TV with rabbit ears settle in; the screen lights up with a smiling sun, a cloud and a bouncing ball; a cereal box and a bowl of bright loops land on the rug; the ghost plops down in footie pajamas to watch. Moving: the TV glow flickers, a cereal loop drops into the bowl, the ball bounces on screen. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `saturday-cartoons`.
- **From a zip:** Settings → Display → Install theme → upload `saturday-cartoons.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
