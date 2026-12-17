# 🚢 Ocean Liner

Coral sunset on Deco navy. Light mode is ivory deck paint with deep coral.

![Ocean Liner: dark and light colors, chat, art and idle scene](../../../docs/cards/ocean-liner.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | OCEAN LINER CREW |
| Text font | Jost (400, 500, 600, 700; variable font, one file) |
| Code font | DM Mono (400, 500; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Jost + DM Mono | `styles/fonts/` |
| Bot name | OCEAN LINER CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A calm sea at dusk: a faint striped Deco sun sits half-set on the horizon in the bottom-right corner, a low line of sea and a few soft swell marks run along the bottom edge, and now and then a single gull glides slowly across the upper right; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | the promenade deck of a 1930s liner at dusk; a striped Deco sun sets into the sea behind a long white rail, with a sister ship far out on the horizon; the portholes on the ivory deckhouse light up one by one under two coral-topped funnels; gulls glide in; a passenger with a book and a blanket settles into the middle deck chair; stars come out; the ghost floats by the rail in a captain's cap. Moving: 3 portholes (light on once, one at a time), 3 gulls (slow glide), 1 passenger (settles once), 7 stars (fade in, then a slow twinkle), 2 funnel smoke wisps (slow drift). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A calm sea at dusk: a faint striped Deco sun sits half-set on the horizon in the bottom-right corner, a low line of sea and a few soft swell marks run along the bottom edge, and now and then a single gull glides slowly across the upper right; the middle stays empty. | always on |
| `scene`: the promenade deck of a 1930s liner at dusk; a striped Deco sun sets into the sea behind a long white rail, with a sister ship far out on the horizon; the portholes on the ivory deckhouse light up one by one under two coral-topped funnels; gulls glide in; a passenger with a book and a blanket settles into the middle deck chair; stars come out; the ghost floats by the rail in a captain's cap. Moving: 3 portholes (light on once, one at a time), 3 gulls (slow glide), 1 passenger (settles once), 7 stars (fade in, then a slow twinkle), 2 funnel smoke wisps (slow drift). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `ocean-liner`.
- **From a zip:** Settings → Display → Install theme → upload `ocean-liner.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
