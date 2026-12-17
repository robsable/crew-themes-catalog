# 🫔 Arepa Stand

Tropical coral and avocado on deep sea blue. Light mode is a bright plaza morning.

![Arepa Stand: dark and light colors, chat, art and idle scene](../../../docs/cards/arepa-stand.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | AREPA CREW |
| Text font | Nunito (400, 500, 600, 700; variable font, one file) |
| Code font | Space Mono (400, 700; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Nunito + Space Mono | `styles/fonts/` |
| Bot name | AREPA CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A dusk plaza at the edges: a faint palm leans in from the bottom-right corner beside a small coral griddle with three corn arepas, a short string of warm lights sags across the top-right with two bulbs glowing softly now and then, and a low tiled plaza line runs along the bottom; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | at dusk on a palm-lined plaza a coral stand opens under its avocado-striped awning; round corn arepas fill the griddle one by one, bowls of avocado, cheese and black beans line the counter and a hand of plantains hangs from the awning; the ghost at the window hands a split, stuffed arepa to each passerby while string lights warm up and a parrot hops along the roof. Moving: griddle steam, palm sway, a parrot hop. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A dusk plaza at the edges: a faint palm leans in from the bottom-right corner beside a small coral griddle with three corn arepas, a short string of warm lights sags across the top-right with two bulbs glowing softly now and then, and a low tiled plaza line runs along the bottom; the middle stays empty. | always on |
| `scene`: at dusk on a palm-lined plaza a coral stand opens under its avocado-striped awning; round corn arepas fill the griddle one by one, bowls of avocado, cheese and black beans line the counter and a hand of plantains hangs from the awning; the ghost at the window hands a split, stuffed arepa to each passerby while string lights warm up and a parrot hops along the roof. Moving: griddle steam, palm sway, a parrot hop. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `arepa-stand`.
- **From a zip:** Settings → Display → Install theme → upload `arepa-stand.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
