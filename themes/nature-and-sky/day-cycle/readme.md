# 🌅 Day Cycle

Sky colors. Dark is night, light is noon, and the background tint follows your clock.

![Day Cycle: dark and light colors, chat, art and idle scene](../../../docs/cards/day-cycle.png)

`🎞️ Always-on scene` `💤 Idle scene` `✨ Header strip`

| | |
|---|---|
| Level | 2 |
| Bot name | DAY CREW |
| Text font | DM Sans (400, 500, 600, 700; variable font, one file) |
| Code font | DM Mono (400, 500; one file per weight) |
| Code colors | rose-pine-moon (dark), rose-pine-dawn (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | DM Sans + DM Mono | `styles/fonts/` |
| Bot name | DAY CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Sky tint that follows your clock, with a sun or moon crossing the top. Motion by time of day: drifting clouds by day, a warm shimmer at dawn and dusk, twinkling stars at night. | `overlays/daycycle.html` |
| While-working scene | — | — |
| Idle scene | The ghost relaxes in its corner as the day turns. | `overlays/scene.html` |
| Header strip | Animated strip along the bottom of the header | `topbar/` |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `daycycle`: Sky tint that follows your clock, with a sun or moon crossing the top. Motion by time of day: drifting clouds by day, a warm shimmer at dawn and dusk, twinkling stars at night. | always on |
| `scene`: The ghost relaxes in its corner as the day turns. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `day-cycle`.
- **From a zip:** Settings → Display → Install theme → upload `day-cycle.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
