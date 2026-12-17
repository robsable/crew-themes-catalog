# 🚝 Monorail

Mint stripe and brushed silver over a world's fair. Light mode is a pale mint morning with deep jade.

![Monorail: dark and light colors, chat, art and idle scene](../../../docs/cards/monorail.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | MONORAIL CREW |
| Text font | Outfit (400, 500, 600, 700; variable font, one file) |
| Code font | IBM Plex Mono (400, 700; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Outfit + IBM Plex Mono | `styles/fonts/` |
| Bot name | MONORAIL CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint white monorail beam curves up along the bottom-right corner with a pale three-window car resting on it beside a slim needle tower, whose red beacon blinks slowly; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a bright morning over a world's fair; needle towers with saucer decks rise one by one and their window bands light up; a ribbed dome pavilion, an orbit-ring globe sculpture and round trees fill in, then globe lamps switch on one at a time; a white beam curves across on T pylons and a silver three-car train with a mint stripe and a bubble nose glides along it; the ghost waits at a saucer-roof station with a lunchbox. Moving: the train glides in once and stops, the ghost (1, slow bob), 2 birds (1 pair gliding), 1 tower beacon (slow blink); the window bands and globe lamps light one at a time in still steps. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint white monorail beam curves up along the bottom-right corner with a pale three-window car resting on it beside a slim needle tower, whose red beacon blinks slowly; the middle stays empty. | always on |
| `scene`: a bright morning over a world's fair; needle towers with saucer decks rise one by one and their window bands light up; a ribbed dome pavilion, an orbit-ring globe sculpture and round trees fill in, then globe lamps switch on one at a time; a white beam curves across on T pylons and a silver three-car train with a mint stripe and a bubble nose glides along it; the ghost waits at a saucer-roof station with a lunchbox. Moving: the train glides in once and stops, the ghost (1, slow bob), 2 birds (1 pair gliding), 1 tower beacon (slow blink); the window bands and globe lamps light one at a time in still steps. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `monorail`.
- **From a zip:** Settings → Display → Install theme → upload `monorail.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
