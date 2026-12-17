# 📟 Phosphor

Green glow terminal. Light mode is a paper printout.

![Phosphor: dark and light colors, chat, art and idle scene](../../../docs/cards/phosphor.png)

`🎞️ Always-on scene` `💤 Idle scene` `✨ Header strip`

| | |
|---|---|
| Level | 2 |
| Bot name | PHOSPHOR CREW |
| Text font | Space Mono (400, 700; one file per weight) |
| Code font | Share Tech Mono (400; one file per weight) |
| Code colors | vitesse-black (dark), everforest-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Space Mono + Share Tech Mono | `styles/fonts/` |
| Bot name | PHOSPHOR CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Dark is a live CRT with faint scanlines, a slow refresh band, soft flicker and a vignette, plus a tiny ghost glyph and blinking cursor in the corner; light is a green-bar printout feeding up line by line between tractor holes, with a dot-matrix ghost doodle that scrolls by now and then. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | The ghost appears at a little green terminal and types away. | `overlays/scene.html` |
| Header strip | A soft green glow that slowly sweeps across the header, like a CRT refresh. | `topbar/` |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Dark is a live CRT with faint scanlines, a slow refresh band, soft flicker and a vignette, plus a tiny ghost glyph and blinking cursor in the corner; light is a green-bar printout feeding up line by line between tractor holes, with a dot-matrix ghost doodle that scrolls by now and then. | always on |
| `scene`: The ghost appears at a little green terminal and types away. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `phosphor`.
- **From a zip:** Settings → Display → Install theme → upload `phosphor.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
