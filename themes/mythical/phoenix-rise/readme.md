# 🔥 Phoenix Rise

Flame coral and gold on deep magenta night. Light mode is a soft desert dawn.

![Phoenix Rise: dark and light colors, chat, art and idle scene](../../../docs/cards/phoenix-rise.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | PHOENIX CREW |
| Text font | Jost (400, 500, 600, 700; variable font, one file) |
| Code font | Victor Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Jost + Victor Mono | `styles/fonts/` |
| Bot name | PHOENIX CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint desert dawn: a low line of mesas rests along the bottom, a soft half-risen sun glows in the bottom-right corner with one small ember nest beside it, and two tiny sparks drift slowly up from it; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | dawn breaks over a desert ridge and the stars fade; a woven nest of embers starts to glow; a friendly phoenix rises out of it, its long tail plumes trailing back into the flames, and spreads its wings just as the sun clears the far mesas; sparks drift up into the morning; the ghost floats nearby holding one glowing feather, and a little lizard comes out to bask. Moving: the wing beat, 5 sparks rising, the tail sway. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint desert dawn: a low line of mesas rests along the bottom, a soft half-risen sun glows in the bottom-right corner with one small ember nest beside it, and two tiny sparks drift slowly up from it; the middle stays empty. | always on |
| `scene`: dawn breaks over a desert ridge and the stars fade; a woven nest of embers starts to glow; a friendly phoenix rises out of it, its long tail plumes trailing back into the flames, and spreads its wings just as the sun clears the far mesas; sparks drift up into the morning; the ghost floats nearby holding one glowing feather, and a little lizard comes out to bask. Moving: the wing beat, 5 sparks rising, the tail sway. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `phoenix-rise`.
- **From a zip:** Settings → Display → Install theme → upload `phoenix-rise.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
