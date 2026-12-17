# ♈ Aries

Scarlet on charcoal, the first light on a rocky cliff. Light mode is a pale dawn blush.

![Aries: dark and light colors, chat, art and idle scene](../../../docs/cards/aries.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | ARIES CREW |
| Text font | Outfit (400, 500, 600, 700; variable font, one file) |
| Code font | JetBrains Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Outfit + JetBrains Mono | `styles/fonts/` |
| Bot name | ARIES CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint Aries constellation (four stars, three lines) hangs low on the right above a small charcoal cliff whose ledges catch a scarlet rim; one tiny star twinkles now and then; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | the Aries constellation draws its four stars and three lines once in the dark top of the sky, then holds still; a charcoal cliff rises in steps on the right, its ledges catching the scarlet dawn; the sun lifts over violet ridges; red poppies open along the path; a woolly ram with curly horns climbs from ledge to ledge; the ghost floats in wearing its own curly horns. Moving: the ram takes a step up, three birds glide, the sun glow brightens. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint Aries constellation (four stars, three lines) hangs low on the right above a small charcoal cliff whose ledges catch a scarlet rim; one tiny star twinkles now and then; the middle stays empty. | always on |
| `scene`: the Aries constellation draws its four stars and three lines once in the dark top of the sky, then holds still; a charcoal cliff rises in steps on the right, its ledges catching the scarlet dawn; the sun lifts over violet ridges; red poppies open along the path; a woolly ram with curly horns climbs from ledge to ledge; the ghost floats in wearing its own curly horns. Moving: the ram takes a step up, three birds glide, the sun glow brightens. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `aries`.
- **From a zip:** Settings → Display → Install theme → upload `aries.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
