# ⛵ Cairo

Nile teal and desert gold at sunset on the river. Light mode is a sandy, sunlit corniche.

![Cairo: dark and light colors, chat, art and idle scene](../../../docs/cards/cairo.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | CAIRO CREW |
| Text font | Lexend (400, 500, 600, 700; variable font, one file) |
| Code font | Red Hat Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Lexend + Red Hat Mono | `styles/fonts/` |
| Bot name | CAIRO CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint felucca rocks gently on the water in the bottom-right corner beside a palm; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | sunset over the Nile; a low skyline of made-up towers, domes and minarets sits on the far bank; a long bridge's lamps come on; the sun draws a gold path on the water; palms and a stone corniche fill the near bank, with a brass tea tray (teapot, two glasses, sugar bowl) on a bench; the ghost floats in with a glass of mint tea. Moving: 2 feluccas sail slowly, 2 egrets glide, 4 ripples slide, tea steam (1) curls. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint felucca rocks gently on the water in the bottom-right corner beside a palm; the middle stays empty. | always on |
| `scene`: sunset over the Nile; a low skyline of made-up towers, domes and minarets sits on the far bank; a long bridge's lamps come on; the sun draws a gold path on the water; palms and a stone corniche fill the near bank, with a brass tea tray (teapot, two glasses, sugar bowl) on a bench; the ghost floats in with a glass of mint tea. Moving: 2 feluccas sail slowly, 2 egrets glide, 4 ripples slide, tea steam (1) curls. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `cairo`.
- **From a zip:** Settings → Display → Install theme → upload `cairo.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
