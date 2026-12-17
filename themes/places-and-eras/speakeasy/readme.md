# 🎺 Speakeasy

Brass and gold on oxblood velvet. Light mode is champagne silk with deep oxblood.

![Speakeasy: dark and light colors, chat, art and idle scene](../../../docs/cards/speakeasy.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | SPEAKEASY CREW |
| Text font | Josefin Sans (400, 500, 600, 700; variable font, one file) |
| Code font | Courier Prime (400, 700; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Josefin Sans + Courier Prime | `styles/fonts/` |
| Bot name | SPEAKEASY CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint gold Art Deco sunburst fan rises from the bottom-right corner, and one small brass sparkle above it softly fades in and out; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a 1920s speakeasy behind a hidden door, gold Deco fans on oxblood walls; the peephole slides open with a warm glow; the brass bar fills with bottles and a coupe with a cherry; the bulbs along the stage come on one by one; the trio fills in one player at a time, piano, double bass, then drums; a black cat curls up on the piano; the ghost floats by the bar and plays a brass trumpet. Moving: 1 peephole slide (once), 13 bulbs (glow on once, one at a time), 3 players (fade in once, one at a time: piano, bass, drums), 3 music notes (drift up), 1 cat tail (slow flick), 1 smoke curl. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint gold Art Deco sunburst fan rises from the bottom-right corner, and one small brass sparkle above it softly fades in and out; the middle stays empty. | always on |
| `scene`: a 1920s speakeasy behind a hidden door, gold Deco fans on oxblood walls; the peephole slides open with a warm glow; the brass bar fills with bottles and a coupe with a cherry; the bulbs along the stage come on one by one; the trio fills in one player at a time, piano, double bass, then drums; a black cat curls up on the piano; the ghost floats by the bar and plays a brass trumpet. Moving: 1 peephole slide (once), 13 bulbs (glow on once, one at a time), 3 players (fade in once, one at a time: piano, bass, drums), 3 music notes (drift up), 1 cat tail (slow flick), 1 smoke curl. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `speakeasy`.
- **From a zip:** Settings → Display → Install theme → upload `speakeasy.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
