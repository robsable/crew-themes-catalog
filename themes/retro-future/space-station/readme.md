# 🛰️ Space Station

Polished chrome and starlight on deep orbit navy, a blue planet glowing below. Light mode is a bright chrome-white module with deep cobalt.

![Space Station: dark and light colors, chat, art and idle scene](../../../docs/cards/space-station.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | STATION CREW |
| Text font | Exo 2 (400, 500, 600, 700; variable font, one file) |
| Code font | Share Tech Mono (400, 400; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Exo 2 + Share Tech Mono | `styles/fonts/` |
| Bot name | STATION CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint chrome wheel station rests half off the bottom-right corner with four small stars around it; now and then its hub beacon blinks and one star twinkles; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | deep orbit over a blue planet with green land and white cloud streaks, a static atmosphere glow along its curve; the chrome wheel station hangs above with its spokes, hub, solar wings and docking port; the windows around the rim light one at a time (static steps), which reads as the wheel turning; a little bubble-top ferry glides in to dock; the ghost floats on a tether with a spanner, fixing the rim. Moving: the ghost (1, slow drift on its tether), the hub beacon (1 blink), 1 star twinkle; the ferry glides in to dock once. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint chrome wheel station rests half off the bottom-right corner with four small stars around it; now and then its hub beacon blinks and one star twinkles; the middle stays empty. | always on |
| `scene`: deep orbit over a blue planet with green land and white cloud streaks, a static atmosphere glow along its curve; the chrome wheel station hangs above with its spokes, hub, solar wings and docking port; the windows around the rim light one at a time (static steps), which reads as the wheel turning; a little bubble-top ferry glides in to dock; the ghost floats on a tether with a spanner, fixing the rim. Moving: the ghost (1, slow drift on its tether), the hub beacon (1 blink), 1 star twinkle; the ferry glides in to dock once. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `space-station`.
- **From a zip:** Settings → Display → Install theme → upload `space-station.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
