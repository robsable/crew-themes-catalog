# 🎛️ Synth Rack

Brushed metal with LED colors.

![Synth Rack: dark and light colors, chat, art and idle scene](../../../docs/cards/synth-rack.png)

`🎞️ Always-on scene` `💤 Idle scene` `✨ Header strip`

| | |
|---|---|
| Level | 2 |
| Bot name | SYNTH CREW |
| Text font | Exo 2 (400, 500, 600, 700; variable font, one file) |
| Code font | Azeret Mono (400, 600; variable font, one file) |
| Code colors | material-theme-darker (dark), material-theme-lighter (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Exo 2 + Azeret Mono | `styles/fonts/` |
| Bot name | SYNTH CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint oscilloscope trace sweeps along the bottom edge, small rack LEDs down both sides glow in a slow chase, and in the bottom-right corner the headphones ghost nods along to a little analog VU meter. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | The ghost plays the synth; notes float up. | `overlays/scene.html` |
| Header strip | Two soft LED glows, cyan and magenta, drifting slowly along the bottom of the header. | `topbar/` |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint oscilloscope trace sweeps along the bottom edge, small rack LEDs down both sides glow in a slow chase, and in the bottom-right corner the headphones ghost nods along to a little analog VU meter. | always on |
| `scene`: The ghost plays the synth; notes float up. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `synth-rack`.
- **From a zip:** Settings → Display → Install theme → upload `synth-rack.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
