# 🌳 Madagascar

Sunset orange over red earth and the Avenue of the Baobabs. Light mode is warm dust white with deep laterite red.

![Madagascar: dark and light colors, chat, art and idle scene](../../../docs/cards/madagascar.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | MADAGASCAR CREW |
| Text font | Lexend (400, 500, 600, 700; variable font, one file) |
| Code font | Martian Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Lexend + Martian Mono | `styles/fonts/` |
| Bot name | MADAGASCAR CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Two faint baobabs stand in the bottom-right corner above a soft sunset-orange line, and two small birds drift slowly past; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | sunset on the Avenue of the Baobabs; a red-earth road runs straight to the setting sun between two rows of giant baobabs, tall bare trunks with flat crowns, rimmed in orange light and shrinking toward the horizon; small pools beside the road hold the sky; a ring-tailed lemur sits at the foot of the nearest tree; the ghost walks down the road toward us and raises a camera to the sunset as the first stars come out one by one. Moving: the ghost (1, steps down the road), the lemur (1, tail sway), the camera (1, small flash), 2 birds, 3 small glints on the pools, 3 stars appearing. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Two faint baobabs stand in the bottom-right corner above a soft sunset-orange line, and two small birds drift slowly past; the middle stays empty. | always on |
| `scene`: sunset on the Avenue of the Baobabs; a red-earth road runs straight to the setting sun between two rows of giant baobabs, tall bare trunks with flat crowns, rimmed in orange light and shrinking toward the horizon; small pools beside the road hold the sky; a ring-tailed lemur sits at the foot of the nearest tree; the ghost walks down the road toward us and raises a camera to the sunset as the first stars come out one by one. Moving: the ghost (1, steps down the road), the lemur (1, tail sway), the camera (1, small flash), 2 birds, 3 small glints on the pools, 3 stars appearing. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `madagascar`.
- **From a zip:** Settings → Display → Install theme → upload `madagascar.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
