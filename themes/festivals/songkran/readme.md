# 💦 Songkran

Splash cyan and polished silver on a deep monsoon blue, cool water on the hottest day. Light mode is a sunlit street with clear water blue.

![Songkran: dark and light colors, chat, art and idle scene](../../../docs/cards/songkran.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | SONGKRAN CREW |
| Text font | Fredoka (400, 500, 600, 700; variable font, one file) |
| Code font | Red Hat Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Fredoka + Red Hat Mono | `styles/fonts/` |
| Bot name | SONGKRAN CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint jasmine garland with its marigold and rose knot hangs in the bottom-right corner beside a few water drops; now and then one drop falls; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | An old-town street at midday, a row of teak shophouses with no signs; jasmine garlands with marigold and rose knots appear one by one along an overhead wire, clay jars fill with water and floating flowers, silver bowls line up on a teak table, and puddles spread on the road. The ghost trades splashes with a friend just off-screen. Moving: the ghost (float in, slow bob), the splash trade (the friend's water arc, then the ghost's reply, fading in and out), 2 puddle ripples. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint jasmine garland with its marigold and rose knot hangs in the bottom-right corner beside a few water drops; now and then one drop falls; the middle stays empty. | always on |
| `scene`: An old-town street at midday, a row of teak shophouses with no signs; jasmine garlands with marigold and rose knots appear one by one along an overhead wire, clay jars fill with water and floating flowers, silver bowls line up on a teak table, and puddles spread on the road. The ghost trades splashes with a friend just off-screen. Moving: the ghost (float in, slow bob), the splash trade (the friend's water arc, then the ghost's reply, fading in and out), 2 puddle ripples. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `songkran`.
- **From a zip:** Settings → Display → Install theme → upload `songkran.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
