# 🔷 Azulejo

Bright azure tiles and Lisbon sun yellow on deep harbor blue. Light mode is chalk-white glaze with cobalt.

![Azulejo: dark and light colors, chat, art and idle scene](../../../docs/cards/azulejo.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | AZULEJO CREW |
| Text font | Josefin Sans (400, 500, 600, 700; variable font, one file) |
| Code font | DM Mono (400, 500; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Josefin Sans + DM Mono | `styles/fonts/` |
| Bot name | AZULEJO CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | In the bottom-right corner a few blue-and-yellow azulejo tiles sit in a stepped cluster, as if the wall's pattern runs off the edge; now and then a soft glint crosses one tile. The middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a Lisbon street in late afternoon sun; the left facade fills in with blue-and-yellow pattern tiles, a few at a time, until the last gaps under the terracotta eave close; balconies get flower pots and one window lights up; a yellow hillside tram rolls in along the rails over wave cobbles, and a pigeon pecks by the lamp post; the ghost floats in holding a fresh tile. Moving: 4 tiles fading in (one at a time), 1 tram (slow roll in, then stops), 1 pigeon (small hop), 3 sparkles (opacity). | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: In the bottom-right corner a few blue-and-yellow azulejo tiles sit in a stepped cluster, as if the wall's pattern runs off the edge; now and then a soft glint crosses one tile. The middle stays empty. | always on |
| `scene`: a Lisbon street in late afternoon sun; the left facade fills in with blue-and-yellow pattern tiles, a few at a time, until the last gaps under the terracotta eave close; balconies get flower pots and one window lights up; a yellow hillside tram rolls in along the rails over wave cobbles, and a pigeon pecks by the lamp post; the ghost floats in holding a fresh tile. Moving: 4 tiles fading in (one at a time), 1 tram (slow roll in, then stops), 1 pigeon (small hop), 3 sparkles (opacity). | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `azulejo`.
- **From a zip:** Settings → Display → Install theme → upload `azulejo.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
