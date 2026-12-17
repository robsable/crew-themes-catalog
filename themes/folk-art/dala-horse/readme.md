# 🐴 Dala Horse

Dala red with blue and yellow flowers on a Dalarna winter-night blue. Light mode is fresh snow with deep falu red.

![Dala Horse: dark and light colors, chat, art and idle scene](../../../docs/cards/dala-horse.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | DALA CREW |
| Text font | Jost (400, 500, 600, 700; variable font, one file) |
| Code font | IBM Plex Mono (400, 700; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Jost + IBM Plex Mono | `styles/fonts/` |
| Bot name | DALA CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint red Dala horse stands in the bottom-right corner on a soft snow line, with a few still snowflakes around it; now and then one more flake drifts slowly down and a tiny star twinkles; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a winter evening in Dalarna; pine hills and a low moon behind snowy birches; a falu-red cottage with white trim gets warm lit windows (static glow) and a little chimney smoke; on a snowy bench three carved horses get painted one step at a time: bare pine, then red, then a blue and yellow flower harness; a big finished horse stands in the snow; a bullfinch sits on a birch branch; the ghost carries a tiny red horse to the bench. Moving: the ghost (1, float), 1 bullfinch (hop), 3 smoke puffs (one at a time), 3 horses painted (static steps). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint red Dala horse stands in the bottom-right corner on a soft snow line, with a few still snowflakes around it; now and then one more flake drifts slowly down and a tiny star twinkles; the middle stays empty. | always on |
| `scene`: a winter evening in Dalarna; pine hills and a low moon behind snowy birches; a falu-red cottage with white trim gets warm lit windows (static glow) and a little chimney smoke; on a snowy bench three carved horses get painted one step at a time: bare pine, then red, then a blue and yellow flower harness; a big finished horse stands in the snow; a bullfinch sits on a birch branch; the ghost carries a tiny red horse to the bench. Moving: the ghost (1, float), 1 bullfinch (hop), 3 smoke puffs (one at a time), 3 horses painted (static steps). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `dala-horse`.
- **From a zip:** Settings → Display → Install theme → upload `dala-horse.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
