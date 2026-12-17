# 🌴 Hammock

Golden-hour gold on a deep evening sea teal. Light mode is warm sunlit sand.

![Hammock: dark and light colors, chat, art and idle scene](../../../docs/cards/hammock.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | HAMMOCK CREW |
| Text font | Fredoka (400, 500, 600, 700; variable font, one file) |
| Code font | DM Mono (400, 500; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Fredoka + DM Mono | `styles/fonts/` |
| Bot name | HAMMOCK CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint leaning palm with the end of a hammock rope stands in the bottom-right corner, a distant gull glides slowly past and a glint twinkles on the sand; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | the sun sinks toward a calm sea and the sky warms from lavender to gold; two palms lean over the sand and a striped hammock is strung between them; the ghost settles in under a straw sunhat; a pillow appears, then a coconut drink on a little crate, a pair of flip-flops, and a small lantern glows on the palm. Moving: the hammock with the ghost (1, very slow sway), 1 sea glint (opacity only), 1 distant gull gliding. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint leaning palm with the end of a hammock rope stands in the bottom-right corner, a distant gull glides slowly past and a glint twinkles on the sand; the middle stays empty. | always on |
| `scene`: the sun sinks toward a calm sea and the sky warms from lavender to gold; two palms lean over the sand and a striped hammock is strung between them; the ghost settles in under a straw sunhat; a pillow appears, then a coconut drink on a little crate, a pair of flip-flops, and a small lantern glows on the palm. Moving: the hammock with the ghost (1, very slow sway), 1 sea glint (opacity only), 1 distant gull gliding. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `hammock`.
- **From a zip:** Settings → Display → Install theme → upload `hammock.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
