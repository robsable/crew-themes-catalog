# ⚙️ Clockwork

Polished brass on a walnut-dark watchmaker's bench. Light mode is an ivory dial with deep aged brass.

![Clockwork: dark and light colors, chat, art and idle scene](../../../docs/cards/clockwork.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | CLOCKWORK CREW |
| Text font | Crimson Pro (400, 500, 600, 700; variable font, one file) |
| Code font | IBM Plex Mono (400, 700; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Crimson Pro + IBM Plex Mono | `styles/fonts/` |
| Bot name | CLOCKWORK CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Two faint brass gears rest meshed in the bottom-right corner, half off the edge; now and then a small brass glint twinkles by them; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a watchmaker's bench at night under a green-shaded lamp; walnut wall panels hold big brass gears and a regulator clock with a swinging pendulum; a shelf of glass-domed parts; on the green leather mat the ghost, loupe in its eye, works on an open pocket-watch movement with ruby jewels; screwdrivers in a rack, tweezers, an oiler, loose wheels and a hairspring, and a finished pocket watch on its chain. Moving: the pendulum swings, the balance wheel in the movement ticks, the ghost bobs gently; the wall gears are hung one at a time, and the loose wheels and jewels appear one at a time. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Two faint brass gears rest meshed in the bottom-right corner, half off the edge; now and then a small brass glint twinkles by them; the middle stays empty. | always on |
| `scene`: a watchmaker's bench at night under a green-shaded lamp; walnut wall panels hold big brass gears and a regulator clock with a swinging pendulum; a shelf of glass-domed parts; on the green leather mat the ghost, loupe in its eye, works on an open pocket-watch movement with ruby jewels; screwdrivers in a rack, tweezers, an oiler, loose wheels and a hairspring, and a finished pocket watch on its chain. Moving: the pendulum swings, the balance wheel in the movement ticks, the ghost bobs gently; the wall gears are hung one at a time, and the loose wheels and jewels appear one at a time. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `clockwork`.
- **From a zip:** Settings → Display → Install theme → upload `clockwork.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
