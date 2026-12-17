# 🍲 Pho Cart

Basil green on a deep plum-brown dawn. Light mode is fresh rice-noodle white.

![Pho Cart: dark and light colors, chat, art and idle scene](../../../docs/cards/pho-cart.png)

`🎞️ Always-on scene` `💤 Idle scene`

| | |
|---|---|
| Level | 2 |
| Bot name | PHO CREW |
| Text font | Nunito (400, 500, 600, 700; variable font, one file) |
| Code font | DM Mono (400, 500; one file per weight) |
| Code colors | tokyo-night (dark), github-light (light) |

## What's in it

| Part | This theme | Where |
|---|---|---|
| Picker picture | Dark and light chat, welcome art, fonts | `branding/preview.png` |
| Colors | Full dark and light palettes | `variables.json` |
| Fonts | Nunito + DM Mono | `styles/fonts/` |
| Bot name | PHO CREW | `theme.json` |
| Ghost art | Logo, tab icon, welcome, splash, wordmark | `branding/` |
| Thinking icons | 4 hand-drawn icons | `loader/` |
| Always-on scene | A quiet dawn street: a faint row of narrow houses with balcony plants rests along the bottom under a soft warm glow in the upper right, and a basil sprig with a lime wedge sways very slowly in the bottom-right corner; the middle stays empty. | `overlays/ambient.html` |
| While-working scene | — | — |
| Idle scene | dawn warms behind a row of narrow houses and their balcony plants; a striped green awning unrolls over a sidewalk pho cart; the charcoal stove glows and the big broth pot starts to steam; the glass display fills with noodles, limes and herbs; a low table gets a bowl of pho with basil, lime and chili, and small plastic stools pop down around it; the ghost appears behind the counter with a bowl and soup spoon. Moving: steam from the pot and bowls, basil sprigs swaying, a scooter silhouette passing on the street behind. | `overlays/scene.html` |
| Header strip | — | — |
| CSS tweaks | Light-mode shadows | `styles/overrides.css` |

## Motion

| Scene | When |
|---|---|
| `ambient`: A quiet dawn street: a faint row of narrow houses with balcony plants rests along the bottom under a soft warm glow in the upper right, and a basil sprig with a lime wedge sways very slowly in the bottom-right corner; the middle stays empty. | always on |
| `scene`: dawn warms behind a row of narrow houses and their balcony plants; a striped green awning unrolls over a sidewalk pho cart; the charcoal stove glows and the big broth pot starts to steam; the glass display fills with noodles, limes and herbs; a low table gets a bowl of pho with basil, lime and chili, and small plastic stools pop down around it; the ghost appears behind the counter with a bowl and soup spoon. Moving: steam from the pot and bowls, basil sprigs swaying, a scooter silhouette passing on the street behind. | after 60 s idle |

Kind to your computer: scenes redraw at most 30 times a second, draw at up to 2x resolution, move by the clock (same speed at any frame rate), and stop completely while the tab is hidden.

With **Reduce motion** on (system setting or Kiro Crew's), each scene shows one still frame or nothing.

## Light and dark

Both modes have their own full palette in `variables.json`; every pair is checked for at least 4.5:1 text contrast. Light mode adds soft shadows under messages and the message box (`styles/overrides.css`).

## Install

- **From the folder:** Settings → Display → Install theme → local folder → `pho-cart`.
- **From a zip:** Settings → Display → Install theme → upload `pho-cart.zip`.

Reinstalling replaces the old copy. To remove it: Settings → Display → Custom & installed themes → Delete.

## License

Colors, art, scenes and text: Apache 2.0. Fonts: SIL OFL 1.1. The ghost is the Kiro Crew mark. See `LICENSE.txt`.
