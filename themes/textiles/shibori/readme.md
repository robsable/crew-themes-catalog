# 💙 Shibori

Indigo night with pale resist-white rings. Light mode is washed cotton white with deep indigo.

![Shibori: dark and light colors, chat, art and idle scene](../../../docs/cards/shibori.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | SHIBORI CREW |
| Text font | Work Sans (400, 500, 600, 700; variable font, one file) |
| Code font | Red Hat Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Work Sans + Red Hat Mono | `styles/fonts/` |
| Bot name | SHIBORI CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint disc of indigo bound-ring resist sits in the bottom-right corner and now and then one drop of dye falls beside it; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a moonlit dyer's yard behind a board fence; three just-dyed cloths hang from a pole, one with bound rings, one folded and clamped into soft squares, one stitched and pulled into waves; a cloth bundle tied with string and a clamped stack wait on a bench; a big indigo vat stands at the right; the ghost floats in wearing an indigo apron. Moving: one drop of dye falls from the middle cloth, a slow ripple circles on the vat. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint disc of indigo bound-ring resist sits in the bottom-right corner and now and then one drop of dye falls beside it; the middle stays empty. | always on |
| `scene`: a moonlit dyer's yard behind a board fence; three just-dyed cloths hang from a pole, one with bound rings, one folded and clamped into soft squares, one stitched and pulled into waves; a cloth bundle tied with string and a clamped stack wait on a bench; a big indigo vat stands at the right; the ghost floats in wearing an indigo apron. Moving: one drop of dye falls from the middle cloth, a slow ripple circles on the vat. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `shibori`.
- **From a zip:** Settings → Display → Install theme → upload `shibori.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
