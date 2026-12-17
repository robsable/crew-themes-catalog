# 🦋 Monarch Butterflies

Monarch orange on deep oyamel fir green. Light mode is warm winter-sun cream with burnt orange.

![Monarch Butterflies: dark and light colors, chat, art and idle scene](../../../docs/cards/monarch-butterflies.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | MONARCH CREW |
| Text font | Nunito (400, 500, 600, 700; variable font, one file) |
| Code font | DM Mono (400, 500; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Nunito + DM Mono | `styles/fonts/` |
| Bot name | MONARCH CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Two faint monarchs rest in the bottom-right corner on a soft fir bough line, and a third drifts slowly past them with slow wingbeats; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a winter morning in the oyamel fir forest of Michoacán; soft gold light slants through the firs (static shafts and glow); boughs on both sides bend under hanging clusters of roosting monarchs; a ribbon of monarchs streams in over the ridge from the north and joins the roost one or two at a time; a few rest on the sunlit forest floor; the ghost walks up the trail in three steps and sketches in a field notebook. Moving: the ghost (1, three steps then a page turn), 5 monarchs flying in along the ribbon (one or two at a time), 3 open wings on the clusters (slow flex). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Two faint monarchs rest in the bottom-right corner on a soft fir bough line, and a third drifts slowly past them with slow wingbeats; the middle stays empty. | always on |
| `scene`: a winter morning in the oyamel fir forest of Michoacán; soft gold light slants through the firs (static shafts and glow); boughs on both sides bend under hanging clusters of roosting monarchs; a ribbon of monarchs streams in over the ridge from the north and joins the roost one or two at a time; a few rest on the sunlit forest floor; the ghost walks up the trail in three steps and sketches in a field notebook. Moving: the ghost (1, three steps then a page turn), 5 monarchs flying in along the ribbon (one or two at a time), 3 open wings on the clusters (slow flex). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `monarch-butterflies`.
- **From a zip:** Settings → Display → Install theme → upload `monarch-butterflies.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
