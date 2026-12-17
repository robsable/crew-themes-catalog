# 🗿 Rapa Nui

Blue hour over the Pacific: a row of moai against a rose horizon, first stars above green hills. Light mode is sea-mist white with deep Pacific blue.

![Rapa Nui: dark and light colors, chat, art and idle scene](../../../docs/cards/rapa-nui.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | RAPA NUI CREW |
| Text font | Rubik (400, 500, 600, 700; variable font, one file) |
| Code font | Azeret Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Rubik + Azeret Mono | `styles/fonts/` |
| Bot name | RAPA NUI CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint green hill line runs along the bottom edge, two moai stand as soft silhouettes low in the bottom-right corner, and two small stars rest above them, one slowly twinkling; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | blue hour after sunset; a rose band lingers on the Pacific horizon and a crescent moon rises; a quarry crater slope darkens on the left; seven moai stand on their stone platform with their backs to the sea, one with a red topknot, each rim-lit rose from behind; green hills roll in front and a wild horse grazes; stars appear one at a time; the ghost climbs the dashed path to a knoll and unfolds a paper map of the island. Moving: the ghost (1, three steps then the map unfolds), the horse (1, head dip), 3 stars twinkling, 3 small sea glints, 1 seabird gliding. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint green hill line runs along the bottom edge, two moai stand as soft silhouettes low in the bottom-right corner, and two small stars rest above them, one slowly twinkling; the middle stays empty. | always on |
| `scene`: blue hour after sunset; a rose band lingers on the Pacific horizon and a crescent moon rises; a quarry crater slope darkens on the left; seven moai stand on their stone platform with their backs to the sea, one with a red topknot, each rim-lit rose from behind; green hills roll in front and a wild horse grazes; stars appear one at a time; the ghost climbs the dashed path to a knoll and unfolds a paper map of the island. Moving: the ghost (1, three steps then the map unfolds), the horse (1, head dip), 3 stars twinkling, 3 small sea glints, 1 seabird gliding. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `rapa-nui`.
- **From a zip:** Settings → Display → Install theme → upload `rapa-nui.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
