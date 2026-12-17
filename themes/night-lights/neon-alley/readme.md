# 🏮 Neon Alley

Coral and teal neon tubes on a wet back-alley black. Light mode is pale concrete with deep coral.

![Neon Alley: dark and light colors, chat, art and idle scene](../../../docs/cards/neon-alley.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | NEON ALLEY CREW |
| Text font | Space Grotesk (400, 500, 600, 700; variable font, one file) |
| Code font | Share Tech Mono (400, 400; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Space Grotesk + Share Tech Mono | `styles/fonts/` |
| Bot name | NEON ALLEY CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint wet kerb runs along the bottom; in the bottom-right corner a small coral neon arrow points down at a teal wave tube and a soft coral puddle glow, and now and then the arrow flickers; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a wet back alley between two brick walls opens onto a dim street of lit windows; a fire escape, a coral OPEN sign and a teal arrow mark the door on the left; a coral bowl-and-chopsticks sign, air units and a glowing drinks machine sit on the right; every halo and puddle reflection is a still gradient; the ghost floats in under a clear umbrella. No rain layer, only a few drips. Moving: one letter of OPEN flickers (1), the arrow tube buzzes on and off (1), 3 drips fall from the gutter, a faint steam wisp rises from the grate (1), the ghost bobs (1). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint wet kerb runs along the bottom; in the bottom-right corner a small coral neon arrow points down at a teal wave tube and a soft coral puddle glow, and now and then the arrow flickers; the middle stays empty. | always on |
| `scene`: a wet back alley between two brick walls opens onto a dim street of lit windows; a fire escape, a coral OPEN sign and a teal arrow mark the door on the left; a coral bowl-and-chopsticks sign, air units and a glowing drinks machine sit on the right; every halo and puddle reflection is a still gradient; the ghost floats in under a clear umbrella. No rain layer, only a few drips. Moving: one letter of OPEN flickers (1), the arrow tube buzzes on and off (1), 3 drips fall from the gutter, a faint steam wisp rises from the grate (1), the ghost bobs (1). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `neon-alley`.
- **From a zip:** Settings → Display → Install theme → upload `neon-alley.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
