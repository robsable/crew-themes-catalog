# ⛈️ Thunderstorm

Lightning yellow on a bruised plum storm sky. Light mode is the washed-clean grey after the storm.

![Thunderstorm: dark and light colors, chat, art and idle scene](../../../docs/cards/thunderstorm.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | THUNDERSTORM CREW |
| Text font | Rubik (400, 500, 600, 700; variable font, one file) |
| Code font | JetBrains Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Rubik + JetBrains Mono | `styles/fonts/` |
| Bot name | THUNDERSTORM CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint plum storm cloud hangs in the top-right corner; one small bolt inside it flickers every few seconds and a short band of five raindrops falls just under it; a low dark hill lines the bottom of the window; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | The storm cloud rolls in from the right and grows puff by puff; one small bolt flickers inside it every few seconds; a short band of 14 drops falls only under the cloud; the porch light comes on and a cat sits up on the rail while three dots tick off the seconds to the thunder. Moving: 1 cloud, 1 bolt flash, 14 drops, 3 dots. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint plum storm cloud hangs in the top-right corner; one small bolt inside it flickers every few seconds and a short band of five raindrops falls just under it; a low dark hill lines the bottom of the window; the middle stays empty. | always on |
| `scene`: The storm cloud rolls in from the right and grows puff by puff; one small bolt flickers inside it every few seconds; a short band of 14 drops falls only under the cloud; the porch light comes on and a cat sits up on the rail while three dots tick off the seconds to the thunder. Moving: 1 cloud, 1 bolt flash, 14 drops, 3 dots. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `thunderstorm`.
- **From a zip:** Settings → Display → Install theme → upload `thunderstorm.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
