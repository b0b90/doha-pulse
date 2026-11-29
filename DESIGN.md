# Doha Pulse — DESIGN.md

Design decisions for the Doha Pulse EV charging map site. Every visual choice
follows the doctrine in `~/workspace/skill-hunt/anthropics-skills/skills/frontend-design/SKILL.md`:
ground the design in the subject, commit to one aesthetic direction, plan in
tokens first, critique before building, and avoid the generic AI tells
(cream + terracotta hero, identical rounded-card SaaS kit, all-caps eyebrow
labels, one-word accent in headlines, numbered 01/02/03 markers on
non-sequences, tinted near-black standing in for black).

## Subject, audience, job

- **Subject:** Doha's electric-vehicle charging network — a small, one-operator
  network (Kahramaa/Tarsheed) in a desert Gulf capital moving fast toward
  electric transport.
- **Audience:** EV drivers in Doha (Arabic- and English-speaking), people
  considering an EV, and visitors moving to Qatar.
- **Primary job:** answer "where can I charge, how fast, and does it work?"
  in under five seconds. The map is the hero. Everything else is support.

## Aesthetic direction — "Corniche at dusk"

One clear direction, not a blend: a **Qatari editorial map**. Deep Qatar
maroon as the voice, warm desert sand as the paper, gold as the single
accent, ink for text. No gradients as decoration, no purple/blue SaaS
palette, no glassmorphism. The map carries the colour; the chrome stays
quiet so the pins and the data do the talking.

- **Boldness is spent in one place:** the maroon map pins and the maroon
  wordmark. Everything around them is restrained.
- **Layout:** left-aligned, dense but readable, generous line lengths under
  80 characters for prose. Station lists are rows with hairline dividers,
  not a grid of identical cards (the data is a list, not a catalogue of
  products).
- **Motion:** one orchestrated moment only — pins drop in on first map
  load. No fade-and-slide-up on every section, no hover transition on
  every element. Motion that answers an action (opening a station,
  applying a filter) is welcome.

## Tokens (Tailwind 4, `app/globals.css`)

| Token | Value | Role |
|---|---|---|
| `--color-maroon` | `#8A1538` | Primary. Qatar maroon. Wordmark, primary buttons, DC-fast pins, active states. |
| `--color-maroon-deep` | `#6B1029` | Maroon pressed / hover, dark-mode primary. |
| `--color-maroon-soft` | `#F6E8EC` | Maroon tint for badges and selected rows (light mode). |
| `--color-sand` | `#F5F0E8` | Page background tint (light mode). Warm desert sand. |
| `--color-sand-deep` | `#EAE2D3` | Borders and dividers on sand. |
| `--color-gold` | `#C9A86A` | Single accent. Verification marks, premium details, focus highlights. Never a second primary. |
| `--color-gold-deep` | `#A98548` | Gold on dark backgrounds. |
| `--color-ink` | `#1A1512` | Text. Warm black, never pure `#000` or tinted `#0B0B0B` as a "black". |
| `--color-ink-soft` | `#5C554E` | Secondary text on sand. |
| `--color-paper` | `#FFFDF9` | Card / panel surface on sand. |
| `--color-pine` | `#0E6B5C` | Success / "verified" (deep teal-green, not bright green). |
| `--color-ember` | `#B45309` | Warning / "reported broken" (burnt amber). |
| `--color-slate-blue` | `#33546D` | "Unverified" / informational (muted slate blue). |
| `--color-night` | `#14090D` | Dark-mode page background (maroon-black, not neutral black). |
| `--color-night-panel` | `#221016` | Dark-mode panel surface. |

Shadcn tokens (`--primary`, `--secondary`, `--muted`, `--accent`,
`--destructive`, `--ring`, etc.) are mapped onto the tokens above so the
shadcn/ui components speak the same palette. Radius: `0.625rem` base
(kept from the starter) — panels are softly rounded, pins are round,
buttons are `0.5rem`.

## Typography

No Inter, no Roboto, no system-default look.

