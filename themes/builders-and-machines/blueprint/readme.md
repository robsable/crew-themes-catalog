# 📐 Blueprint

Drafting blue with white ink.

![Blueprint: dark and light colors, chat, art and idle scene](../../../docs/cards/blueprint.png)

`🖼️ Still picture` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | BLUEPRINT CREW |
| Text font | Nunito (400, 600, 700; variable font, one file) |
| Code font | Source Code Pro (400, 600; variable font, one file) |
| Code colors | github-dark-dimmed (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Nunito + Source Code Pro | `styles/fonts/` |
| Bot name | BLUEPRINT CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Drafting grid behind the chat. Still, no animation. | `overlays/grid.html` |
| While-working scene | — | — |
| Idle scene | The ghost drafts a plan with ruler and pencil. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `grid`: Drafting grid behind the chat. Still, no animation. | always on |
| `scene`: The ghost drafts a plan with ruler and pencil. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `blueprint`.
- **From a zip:** Settings → Display → Install theme → upload `blueprint.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
