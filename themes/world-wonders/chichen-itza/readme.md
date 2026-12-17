# 🛕 Chichén Itzá

Pale limestone and deep jungle green at the equinox sunset. Light mode is limestone paper with jungle green.

![Chichén Itzá: dark and light colors, chat, art and idle scene](../../../docs/cards/chichen-itza.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | ITZA CREW |
| Text font | Space Grotesk (400, 500, 600, 700; variable font, one file) |
| Code font | Azeret Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Space Grotesk + Azeret Mono | `styles/fonts/` |
| Bot name | ITZA CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint stepped pyramid with its temple sits low at the bottom right, with a soft sunset glow behind it; one small bird glides very slowly above; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | the nine-step limestone pyramid with its temple on top rises from a grass plaza ringed by jungle; the sunset light falls from the right, so one stair rail sits in shadow; a toucan perches on a branch; the ghost cools off with a straw fan. Moving: 7 light triangles appear one by one down the shaded rail, like the equinox serpent; the toucan bobs (1), the fan waves (1), 2 birds glide. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint stepped pyramid with its temple sits low at the bottom right, with a soft sunset glow behind it; one small bird glides very slowly above; the middle stays empty. | always on |
| `scene`: the nine-step limestone pyramid with its temple on top rises from a grass plaza ringed by jungle; the sunset light falls from the right, so one stair rail sits in shadow; a toucan perches on a branch; the ghost cools off with a straw fan. Moving: 7 light triangles appear one by one down the shaded rail, like the equinox serpent; the toucan bobs (1), the fan waves (1), 2 birds glide. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `chichen-itza`.
- **From a zip:** Settings → Display → Install theme → upload `chichen-itza.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