| Role | Face | Notes |
|---|---|---|
| UI / body (Latin + Arabic) | **IBM Plex Sans Arabic** (400/500/600/700) | One family carries both scripts, so Latin and Arabic UI never look like two different sites. Loaded via `next/font/google`, self-hosted, $0. |
| Latin display / editorial headings | **Fraunces** (600/700, optical sizing) | Serif with character. Headlines, blog titles, the wordmark's display moments. |
| Arabic editorial headings | **Amiri** (400/700) | Classical naskh serif for Arabic headlines. Used only when the language is Arabic. |
| Data / numbers | IBM Plex Sans Arabic 600 tabular feel; kW figures set in Fraunces for display moments, Plex for tables. No monospace "data label" cliché. | |

Type scale follows The Elements of Typographic Style: display 40/48,
H1 32/40, H2 24/32, body 16/26, small 14/22. One H1 per page. Sentence
case everywhere; no all-caps labels.

## Icons — Lucide only

One uniform icon set. **Lucide** (`lucide-react`, already a dependency),
default size 20px, stroke width 1.75. No emoji anywhere in the UI. No
mixed icon sets. No icon is used as decoration without a label nearby.

EV-concept mapping (the same mapping everywhere in the UI):

| Concept | Lucide icon | Notes |
|---|---|---|
| Charging station / plug | `PlugZap` | Primary station mark; also the map pin glyph. |
| Fast charging | `Zap` | DC-fast filter and kW badges. |
| AC charging | `Plug` | AC filter. |
| Battery / charging time | `BatteryCharging` | Charging-time tool. |
| Cost / wallet | `Wallet` | Charging-cost tool. |
| Connector guide | `Cable` | Connector tool + connector rows. |
| Verified station | `ShieldCheck` | Pine green. |
| Reported broken | `TriangleAlert` | Ember. |
| Unverified | `CircleHelp` | Slate blue. |
| Location / district | `MapPin` | |
| Directions | `Navigation` | Google Maps directions links. |
| Near me | `LocateFixed` | Geolocation button. |
| Search | `Search` | |
| Scooter / e-bike | `Bike` | Blog + scooter content. |
| Robotaxi / self-driving | `CarTaxiFront` | Blog + robotaxi content. |
| Blog / article | `Newspaper` | |
| Tools | `Wrench` | |
| Admin | `Settings` | |
| Language | `Languages` | EN / عربي toggle. |
| Theme | `Sun` / `Moon` | |
| Menu | `Menu` | Mobile nav. |
| External link | `ArrowUpRight` | Never a bare `→` appended to link text. |

## RTL from day one

- English is the default language; Arabic is a first-class toggle, not a
  translation afterthought.
- `dir` is set on `<html>` (`ltr` / `rtl`) and flips with the language.
- Layout uses logical CSS properties (`margin-inline-start`, `padding-inline-end`,
  `text-align: start`, `inset-inline-*`) wherever direction matters, so the
  map panel, filters and lists mirror correctly in RTL.
- Tailwind logical utilities (`ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`,
  `end-*`) are used instead of `ml/mr/pl/pr/left/right` in directional spots.
- Arabic strings for all chrome (nav, filters, buttons, empty states) live
  in `lib/i18n.tsx`. Station and blog content is English-first with Arabic
  names shown alongside; full Arabic article translations are a later step,
  not a blocker.

## What this design is NOT

- Not a SaaS dashboard (no sidebar nav, no stat-card grid as the hero).
- Not a news portal (the map is the product; the blog supports it).
- Not PlugShare's clone visually — PlugShare is the *model* for the data
  and the community mechanic, not for the look. Doha Pulse looks Qatari.

## Critique log (per the doctrine: revise what reads generic)

- 2026-11-29 (scaffold): first pass. Deliberately avoided the cream +
  terracotta default by using sand `#F5F0E8` as a *tint* under a maroon
  voice, not as the hero background with a clay accent. Avoided the
  SaaS-card grid on the home page: the home is map + list rows.
  Watch on the next pass: the directory rows must not drift into
  identical-card sameness — dividers + typographic hierarchy, not boxes.
