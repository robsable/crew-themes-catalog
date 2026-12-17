# 🐋 Humpback Whales

Glacier blue on deep Southern Ocean slate. Light mode is pale ice fog with deep fjord blue.

![Humpback Whales: dark and light colors, chat, art and idle scene](../../../docs/cards/humpback-whales.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | HUMPBACK CREW |
| Text font | Mulish (400, 500, 600, 700; variable font, one file) |
| Code font | IBM Plex Mono (400, 700; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Mulish + IBM Plex Mono | `styles/fonts/` |
| Bot name | HUMPBACK CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Two faint humpback backs surface on a soft sea line in the bottom-right corner, and now and then one of them blows; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a cold, pale-sun day in Antarctic waters off the snowy peninsula; tabular icebergs drift with three penguins on a floe; a ring of bubbles appears on the slate sea and three humpbacks lunge up through the net with jaws open, krill scattering; a line of humpbacks arrives along the horizon, blowing one by one; a humpback breaches on the right; the ghost watches from a little inflatable boat in a striped scarf. Moving: 5 distant blows (one at a time), the bubble ring (16 small bubbles twinkle), 3 lunging whales (rise once, then sink), 1 breach, the boat's bob, 3 water glints, 2 petrels. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Two faint humpback backs surface on a soft sea line in the bottom-right corner, and now and then one of them blows; the middle stays empty. | always on |
| `scene`: a cold, pale-sun day in Antarctic waters off the snowy peninsula; tabular icebergs drift with three penguins on a floe; a ring of bubbles appears on the slate sea and three humpbacks lunge up through the net with jaws open, krill scattering; a line of humpbacks arrives along the horizon, blowing one by one; a humpback breaches on the right; the ghost watches from a little inflatable boat in a striped scarf. Moving: 5 distant blows (one at a time), the bubble ring (16 small bubbles twinkle), 3 lunging whales (rise once, then sink), 1 breach, the boat's bob, 3 water glints, 2 petrels. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `humpback-whales`.
- **From a zip:** Settings → Display → Install theme → upload `humpback-whales.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
