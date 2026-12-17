# ♎ Libra

Rose-gold scales on deep dawn lilac. Light mode is a pale lilac morning with rose-gold buttons.

![Libra: dark and light colors, chat, art and idle scene](../../../docs/cards/libra.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | LIBRA CREW |
| Text font | Quicksand (400, 500, 600, 700; variable font, one file) |
| Code font | DM Mono (400, 500; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Quicksand + DM Mono | `styles/fonts/` |
| Bot name | LIBRA CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Libra's six stars rest faint in the bottom-right corner above one soft feather, and one star twinkles now and then; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | Libra's six stars light up in the dawn sky and their lines draw in once, then hold still; lilac hills and a lavender meadow rise under a rose-gold sunrise; a stone plinth with tall rose-gold balance scales appears; feathers drift down, land in the pans, and the scales tip gently to the left; the ghost floats in holding tiny scales of its own. Moving: 2 feathers drift down, the scale beam tips and settles, the ghost bobs. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Libra's six stars rest faint in the bottom-right corner above one soft feather, and one star twinkles now and then; the middle stays empty. | always on |
| `scene`: Libra's six stars light up in the dawn sky and their lines draw in once, then hold still; lilac hills and a lavender meadow rise under a rose-gold sunrise; a stone plinth with tall rose-gold balance scales appears; feathers drift down, land in the pans, and the scales tip gently to the left; the ghost floats in holding tiny scales of its own. Moving: 2 feathers drift down, the scale beam tips and settles, the ghost bobs. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `libra`.
- **From a zip:** Settings → Display → Install theme → upload `libra.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
