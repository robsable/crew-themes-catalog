# 🦊 Night Desert

Moonlit apricot dunes under a deep blue night. Light mode is soft dune sand. A fennec fox pops out of its burrow to watch the stars when you step away.

![Night Desert: dark and light colors, chat, art and idle scene](../../../docs/cards/night-desert.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | NIGHT DESERT CREW |
| Text font | Jost (400, 500, 600, 700; variable font, one file) |
| Code font | Inconsolata (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Jost + Inconsolata | `styles/fonts/` |
| Bot name | NIGHT DESERT CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Night on the dunes: a low moonlit dune with an apricot crest lies along the bottom-left, a second dune with a dry grass tuft and a little fox burrow sits in the bottom-right, a pale crescent moon hangs in the upper-right corner, and four small stars twinkle slowly near the edges; the middle stays quiet. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | the moon rises, stars appear one by one, dune crests catch the light, then a fennec fox pops out of its burrow and sits on the dune. Moving: the fox (pop up, ear twitch), three stars twinkling, the moon rising once. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Night on the dunes: a low moonlit dune with an apricot crest lies along the bottom-left, a second dune with a dry grass tuft and a little fox burrow sits in the bottom-right, a pale crescent moon hangs in the upper-right corner, and four small stars twinkle slowly near the edges; the middle stays quiet. | always on |
| `scene`: the moon rises, stars appear one by one, dune crests catch the light, then a fennec fox pops out of its burrow and sits on the dune. Moving: the fox (pop up, ear twitch), three stars twinkling, the moon rising once. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `night-desert`.
- **From a zip:** Settings → Display → Install theme → upload `night-desert.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
