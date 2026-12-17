# 🌹 Rose Arbor

Rose pink and leaf green on a night-garden wine. Light mode is blush cream with deep rose.

![Rose Arbor: dark and light colors, chat, art and idle scene](../../../docs/cards/rose-arbor.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | ROSE ARBOR CREW |
| Text font | Crimson Pro (400, 500, 600, 700; variable font, one file) |
| Code font | Courier Prime (400, 700; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Crimson Pro + Courier Prime | `styles/fonts/` |
| Bot name | ROSE ARBOR CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | rose-arbor. A faint climbing-rose sprig with two roses grows up from the bottom-right corner over a few fallen petals, and now and then one petal drifts slowly down beside it; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a walled rose garden at night with a clipped hedge and a brick path; a white-painted arbor with lattice posts fills with climbing pink and red roses; rose bushes bloom on both sides, a bench waits under a garden lamp, a watering can sits on the lawn; the ghost floats in with a rose tucked on its head. Moving: 3 rose heads on the arbor nod, 2 petals drift down, the lamp flame flickers. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: rose-arbor. A faint climbing-rose sprig with two roses grows up from the bottom-right corner over a few fallen petals, and now and then one petal drifts slowly down beside it; the middle stays empty. | always on |
| `scene`: a walled rose garden at night with a clipped hedge and a brick path; a white-painted arbor with lattice posts fills with climbing pink and red roses; rose bushes bloom on both sides, a bench waits under a garden lamp, a watering can sits on the lawn; the ghost floats in with a rose tucked on its head. Moving: 3 rose heads on the arbor nod, 2 petals drift down, the lamp flame flickers. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `rose-arbor`.
- **From a zip:** Settings → Display → Install theme → upload `rose-arbor.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
