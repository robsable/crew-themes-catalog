# 🌼 Midsummer

Midnight-sun peach over a dusky blue-violet lake. Light mode is birch-bark cream with warm terracotta.

![Midsummer: dark and light colors, chat, art and idle scene](../../../docs/cards/midsummer.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | MIDSUMMER CREW |
| Text font | Josefin Sans (400, 500, 600, 700; variable font, one file) |
| Code font | DM Mono (400, 500; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Josefin Sans + DM Mono | `styles/fonts/` |
| Bot name | MIDSUMMER CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A few faint meadow flowers, a daisy, a peach bloom and a cornflower, rest in the bottom-right corner with two leaves; now and then a small butterfly drifts by; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a lakeside meadow on Midsummer night; the sun skims the horizon and lays a peach path across the water; a red cottage and spruce line the far shore; a leafy maypole with two flower wreaths and ribbons stands in the grass; birches frame the right; the ghost, in a crown of daisies and cornflowers, stands by a picnic blanket with a basket of strawberries. Moving: the sun's glints on the lake (slow shimmer), the maypole's ribbons (gentle sway), one butterfly (a slow loop), the ghost's bob. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A few faint meadow flowers, a daisy, a peach bloom and a cornflower, rest in the bottom-right corner with two leaves; now and then a small butterfly drifts by; the middle stays empty. | always on |
| `scene`: a lakeside meadow on Midsummer night; the sun skims the horizon and lays a peach path across the water; a red cottage and spruce line the far shore; a leafy maypole with two flower wreaths and ribbons stands in the grass; birches frame the right; the ghost, in a crown of daisies and cornflowers, stands by a picnic blanket with a basket of strawberries. Moving: the sun's glints on the lake (slow shimmer), the maypole's ribbons (gentle sway), one butterfly (a slow loop), the ghost's bob. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `midsummer`.
- **From a zip:** Settings → Display → Install theme → upload `midsummer.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
