# graholskis.com design system: "Process landscape"

*Draft 1, 2 December 2026. Implemented in `src/styles/theme.css` (tokens and components) and
`src/components/art/` (illustrations). Replaces the black-and-white review mode.*

## 1. Audit

**References, measured in the browser (2 Dec 2026)**

| | Section AI (primary) | Acquisition.com (secondary) |
|---|---|---|
| Page background | warm off-white `#FAF9F6` (about 60% of the page), white cards, soft grey `#F3F2F1` | white and `#FAFAFA`, light grey bands `#EFEFEE` |
| Text | near-black `#0A070D`, warm grey `#484640`, `#7A7770` | black, `#131628` |
| Accents | electric blue `#3D4CF0` for selected states; marigold `#F3B30E` once, in the closing call to action; coral `#FF6666`, forest `#477F45`, deep teal `#114164`, lilac `#E896FF` inside illustrations only | violet `#6F00FF` for buttons, banners and the footer |
| Dark band | `#121313`, closing call to action and footer | navy `#131628` |
| Type | Goga, headings at weight 500, 48 to 64 px, line height about 1.1; body 18 to 20 px; a hand-drawn face for small accents | Poppins at weight 800, headings 36 to 50 px, stats 40 px at 800 |
| Imagery | a painted landscape of rolling fields in a rounded panel; paper and torn-paper textures; real photographs of people; product screenshots | photographs of the founders, book covers |
| What to take | the colour discipline (neutral page, one blue, colour concentrated in illustrations), the painterly landscape panel, paper texture, the dark closing band | heavy headlines, big numbers, one obvious button, high contrast |

**The site before this change**
- Everything was black and white (review mode), so the page had no hierarchy beyond size.
- Every hero was a black block, so the pages opened the same way and felt heavy.
- Section labels were small uppercase text with letter spacing, the most common template tell.
- Content sat in grey cards of the same shape and radius everywhere, with no visual moments between them.
- The only image on the site was the portrait, shown in greyscale.
- Buttons and links all ended in arrows, and meta lines were joined with middle dots.

## 2. Identity in one line

Rolling fields of colour, which stand for the business, with one drawn workflow line running across them: documents
go in, one AI step, a person approves, a result comes out. It is the Sprint's own idea, a fixed workflow with one AI
step and a person approving, turned into the site's picture. No robots, no brains, no glow.

## 3. Colour

| Token | HEX | Use |
|---|---|---|
| `--paper` | `#FAF8F4` | page background, most sections |
| `--white` | `#FFFFFF` | cards on paper |
| `--sand` | `#F1EDE4` | alternate bands, paper cards, the "proof" sections |
| `--line` | `#E4DED3` | card borders and dividers |
| `--ink` | `#100E14` | headlines, body, primary buttons |
| `--ink-2` | `#4A463F` | secondary text, leads |
| `--ink-3` | `#7A756C` | captions, meta |
| `--cobalt` | `#3D4CF0` | the one interactive accent: links, focus, selected states, key shapes |
| `--cobalt-soft` | `#E7E9FE` | tinted tiles and highlights |
| `--marigold` | `#F4B321` | highlight on dark bands, illustration |
| `--coral` | `#FF6B5E` | illustration, one small tag at most per screen |
| `--forest` | `#3E7A47` | illustration, "approved" states |
| `--lilac` | `#D7A8F5` | illustration |
| `--sky` | `#BFD3F7` | illustration sky |
| `--night` | `#131214` | closing call to action, footer, dark proof band |

**Rules**
- Most of every page is paper and white. Colour lives in the illustrations, the stat tiles and the closing band.
- Cobalt is the only colour for anything you can click besides the black primary button.
- Marigold appears once per page, on the dark band.
- No gradients as decoration. Texture comes from a light paper grain on illustration panels.

## 4. Typography

One family: **Plus Jakarta Sans** (variable, self-hosted through @fontsource like the other fonts). It is close to
Section's Goga in its open, friendly shapes and has the heavy weights for Acquisition-style headlines.

