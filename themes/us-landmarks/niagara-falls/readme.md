# 🌈 Niagara Falls

Mist white and river green, with a rainbow in the spray. Light mode is pale mist with deep river green.

![Niagara Falls: dark and light colors, chat, art and idle scene](../../../docs/cards/niagara-falls.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | FALLS CREW |
| Text font | Nunito (400, 500, 600, 700; variable font, one file) |
| Code font | DM Mono (400, 500; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Nunito + DM Mono | `styles/fonts/` |
| Bot name | FALLS CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Faint falling-water lines run down the lower right corner with a small rainbow arc in front of them and a soft puff of mist that swells and fades very slowly; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | the curved, horseshoe-shaped falls pour from a green river over a rocky gorge wall; mist piles up at the foot, a sightseeing boat full of blue ponchos noses into the spray and a rainbow forms over the mist; the ghost floats in wearing a rain poncho. Moving: 6 short water streaks fall in the band below the lip, the boat rocks, the rainbow fades in, the ghost bobs. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Faint falling-water lines run down the lower right corner with a small rainbow arc in front of them and a soft puff of mist that swells and fades very slowly; the middle stays empty. | always on |
| `scene`: the curved, horseshoe-shaped falls pour from a green river over a rocky gorge wall; mist piles up at the foot, a sightseeing boat full of blue ponchos noses into the spray and a rainbow forms over the mist; the ghost floats in wearing a rain poncho. Moving: 6 short water streaks fall in the band below the lip, the boat rocks, the rainbow fades in, the ghost bobs. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `niagara-falls`.
- **From a zip:** Settings → Display → Install theme → upload `niagara-falls.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
