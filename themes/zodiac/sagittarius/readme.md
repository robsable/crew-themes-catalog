# ♐ Sagittarius

Amber trail light on deep twilight indigo. Light mode is a pale lavender morning with dark amber buttons.

![Sagittarius: dark and light colors, chat, art and idle scene](../../../docs/cards/sagittarius.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | SAGITTARIUS CREW |
| Text font | Josefin Sans (400, 500, 600, 700; variable font, one file) |
| Code font | Space Mono (400, 700; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Josefin Sans + Space Mono | `styles/fonts/` |
| Bot name | SAGITTARIUS CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Sagittarius's teapot of stars sits faintly at the lower right in amber, with a low indigo ridge in the bottom-right corner and two tiny sparkles that glow now and then; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | Sagittarius's teapot of stars lights up in the twilight and its lines draw in once, then hold still; indigo peaks with snowy tips rise against an amber horizon; a sandy trail winds up through the pines past a stone cairn to a wooden signpost; the ghost floats in wearing a star-map backpack. Moving: a shooting star streaks over the trail now and then, the signpost's little lamp glows, the ghost bobs. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Sagittarius's teapot of stars sits faintly at the lower right in amber, with a low indigo ridge in the bottom-right corner and two tiny sparkles that glow now and then; the middle stays empty. | always on |
| `scene`: Sagittarius's teapot of stars lights up in the twilight and its lines draw in once, then hold still; indigo peaks with snowy tips rise against an amber horizon; a sandy trail winds up through the pines past a stone cairn to a wooden signpost; the ghost floats in wearing a star-map backpack. Moving: a shooting star streaks over the trail now and then, the signpost's little lamp glows, the ghost bobs. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `sagittarius`.
- **From a zip:** Settings → Display → Install theme → upload `sagittarius.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
