# 🌕 Venus

Sulfur gold on thick amber haze. Light mode is a pale golden morning.

![Venus: dark and light colors, chat, art and idle scene](../../../docs/cards/venus.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | VENUS CREW |
| Text font | Outfit (400, 500, 600, 700; variable font, one file) |
| Code font | DM Mono (400, 500; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Outfit + DM Mono | `styles/fonts/` |
| Bot name | VENUS CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Faint amber cloud decks roll up out of the bottom-right corner under a sun lost in the haze at the top right, and now and then lightning glows softly inside the far cloud; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | thick yellow-amber cloud decks roll in layer by layer under a sun lost in the haze; a gold balloon research probe drifts by with its solar wings and a blinking light; lightning glows softly inside a far cloud; the ghost floats above the near deck holding a weather balloon on a string. Moving: 2 cloud bands drift, the probe's bob, 1 lightning glow (opacity only). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Faint amber cloud decks roll up out of the bottom-right corner under a sun lost in the haze at the top right, and now and then lightning glows softly inside the far cloud; the middle stays empty. | always on |
| `scene`: thick yellow-amber cloud decks roll in layer by layer under a sun lost in the haze; a gold balloon research probe drifts by with its solar wings and a blinking light; lightning glows softly inside a far cloud; the ghost floats above the near deck holding a weather balloon on a string. Moving: 2 cloud bands drift, the probe's bob, 1 lightning glow (opacity only). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `venus`.
- **From a zip:** Settings → Display → Install theme → upload `venus.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
