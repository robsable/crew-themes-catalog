# 🐈 Cat Nap

Late-afternoon peach and soft sage, a sunbeam across the desk. Light mode is warm cream with deep sage.

![Cat Nap: dark and light colors, chat, art and idle scene](../../../docs/cards/cat-nap.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | CAT NAP CREW |
| Text font | Nunito (400, 500, 600, 700; variable font, one file) |
| Code font | Fira Mono (400, 500; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Nunito + Fira Mono | `styles/fonts/` |
| Bot name | CAT NAP CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | Three faint dust motes rest in a soft patch of sunlight in the bottom-right corner and a fourth drifts slowly down through it now and then; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a peach-walled room in late afternoon; a low sun fills the sage-curtained window and a soft sunbeam slants across the desk, throwing a window-shaped patch of light on the far wall; a ginger tabby curls up asleep on the keyboard beside the laptop; three plain sticky notes go up, then a mug and a small plant leaf; as the light turns golden the desk lamp warms; the ghost dangles a feather toy over the sleeping cat. Moving: the cat's slow breathing (1), the feather toy (1, gentle sway), 1 dust mote drifting in the sunbeam. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: Three faint dust motes rest in a soft patch of sunlight in the bottom-right corner and a fourth drifts slowly down through it now and then; the middle stays empty. | always on |
| `scene`: a peach-walled room in late afternoon; a low sun fills the sage-curtained window and a soft sunbeam slants across the desk, throwing a window-shaped patch of light on the far wall; a ginger tabby curls up asleep on the keyboard beside the laptop; three plain sticky notes go up, then a mug and a small plant leaf; as the light turns golden the desk lamp warms; the ghost dangles a feather toy over the sleeping cat. Moving: the cat's slow breathing (1), the feather toy (1, gentle sway), 1 dust mote drifting in the sunbeam. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `cat-nap`.
- **From a zip:** Settings → Display → Install theme → upload `cat-nap.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
