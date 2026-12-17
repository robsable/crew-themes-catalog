# ♍ Virgo

Wheat gold and sage on deep field brown, a tidy harvest afternoon. Light mode is soft straw paper.

![Virgo: dark and light colors, chat, art and idle scene](../../../docs/cards/virgo.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | VIRGO CREW |
| Text font | Mulish (400, 500, 600, 700; variable font, one file) |
| Code font | IBM Plex Mono (400, 700; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Mulish + IBM Plex Mono | `styles/fonts/` |
| Bot name | VIRGO CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | The Virgo constellation rests faint in the bottom-right corner above a tied wheat sheaf, and one bright star twinkles now and then; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | on a late harvest afternoon the Virgo constellation draws its long figure once in the sky, then holds still; sage hills and a small barn roll out behind a golden wheat field; tied sheaves stand in pairs, and six more lean together and stack up into a shock with two sheaves laid across the top as a cap; sage sprigs and a sparrow settle in; the ghost floats in holding a woven basket of wheat. Moving: one last sheaf drops onto the stack, the sparrow hops, a few wheat ears sway. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: The Virgo constellation rests faint in the bottom-right corner above a tied wheat sheaf, and one bright star twinkles now and then; the middle stays empty. | always on |
| `scene`: on a late harvest afternoon the Virgo constellation draws its long figure once in the sky, then holds still; sage hills and a small barn roll out behind a golden wheat field; tied sheaves stand in pairs, and six more lean together and stack up into a shock with two sheaves laid across the top as a cap; sage sprigs and a sparrow settle in; the ghost floats in holding a woven basket of wheat. Moving: one last sheaf drops onto the stack, the sparrow hops, a few wheat ears sway. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `virgo`.
- **From a zip:** Settings → Display → Install theme → upload `virgo.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
