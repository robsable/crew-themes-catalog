# 🌉 Canopy Walk

New-leaf chartreuse on graphite steel. Light mode is soft daylight with deep olive ink.

![Canopy Walk: dark and light colors, chat, art and idle scene](../../../docs/cards/canopy-walk.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | CANOPY WALK CREW |
| Text font | Josefin Sans (400, 500, 600, 700; variable font, one file) |
| Code font | Azeret Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Josefin Sans + Azeret Mono | `styles/fonts/` |
| Bot name | CANOPY WALK CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint teak-railed canopy walkway with its mesh railing climbs out of the bottom-right corner, and now and then a soft glint slides along its handrail; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | the canopy walk in the 7th Avenue sphere. The white steel frame and towers fill the glass; tree crowns rise below; a dark steel post-and-cross-brace tower goes up in the middle; the walkway builds out deck plank by plank with mesh railings and a teak handrail, climbing past a big fig, with a seating ledge and a red chair on the far walk; the ghost floats on the walk with binoculars. Moving: 1 visitor walks up the bridge, 2 leaves sway, 1 handrail glint. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint teak-railed canopy walkway with its mesh railing climbs out of the bottom-right corner, and now and then a soft glint slides along its handrail; the middle stays empty. | always on |
| `scene`: the canopy walk in the 7th Avenue sphere. The white steel frame and towers fill the glass; tree crowns rise below; a dark steel post-and-cross-brace tower goes up in the middle; the walkway builds out deck plank by plank with mesh railings and a teak handrail, climbing past a big fig, with a seating ledge and a red chair on the far walk; the ghost floats on the walk with binoculars. Moving: 1 visitor walks up the bridge, 2 leaves sway, 1 handrail glint. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `canopy-walk`.
- **From a zip:** Settings → Display → Install theme → upload `canopy-walk.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
