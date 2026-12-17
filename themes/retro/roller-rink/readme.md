# 🛼 Roller Rink

Purple carpet walls and magenta trim on rink-night violet. Light mode is lilac paper with deep plum.

![Roller Rink: dark and light colors, chat, art and idle scene](../../../docs/cards/roller-rink.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | RINK CREW |
| Text font | Nunito (400, 500, 600, 700; variable font, one file) |
| Code font | Victor Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Nunito + Victor Mono | `styles/fonts/` |
| Bot name | RINK CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | The rink floor's edge: a faint magenta-trimmed rail runs along the bottom and three small disco light spots glide slowly near the bottom right; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a roller rink at night with a shiny wooden floor and a padded magenta rail in front; a skate rental counter with skates in the cubbies on the left; speakers and a neon skate sign on the right; a small disco ball lowers from the ceiling and scatters a few small light spots; the ghost glides in wearing roller skates. Moving: the ball turns, a few small spots drift, the ghost glides. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: The rink floor's edge: a faint magenta-trimmed rail runs along the bottom and three small disco light spots glide slowly near the bottom right; the middle stays empty. | always on |
| `scene`: a roller rink at night with a shiny wooden floor and a padded magenta rail in front; a skate rental counter with skates in the cubbies on the left; speakers and a neon skate sign on the right; a small disco ball lowers from the ceiling and scatters a few small light spots; the ghost glides in wearing roller skates. Moving: the ball turns, a few small spots drift, the ghost glides. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `roller-rink`.
- **From a zip:** Settings → Display → Install theme → upload `roller-rink.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
