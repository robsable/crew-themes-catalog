# ♏ Scorpio

Crimson on deep plum, like dunes at dusk. Light mode is soft rose sand with deep crimson buttons.

![Scorpio: dark and light colors, chat, art and idle scene](../../../docs/cards/scorpio.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | SCORPIO CREW |
| Text font | Outfit (400, 500, 600, 700; variable font, one file) |
| Code font | JetBrains Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Outfit + JetBrains Mono | `styles/fonts/` |
| Bot name | SCORPIO CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Scorpio's curling tail of stars rests faint in the bottom-right corner over a low plum dune, and its red heart star twinkles now and then; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | Scorpio's stars light up in the dusk sky and the curling tail line draws in once, then holds still; plum and rose dunes rise under a low crimson-orange sun; little round succulents bloom; a small friendly scorpion with big eyes and mitten claws walks along the dune crest, leaving tiny footprints; the ghost floats in wearing a curled-tail hood. Moving: the scorpion walks across the dunes, its round tail tip bobs, the ghost bobs. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Scorpio's curling tail of stars rests faint in the bottom-right corner over a low plum dune, and its red heart star twinkles now and then; the middle stays empty. | always on |
| `scene`: Scorpio's stars light up in the dusk sky and the curling tail line draws in once, then holds still; plum and rose dunes rise under a low crimson-orange sun; little round succulents bloom; a small friendly scorpion with big eyes and mitten claws walks along the dune crest, leaving tiny footprints; the ghost floats in wearing a curled-tail hood. Moving: the scorpion walks across the dunes, its round tail tip bobs, the ghost bobs. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `scorpio`.
- **From a zip:** Settings → Display → Install theme → upload `scorpio.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
