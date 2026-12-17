# 🔥 Raku

Kiln-fire copper and white crackle glaze on smoke black. Light mode is pale ash with a burnt copper accent.

![Raku: dark and light colors, chat, art and idle scene](../../../docs/cards/raku.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | RAKU CREW |
| Text font | Work Sans (400, 500, 600, 700; variable font, one file) |
| Code font | Victor Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Work Sans + Victor Mono | `styles/fonts/` |
| Bot name | RAKU CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | In the bottom-right corner a faint white-crackle network rests along the edge and three thin smoke wisps rise slowly from it and fade. The middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a firing yard at dusk behind a wooden fence; the steel drum kiln opens with its lid swung up on the arm and the firebox glows orange; the ghost lifts a red-hot pot out with long tongs and sets it down; sawdust in the reduction bin starts to smoke; finished pots appear one at a time on the bench and on the ground, white crackle and copper flash. Moving: 3 smoke wisps (slow rise), 2 embers (tiny flicker), 5 pots appearing one at a time (opacity); kiln glow is static. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: In the bottom-right corner a faint white-crackle network rests along the edge and three thin smoke wisps rise slowly from it and fade. The middle stays empty. | always on |
| `scene`: a firing yard at dusk behind a wooden fence; the steel drum kiln opens with its lid swung up on the arm and the firebox glows orange; the ghost lifts a red-hot pot out with long tongs and sets it down; sawdust in the reduction bin starts to smoke; finished pots appear one at a time on the bench and on the ground, white crackle and copper flash. Moving: 3 smoke wisps (slow rise), 2 embers (tiny flicker), 5 pots appearing one at a time (opacity); kiln glow is static. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `raku`.
- **From a zip:** Settings → Display → Install theme → upload `raku.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
