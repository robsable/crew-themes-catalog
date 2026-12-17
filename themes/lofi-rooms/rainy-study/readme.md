# 🌧️ Rainy Study

Lamp amber on a rainy indigo night, city lights blurred through the glass. Light mode is soft lavender paper with deep indigo.

![Rainy Study: dark and light colors, chat, art and idle scene](../../../docs/cards/rainy-study.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | RAINY STUDY CREW |
| Text font | Nunito (400, 500, 600, 700; variable font, one file) |
| Code font | Victor Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Nunito + Victor Mono | `styles/fonts/` |
| Bot name | RAINY STUDY CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Two soft amber bokeh lights and a few fine rain streaks rest faintly in the bottom-right corner; one light glows softly up and down and now and then a drop slides down; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a study desk at a big window on a rainy night; the city beyond is dark blocks, a few lit windows and soft blurred bokeh lights, with fine rain on the glass; the desk lamp clicks on and its amber pool warms the desk (static glow); then the laptop's soft color blocks, three plain sticky notes on the wall, a steaming mug and a plant appear one at a time; the ghost in headphones sits at the desk, nodding along. Moving: the ghost's slow nod (1), 1 rain drop sliding down the glass now and then, 2 steam curls from the mug (one slow fade). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Two soft amber bokeh lights and a few fine rain streaks rest faintly in the bottom-right corner; one light glows softly up and down and now and then a drop slides down; the middle stays empty. | always on |
| `scene`: a study desk at a big window on a rainy night; the city beyond is dark blocks, a few lit windows and soft blurred bokeh lights, with fine rain on the glass; the desk lamp clicks on and its amber pool warms the desk (static glow); then the laptop's soft color blocks, three plain sticky notes on the wall, a steaming mug and a plant appear one at a time; the ghost in headphones sits at the desk, nodding along. Moving: the ghost's slow nod (1), 1 rain drop sliding down the glass now and then, 2 steam curls from the mug (one slow fade). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `rainy-study`.
- **From a zip:** Settings → Display → Install theme → upload `rainy-study.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
