# 🌅 Kilimanjaro

Savanna gold and sunset amber under the flat snow cap. Light mode is warm sand paper with deep ochre.

![Kilimanjaro: dark and light colors, chat, art and idle scene](../../../docs/cards/kilimanjaro.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | KILIMANJARO CREW |
| Text font | Outfit (400, 500, 600, 700; variable font, one file) |
| Code font | DM Mono (400, 500; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Outfit + DM Mono | `styles/fonts/` |
| Bot name | KILIMANJARO CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Kibo's faint flat dome with its snow cap rests in the bottom-right corner beside one small acacia, and one evening star softly shows above it; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | Kibo's flat snow cap and jagged Mawenzi seen from the savanna as the sun sets on the right; the glacier cap catches gold light (a static glow added on the top), thin clouds turn amber, and the first stars come out over Mawenzi; umbrella acacias stand in golden grass; a giraffe walks between the trees; the ghost walks the trail toward the mountain in three steps with a trekking pole. Moving: the ghost (1, three steps), the giraffe (1, slow walk), 3 thin clouds drifting, 4 stars appearing one at a time. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Kibo's faint flat dome with its snow cap rests in the bottom-right corner beside one small acacia, and one evening star softly shows above it; the middle stays empty. | always on |
| `scene`: Kibo's flat snow cap and jagged Mawenzi seen from the savanna as the sun sets on the right; the glacier cap catches gold light (a static glow added on the top), thin clouds turn amber, and the first stars come out over Mawenzi; umbrella acacias stand in golden grass; a giraffe walks between the trees; the ghost walks the trail toward the mountain in three steps with a trekking pole. Moving: the ghost (1, three steps), the giraffe (1, slow walk), 3 thin clouds drifting, 4 stars appearing one at a time. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `kilimanjaro`.
- **From a zip:** Settings → Display → Install theme → upload `kilimanjaro.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
