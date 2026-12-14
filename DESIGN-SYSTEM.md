# Design system

Chosen after the notes in `COMPETITIVE-ANALYSIS.md`. Readability is the constraint. Colour is one accent, not a palette to recognise from across the room.

## Why these faces

**Newsreader** (Production Type) for long text and titles. It was designed for extended reading on screens: a large x-height, optical sizing, and a bookish but plain serif. That is a better body face for an 800-word audit than a geometric sans, and it is distinctive next to the Inter-only blogs and Substack defaults.

**Inter** for the interface: navigation, buttons, labels, tags, form fields, and the Yes / No column. UI type stays neutral so the reading face can do the editorial work.

Cormorant is not used. A single sans was considered and rejected: at 20px a serif holds a long paragraph with less fatigue, which is the job of Issue 1.

## Colour

Paper, ink, and one pine accent. Severity hues appear only as a dot beside a word, so meaning does not depend on colour.

Contrast is the WCAG relative-luminance ratio. Paper is `#f7f6f3`. White cards are `#ffffff`.

| Token | Hex | Use | Contrast |
| --- | --- | --- | --- |
| `--zd-bg` | `#f7f6f3` | Page background | — |
| `--zd-surface` | `#ffffff` | Cards, fields | — |
| `--zd-ink` | `#1c1917` | Text and titles | 16.18:1 on paper, 17.49:1 on white |
| `--zd-muted` | `#3f3a36` | Secondary text, placeholders | 10.39:1 on paper |
| `--zd-accent` | `#0f5c4c` | Links, buttons, rules, focus | 7.32:1 on paper, 7.91:1 on white |
| `--zd-on-accent` | `#f7f6f3` | Text on accent buttons | 7.32:1 on `#0f5c4c` |
| `--zd-accent-hover` | `#0a4639` | Button hover | Higher than the accent, same light text |
| `--zd-tint` | `#e7f2ee` | Callout and “fix it” fill | Ink on tint is 15.30:1 |
| `--zd-line` | `#e4e0da` | Borders | Non-text |
| `--zd-high` | `#7f1d1d` | High-impact dot | 10.02:1 on white if it were text. Used as a dot only |
| `--zd-medium` | `#9a3412` | Medium-impact dot | 7.31:1 on white if it were text. Used as a dot only |
| `--zd-low` | `#3f6212` | Low-impact dot | 7.08:1 on white if it were text. Used as a dot only |

Every text/background pair in the interface is above 4.5:1. Buttons, links, body, and muted text clear that bar with room. Focus is a 2px accent outline.

## Type scale

| Role | Face | Size | Line-height |
| --- | --- | --- | --- |
| Article body, mobile | Newsreader | 18px | 1.7 |
| Article body, from 768px | Newsreader | 20px | 1.7 |
| Measure | — | 65ch maximum | — |
| Article H2 | Newsreader | 32px | 1.2 |
| Article H3, labels in sheets | Inter | 18px, semibold | 1.35 |
| Page title | Newsreader | 48px, larger from 640px | 1.12 |
| Navigation, buttons | Inter | 16px, semibold | 1.3 |
| Kickers | Inter | 13px, semibold, uppercase | 1.4 |
| Tags | Inter | 13px, semibold | — |

Buttons and nav links are at least 44px tall. Kickers are accent-coloured and sit above 4.5:1.

## Signature devices

- **Annotated checkout.** Three steps. The address step is marked, because that is where shipping and tax should already be visible.
- **Audit sheet.** Each checklist line has an empty box and a Yes / No label.
- **Fix it in 10 minutes.** Three checklist lines, repeated, so the first pass is obvious.
- **Impact tag.** The words “High impact” or “Medium impact”, plus a coloured dot. Sample findings only. Not a claim about a real store.

## Routes

The Vite `base` stays `/zarasilife-prototype/` so built assets load on GitHub Pages. Routing is `HashRouter` with no basename. Direct loads use `#/digital/insights`, `#/digital/insights/checkout-audit`, `#/subscribe/thanks`, and `#/digital/commerce-audit`. In-page jumps scroll to an element and leave that route hash in place.
