# 🌲 General Sherman

Redwood red and fern green in a quiet giant forest. Light mode is pale forest light with deep fern green.

![General Sherman: dark and light colors, chat, art and idle scene](../../../docs/cards/general-sherman.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | SEQUOIA CREW |
| Text font | Bitter (400, 500, 600, 700; variable font, one file) |
| Code font | Inconsolata (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Bitter + Inconsolata | `styles/fonts/` |
| Bot name | SEQUOIA CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | The faint flared base of a giant sequoia at the bottom right with one still beam of light slanting past it, and a single needle drifting slowly down; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | the General Sherman sequoia fills the middle, its huge furrowed red trunk running off the top of the frame behind a low wooden fence; misty sequoias stand further back, still beams of light slant through, ferns cover the floor and a Douglas squirrel sits on a fallen log; the ghost floats in holding up a tiny sequoia cone. Moving: 2 needles drift down, the squirrel twitches its tail, 1 fern sways, the ghost bobs (light beams stay still). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: The faint flared base of a giant sequoia at the bottom right with one still beam of light slanting past it, and a single needle drifting slowly down; the middle stays empty. | always on |
| `scene`: the General Sherman sequoia fills the middle, its huge furrowed red trunk running off the top of the frame behind a low wooden fence; misty sequoias stand further back, still beams of light slant through, ferns cover the floor and a Douglas squirrel sits on a fallen log; the ghost floats in holding up a tiny sequoia cone. Moving: 2 needles drift down, the squirrel twitches its tail, 1 fern sways, the ghost bobs (light beams stay still). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `general-sherman`.
- **From a zip:** Settings → Display → Install theme → upload `general-sherman.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
