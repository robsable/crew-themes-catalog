# 🥧 Thanksgiving

Maize gold on a deep russet harvest evening. Light mode is cream linen with toasted cornbread brown.

![Thanksgiving: dark and light colors, chat, art and idle scene](../../../docs/cards/thanksgiving.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | THANKSGIVING CREW |
| Text font | Nunito (400, 500, 600, 700; variable font, one file) |
| Code font | Courier Prime (400, 700; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Nunito + Courier Prime | `styles/fonts/` |
| Bot name | THANKSGIVING CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Three faint maple leaves rest in the bottom-right corner; now and then one more leaf drifts slowly down beside them; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a warm dining room on an autumn evening; a big window frames a sunset and an orange maple; a wreath of maple leaves and a bundle of dried maize hang on the wall; a long harvest table with a gold runner holds a pumpkin pie, squash and gourds, two candles, a basket of rolls and a bowl of cranberries; the ghost carries a warm lattice pie to the table. Moving: 2 leaves drifting down (one outside, one in the room), the candle flames (soft flicker), the pie's steam (fades in once), the ghost (small bob). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Three faint maple leaves rest in the bottom-right corner; now and then one more leaf drifts slowly down beside them; the middle stays empty. | always on |
| `scene`: a warm dining room on an autumn evening; a big window frames a sunset and an orange maple; a wreath of maple leaves and a bundle of dried maize hang on the wall; a long harvest table with a gold runner holds a pumpkin pie, squash and gourds, two candles, a basket of rolls and a bowl of cranberries; the ghost carries a warm lattice pie to the table. Moving: 2 leaves drifting down (one outside, one in the room), the candle flames (soft flicker), the pie's steam (fades in once), the ghost (small bob). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `thanksgiving`.
- **From a zip:** Settings → Display → Install theme → upload `thanksgiving.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
