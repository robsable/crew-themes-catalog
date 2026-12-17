# 🍒 Washington, DC

Potomac blue over warm limestone and painted row houses. Light mode is limestone cream with a deep river blue.

![Washington, DC: dark and light colors, chat, art and idle scene](../../../docs/cards/washington-dc.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | WASHINGTON DC CREW |
| Text font | Work Sans (400, 500, 600, 700; variable font, one file) |
| Code font | Source Code Pro (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Work Sans + Source Code Pro | `styles/fonts/` |
| Bot name | WASHINGTON DC CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A quiet evening on a row-house street at the edges: three painted brick row houses with cornices and stoops sit faintly in the bottom-right corner, two of their windows slowly brighten and dim, and a cherry tree in bloom in the bottom-left corner lets two petals drift down; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | dusk over Rock Creek on the left, a wooded valley with a stone arch bridge, a creek over boulders and one cherry tree in bloom; a silver Metro train with red and blue stripes runs along a raised track behind a row of painted brick row houses with bay fronts, cornices and stoops; a half-smoke stand glows by a lamp and the ghost visits with a half-smoke. Moving: 1 Metro train, 3 creek ripples, 1 cardinal hops, 2 grill puffs, windows light. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A quiet evening on a row-house street at the edges: three painted brick row houses with cornices and stoops sit faintly in the bottom-right corner, two of their windows slowly brighten and dim, and a cherry tree in bloom in the bottom-left corner lets two petals drift down; the middle stays empty. | always on |
| `scene`: dusk over Rock Creek on the left, a wooded valley with a stone arch bridge, a creek over boulders and one cherry tree in bloom; a silver Metro train with red and blue stripes runs along a raised track behind a row of painted brick row houses with bay fronts, cornices and stoops; a half-smoke stand glows by a lamp and the ghost visits with a half-smoke. Moving: 1 Metro train, 3 creek ripples, 1 cardinal hops, 2 grill puffs, windows light. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `washington-dc`.
- **From a zip:** Settings → Display → Install theme → upload `washington-dc.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
