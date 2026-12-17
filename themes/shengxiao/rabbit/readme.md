# 🐇 Rabbit

Spring green and blossom blush on a quiet moonlit night for the gentle Wood Rabbit. Light mode is fresh spring paper.

![Rabbit: dark and light colors, chat, art and idle scene](../../../docs/cards/rabbit.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | RABBIT CREW |
| Text font | Quicksand (400, 500, 600, 700; variable font, one file) |
| Code font | Victor Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Quicksand + Victor Mono | `styles/fonts/` |
| Bot name | RABBIT CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint blossom branch with three pink flowers reaches in from the right edge, and now and then one petal drifts slowly down from it; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a big pale moon rises over two green hills; a blossom branch reaches in from the corner; a wooden mortar of soft mochi appears on the hilltop and a white rabbit hops up with a mallet over its shoulder; three finished mochi sit on a little tray; the ghost floats in wearing a long-ear headband. Moving: the mallet taps down and back up, two petals drift, the moon glow breathes. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint blossom branch with three pink flowers reaches in from the right edge, and now and then one petal drifts slowly down from it; the middle stays empty. | always on |
| `scene`: a big pale moon rises over two green hills; a blossom branch reaches in from the corner; a wooden mortar of soft mochi appears on the hilltop and a white rabbit hops up with a mallet over its shoulder; three finished mochi sit on a little tray; the ghost floats in wearing a long-ear headband. Moving: the mallet taps down and back up, two petals drift, the moon glow breathes. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `rabbit`.
- **From a zip:** Settings → Display → Install theme → upload `rabbit.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
