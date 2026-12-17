# 🌄 Maui

Hawaiʻi at first light: sunrise over a sea of clouds from the rim of Haleakalā, rust cinder cones and violet sky. Light mode is dawn-cloud cream with deep rust.

![Maui: dark and light colors, chat, art and idle scene](../../../docs/cards/maui.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | MAUI CREW |
| Text font | Outfit (400, 500, 600, 700; variable font, one file) |
| Code font | Red Hat Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Outfit + Red Hat Mono | `styles/fonts/` |
| Bot name | MAUI CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint rust cinder cone rests on a band of cloud in the bottom-right corner, a small gold sun sits just above it and one star softly twinkles higher up; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | before dawn on the summit rim of Haleakalā; a sea of clouds lies below with Mauna Kea's long shoulder on the far horizon; the far crater walls catch the light and clouds spill through the gap onto the floor; rust and ochre cinder cones fill in one by one with the trail winding between them; the sun lifts above the cloud sea with a static gold glow; silverswords appear on the rim and two of them put up flower stalks; a nēnē walks along the rocks; the ghost climbs onto the rim and sets up a telescope. Moving: the ghost (1, three steps then a peek through the telescope), the nēnē (1, a few steps), the sun disc (1, small, rises slowly), 4 stars fading out one by one, 2 small cloud wisps drifting. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint rust cinder cone rests on a band of cloud in the bottom-right corner, a small gold sun sits just above it and one star softly twinkles higher up; the middle stays empty. | always on |
| `scene`: before dawn on the summit rim of Haleakalā; a sea of clouds lies below with Mauna Kea's long shoulder on the far horizon; the far crater walls catch the light and clouds spill through the gap onto the floor; rust and ochre cinder cones fill in one by one with the trail winding between them; the sun lifts above the cloud sea with a static gold glow; silverswords appear on the rim and two of them put up flower stalks; a nēnē walks along the rocks; the ghost climbs onto the rim and sets up a telescope. Moving: the ghost (1, three steps then a peek through the telescope), the nēnē (1, a few steps), the sun disc (1, small, rises slowly), 4 stars fading out one by one, 2 small cloud wisps drifting. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `maui`.
- **From a zip:** Settings → Display → Install theme → upload `maui.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
