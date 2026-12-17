# 🌦️ Sunshower

Apricot sun breaking through slate-blue rain. Light mode is a sunny cream afternoon with a few bright drops.

![Sunshower: dark and light colors, chat, art and idle scene](../../../docs/cards/sunshower.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | SUNSHOWER CREW |
| Text font | Nunito (400, 500, 600, 700; variable font, one file) |
| Code font | Inconsolata (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Nunito + Inconsolata | `styles/fonts/` |
| Bot name | SUNSHOWER CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A sunshower in the top-right corner: a soft apricot sun peeks past one faint grey cloud while five small drops fall under the cloud only, and a faint rainbow arc rests in the bottom-right corner; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | The sun comes out behind one small grey cloud; a short band of 11 bright drops falls under the cloud only; a puddle forms and a snail slides out to it; last, a soft rainbow arc fades in and holds. Moving: 1 cloud drift, 11 drops, 1 snail; the rainbow is a single fade. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A sunshower in the top-right corner: a soft apricot sun peeks past one faint grey cloud while five small drops fall under the cloud only, and a faint rainbow arc rests in the bottom-right corner; the middle stays empty. | always on |
| `scene`: The sun comes out behind one small grey cloud; a short band of 11 bright drops falls under the cloud only; a puddle forms and a snail slides out to it; last, a soft rainbow arc fades in and holds. Moving: 1 cloud drift, 11 drops, 1 snail; the rainbow is a single fade. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `sunshower`.
- **From a zip:** Settings → Display → Install theme → upload `sunshower.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
