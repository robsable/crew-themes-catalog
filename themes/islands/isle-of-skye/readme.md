# 🪨 Isle of Skye

Scotland in soft lilac light: the Old Man of Storr above heather moor, with mist drifting off the Sound of Raasay. Light mode is mist-white with deep heather.

![Isle of Skye: dark and light colors, chat, art and idle scene](../../../docs/cards/isle-of-skye.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | SKYE CREW |
| Text font | Merriweather Sans (400, 500, 600, 700; variable font, one file) |
| Code font | IBM Plex Mono (400, 700; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Merriweather Sans + IBM Plex Mono | `styles/fonts/` |
| Bot name | SKYE CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | The faint leaning thumb of the Old Man of Storr and a lesser pinnacle stand on a band of heather in the bottom-right corner with a soft bank of mist at their feet, and one small sparkle softly fades above the moor; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a soft lilac morning on the Trotternish ridge; Loch Leathan and the Sound of Raasay lie pale below with Raasay beyond; the Storr cliffs rise behind and the Old Man's leaning thumb of basalt stands with its lesser pinnacles; static banks of mist settle around their feet; the heather moor fills in and blooms patch by patch; a golden eagle circles high; the ghost walks up the path with binoculars. Moving: the ghost (1, three steps up the path then lifts the binoculars), the golden eagle (1, slow glide), 2 small mist wisps drifting, 3 small glints on the loch. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: The faint leaning thumb of the Old Man of Storr and a lesser pinnacle stand on a band of heather in the bottom-right corner with a soft bank of mist at their feet, and one small sparkle softly fades above the moor; the middle stays empty. | always on |
| `scene`: a soft lilac morning on the Trotternish ridge; Loch Leathan and the Sound of Raasay lie pale below with Raasay beyond; the Storr cliffs rise behind and the Old Man's leaning thumb of basalt stands with its lesser pinnacles; static banks of mist settle around their feet; the heather moor fills in and blooms patch by patch; a golden eagle circles high; the ghost walks up the path with binoculars. Moving: the ghost (1, three steps up the path then lifts the binoculars), the golden eagle (1, slow glide), 2 small mist wisps drifting, 3 small glints on the loch. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `isle-of-skye`.
- **From a zip:** Settings → Display → Install theme → upload `isle-of-skye.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
