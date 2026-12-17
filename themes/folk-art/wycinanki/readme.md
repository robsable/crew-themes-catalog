# ✂️ Wycinanki

Violet, emerald, marigold and lemon cut paper layered on black, pinned to a whitewashed wall by lamplight. Light mode is white paper with violet.

![Wycinanki: dark and light colors, chat, art and idle scene](../../../docs/cards/wycinanki.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | WYCINANKI CREW |
| Text font | Lexend (400, 500, 600, 700; variable font, one file) |
| Code font | Azeret Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Lexend + Azeret Mono | `styles/fonts/` |
| Bot name | WYCINANKI CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint layered paper rosette and an emerald tree of life rest low in the bottom-right corner; now and then a small lemon sparkle twinkles beside them; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a whitewashed cottage room on a winter night, a snowy village in the window under a cut-paper valance; a cut-scallop strip runs along the beam, then cutouts are pinned up one by one: the big layered star rosette, the emerald tree of life with its birds, two layered roosters facing each other under a small rosette, a violet tree, more rosettes; coloured sheets, sheep shears and a glue pot gather on the table. Ambient: a faint rosette and tree low in the corner. Moving: 1 lamp flame (flicker, static glow), 3 window stars (twinkle), the ghost's bob, one cutout settling as it is pinned. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint layered paper rosette and an emerald tree of life rest low in the bottom-right corner; now and then a small lemon sparkle twinkles beside them; the middle stays empty. | always on |
| `scene`: a whitewashed cottage room on a winter night, a snowy village in the window under a cut-paper valance; a cut-scallop strip runs along the beam, then cutouts are pinned up one by one: the big layered star rosette, the emerald tree of life with its birds, two layered roosters facing each other under a small rosette, a violet tree, more rosettes; coloured sheets, sheep shears and a glue pot gather on the table. Ambient: a faint rosette and tree low in the corner. Moving: 1 lamp flame (flicker, static glow), 3 window stars (twinkle), the ghost's bob, one cutout settling as it is pinned. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `wycinanki`.
- **From a zip:** Settings → Display → Install theme → upload `wycinanki.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
