# ⛵ Malta

Honey limestone and harbour blue on a warm afternoon, with a bright luzzu below the bastions. Light mode is sandstone cream with burnt honey.

![Malta: dark and light colors, chat, art and idle scene](../../../docs/cards/malta.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | MALTA CREW |
| Text font | Bitter (400, 500, 600, 700; variable font, one file) |
| Code font | Courier Prime (400, 700; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Bitter + Courier Prime | `styles/fonts/` |
| Bot name | MALTA CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint luzzu with its painted bands and bow eye rests in the bottom-right corner on two small wave lines, and one honey glint of afternoon sun softly shows above it; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a warm afternoon over Valletta's Grand Harbour; honey limestone houses stack up behind the battered bastion wall, gallarija balconies in green, red and blue appear one by one, a stone dome rises over the roofs and the Three Cities sit hazy across the water; two luzzu boats with painted bands and bow eyes are moored below; a sentry box guards the bastion corner where a cat sits; the ghost walks along the wall and unfolds an old harbour map. Moving: the ghost (1, two steps then opens the map), the big luzzu (1, gentle bob), 3 small glints on the water, 1 gull, the cat (1, tail flick). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint luzzu with its painted bands and bow eye rests in the bottom-right corner on two small wave lines, and one honey glint of afternoon sun softly shows above it; the middle stays empty. | always on |
| `scene`: a warm afternoon over Valletta's Grand Harbour; honey limestone houses stack up behind the battered bastion wall, gallarija balconies in green, red and blue appear one by one, a stone dome rises over the roofs and the Three Cities sit hazy across the water; two luzzu boats with painted bands and bow eyes are moored below; a sentry box guards the bastion corner where a cat sits; the ghost walks along the wall and unfolds an old harbour map. Moving: the ghost (1, two steps then opens the map), the big luzzu (1, gentle bob), 3 small glints on the water, 1 gull, the cat (1, tail flick). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `malta`.
- **From a zip:** Settings → Display → Install theme → upload `malta.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
