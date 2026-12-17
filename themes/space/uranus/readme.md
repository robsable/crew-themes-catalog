# 🔵 Uranus

Pale cyan on deep ice-giant teal. Light mode is frosted morning.

![Uranus: dark and light colors, chat, art and idle scene](../../../docs/cards/uranus.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | URANUS CREW |
| Text font | Outfit (400, 500, 600, 700; variable font, one file) |
| Code font | Space Mono (400, 700; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Outfit + Space Mono | `styles/fonts/` |
| Bot name | URANUS CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Pale-cyan Uranus sits faint and tipped on its side at the lower right with its thin rings standing upright, a few still stars and two slow-twinkling frost glints nearby, and a soft ice line along the bottom; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | stars come out; pale-cyan Uranus rises tipped on its side, its faint rings standing upright; frost crystals grow on the little icy moon one at a time and catch the light; the ghost sets a striped spinning top going on the ice. Moving: the spinning top (spin and gentle wobble), 5 frost glints (opacity only), 1 slow ring shimmer. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Pale-cyan Uranus sits faint and tipped on its side at the lower right with its thin rings standing upright, a few still stars and two slow-twinkling frost glints nearby, and a soft ice line along the bottom; the middle stays empty. | always on |
| `scene`: stars come out; pale-cyan Uranus rises tipped on its side, its faint rings standing upright; frost crystals grow on the little icy moon one at a time and catch the light; the ghost sets a striped spinning top going on the ice. Moving: the spinning top (spin and gentle wobble), 5 frost glints (opacity only), 1 slow ring shimmer. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `uranus`.
- **From a zip:** Settings → Display → Install theme → upload `uranus.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
