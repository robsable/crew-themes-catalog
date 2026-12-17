# 🎭 Carnival

Feather purple, teal and sun yellow. Light mode is a bright parade day.

![Carnival: dark and light colors, chat, art and idle scene](../../../docs/cards/carnival.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | CARNIVAL CREW |
| Text font | Outfit (400, 500, 600, 700; variable font, one file) |
| Code font | Martian Mono (400, 600; variable font, one file) |
| Code colors | synthwave-84 (dark), one-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Outfit + Martian Mono | `styles/fonts/` |
| Bot name | CARNIVAL CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Two thin parade streamers ripple along the bottom edge while a few flecks of confetti and the odd curly streamer drift slowly down the left and right edges; in the bottom-right corner the feather-headpiece ghost sits beside two dropped feathers. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | A colorful parade float rolls across, a steel drum bounces, confetti and streamers fall, feathers sway. Mix of Brazil, Caribbean and European carnival, no masks that hide faces menacingly. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Two thin parade streamers ripple along the bottom edge while a few flecks of confetti and the odd curly streamer drift slowly down the left and right edges; in the bottom-right corner the feather-headpiece ghost sits beside two dropped feathers. | always on |
| `scene`: A colorful parade float rolls across, a steel drum bounces, confetti and streamers fall, feathers sway. Mix of Brazil, Caribbean and European carnival, no masks that hide faces menacingly. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `carnival`.
- **From a zip:** Settings → Display → Install theme → upload `carnival.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
