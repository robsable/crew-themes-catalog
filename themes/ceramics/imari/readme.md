# 🍽️ Imari

Arita porcelain: deep cobalt, iron-red and gold enamels on bright white. Dark mode is a lacquered display room lit by a paper lantern.

![Imari: dark and light colors, chat, art and idle scene](../../../docs/cards/imari.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | IMARI CREW |
| Text font | DM Sans (400, 500, 600, 700; variable font, one file) |
| Code font | Azeret Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | DM Sans + Azeret Mono | `styles/fonts/` |
| Bot name | IMARI CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint Imari chrysanthemum pair with a gold scroll and a row of cobalt waves rests in the bottom-right corner; now and then one red petal drifts slowly down past it; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a lacquered Arita display room at dusk; through the round window a climbing kiln glows up the hillside among pines; stepped cedar shelves fill with Imari chargers (alternating cobalt and iron-red rim panels, gold scrolls, chrysanthemum centres), cups and two covered jars, with one spot still empty; the ghost floats by the low painting table holding a sake flask, a half-painted charger beside the enamel pots. Moving: kiln spy-holes flicker (1), one wisp of kiln smoke rises (1), the ghost bobs. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint Imari chrysanthemum pair with a gold scroll and a row of cobalt waves rests in the bottom-right corner; now and then one red petal drifts slowly down past it; the middle stays empty. | always on |
| `scene`: a lacquered Arita display room at dusk; through the round window a climbing kiln glows up the hillside among pines; stepped cedar shelves fill with Imari chargers (alternating cobalt and iron-red rim panels, gold scrolls, chrysanthemum centres), cups and two covered jars, with one spot still empty; the ghost floats by the low painting table holding a sake flask, a half-painted charger beside the enamel pots. Moving: kiln spy-holes flicker (1), one wisp of kiln smoke rises (1), the ghost bobs. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `imari`.
- **From a zip:** Settings → Display → Install theme → upload `imari.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
