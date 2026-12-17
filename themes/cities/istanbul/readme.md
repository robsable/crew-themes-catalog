# 🥯 Istanbul

Iznik tile turquoise and tulip red over the evening strait. Light mode is tile-glaze white with a deep teal.

![Istanbul: dark and light colors, chat, art and idle scene](../../../docs/cards/istanbul.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | ISTANBUL CREW |
| Text font | Rubik (400, 500, 600, 700; variable font, one file) |
| Code font | Fira Mono (400, 500; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Rubik + Fira Mono | `styles/fonts/` |
| Bot name | ISTANBUL CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | An evening by the strait at the edges: a faint far-shore silhouette of generic domes and slender minarets rests in the bottom-left corner, a row of Iznik-style tile rosettes and three tulips swaying gently sit in the bottom-right corner, and two gulls glide slowly across the upper right; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | an evening over the strait with hillside houses lighting up and a calm far-shore silhouette of generic domes and slender minarets; a white ferry with a red-banded funnel crosses the water; a railed waterfront promenade runs above a band of Iznik-style tiles and a bed of tulips; a red simit cart glows by a lamp and the ghost visits with a sesame ring. Moving: 1 ferry, 2 funnel puffs, 3 gulls glide, 5 water glints, windows light. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: An evening by the strait at the edges: a faint far-shore silhouette of generic domes and slender minarets rests in the bottom-left corner, a row of Iznik-style tile rosettes and three tulips swaying gently sit in the bottom-right corner, and two gulls glide slowly across the upper right; the middle stays empty. | always on |
| `scene`: an evening over the strait with hillside houses lighting up and a calm far-shore silhouette of generic domes and slender minarets; a white ferry with a red-banded funnel crosses the water; a railed waterfront promenade runs above a band of Iznik-style tiles and a bed of tulips; a red simit cart glows by a lamp and the ghost visits with a sesame ring. Moving: 1 ferry, 2 funnel puffs, 3 gulls glide, 5 water glints, windows light. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `istanbul`.
- **From a zip:** Settings → Display → Install theme → upload `istanbul.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
