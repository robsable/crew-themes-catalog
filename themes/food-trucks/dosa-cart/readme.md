# 🫓 Dosa Cart

Turmeric gold on curry brown-red. Light mode is warm rice cream.

![Dosa Cart: dark and light colors, chat, art and idle scene](../../../docs/cards/dosa-cart.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | DOSA CREW |
| Text font | Rubik (400, 500, 600, 700; variable font, one file) |
| Code font | DM Mono (400, 500; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Rubik + DM Mono | `styles/fonts/` |
| Bot name | DOSA CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A warm curry-brown night with a faint marigold string swagged across the top-right corner, two short strands that sway very slowly, a faint street-roof line along the bottom and a little steel bowl of sambar in the bottom-right corner with one wisp of steam; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | the street lamps warm up behind a painted dosa cart; the striped canopy unrolls and a marigold string drops along its edge; batter is spread on the big flat tava and turns golden, then the long dosa rolls itself up toward the spatula; small steel bowls of coconut chutney, tomato chutney, mint chutney and sambar fill one by one; the ghost leans out of the serving window with a rolled dosa on a leaf plate. Moving: 2 steam plumes rising, 1 dosa roll, marigold strings sway gently. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A warm curry-brown night with a faint marigold string swagged across the top-right corner, two short strands that sway very slowly, a faint street-roof line along the bottom and a little steel bowl of sambar in the bottom-right corner with one wisp of steam; the middle stays empty. | always on |
| `scene`: the street lamps warm up behind a painted dosa cart; the striped canopy unrolls and a marigold string drops along its edge; batter is spread on the big flat tava and turns golden, then the long dosa rolls itself up toward the spatula; small steel bowls of coconut chutney, tomato chutney, mint chutney and sambar fill one by one; the ghost leans out of the serving window with a rolled dosa on a leaf plate. Moving: 2 steam plumes rising, 1 dosa roll, marigold strings sway gently. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `dosa-cart`.
- **From a zip:** Settings → Display → Install theme → upload `dosa-cart.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
