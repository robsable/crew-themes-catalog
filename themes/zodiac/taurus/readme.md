# ♉ Taurus

Moss green and rose on deep forest earth. Light mode is a fresh spring meadow.

![Taurus: dark and light colors, chat, art and idle scene](../../../docs/cards/taurus.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | TAURUS CREW |
| Text font | Nunito (400, 500, 600, 700; variable font, one file) |
| Code font | DM Mono (400, 500; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Nunito + DM Mono | `styles/fonts/` |
| Bot name | TAURUS CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A faint Taurus constellation (the V and two long horns) hangs low on the right over three small rose and pink flowers at the bottom edge; one tiny star twinkles now and then; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | on a bright spring day the Taurus constellation draws its V and two long horns once in the blue sky, then holds still; soft hills roll in, a round oak casts its shade, and a brown bull settles under it for a nap; rose, pink, white and buttercup flowers bloom across the meadow one by one; the ghost floats in wearing a flower crown. Moving: the bull's slow breathing and its Zz, two butterflies flit. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A faint Taurus constellation (the V and two long horns) hangs low on the right over three small rose and pink flowers at the bottom edge; one tiny star twinkles now and then; the middle stays empty. | always on |
| `scene`: on a bright spring day the Taurus constellation draws its V and two long horns once in the blue sky, then holds still; soft hills roll in, a round oak casts its shade, and a brown bull settles under it for a nap; rose, pink, white and buttercup flowers bloom across the meadow one by one; the ghost floats in wearing a flower crown. Moving: the bull's slow breathing and its Zz, two butterflies flit. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `taurus`.
- **From a zip:** Settings → Display → Install theme → upload `taurus.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
