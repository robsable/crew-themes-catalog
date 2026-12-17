# 🐅 Tiger

Jade bamboo shade with warm amber light for the brave Wood Tiger. Light mode is pale leaf green.

![Tiger: dark and light colors, chat, art and idle scene](../../../docs/cards/tiger.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | TIGER CREW |
| Text font | Fredoka (400, 500, 600, 700; variable font, one file) |
| Code font | Fira Code (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Fredoka + Fira Code | `styles/fonts/` |
| Bot name | TIGER CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Two faint jade bamboo stalks with a few leaves stand along the right edge, and now and then one bamboo leaf drifts slowly down beside them; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | bamboo grows up out of the mist in three layers; warm amber light slants down through the leaves; ferns fill the forest floor; a tiger cub peeks out from behind a thick bamboo clump, paws wrapped round the stalk, and smiles; the ghost floats in wearing a striped headband. Moving: the cub's tail flicks, its ears twitch, one bamboo leaf drifts down. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Two faint jade bamboo stalks with a few leaves stand along the right edge, and now and then one bamboo leaf drifts slowly down beside them; the middle stays empty. | always on |
| `scene`: bamboo grows up out of the mist in three layers; warm amber light slants down through the leaves; ferns fill the forest floor; a tiger cub peeks out from behind a thick bamboo clump, paws wrapped round the stalk, and smiles; the ghost floats in wearing a striped headband. Moving: the cub's tail flicks, its ears twitch, one bamboo leaf drifts down. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `tiger`.
- **From a zip:** Settings → Display → Install theme → upload `tiger.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
