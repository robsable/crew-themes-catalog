# 🚀 Ray Gun Rocket

Dawn pink and polished chrome over desert mesas. Light mode is a soft peach morning with deep rose.

![Ray Gun Rocket: dark and light colors, chat, art and idle scene](../../../docs/cards/ray-gun-rocket.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | LAUNCH PAD CREW |
| Text font | Josefin Sans (400, 500, 600, 700; variable font, one file) |
| Code font | Azeret Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Josefin Sans + Azeret Mono | `styles/fonts/` |
| Bot name | LAUNCH PAD CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint flat-topped mesa and a slim chrome rocket stand in the bottom-right corner; the rocket's nose light blinks now and then and a star twinkles above it; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a pink desert dawn with flat-topped mesas and saguaros; the sun's glow rises behind the far buttes (static gradient); a needle-nosed chrome rocket with swept red fins stands on its pad beside a red and cream gantry; the pad lights come on one at a time (static steps); a little bubble-top service cart drives up the road; the ghost lights the way with a toy flashlight shaped like a ray gun. Moving: the ghost (1, slow bob) with the flashlight beam (small flicker), the gantry beacon (1 blink); the cart drives in once. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint flat-topped mesa and a slim chrome rocket stand in the bottom-right corner; the rocket's nose light blinks now and then and a star twinkles above it; the middle stays empty. | always on |
| `scene`: a pink desert dawn with flat-topped mesas and saguaros; the sun's glow rises behind the far buttes (static gradient); a needle-nosed chrome rocket with swept red fins stands on its pad beside a red and cream gantry; the pad lights come on one at a time (static steps); a little bubble-top service cart drives up the road; the ghost lights the way with a toy flashlight shaped like a ray gun. Moving: the ghost (1, slow bob) with the flashlight beam (small flicker), the gantry beacon (1 blink); the cart drives in once. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `ray-gun-rocket`.
- **From a zip:** Settings → Display → Install theme → upload `ray-gun-rocket.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
