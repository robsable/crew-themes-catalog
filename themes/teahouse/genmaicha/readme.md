# 🍵 Genmaicha

Toasted rice cream and pale sencha green on a smoky farmhouse dusk. Light mode is rice paper with roasted brown.

![Genmaicha: dark and light colors, chat, art and idle scene](../../../docs/cards/genmaicha.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | GENMAICHA CREW |
| Text font | Nunito (400, 500, 600, 700; variable font, one file) |
| Code font | Martian Mono (400, 600; variable font, one file) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Nunito + Martian Mono | `styles/fonts/` |
| Bot name | GENMAICHA CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A little scatter of toasted and popped rice lies in the bottom-right corner with a faint curl of steam above it; a second curl slowly fades in and out. The middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | a farmhouse veranda (engawa) at harvest dusk; beyond the deck, a cut rice field with sheaves drying on bamboo racks under low hills and a setting sun; a paper lantern hangs from the eaves; rice toasts in a clay pan over a charcoal brazier; the ghost pours pale green tea from a clay kyusu into two yunomi on a wooden tray beside a bowl of toasted and popped rice; a ginger cat naps on a cushion. Moving: 2 puffs of toasting smoke over the brazier rise and fade, the cat's tail flicks now and then, the ghost's slow bob as it pours; once: the tea stream and the cups filling, the crows drifting across. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A little scatter of toasted and popped rice lies in the bottom-right corner with a faint curl of steam above it; a second curl slowly fades in and out. The middle stays empty. | always on |
| `scene`: a farmhouse veranda (engawa) at harvest dusk; beyond the deck, a cut rice field with sheaves drying on bamboo racks under low hills and a setting sun; a paper lantern hangs from the eaves; rice toasts in a clay pan over a charcoal brazier; the ghost pours pale green tea from a clay kyusu into two yunomi on a wooden tray beside a bowl of toasted and popped rice; a ginger cat naps on a cushion. Moving: 2 puffs of toasting smoke over the brazier rise and fade, the cat's tail flicks now and then, the ghost's slow bob as it pours; once: the tea stream and the cups filling, the crows drifting across. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `genmaicha`.
- **From a zip:** Settings → Display → Install theme → upload `genmaicha.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
