# 🪺 Bird's Nest

Honey wood on charcoal steel. Light mode is pale daylight glass with warm walnut text.

![Bird's Nest: dark and light colors, chat, art and idle scene](../../../docs/cards/birds-nest.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | BIRDS NEST CREW |
| Text font | Nunito (400, 500, 600, 700; variable font, one file) |
| Code font | Victor Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Nunito + Victor Mono | `styles/fonts/` |
| Bot name | BIRDS NEST CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | The woven honey-wood bowl of the Bird's Nest rests faintly in the bottom-right corner, with one round pendant light hanging at the top right that glints now and then; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | the Bird's Nest meeting space, high in the sphere. The white steel frame and towers fill the glass; round pendant lights hang on rods; a dark steel arm and post rise, then the nest bowl weaves itself slat by honey-coloured slat, slats poking past the rim; a wooden deck with mesh railings and a teak handrail runs off to the right, a mug on the rail; leaves fill in below; the ghost floats in wearing a little woven slat cap. Moving: 1 steam wisp rises from the mug, 1 pendant light glints, 2 leaves sway. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: The woven honey-wood bowl of the Bird's Nest rests faintly in the bottom-right corner, with one round pendant light hanging at the top right that glints now and then; the middle stays empty. | always on |
| `scene`: the Bird's Nest meeting space, high in the sphere. The white steel frame and towers fill the glass; round pendant lights hang on rods; a dark steel arm and post rise, then the nest bowl weaves itself slat by honey-coloured slat, slats poking past the rim; a wooden deck with mesh railings and a teak handrail runs off to the right, a mug on the rail; leaves fill in below; the ghost floats in wearing a little woven slat cap. Moving: 1 steam wisp rises from the mug, 1 pendant light glints, 2 leaves sway. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `birds-nest`.
- **From a zip:** Settings → Display → Install theme → upload `birds-nest.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
