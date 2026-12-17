# 🌐 Early Web

Construction yellow and link blue on a dark page-background navy, with window-gray chrome. Light mode is a window-gray page with blue links.

![Early Web: dark and light colors, chat, art and idle scene](../../../docs/cards/early-web.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | WEB CREW |
| Text font | Atkinson Hyperlegible (400, 700; one file per weight) |
| Code font | IBM Plex Mono (400, 700; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Atkinson Hyperlegible + IBM Plex Mono | `styles/fonts/` |
| Bot name | WEB CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Two faint traffic cones stand at the bottom right like a page still under construction, a small amber work lamp above them blinking slowly; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a dark tiled page background fills in; a window-gray browser opens on a home page with blue links and a “connecting” box; a hit counter, a spinning-globe picture and a striped construction banner pop in; cones and a barricade line the bottom; the ghost floats in wearing a hard hat beside a pile of gray blocks. Moving: the dial-up bars fill one by one, the hit counter ticks up, the barricade lamp blinks. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Two faint traffic cones stand at the bottom right like a page still under construction, a small amber work lamp above them blinking slowly; the middle stays empty. | always on |
| `scene`: a dark tiled page background fills in; a window-gray browser opens on a home page with blue links and a “connecting” box; a hit counter, a spinning-globe picture and a striped construction banner pop in; cones and a barricade line the bottom; the ghost floats in wearing a hard hat beside a pile of gray blocks. Moving: the dial-up bars fill one by one, the hit counter ticks up, the barricade lamp blinks. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `early-web`.
- **From a zip:** Settings → Display → Install theme → upload `early-web.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
