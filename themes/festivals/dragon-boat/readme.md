# 🛶 Dragon Boat Festival

Jade dragon boats on a deep river-navy evening. Light mode is misty riverbank with bamboo green.

![Dragon Boat Festival: dark and light colors, chat, art and idle scene](../../../docs/cards/dragon-boat.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | DRAGON BOAT CREW |
| Text font | Exo 2 (400, 500, 600, 700; variable font, one file) |
| Code font | Martian Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Exo 2 + Martian Mono | `styles/fonts/` |
| Bot name | DRAGON BOAT CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint zongzi rests in the bottom-right corner above a few jade river ripples; one ripple slowly drifts and fades; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a river at evening below willows and a low stone bridge; a long jade dragon boat with gold trim, a row of oars and a red drum glides past, its friendly bow head wide-eyed and smiling; a coral boat races behind; on a wooden jetty a bamboo steamer holds zongzi beside a bundle of mugwort on the post, and the ghost holds up one zongzi by its twine. Moving: the front boat (slow glide), its oars (dip together), the drum's beat ring (pulse), the river ripples (drift). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint zongzi rests in the bottom-right corner above a few jade river ripples; one ripple slowly drifts and fades; the middle stays empty. | always on |
| `scene`: a river at evening below willows and a low stone bridge; a long jade dragon boat with gold trim, a row of oars and a red drum glides past, its friendly bow head wide-eyed and smiling; a coral boat races behind; on a wooden jetty a bamboo steamer holds zongzi beside a bundle of mugwort on the post, and the ghost holds up one zongzi by its twine. Moving: the front boat (slow glide), its oars (dip together), the drum's beat ring (pulse), the river ripples (drift). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `dragon-boat`.
- **From a zip:** Settings → Display → Install theme → upload `dragon-boat.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
