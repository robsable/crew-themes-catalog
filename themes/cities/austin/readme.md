# 🦇 Austin

Bluebonnet blue at dusk over the river. Light mode is a hot Texas noon.

![Austin: dark and light colors, chat, art and idle scene](../../../docs/cards/austin.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | AUSTIN CREW |
| Text font | Outfit (400, 500, 600, 700; variable font, one file) |
| Code font | JetBrains Mono (400, 600; variable font, one file) |
| Code colors | houston (dark), one-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Outfit + JetBrains Mono | `styles/fonts/` |
| Bot name | AUSTIN CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A few bats flit lazily through a faint dusk glow in the upper-right corner below the top bar; bluebonnets sway on a little riverbank in the bottom-left corner, and in the bottom-right the cowboy-hat ghost bobs beside a leaning guitar and a few more bluebonnets. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | Dusk over a river bridge: bats stream out in a long ribbon, bluebonnets bloom along the bank, a guitar leans on a food truck as string lights come on. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A few bats flit lazily through a faint dusk glow in the upper-right corner below the top bar; bluebonnets sway on a little riverbank in the bottom-left corner, and in the bottom-right the cowboy-hat ghost bobs beside a leaning guitar and a few more bluebonnets. | always on |
| `scene`: Dusk over a river bridge: bats stream out in a long ribbon, bluebonnets bloom along the bank, a guitar leans on a food truck as string lights come on. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `austin`.
- **From a zip:** Settings → Display → Install theme → upload `austin.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
