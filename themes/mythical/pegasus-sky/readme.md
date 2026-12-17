# 🐎 Pegasus Sky

Cloud peach and sky blue on dusk indigo. Light mode is a bright morning sky.

![Pegasus Sky: dark and light colors, chat, art and idle scene](../../../docs/cards/pegasus-sky.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | PEGASUS CREW |
| Text font | Varela Round (400; one file per weight) |
| Code font | Red Hat Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Varela Round + Red Hat Mono | `styles/fonts/` |
| Bot name | PEGASUS CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A dusk sky over a faint sea of peach clouds: a low cloud line rests along the bottom, one small cloud island drifts very slowly in the upper right, and a few faint stars sit near the corners, one of them twinkling; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | dusk falls over a sea of sunset clouds; cloud columns and floating cloud islands rise into view; a winged white horse glides in and lands softly on a cloud; the ghost floats on its own puff and plays a small harp, a few notes drifting up. Moving: the pegasus's wing beat, clouds drifting in one band, 1 star twinkle. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A dusk sky over a faint sea of peach clouds: a low cloud line rests along the bottom, one small cloud island drifts very slowly in the upper right, and a few faint stars sit near the corners, one of them twinkling; the middle stays empty. | always on |
| `scene`: dusk falls over a sea of sunset clouds; cloud columns and floating cloud islands rise into view; a winged white horse glides in and lands softly on a cloud; the ghost floats on its own puff and plays a small harp, a few notes drifting up. Moving: the pegasus's wing beat, clouds drifting in one band, 1 star twinkle. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `pegasus-sky`.
- **From a zip:** Settings → Display → Install theme → upload `pegasus-sky.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
