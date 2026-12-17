# 🏺 Jasperware

Matte pale-blue stoneware with white relief cameos: urns, laurel and swags. Dark mode is a Georgian showroom by candlelight.

![Jasperware: dark and light colors, chat, art and idle scene](../../../docs/cards/jasperware.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | JASPER CREW |
| Text font | Newsreader (400, 500, 600, 700; variable font, one file) |
| Code font | Fira Mono (400, 500; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Newsreader + Fira Mono | `styles/fonts/` |
| Bot name | JASPER CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint white-relief swag garland, a laurel band and an anthemion rest in the bottom-right corner; now and then one small dust mote glows and fades above them; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a Georgian potter's showroom at dusk; through the sash window bottle kilns smoke against the sunset; a white relief frieze of swags and laurel is sprigged along the cornice left to right; framed blue-and-white cameos fill the wall (one hook still empty); a large jasper urn stands on a white plinth and three vases wait on a side table (the middle one still plain); the ghost floats by the workbench holding a cameo, sprigs and a mould beside a candle. Moving: the candle flickers (1), kiln smoke drifts (1), the ghost bobs. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint white-relief swag garland, a laurel band and an anthemion rest in the bottom-right corner; now and then one small dust mote glows and fades above them; the middle stays empty. | always on |
| `scene`: a Georgian potter's showroom at dusk; through the sash window bottle kilns smoke against the sunset; a white relief frieze of swags and laurel is sprigged along the cornice left to right; framed blue-and-white cameos fill the wall (one hook still empty); a large jasper urn stands on a white plinth and three vases wait on a side table (the middle one still plain); the ghost floats by the workbench holding a cameo, sprigs and a mould beside a candle. Moving: the candle flickers (1), kiln smoke drifts (1), the ghost bobs. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `jasperware`.
- **From a zip:** Settings → Display → Install theme → upload `jasperware.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
