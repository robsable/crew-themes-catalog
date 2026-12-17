# ♒ Aquarius

Aqua water and soft silver on deep blue-green. Light mode is a pale silver sky with deep teal buttons.

![Aquarius: dark and light colors, chat, art and idle scene](../../../docs/cards/aquarius.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | AQUARIUS CREW |
| Text font | Manrope (400, 500, 600; one file per weight) |
| Code font | Red Hat Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Manrope + Red Hat Mono | `styles/fonts/` |
| Bot name | AQUARIUS CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Aquarius's zigzag of stars sits faintly at the lower right in aqua, with a soft band of water along the bottom-right corner and two tiny sparkles that glow now and then; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | Aquarius's zigzag of stars shows in the pale daytime sky and its lines draw in once, then hold still; silver hills and a calm aqua lake fill in; a large silver jar rests tipped on a rock and pours a stream into the lake; drops rise from the stream and turn into stars that climb toward the constellation; the ghost floats in pouring from a little jug. Moving: the stream shimmers, 3 small stars rise and fade, the ripples spread. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Aquarius's zigzag of stars sits faintly at the lower right in aqua, with a soft band of water along the bottom-right corner and two tiny sparkles that glow now and then; the middle stays empty. | always on |
| `scene`: Aquarius's zigzag of stars shows in the pale daytime sky and its lines draw in once, then hold still; silver hills and a calm aqua lake fill in; a large silver jar rests tipped on a rock and pours a stream into the lake; drops rise from the stream and turn into stars that climb toward the constellation; the ghost floats in pouring from a little jug. Moving: the stream shimmers, 3 small stars rise and fade, the ripples spread. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `aquarius`.
- **From a zip:** Settings → Display → Install theme → upload `aquarius.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
