# 🐙 Kraken Bay

Bioluminescent violet on deep sea-night. Light mode is a pale lilac dawn.

![Kraken Bay: dark and light colors, chat, art and idle scene](../../../docs/cards/kraken-bay.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | KRAKEN CREW |
| Text font | Varela Round (400; one file per weight) |
| Code font | Victor Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Varela Round + Victor Mono | `styles/fonts/` |
| Bot name | KRAKEN CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A quiet sea-night: one faint violet tentacle curls up out of the water in the bottom-right corner with a few ripple rings, a low wave line runs along the bottom, a pale moon rests in the upper right and a few plankton specks glow softly; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | the moon rises over a quiet bay and stars come out; a small rowboat drifts in with the ghost holding a lantern; a giant, friendly kraken peeks up with big happy eyes, lifts two tentacles from the water and one waves hello; violet plankton glows in the ripples. Moving: 2 tentacles (gentle sway, one waving), 4 ripple rings, plankton glow (opacity only). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A quiet sea-night: one faint violet tentacle curls up out of the water in the bottom-right corner with a few ripple rings, a low wave line runs along the bottom, a pale moon rests in the upper right and a few plankton specks glow softly; the middle stays empty. | always on |
| `scene`: the moon rises over a quiet bay and stars come out; a small rowboat drifts in with the ghost holding a lantern; a giant, friendly kraken peeks up with big happy eyes, lifts two tentacles from the water and one waves hello; violet plankton glows in the ripples. Moving: 2 tentacles (gentle sway, one waving), 4 ripple rings, plankton glow (opacity only). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `kraken-bay`.
- **From a zip:** Settings → Display → Install theme → upload `kraken-bay.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
