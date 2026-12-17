# 🧊 Arctic

Ice white and glacier blue.

![Arctic: dark and light colors, chat, art and idle scene](../../../docs/cards/arctic.png)

`🎞️ Always-on scene` `💤 Idle scene` `✨ Header strip`

| | |
|---|---|
| Level | 2 |
| Bot name | ARCTIC CREW |
| Text font | Lexend (400, 500, 600, 700; variable font, one file) |
| Code font | Red Hat Mono (400, 600; variable font, one file) |
| Code colors | nord (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Lexend + Red Hat Mono | `styles/fonts/` |
| Bot name | ARCTIC CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Light snowfall of six-armed flakes behind the chat. | `overlays/snow.html` |
| While-working scene | — | — |
| Idle scene | After 60 seconds idle the window dims, snow falls harder and builds into drifts that keep climbing up the screen into peaks. Each time the drifts build up, a snowplow drives across: tall snow slumps toward its blade, a round pile rolls ahead of it and spills over the top, then the snow builds back up again. Any input clears it. | `overlays/snowpile.html` |
| Header strip | Small snowflakes floating slowly through the header. Every 24 seconds a row of big snowflakes tumbles across like tumbleweeds. | `topbar/` |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `snow`: Light snowfall of six-armed flakes behind the chat. | always on |
| `snowpile`: After 60 seconds idle the window dims, snow falls harder and builds into drifts that keep climbing up the screen into peaks. Each time the drifts build up, a snowplow drives across: tall snow slumps toward its blade, a round pile rolls ahead of it and spills over the top, then the snow builds back up again. Any input clears it. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at normal resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden. The snowplow draws on its own small sharp layer.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `arctic`.
- **From a zip:** Settings → Display → Install theme → upload `arctic.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
