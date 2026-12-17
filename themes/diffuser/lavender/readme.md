# 💜 Lavender

Soft lavender bloom on a dusky violet bedroom. Light mode is pale lilac linen with deep purple.

![Lavender: dark and light colors, chat, art and idle scene](../../../docs/cards/lavender.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | LAVENDER CREW |
| Text font | Quicksand (400, 500, 600, 700; variable font, one file) |
| Code font | DM Mono (400, 500; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Quicksand + DM Mono | `styles/fonts/` |
| Bot name | LAVENDER CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint lavender corner: five lavender sprigs lean in from the bottom-right beside a small glass-sphere diffuser half off the edge, and a soft lilac wisp rises from it now and then; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a quiet bedroom at dusk; through the window a lavender field runs in purple rows toward a farmhouse under a peach sky; a pressed-lavender print hangs over the bed; on the nightstand a small glass-sphere diffuser (fern inside, steel frame) lights its lilac ring and sends up a plume, beside a stack of books, a dropper bottle and a jar of sprigs, until the room fills with soft lilac mist; the ghost floats in with a sprig tucked behind one side. Cheap mist: about 56 small soft puffs, each its own element that fades in once and drifts up about 12 px, then stays (no full-screen mist layer). Moving: 56 mist puffs (one at a time), the diffuser's lilac ring breathes (1), 2 farmhouse-window sparkles twinkle, the ghost bobs (1). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint lavender corner: five lavender sprigs lean in from the bottom-right beside a small glass-sphere diffuser half off the edge, and a soft lilac wisp rises from it now and then; the middle stays empty. | always on |
| `scene`: a quiet bedroom at dusk; through the window a lavender field runs in purple rows toward a farmhouse under a peach sky; a pressed-lavender print hangs over the bed; on the nightstand a small glass-sphere diffuser (fern inside, steel frame) lights its lilac ring and sends up a plume, beside a stack of books, a dropper bottle and a jar of sprigs, until the room fills with soft lilac mist; the ghost floats in with a sprig tucked behind one side. Cheap mist: about 56 small soft puffs, each its own element that fades in once and drifts up about 12 px, then stays (no full-screen mist layer). Moving: 56 mist puffs (one at a time), the diffuser's lilac ring breathes (1), 2 farmhouse-window sparkles twinkle, the ghost bobs (1). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `lavender`.
- **From a zip:** Settings → Display → Install theme → upload `lavender.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
