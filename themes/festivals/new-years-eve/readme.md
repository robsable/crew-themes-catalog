# 🎆 New Year's Eve

Midnight blue and champagne gold. Light mode is the bright morning after.

![New Year's Eve: dark and light colors, chat, art and idle scene](../../../docs/cards/new-years-eve.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | MIDNIGHT CREW |
| Text font | Josefin Sans (400, 500, 600, 700; variable font, one file) |
| Code font | JetBrains Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Josefin Sans + JetBrains Mono | `styles/fonts/` |
| Bot name | MIDNIGHT CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A low midnight skyline with a few lit windows runs along the bottom edge with the party-hat ghost waving a sparkling noisemaker on a rooftop at the right; now and then a small soft firework blooms in an upper corner just below the top bar while gold confetti drifts slowly down the side margins; in light mode the skyline turns pale morning blue and the fireworks and confetti go soft champagne. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | A city skyline at night, a clock counts down to midnight, then soft fireworks bloom and gold confetti falls; the ghost wears a party hat and holds a sparkling noisemaker. No drinks. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A low midnight skyline with a few lit windows runs along the bottom edge with the party-hat ghost waving a sparkling noisemaker on a rooftop at the right; now and then a small soft firework blooms in an upper corner just below the top bar while gold confetti drifts slowly down the side margins; in light mode the skyline turns pale morning blue and the fireworks and confetti go soft champagne. | always on |
| `scene`: A city skyline at night, a clock counts down to midnight, then soft fireworks bloom and gold confetti falls; the ghost wears a party hat and holds a sparkling noisemaker. No drinks. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `new-years-eve`.
- **From a zip:** Settings → Display → Install theme → upload `new-years-eve.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
