# 🎞️ Film Noir

Black, white and silver. Light mode is old newsprint. A neon sign flickers on in the rain when you step away.

![Film Noir: dark and light colors, chat, art and idle scene](../../../docs/cards/film-noir.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | NOIR CREW |
| Text font | Space Grotesk (400, 500, 600, 700; variable font, one file) |
| Code font | Courier Prime (400, 700; one file per weight) |
| Code colors | min-dark (dark), min-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Space Grotesk + Courier Prime | `styles/fonts/` |
| Bot name | NOIR CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Very faint venetian-blind slats slant across the upper-right corner while slow rain streaks slide down the left and right edges; a low grayscale skyline runs along the bottom with a dim streetlamp in the bottom-left corner and the fedora ghost waiting in its glow, an occasional drip trickling down the pane. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | Rain streaks down a window, blind shadows slant across, a neon HOTEL sign flickers on, the ghost in a fedora under a streetlamp. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Very faint venetian-blind slats slant across the upper-right corner while slow rain streaks slide down the left and right edges; a low grayscale skyline runs along the bottom with a dim streetlamp in the bottom-left corner and the fedora ghost waiting in its glow, an occasional drip trickling down the pane. | always on |
| `scene`: Rain streaks down a window, blind shadows slant across, a neon HOTEL sign flickers on, the ghost in a fedora under a streetlamp. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `film-noir`.
- **From a zip:** Settings → Display → Install theme → upload `film-noir.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
