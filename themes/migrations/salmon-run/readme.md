# 🐟 Salmon Run

Sockeye red on deep spruce teal. Light mode is cool river-stone white with a deep salmon red.

![Salmon Run: dark and light colors, chat, art and idle scene](../../../docs/cards/salmon-run.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | SALMON RUN CREW |
| Text font | Work Sans (400, 500, 600, 700; variable font, one file) |
| Code font | Fira Code (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Work Sans + Fira Code | `styles/fonts/` |
| Bot name | SALMON RUN CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Faint red sockeye swim upstream under a soft river line in the bottom-right corner, one of them slowly moving ahead and fading away; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | an autumn afternoon on an Alaska river; snow dusts the far peaks and gold birches light up the spruce one by one; a long line of red sockeye backs fills in under the water, all heading upstream to a wide low falls (static mist glow); salmon leap the ledge one at a time and a brown bear waits at the lip with its jaws open; the ghost films from the viewing deck with a long-lens camera. Moving: 3 leaping salmon (one at a time), the bear's head (1, a slow lunge), 9 salmon in the run (drifting forward, a few at a time), 4 gold leaves, 3 water glints, 2 gulls. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Faint red sockeye swim upstream under a soft river line in the bottom-right corner, one of them slowly moving ahead and fading away; the middle stays empty. | always on |
| `scene`: an autumn afternoon on an Alaska river; snow dusts the far peaks and gold birches light up the spruce one by one; a long line of red sockeye backs fills in under the water, all heading upstream to a wide low falls (static mist glow); salmon leap the ledge one at a time and a brown bear waits at the lip with its jaws open; the ghost films from the viewing deck with a long-lens camera. Moving: 3 leaping salmon (one at a time), the bear's head (1, a slow lunge), 9 salmon in the run (drifting forward, a few at a time), 4 gold leaves, 3 water glints, 2 gulls. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `salmon-run`.
- **From a zip:** Settings → Display → Install theme → upload `salmon-run.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
