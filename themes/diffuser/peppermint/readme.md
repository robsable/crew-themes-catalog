# 🌿 Peppermint

Bright cool mint on a frosty navy study. Light mode is fresh mint paper with deep leaf green.

![Peppermint: dark and light colors, chat, art and idle scene](../../../docs/cards/peppermint.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | PEPPERMINT CREW |
| Text font | Outfit (400, 500, 600, 700; variable font, one file) |
| Code font | Red Hat Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Outfit + Red Hat Mono | `styles/fonts/` |
| Bot name | PEPPERMINT CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint peppermint corner: three mint stems lean in from the bottom-right beside a small glass-sphere diffuser half off the edge, and a cool mint wisp rises from it now and then; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a cool navy study on a winter morning; frost creeps in at the window corners over snowy pines; a bookshelf stands on the left; on the desk an open notebook and pencil, a small glass-sphere diffuser (fern inside, steel frame) lights its mint ring, a green dropper bottle, a mug of peppermint tea and a white pot of mint, and the room slowly fills with crisp mint mist; the ghost floats in holding a dropper bottle. Cheap mist: about 56 small soft puffs, each its own element that fades in once and drifts up about 12 px, then stays (no full-screen mist layer). Moving: 56 mist puffs (one at a time), 2 tea-steam curls rise, 3 snowflakes drift past the window, the diffuser ring breathes (1), the ghost bobs (1). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint peppermint corner: three mint stems lean in from the bottom-right beside a small glass-sphere diffuser half off the edge, and a cool mint wisp rises from it now and then; the middle stays empty. | always on |
| `scene`: a cool navy study on a winter morning; frost creeps in at the window corners over snowy pines; a bookshelf stands on the left; on the desk an open notebook and pencil, a small glass-sphere diffuser (fern inside, steel frame) lights its mint ring, a green dropper bottle, a mug of peppermint tea and a white pot of mint, and the room slowly fills with crisp mint mist; the ghost floats in holding a dropper bottle. Cheap mist: about 56 small soft puffs, each its own element that fades in once and drifts up about 12 px, then stays (no full-screen mist layer). Moving: 56 mist puffs (one at a time), 2 tea-steam curls rise, 3 snowflakes drift past the window, the diffuser ring breathes (1), the ghost bobs (1). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `peppermint`.
- **From a zip:** Settings → Display → Install theme → upload `peppermint.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
