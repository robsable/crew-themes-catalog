# 🏕️ Blanket Fort

Lilac quilt and fairy-light gold in a midnight living room. Light mode is a soft lavender morning with deep violet.

![Blanket Fort: dark and light colors, chat, art and idle scene](../../../docs/cards/blanket-fort.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | BLANKET FORT CREW |
| Text font | Fredoka (400, 500, 600, 700; variable font, one file) |
| Code font | Victor Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Fredoka + Victor Mono | `styles/fonts/` |
| Bot name | BLANKET FORT CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A short string of fairy lights droops across the bottom-right corner, faint and warm; one bulb slowly glows and dims. The middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a living room at night with a bookshelf and a moonlit window; a lilac quilt goes up over two chair backs with a spotted sheet on the side; fairy lights switch on bulb by bulb along the wall and the fort's roof; pillows pile up at the tied-back door; the flashlight clicks on inside and the fort glows warm (still gradient); the ghost peeks out with the flashlight; a tabby cat curls up asleep beside it. Moving: 3 fairy bulbs on the fort's roof twinkle (6 px each), the cat's tail tip (1, slow), the ghost's slow breathing bob (1). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A short string of fairy lights droops across the bottom-right corner, faint and warm; one bulb slowly glows and dims. The middle stays empty. | always on |
| `scene`: a living room at night with a bookshelf and a moonlit window; a lilac quilt goes up over two chair backs with a spotted sheet on the side; fairy lights switch on bulb by bulb along the wall and the fort's roof; pillows pile up at the tied-back door; the flashlight clicks on inside and the fort glows warm (still gradient); the ghost peeks out with the flashlight; a tabby cat curls up asleep beside it. Moving: 3 fairy bulbs on the fort's roof twinkle (6 px each), the cat's tail tip (1, slow), the ghost's slow breathing bob (1). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `blanket-fort`.
- **From a zip:** Settings → Display → Install theme → upload `blanket-fort.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
