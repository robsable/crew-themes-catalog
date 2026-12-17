# 🫘 Buna

Fresh-cut grass green on black clay, with ember orange. Light mode is pale meadow paper with deep leaf green.

![Buna: dark and light colors, chat, art and idle scene](../../../docs/cards/buna.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | BUNA CREW |
| Text font | Merriweather Sans (400, 500, 600, 700; variable font, one file) |
| Code font | Fira Mono (400, 500; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Merriweather Sans + Fira Mono | `styles/fonts/` |
| Bot name | BUNA CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A buna ceremony at the edges: a faint woven straw band runs along the bottom, a few blades of fresh grass rest in the bottom-right corner, and one coal ember glows softly now and then; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | an Ethiopian buna ceremony at home. Fresh grass is strewn on the floor and woven basket lids hang on the wall; a black clay jebena sits on a small brazier of glowing coals, the roasting pan of dark beans rests beside it, and incense smoulders in a clay burner. Six small cups wait on a low wooden tray with a bowl of popcorn, and they fill one by one; a weaver bird hops in across the grass; the ghost floats in holding a jebena. Moving: 6 cups fill once, 3 steam puffs fade in once each, 1 incense wisp drifts, 3 coal embers flicker, 1 bird hops in. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A buna ceremony at the edges: a faint woven straw band runs along the bottom, a few blades of fresh grass rest in the bottom-right corner, and one coal ember glows softly now and then; the middle stays empty. | always on |
| `scene`: an Ethiopian buna ceremony at home. Fresh grass is strewn on the floor and woven basket lids hang on the wall; a black clay jebena sits on a small brazier of glowing coals, the roasting pan of dark beans rests beside it, and incense smoulders in a clay burner. Six small cups wait on a low wooden tray with a bowl of popcorn, and they fill one by one; a weaver bird hops in across the grass; the ghost floats in holding a jebena. Moving: 6 cups fill once, 3 steam puffs fade in once each, 1 incense wisp drifts, 3 coal embers flicker, 1 bird hops in. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `buna`.
- **From a zip:** Settings → Display → Install theme → upload `buna.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
