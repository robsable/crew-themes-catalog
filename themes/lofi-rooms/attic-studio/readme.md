# 🎨 Attic Studio

Peach lamplight and fairy lights under a plum slanted roof. Light mode is warm peach paper with deep plum.

![Attic Studio: dark and light colors, chat, art and idle scene](../../../docs/cards/attic-studio.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | ATTIC STUDIO CREW |
| Text font | Josefin Sans (400, 500, 600, 700; variable font, one file) |
| Code font | DM Mono (400, 500; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Josefin Sans + DM Mono | `styles/fonts/` |
| Bot name | ATTIC STUDIO CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint string of four fairy bulbs droops in from the bottom-right corner, and one of them glows softly up and down; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a slanted-roof attic at night with exposed beams; stars fill the skylight one by one beside a thin moon and a soft shaft of moonlight falls to the floorboards; the fairy lights along the collar beam come on bulb by bulb; the desk lamp warms its pool of light; three plain sticky notes are pinned up, then a mug appears; the ghost works at the laptop with a paint brush in hand, the easel corner waits with a half-done canvas. Moving: the ghost's paint brush (1, a small dab now and then), 1 star twinkling in the skylight, 1 steam curl from the mug. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint string of four fairy bulbs droops in from the bottom-right corner, and one of them glows softly up and down; the middle stays empty. | always on |
| `scene`: a slanted-roof attic at night with exposed beams; stars fill the skylight one by one beside a thin moon and a soft shaft of moonlight falls to the floorboards; the fairy lights along the collar beam come on bulb by bulb; the desk lamp warms its pool of light; three plain sticky notes are pinned up, then a mug appears; the ghost works at the laptop with a paint brush in hand, the easel corner waits with a half-done canvas. Moving: the ghost's paint brush (1, a small dab now and then), 1 star twinkling in the skylight, 1 steam curl from the mug. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `attic-studio`.
- **From a zip:** Settings → Display → Install theme → upload `attic-studio.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
