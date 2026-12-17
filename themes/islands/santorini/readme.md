# 🌅 Santorini

Sunset apricot over a deep wine-violet caldera, white walls and blue domes. Light mode is lime-washed white with wine and dome blue.

![Santorini: dark and light colors, chat, art and idle scene](../../../docs/cards/santorini.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | SANTORINI CREW |
| Text font | Josefin Sans (400, 500, 600, 700; variable font, one file) |
| Code font | DM Mono (400, 500; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Josefin Sans + DM Mono | `styles/fonts/` |
| Bot name | SANTORINI CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint blue dome on a whitewashed wall rests in the bottom-right corner with a spill of bougainvillea beside it, and one apricot spark of sunset softly shows above it; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | sunset on the caldera at Oia; the stratified red and black cliff drops into a wine-violet sea, the white village spills over the rim house by house and the blue domes are added one at a time; the sun settles toward Thirasia with a static glow and a gold path on the water; bougainvillea tumbles over a terrace wall; the ghost climbs the zigzag steps from the little port carrying a toy sailboat while windows light up one by one. Moving: the ghost (1, three steps up the path), 4 windows lighting in turn, 1 sailboat drifting, 3 small glints on the water, 2 gulls. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint blue dome on a whitewashed wall rests in the bottom-right corner with a spill of bougainvillea beside it, and one apricot spark of sunset softly shows above it; the middle stays empty. | always on |
| `scene`: sunset on the caldera at Oia; the stratified red and black cliff drops into a wine-violet sea, the white village spills over the rim house by house and the blue domes are added one at a time; the sun settles toward Thirasia with a static glow and a gold path on the water; bougainvillea tumbles over a terrace wall; the ghost climbs the zigzag steps from the little port carrying a toy sailboat while windows light up one by one. Moving: the ghost (1, three steps up the path), 4 windows lighting in turn, 1 sailboat drifting, 3 small glints on the water, 2 gulls. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `santorini`.
- **From a zip:** Settings → Display → Install theme → upload `santorini.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
