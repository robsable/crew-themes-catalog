# ☀️ The Sun

Solar orange and white-gold on deep ember. Light mode is warm morning light.

![The Sun: dark and light colors, chat, art and idle scene](../../../docs/cards/the-sun.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | SUN CREW |
| Text font | Jost (400, 500, 600, 700; variable font, one file) |
| Code font | Space Mono (400, 700; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Jost + Space Mono | `styles/fonts/` |
| Bot name | SUN CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | The glowing edge of the Sun rests faintly along the bottom with a few soft granules, and one small prominence loop stands low on the right, glowing gently; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | the horizon of the Sun brightens and the granulated surface fills in row by row; sunspots darken; a big prominence loop rises from the surface and arcs overhead, with a smaller loop beside it; the ghost strolls in under a striped parasol and a spark flares at the top of the loop. Moving: the prominence loop (opacity pulse), 3 granule glows, 1 spark. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: The glowing edge of the Sun rests faintly along the bottom with a few soft granules, and one small prominence loop stands low on the right, glowing gently; the middle stays empty. | always on |
| `scene`: the horizon of the Sun brightens and the granulated surface fills in row by row; sunspots darken; a big prominence loop rises from the surface and arcs overhead, with a smaller loop beside it; the ghost strolls in under a striped parasol and a spark flares at the top of the loop. Moving: the prominence loop (opacity pulse), 3 granule glows, 1 spark. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `the-sun`.
- **From a zip:** Settings → Display → Install theme → upload `the-sun.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
