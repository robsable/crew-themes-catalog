# 🪵 Sandalwood

Soft sandalwood tan-rose and brass in a warm evening alcove. Light mode is pale wood-shaving cream with muted rosewood brown.

![Sandalwood: dark and light colors, chat, art and idle scene](../../../docs/cards/sandalwood.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | SANDALWOOD CREW |
| Text font | Literata (400, 500, 600, 700; variable font, one file) |
| Code font | IBM Plex Mono (400, 700; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Literata + IBM Plex Mono | `styles/fonts/` |
| Bot name | SANDALWOOD CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint sandalwood corner: a small sandalwood log and a few wood chips sit at the bottom-right beside a small glass-sphere diffuser half off the edge, and a warm wisp rises from it now and then; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | an evening alcove; lamplight glows through a carved lattice screen; a singing bowl on a shelf, a cushion on a rust rug, a brass lamp; on the low table a small glass-sphere diffuser lights its tan-rose ring beside a sandalwood log, a bottle and a dish of chips, and the room fills with soft tan-rose mist (56 small puffs, each fades in once, drifts up 12 px and stays; no full-screen layer). Moving: 56 mist puffs (one at a time), lamp flame flickers (1), diffuser ring breathes (1), ghost bobs (1). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint sandalwood corner: a small sandalwood log and a few wood chips sit at the bottom-right beside a small glass-sphere diffuser half off the edge, and a warm wisp rises from it now and then; the middle stays empty. | always on |
| `scene`: an evening alcove; lamplight glows through a carved lattice screen; a singing bowl on a shelf, a cushion on a rust rug, a brass lamp; on the low table a small glass-sphere diffuser lights its tan-rose ring beside a sandalwood log, a bottle and a dish of chips, and the room fills with soft tan-rose mist (56 small puffs, each fades in once, drifts up 12 px and stays; no full-screen layer). Moving: 56 mist puffs (one at a time), lamp flame flickers (1), diffuser ring breathes (1), ghost bobs (1). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `sandalwood`.
- **From a zip:** Settings → Display → Install theme → upload `sandalwood.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
