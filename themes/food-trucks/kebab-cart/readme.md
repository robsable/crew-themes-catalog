# 🥙 Kebab Cart

Paprika on late-night charcoal. Light mode is a warm flatbread cream.

![Kebab Cart: dark and light colors, chat, art and idle scene](../../../docs/cards/kebab-cart.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | KEBAB CREW |
| Text font | Rubik (400, 500, 600, 700; variable font, one file) |
| Code font | JetBrains Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Rubik + JetBrains Mono | `styles/fonts/` |
| Bot name | KEBAB CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A late-night street at the edges: a faint skyline with a few warm windows along the bottom, a dim string of cart lights and the silhouette of the upright spit in the bottom-right corner with one slow heat wisp; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | the street lamp flickers on over a quiet late-night street; the cart's striped awning and string lights glow; the heater lights up beside the upright spit and it starts to turn; flatbreads, tomatoes and onions are set out on the counter; the ghost leans out of the window with a freshly wrapped wrap. Moving: the spit's slow turn, 2 heat-shimmer wisps, the lamp's soft pulse, the string lights (opacity only). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A late-night street at the edges: a faint skyline with a few warm windows along the bottom, a dim string of cart lights and the silhouette of the upright spit in the bottom-right corner with one slow heat wisp; the middle stays empty. | always on |
| `scene`: the street lamp flickers on over a quiet late-night street; the cart's striped awning and string lights glow; the heater lights up beside the upright spit and it starts to turn; flatbreads, tomatoes and onions are set out on the counter; the ghost leans out of the window with a freshly wrapped wrap. Moving: the spit's slow turn, 2 heat-shimmer wisps, the lamp's soft pulse, the string lights (opacity only). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `kebab-cart`.
- **From a zip:** Settings → Display → Install theme → upload `kebab-cart.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
