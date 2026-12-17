# ♓ Pisces

Coral fish and water lilies on deep seafoam green. Light mode is a pale seafoam morning with deep coral buttons.

![Pisces: dark and light colors, chat, art and idle scene](../../../docs/cards/pisces.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | PISCES CREW |
| Text font | Fredoka (400, 500, 600, 700; variable font, one file) |
| Code font | Victor Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Fredoka + Victor Mono | `styles/fonts/` |
| Bot name | PISCES CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Pisces's two strings of stars sit faintly at the lower right in coral, with a soft seafoam pond in the bottom-right corner and two tiny sparkles that glow now and then; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | Pisces's two strings of stars show in the seafoam dawn sky and their lines draw in once, then hold still; soft green banks and a round pond fill in under a coral sunrise; lily pads float out and their coral lilies open one by one; two round fish, one coral and one seafoam, swim in a slow circle; the ghost floats in wearing bubble goggles. Moving: the two fish circle, ripples spread from their path, a few bubbles rise by the ghost. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Pisces's two strings of stars sit faintly at the lower right in coral, with a soft seafoam pond in the bottom-right corner and two tiny sparkles that glow now and then; the middle stays empty. | always on |
| `scene`: Pisces's two strings of stars show in the seafoam dawn sky and their lines draw in once, then hold still; soft green banks and a round pond fill in under a coral sunrise; lily pads float out and their coral lilies open one by one; two round fish, one coral and one seafoam, swim in a slow circle; the ghost floats in wearing bubble goggles. Moving: the two fish circle, ripples spread from their path, a few bubbles rise by the ghost. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `pisces`.
- **From a zip:** Settings → Display → Install theme → upload `pisces.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
