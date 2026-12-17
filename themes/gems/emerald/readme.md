# 💚 Emerald

Rich emerald green with step-cut facets in soft gold light. Light mode is warm ivory with deep emerald.

![Emerald: dark and light colors, chat, art and idle scene](../../../docs/cards/emerald.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | EMERALD CREW |
| Text font | Jost (400, 500, 600, 700; variable font, one file) |
| Code font | Fira Code (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Jost + Fira Code | `styles/fonts/` |
| Bot name | EMERALD CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint gold art-deco sunburst fan rises from the bottom-right corner with two small gold and green sparkles; now and then one sparkle twinkles; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | an art-deco jewel salon with deep green walls, gold-edged panels and gold sunburst fans; two gold sconces glow; a large emerald-cut stone sits on a marble plinth in a pool of soft gold light; glass cases hold smaller step-cut emeralds; a palm stands in a brass pot; the ghost wears an emerald pendant on a gold chain. Moving: the sunburst fans draw in ray by ray, the sconces warm up once, the cases' stones appear one by one, a gold glint slides across the big stone's steps every few seconds, the ghost's pendant sways (1 small swing). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint gold art-deco sunburst fan rises from the bottom-right corner with two small gold and green sparkles; now and then one sparkle twinkles; the middle stays empty. | always on |
| `scene`: an art-deco jewel salon with deep green walls, gold-edged panels and gold sunburst fans; two gold sconces glow; a large emerald-cut stone sits on a marble plinth in a pool of soft gold light; glass cases hold smaller step-cut emeralds; a palm stands in a brass pot; the ghost wears an emerald pendant on a gold chain. Moving: the sunburst fans draw in ray by ray, the sconces warm up once, the cases' stones appear one by one, a gold glint slides across the big stone's steps every few seconds, the ghost's pendant sways (1 small swing). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `emerald`.
- **From a zip:** Settings → Display → Install theme → upload `emerald.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
