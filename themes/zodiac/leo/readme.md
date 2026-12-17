# ♌ Leo

Gold and burnt orange on deep ember brown, sunrise on the grassland. Light mode is warm morning cream.

![Leo: dark and light colors, chat, art and idle scene](../../../docs/cards/leo.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | LEO CREW |
| Text font | Fredoka (400, 500, 600, 700; variable font, one file) |
| Code font | Fira Mono (400, 500; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Fredoka + Fira Mono | `styles/fonts/` |
| Bot name | LEO CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | The Leo constellation rests faint in the bottom-right corner above a flat-topped acacia tree, and its bright heart star twinkles now and then; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | the Leo constellation draws its sickle and body once in the last of the night at the top of the sky, then holds still; the sun rises gold over a grassland with two flat-topped trees; a lion lying in the warm grass lifts its head and gives a big, sleepy yawn; the ghost floats in wearing its own fluffy lion mane. Moving: the sun climbs once, the lion's tail flicks, two birds glide. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: The Leo constellation rests faint in the bottom-right corner above a flat-topped acacia tree, and its bright heart star twinkles now and then; the middle stays empty. | always on |
| `scene`: the Leo constellation draws its sickle and body once in the last of the night at the top of the sky, then holds still; the sun rises gold over a grassland with two flat-topped trees; a lion lying in the warm grass lifts its head and gives a big, sleepy yawn; the ghost floats in wearing its own fluffy lion mane. Moving: the sun climbs once, the lion's tail flicks, two birds glide. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `leo`.
- **From a zip:** Settings → Display → Install theme → upload `leo.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
