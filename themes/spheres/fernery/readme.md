# 🌱 The Fernery

Moss gold on wet stone. Light mode is misty morning glass with deep moss text.

![The Fernery: dark and light colors, chat, art and idle scene](../../../docs/cards/fernery.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | FERNERY CREW |
| Text font | Newsreader (400, 500, 600, 700; variable font, one file) |
| Code font | Inconsolata (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Newsreader + Inconsolata | `styles/fonts/` |
| Bot name | FERNERY CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Two faint fern fronds rise from the bottom-right corner, one in moss gold swaying very slowly; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | the stone path through the Fernery in the 6th Avenue sphere. The steel frame, towers and a cross-braced steel column show behind; a pale fig trunk and its canopy rise on the left; the concrete path curves away between brushed-steel handrails; sandstone boulders, tree ferns, palms and monstera fill in; a misting nozzle starts up; the ghost floats along the path with a brass watering can. Moving: 2 mist puffs drift low (small bands only), 1 visitor walks up the path, 1 tree-fern frond sways. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Two faint fern fronds rise from the bottom-right corner, one in moss gold swaying very slowly; the middle stays empty. | always on |
| `scene`: the stone path through the Fernery in the 6th Avenue sphere. The steel frame, towers and a cross-braced steel column show behind; a pale fig trunk and its canopy rise on the left; the concrete path curves away between brushed-steel handrails; sandstone boulders, tree ferns, palms and monstera fill in; a misting nozzle starts up; the ghost floats along the path with a brass watering can. Moving: 2 mist puffs drift low (small bands only), 1 visitor walks up the path, 1 tree-fern frond sways. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `fernery`.
- **From a zip:** Settings → Display → Install theme → upload `fernery.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
