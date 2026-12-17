# 🤖 Robot Butler

Tomato red and warm cream in a living room of tomorrow. Light mode is fresh cream with deep cherry red.

![Robot Butler: dark and light colors, chat, art and idle scene](../../../docs/cards/robot-butler.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | BUTLER CREW |
| Text font | Varela Round (400; one file per weight) |
| Code font | Space Mono (400, 700; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Varela Round + Space Mono | `styles/fonts/` |
| Bot name | BUTLER CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A few faint tomato-red boomerangs from the wallpaper rest in the bottom-right corner, and a small sparkle twinkles beside them now and then; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a cream living room with boomerang wallpaper; the picture window shows a dusk sky city of saucer-topped towers whose windows light one at a time; the round wall screen glows on with a ringed planet; the sputnik lamp's bulbs light one by one (static steps); the ghost sits on the red sofa and calls on its radio wristwatch; the round butler robot glides in on its ball wheel with a tray of tea. Moving: the wristwatch radio waves (1), the robot's antenna light (1 blink), the tea steam (1); the robot glides in once. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A few faint tomato-red boomerangs from the wallpaper rest in the bottom-right corner, and a small sparkle twinkles beside them now and then; the middle stays empty. | always on |
| `scene`: a cream living room with boomerang wallpaper; the picture window shows a dusk sky city of saucer-topped towers whose windows light one at a time; the round wall screen glows on with a ringed planet; the sputnik lamp's bulbs light one by one (static steps); the ghost sits on the red sofa and calls on its radio wristwatch; the round butler robot glides in on its ball wheel with a tray of tea. Moving: the wristwatch radio waves (1), the robot's antenna light (1 blink), the tea steam (1); the robot glides in once. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `robot-butler`.
- **From a zip:** Settings → Display → Install theme → upload `robot-butler.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