| Role | Size (mobile to desktop) | Weight | Line height | Letter spacing |
|---|---|---|---|---|
| Display (hero) | 44 to 88 px | 750 | 1.02 | -0.035em |
| Section heading (h1) | 34 to 58 px | 750 | 1.06 | -0.03em |
| Sub-heading (h2) | 26 to 38 px | 700 | 1.12 | -0.02em |
| Card heading (h3) | 20 to 23 px | 700 | 1.25 | -0.01em |
| Big number | 52 to 76 px | 800 | 1 | -0.04em |
| Lead | 18 to 21 px | 450 | 1.5 | 0 |
| Body | 17 px | 400 | 1.6 | 0 |
| Small | 14.5 px | 450 | 1.5 | 0 |
| Label | 14 px | 650 | 1.3 | 0, sentence case, with a small coloured shape |

Headlines are heavier than Section's (500) and a little lighter than Acquisition's (800), so they stay bold without
shouting. Body text stays at 400 in warm grey or ink. Lines are kept under about 70 characters.

## 5. Backgrounds and section rhythm

1. **Hero:** paper, with the headline large and left-aligned, the button, and a wide illustration panel below or
   beside it. No black hero blocks.
2. **Content sections:** paper. Cards are white with a hairline border.
3. **Proof sections** (recent work, results): sand band, so the evidence stands apart.
4. **Closing call to action:** a night band with the headline in white and the marigold shape. The footer continues
   the night colour.
5. Never two coloured bands in a row. Between bands there is always paper.

## 6. Illustration and photography

- **Process landscape** (hero panels): layered rolling hills in marigold, coral, forest, lilac and cobalt on a pale
  sky, with a hand-drawn line crossing them that links a stack of documents, one AI step (a ring), an approval stamp
  (a tick in a circle) and a result card. Paper grain on top. Built as inline SVG, so it is sharp, light and themable.
- **Spot illustrations** for smaller blocks, made of the same parts: documents, a ring, a stamp, a drawn line.
- **Photography:** only real photos, in colour, never stock. The portrait sits in a rounded frame on a coloured
  paper shape.
- Never: robots, brains, circuit boards, purple glow gradients, fake logos or fake results.

## 7. Buttons, cards, tags

- **Primary button:** ink pill, white text, 52 px tall, weight 650. One per screen. On the night band it turns
  white with ink text.
- **Secondary button:** 1.5 px ink outline, transparent.
- **Text link:** cobalt with an underline offset by 3 px. External links keep ↗ because they open a new tab. No
  arrows appended to buttons.
- **Card:** white, 1 px `--line` border, radius 22 px, no shadow. Sand cards for "paper" content.
- **Stat tile:** tinted (cobalt-soft, marigold, coral, forest at about 15%), big number in ink.
- **Media panel:** radius 32 px with a soft lifted shadow, the only shadow on the site.
- **Tag:** pill, 32 px tall, sand or white, ink text. Used instead of meta strings joined with dots.

## 8. Spacing and layout

- Container 1200 px, gutter 20 to 56 px, sections 72 to 136 px top and bottom.
- Radii: 12 (small), 22 (cards), 32 (media), pill (buttons and tags). Larger things are rounder.
- Left alignment everywhere, including the hero. Text blocks are capped at about 68 characters.
- Breakpoints: 640 px (phone), 900 px (tablet), 1200 px (desktop).

## Checked against the "generic" defaults

- Warm off-white plus a serif and terracotta is a common generated look. Here the page is near-white, the type is a
  sans and the accent is cobalt, as in the reference.
- Uppercase, letter-spaced labels above every heading were replaced with sentence-case labels and a small shape.
- Identical rounded cards everywhere were replaced with three radii by size, tinted stat tiles and illustration
  panels between text sections.
- Meta strings joined with middle dots became tags, and arrows on buttons were dropped.
