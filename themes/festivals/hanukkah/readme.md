# 🕎 Hanukkah

Sapphire blue and silver with warm candlelight. Light mode is a snowy-window white.

![Hanukkah: dark and light colors, chat, art and idle scene](../../../docs/cards/hanukkah.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | LIGHTS CREW |
| Text font | DM Sans (400, 500, 600, 700; variable font, one file) |
| Code font | Fira Mono (400, 500; one file per weight) |
| Code colors | night-owl (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | DM Sans + Fira Mono | `styles/fonts/` |
| Bot name | LIGHTS CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A small silver hanukkiah sits on a snowy sill in the bottom-right corner with all nine candles softly flickering in warm pools of glow, the ghost floating beside it holding a sapphire-and-silver dreidel; slow silver sparkles twinkle in the upper corners and drift up along the bottom edge, and in light mode a soft frost gathers along the bottom instead of the night-blue haze. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | A menorah (hanukkiah) by a window: candles light one by one, a dreidel spins on the table, chocolate gelt coins glint, a plate of latkes and sufganiyot. No writing. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A small silver hanukkiah sits on a snowy sill in the bottom-right corner with all nine candles softly flickering in warm pools of glow, the ghost floating beside it holding a sapphire-and-silver dreidel; slow silver sparkles twinkle in the upper corners and drift up along the bottom edge, and in light mode a soft frost gathers along the bottom instead of the night-blue haze. | always on |
| `scene`: A menorah (hanukkiah) by a window: candles light one by one, a dreidel spins on the table, chocolate gelt coins glint, a plate of latkes and sufganiyot. No writing. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `hanukkah`.
- **From a zip:** Settings → Display → Install theme → upload `hanukkah.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
