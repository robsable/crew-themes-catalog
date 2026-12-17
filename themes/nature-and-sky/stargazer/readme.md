# 🌌 Stargazer

Deep night with violet light. When you step away, the stars join into shapes.

![Stargazer: dark and light colors, chat, art and idle scene](../../../docs/cards/stargazer.png)

`🎞️ Always-on scene` `💤 Idle scene` `✨ Header strip`

| | |
|---|---|
| Level | 2 |
| Bot name | STAR CREW |
| Text font | Jost (400, 500, 600, 700; variable font, one file) |
| Code font | Space Mono (400, 700; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Jost + Space Mono | `styles/fonts/` |
| Bot name | STAR CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Slow, twinkling starfield behind the chat. | `overlays/stars.html` |
| While-working scene | — | — |
| Idle scene | After 60 seconds idle the window dims, the stars brighten, and lines slowly join them into made-up shapes. Any input clears it. Shooting stars after 90 seconds idle. Any input hides them. The night-cap ghost looks through its telescope from a little hill. | `overlays/constell.html`, `overlays/shooting.html`, `overlays/scene.html` |
| Header strip | Animated strip along the bottom of the header | `topbar/` |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `stars`: Slow, twinkling starfield behind the chat. | always on |
| `constell`: After 60 seconds idle the window dims, the stars brighten, and lines slowly join them into made-up shapes. Any input clears it. | after 60 s idle |
| `shooting`: Shooting stars after 90 seconds idle. Any input hides them. | after 90 s idle |
| `scene`: The night-cap ghost looks through its telescope from a little hill. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden. Shooting stars hide their layer between meteors.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `stargazer`.
- **From a zip:** Settings → Display → Install theme → upload `stargazer.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
