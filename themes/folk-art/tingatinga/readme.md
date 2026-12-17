# 🦒 Tingatinga

Glossy enamel sky blue, sun yellow and giraffe orange on a flat painted sky. Dark mode is deep coastal night.

![Tingatinga: dark and light colors, chat, art and idle scene](../../../docs/cards/tingatinga.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | TINGATINGA CREW |
| Text font | Rubik (400, 500, 600, 700; variable font, one file) |
| Code font | Space Mono (400, 700; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Rubik + Space Mono | `styles/fonts/` |
| Bot name | TINGATINGA CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint flat enamel sun and three pink Tingatinga flowers sit in the bottom-right corner, and a small shine on the sun comes and goes; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a roadside painters' stall in Dar es Salaam under a tin roof, warm static sunlight from the right; the big panel fills in layer by layer in flat enamel: turquoise sky, grass bands, the sun, a baobab with two lovebirds, then a tall glossy giraffe, then dots of flowers; a finished guineafowl panel hangs beside it and a fresh white board gets its first sky as a brush works across it; enamel tins line the bench; a red-headed agama suns itself by the bench; the ghost brings a tin of sky-blue enamel. Moving: 1 brush (small strokes), 1 agama (push-ups), the ghost (1, float); 6 layers added in steps (static swaps), 2 enamel glints (still). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint flat enamel sun and three pink Tingatinga flowers sit in the bottom-right corner, and a small shine on the sun comes and goes; the middle stays empty. | always on |
| `scene`: a roadside painters' stall in Dar es Salaam under a tin roof, warm static sunlight from the right; the big panel fills in layer by layer in flat enamel: turquoise sky, grass bands, the sun, a baobab with two lovebirds, then a tall glossy giraffe, then dots of flowers; a finished guineafowl panel hangs beside it and a fresh white board gets its first sky as a brush works across it; enamel tins line the bench; a red-headed agama suns itself by the bench; the ghost brings a tin of sky-blue enamel. Moving: 1 brush (small strokes), 1 agama (push-ups), the ghost (1, float); 6 layers added in steps (static swaps), 2 enamel glints (still). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `tingatinga`.
- **From a zip:** Settings → Display → Install theme → upload `tingatinga.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
