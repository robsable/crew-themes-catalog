# 🚀 Moon Rocket

Pale moon yellow on a retro launch night. Light mode is a sunny launch pad.

![Moon Rocket: dark and light colors, chat, art and idle scene](../../../docs/cards/moon-rocket.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | ROCKET CREW |
| Text font | Exo 2 (400, 500, 600, 700; variable font, one file) |
| Code font | Space Mono (400, 700; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Exo 2 + Space Mono | `styles/fonts/` |
| Bot name | ROCKET CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | In the upper-right corner a ringed planet bobs slowly among twinkling stars while a shooting star now and then streaks past; in the bottom-left a finned rocket waits on its launch pad beside a lattice tower with a blinking beacon, pad lights switch on one by one and small smoke puffs breathe; in the bottom-right the curve of the moon holds a landed rocket and a glass dome garden with a blinking antenna, where the small ghost in its bubble helmet bobs gently. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | A finned retro rocket waits on a pad; lights blink on in a row, it lifts off in a puff of smoke, lands softly on the moon and a small garden grows in a dome. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: In the upper-right corner a ringed planet bobs slowly among twinkling stars while a shooting star now and then streaks past; in the bottom-left a finned rocket waits on its launch pad beside a lattice tower with a blinking beacon, pad lights switch on one by one and small smoke puffs breathe; in the bottom-right the curve of the moon holds a landed rocket and a glass dome garden with a blinking antenna, where the small ghost in its bubble helmet bobs gently. | always on |
| `scene`: A finned retro rocket waits on a pad; lights blink on in a row, it lifts off in a puff of smoke, lands softly on the moon and a small garden grows in a dome. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `moon-rocket`.
- **From a zip:** Settings → Display → Install theme → upload `moon-rocket.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
