# 🔥 Fitz Roy

Granite lit fire red at sunrise on deep Patagonian dusk-maroon. Light mode is pale dawn with ember ink.

![Fitz Roy: dark and light colors, chat, art and idle scene](../../../docs/cards/fitz-roy.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | FITZ ROY CREW |
| Text font | Space Grotesk (400, 500, 600, 700; variable font, one file) |
| Code font | JetBrains Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Space Grotesk + JetBrains Mono | `styles/fonts/` |
| Bot name | FITZ ROY CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Fitz Roy's tall granite tower and a smaller spire glow faint fire red in the bottom-right corner, and one small pink cloud drifts slowly past; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | the Fitz Roy massif at sunrise, the big central tower flanked by Poincenot, Saint-Exupery, Mermoz and Guillaumet, their granite faces lit fire red above a pink glacier and Laguna de los Tres; wind-bent lenga trees in autumn red stand on the moraine; the ghost climbs the dotted trail with an ice axe in three steps, cairn to cairn; warm glows touch the summits one at a time as the last stars stay. Moving: the ghost (1, steps up the trail), 1 condor gliding, 2 small pink clouds drifting, 3 summit sparkles appearing one by one. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Fitz Roy's tall granite tower and a smaller spire glow faint fire red in the bottom-right corner, and one small pink cloud drifts slowly past; the middle stays empty. | always on |
| `scene`: the Fitz Roy massif at sunrise, the big central tower flanked by Poincenot, Saint-Exupery, Mermoz and Guillaumet, their granite faces lit fire red above a pink glacier and Laguna de los Tres; wind-bent lenga trees in autumn red stand on the moraine; the ghost climbs the dotted trail with an ice axe in three steps, cairn to cairn; warm glows touch the summits one at a time as the last stars stay. Moving: the ghost (1, steps up the trail), 1 condor gliding, 2 small pink clouds drifting, 3 summit sparkles appearing one by one. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `fitz-roy`.
- **From a zip:** Settings → Display → Install theme → upload `fitz-roy.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
