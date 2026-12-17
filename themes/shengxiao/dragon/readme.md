# 🐉 Dragon

Warm sand and cool teal over misty peaks for the kind Earth Dragon. Light mode is pale sandstone.

![Dragon: dark and light colors, chat, art and idle scene](../../../docs/cards/dragon.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | DRAGON CREW |
| Text font | Lexend (400, 500, 600, 700; variable font, one file) |
| Code font | Red Hat Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Lexend + Red Hat Mono | `styles/fonts/` |
| Bot name | DRAGON CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Two faint sand-coloured clouds sit in the bottom-right corner over a low misty teal ridge line, a small cloud drifts slowly beside them, and a pale pearl glints softly now and then; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | teal mountain peaks rise out of warm sand-coloured haze; clouds gather in two layers; a long friendly dragon with a teal mane weaves in and out of the clouds and smiles; the ghost floats in holding a glowing pearl. Moving: the dragon's whiskers and tail tuft sway, one cloud drifts a little, the pearl glow pulses. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Two faint sand-coloured clouds sit in the bottom-right corner over a low misty teal ridge line, a small cloud drifts slowly beside them, and a pale pearl glints softly now and then; the middle stays empty. | always on |
| `scene`: teal mountain peaks rise out of warm sand-coloured haze; clouds gather in two layers; a long friendly dragon with a teal mane weaves in and out of the clouds and smiles; the ghost floats in holding a glowing pearl. Moving: the dragon's whiskers and tail tuft sway, one cloud drifts a little, the pearl glow pulses. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `dragon`.
- **From a zip:** Settings → Display → Install theme → upload `dragon.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
