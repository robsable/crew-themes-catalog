# 🐚 Seychelles

Soft pink evening on pink-grey granite and white sand. Light mode is shell-white with deep rose granite.

![Seychelles: dark and light colors, chat, art and idle scene](../../../docs/cards/seychelles.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | SEYCHELLES CREW |
| Text font | Josefin Sans (400, 500, 600, 700; variable font, one file) |
| Code font | Azeret Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Josefin Sans + Azeret Mono | `styles/fonts/` |
| Bot name | SEYCHELLES CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint pink-grey granite boulder rests in the bottom-right corner above a soft pink wave line, and a white fairy tern drifts slowly past; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a soft pink evening at Anse Source d'Argent; huge pink-grey granite boulders with deep vertical grooves frame both sides of a white-sand cove, one stone standing in the calm turquoise water; coco de mer palms with great pleated fan leaves rise behind the rocks; the low sun lays a static peach streak on the sea; the ghost walks the waterline holding a conch to listen, and shells appear on the sand one at a time. Moving: the ghost (1, steps along the sand), a white fairy tern (1, glides), 3 small glints on the water, 3 shells appearing. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint pink-grey granite boulder rests in the bottom-right corner above a soft pink wave line, and a white fairy tern drifts slowly past; the middle stays empty. | always on |
| `scene`: a soft pink evening at Anse Source d'Argent; huge pink-grey granite boulders with deep vertical grooves frame both sides of a white-sand cove, one stone standing in the calm turquoise water; coco de mer palms with great pleated fan leaves rise behind the rocks; the low sun lays a static peach streak on the sea; the ghost walks the waterline holding a conch to listen, and shells appear on the sand one at a time. Moving: the ghost (1, steps along the sand), a white fairy tern (1, glides), 3 small glints on the water, 3 shells appearing. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `seychelles`.
- **From a zip:** Settings → Display → Install theme → upload `seychelles.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
