# 🌧️ Rain on the Glass

Rain-washed cyan on wet slate. Light mode is a soft grey Seattle sky with deep teal ink.

![Rain on the Glass: dark and light colors, chat, art and idle scene](../../../docs/cards/rainy-glass.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | RAINY GLASS CREW |
| Text font | Work Sans (400, 500, 600, 700; variable font, one file) |
| Code font | IBM Plex Mono (400, 700; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Work Sans + IBM Plex Mono | `styles/fonts/` |
| Bot name | RAINY GLASS CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A rainy pane in the corner: the faint white frame of a sphere curves in at the bottom right with beads of rain on its glass, and a few short rain streaks run down it; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a rainy afternoon right up against the glass. Towers fade into grey mist; one sphere sits back on the left and a big one fills the right, its white pentagon frame and triangular panes over dark plants; raindrops bead on the panes; the sidewalk turns wet and shiny with a puddle; a person with a dark umbrella waits; the ghost floats in under a clear bubble umbrella. Moving: rain falls in one small band at the top left, 2 drops run down the glass, 2 puddle ripples spread. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A rainy pane in the corner: the faint white frame of a sphere curves in at the bottom right with beads of rain on its glass, and a few short rain streaks run down it; the middle stays empty. | always on |
| `scene`: a rainy afternoon right up against the glass. Towers fade into grey mist; one sphere sits back on the left and a big one fills the right, its white pentagon frame and triangular panes over dark plants; raindrops bead on the panes; the sidewalk turns wet and shiny with a puddle; a person with a dark umbrella waits; the ghost floats in under a clear bubble umbrella. Moving: rain falls in one small band at the top left, 2 drops run down the glass, 2 puddle ripples spread. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `rainy-glass`.
- **From a zip:** Settings → Display → Install theme → upload `rainy-glass.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
