# 🎃 Halloween

Glowing pumpkin orange on a mossy charcoal night. Light mode is candy-corn cream with toasted pumpkin.

![Halloween: dark and light colors, chat, art and idle scene](../../../docs/cards/halloween.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | HALLOWEEN CREW |
| Text font | Fredoka (400, 500, 600, 700; variable font, one file) |
| Code font | Space Mono (400, 700; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Fredoka + Space Mono | `styles/fonts/` |
| Bot name | HALLOWEEN CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint crescent moon rests in the bottom-right corner; a little round bat flutters slowly up and down beside it; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a cosy cottage with warm windows and a porch lantern on a mossy night; a curly bare tree; a pumpkin patch with smiling jack-o'-lanterns and plain pumpkins on green vines; the ghost carries a jack-o'-lantern pail of sweets with a few more sweets on the grass; a round-eyed black cat sits on a wooden fence in front of a big full moon; two little bats. Moving: the jack-o'-lantern glows (soft flicker), one bat (slow drift past the moon), the cat's tail (1 slow swish), the ghost's pail (small swing). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint crescent moon rests in the bottom-right corner; a little round bat flutters slowly up and down beside it; the middle stays empty. | always on |
| `scene`: a cosy cottage with warm windows and a porch lantern on a mossy night; a curly bare tree; a pumpkin patch with smiling jack-o'-lanterns and plain pumpkins on green vines; the ghost carries a jack-o'-lantern pail of sweets with a few more sweets on the grass; a round-eyed black cat sits on a wooden fence in front of a big full moon; two little bats. Moving: the jack-o'-lantern glows (soft flicker), one bat (slow drift past the moon), the cat's tail (1 slow swish), the ghost's pail (small swing). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `halloween`.
- **From a zip:** Settings → Display → Install theme → upload `halloween.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
