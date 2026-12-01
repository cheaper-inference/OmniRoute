---
name: design-taste-frontend
description: Plans, writes and reviews OmniRoute's public landing page (src/app/landing) so it reads as a professional product site, not a generated template. Use when redesigning, restyling, rewriting the copy of, or reviewing the landing page, or when someone says it looks generic, templated or "AI-made".
---

# Design Taste for the Landing Page

> **OmniRoute adaptation** of `design-taste-frontend` (tasteskill 2.5.1) from [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill), commit `952435f63acece7d2fcb4b4d3c1786c1c43603e0` (MIT). License and the list of changes: the "Leonxlnx/taste-skill" section of `THIRD_PARTY_NOTICES.md` at the repository root. Where this skill and the repository's `AGENTS.md` or `docs/architecture/DESIGN_SYSTEM.md` disagree, those win. The upstream skill ships a static CSS/JS kit, Node scripts that drive headless Chrome and a photo library. None of them is included, and none may be added to this repository: this template keeps the rules that carry over to a Next.js page built on OmniRoute's UI kit.

## Overview

Build the page a good software company would ship: it says plainly what OmniRoute is, shows the real product on every screen, and looks made for OmniRoute, not from a template and not like an art piece. The upstream bar is figma.com and x.ai: the hero alone on the first screen, every section one or two screens tall, plain copy, the product's own UI as the picture, quiet motion.

## In OmniRoute

- **Scope:** `src/app/landing/` (`page.tsx` and `components/`) and the `landing` namespace of `src/i18n/messages/en.json`. The page is served at `/landing`; `/` redirects to `/dashboard` (`src/app/page.tsx`). The docs, login and status pages are not marketing pages, and this skill does not apply to them.
- **The kind is fixed.** OmniRoute is software: a self-hosted AI router and developer tool. Only the upstream software plan applies; its rules for places, products, services and games are left out.
- **The design system wins:** `docs/architecture/DESIGN_SYSTEM.md`. Build from the kit, imported by subpath (`@omniroute/ui-kit/<component>`), and the adapters in `src/shared/components`. Never patch `packages/ui-kit/src`.
- **Colour: kit tokens only.** The page follows the active palette (Editions by default, Classic from Settings → Appearance), light and dark. `tests/unit/dashboard-kit-sweep.test.ts` fails the landing on any hex, `rgb()`, Tailwind palette hue or white/black, and `tests/unit/dashboard-kit-sweep-public.test.ts` fails arbitrary-hex classes, `rgba()`/`hsl()` and colours in `style` objects. This replaces the upstream palette dealer and its "never violet" rule: add no hue the kit does not have.
- **Type: Switzer, one family** (`--ci-font-ui`), self-hosted by the kit. The upstream font pairings, banned-font list, weights and size table do not apply. Use the kit's heading classes (`.ci-heading`; `.ci-dashboard-display` only for large, sparse display text), and remember that `ci-typography.css` beats Tailwind weight, tracking and leading utilities on `h1`–`h6` (DESIGN_SYSTEM.md, rule 4). Load no web font. Do not switch the page to the kit's Editions `landing` variant (`data-ci-editions-variant="landing"` in `packages/ui-kit/src/ci-editions.css`): it swaps the UI font to Inter and the code font to IBM Plex Mono, against the single Switzer family.
- **Icons:** `<Icon name="…" />` (Lucide) and, for the tools and providers OmniRoute works with, `ProviderIcon` (`src/shared/components/ProviderIcon.tsx`): a real logo in its own colours, never a drawn look-alike. The wordmark is `OmniRouteLockup` (`src/shared/components/OmniRouteLogo.tsx`).
- **Words:** every string goes through `useTranslations("landing")`. New or changed keys go into `src/i18n/messages/en.json` only; the translation wave and the release fill the other locales (`docs/guides/I18N.md`). Kit components default to English text, so pass them translated labels.
- **Facts:** the version, provider and other counts come from `npm run facts` (committed snapshot: `docs/reference/derived-facts.json`), never from memory or from the current copy. `en.json` is on the release's manual recount list (`MANUAL_SURFACES` in `scripts/release/free-tier-recount.mjs`), so a count written into the copy is kept by hand: prefer facts that do not move every release. A tool, command or provider named on the page must exist in the code (`rg -n "<name>" src/ open-sse/ bin/`).
- **Motion tokens:** `--ci-duration-fast` (120ms), `--ci-duration-base` (180ms), `--ci-duration-slow` (280ms), `--ci-ease-standard` and `--ci-ease-emphasized` in `packages/ui-kit/src/ci-tokens.css`. The three durations drop to 0ms under `prefers-reduced-motion`; a duration of your own needs its own reduced-motion rule. Add no animation library: CSS covers the three layers in Motion below.
- **Diagrams and code:** the kit already ships what the upstream kit draws by hand: `SignalDiagram` and `DiagramFrame` (`@omniroute/ui-kit/signal-diagram`), `CodePreview` (`@omniroute/ui-kit/code-preview`) and `NumberTicker` (`@omniroute/ui-kit/number-ticker`). Read a component's props before using it.
- **Pictures:** the product is the picture. Add no stock photographs, generated art or photo library.
- **Shipping a change:** production code in `src/` needs tests in the same PR (Hard Rule #8), one fragment under `changelog.d/` (`changelog.d/README.md`), and screenshots of both themes and the 390px viewport (DESIGN_SYSTEM.md, rule 7).

## When to Use

- Redesigning or restyling the landing page
- Rewriting its copy
- Reviewing a landing change, or answering "this looks generic" or "this looks AI-made"

**When not to use:** dashboard screens (DESIGN_SYSTEM.md, section 3), the docs pages, the README, emails.

## House Rules

These win over everything else in this skill, after `AGENTS.md` and the design system.

1. **No caption, label or description under any visual.** A heading names what a section shows.
2. **Every visual renders** at 1440, 1024, 768 and 390 wide, never an empty frame.
3. **One section per screen:** the hero alone on the first screen, every section exactly one or two screens tall at 1440×900, no second section's heading peeking in.
4. **Equal left and right content edges:** one container for the nav, every section and the footer.
5. **Quiet hover and press:** a linked card lifts 2px, buttons step on hover and press on click, underlines draw. No tilt, carousels or timed tabs. The hero enters once on load, and the page carries one or two moments of its own (Motion, below).
6. **The real product on every screen:** OmniRoute's own UI as live markup with data shaped like the real thing (a request routed through a combo, a fallback taken, a request log), real tool and provider icons, small diagram cards (a hub with branches; one request, a router, three provider lanes; pulses running along the lines).
7. **Nothing invented:** no testimonials, user counts, customer logos, benchmark figures or "trusted by" lines the repository cannot back.

## The Page Plan

The upstream software plan, applied to OmniRoute:

- **The product leads at true size:** its own UI as live HTML showing what it works on, in one app frame, never a generic dashboard and never only fragments on panels. Cards carry UI fragments on lit panels, diagrams and real icons.
- **One object never carries the page:** the hero's product frame leads the hero and two more sections at most. Another kind of visual carries the rest: a diagram card, the install command in `CodePreview`, the tools and providers as icons, a type moment.
- **60 to 80 words a screen** at 1440, counted outside UI mocks, diagrams and code. Cut in this order: a second sentence under a heading, card bodies to one sentence of 12 to 18 words, a fourth card, a list a fragment already shows.
- **No shader or WebGL ground:** the upstream effects are not included. The page's one timed loop sits in the hero's product frame or in one diagram.
- **Sections follow the reader's questions** (`references/copy-voice.md`, section 3): what is this, is it for me, how does it work, why believe it, what does it cost, what if it goes wrong, what do I do now. A section exists only when the repository has true material for it; five full sections beat eight padded ones.
- **The close and the footer are one section:** the close restates the hero's promise with one fact and repeats the main action word for word, then the links and the legal row.

## Copy

Read the five files in `references/` in full before the first sentence. In short:

- **The h1 names the category and the buyer** in 2 to 8 words: what OmniRoute is and who runs it. Never a riddle, a command, a mood or a slogan. A label above the h1 does not count: a slogan in the h1 with the category moved into an eyebrow is the commonest miss.
- **The first screen holds one hard fact:** a count, the licence, the version, the install command.
- **Every heading has a noun** that names a thing. One brand line a page at most, never the h1.
- **Buttons are a verb plus what the visitor gets**, 1 to 5 words. Never "Learn more", "Discover", "Explore" or "Click here". At most two actions in the hero; the main action names the transaction (for a self-hosted tool, installing it) and reads the same in the nav, the hero and the close.
- **The voice is chosen, not defaulted:** write the fact sheet (`copy-voice.md`, section 1) from the repository, then pick one register (`copy-registers.md`). The model's default voice (warm, wry, modest, a little literary) is out.
- **Not the section template:** no step numbers on features that read in any order, no eyebrow over every section, no "eyebrow, claim, lede, three cards" in every section (`copy-tells.md`; the device budget in `copy-voice.md`, section 5).
- **No slop words, stock lines or devices used as tics** (`copy-tells.md`).

## Layout

From the upstream layout spec:

- **Plan the page as screens.** The judge's tile is the viewport at scrollY = k × H (k × 900 at 1440×900, k × 844 at 390×844); every tile shows exactly one section. At 1440×900 one screen holds about 708px of content, from the h2's top to the last content's bottom. Under about 360px of content: merge the section into the one above or give it its picture. Between 708 and 1,320px no height fits: cut, split, or show two groups. Up to about 1,608px: two screens. Over that: split. At the tablet (768×1024 and 820×1180) a section that grows past its screens pushes every later one off the grid: cut it there or make it two screens there.
- **The section box:** a section is exactly one or two viewport heights (`svh`), never a third screen, never `min-height` alone, never a height set by script. Its h2 is the first content, top-aligned about 120px under the section's top (96px on a phone), never centred vertically, never a second h2.
- **Fill:** content fills at least 0.55 of the section. A short block (a quote, a logo row, a fact row, a strip of tool icons) merges into the section above as its last element; no strip sections.
- **Separation** by a full-width ground change or by space only: no rules, shadows or hairlines between or inside sections, and no inset coloured box standing in for a ground.
- **No scroll tricks:** no scroll-snap, scroll-jacking or smooth-scroll library. `position: sticky` only inside a moment's own section.
- **The hero is exactly the first screen** at 1440, 1280, 1024, 820, 768 and 390, and nothing of the next section shows. The h1 comes first, at most three lines at every width; at most two buttons, above the fold at every width; the picture ends inside the hero. Software may dock one strip under the hero's content (three facts), at most 96px tall. At 768 and 820 the split stacks, words first, and the picture's bottom ends whole or clearly bleeds on purpose: never a card or window sliced by the fold. On a phone the words come first.
- **One container and one grid:** the container is `min(100% - 2 × gutter, 1280px)` everywhere; 12 columns with a 24px gutter (12px on a phone). Every block starts on the left line or a column start and ends on a column end. Pick one split line for the whole page and use it on every split.
- **Splits:** text left, visual right, top-aligned, on every split; never mirrored, never alternating. Centred text moves to the left line; no centred block wider than half the container.
- **Nothing** crosses a section edge, is cut off, staggered or peeking out behind another; no row half empty; nothing scrolls sideways at any width; no swipe rows.
- **Reading measure:** body lines at most about 62 characters; nothing under 13px; each heading level clearly larger than the next.

## Motion

Every page moves in three places, and nothing else moves:

1. **The hero's entrance,** once on load: the h1 rises line by line out of word masks (about 700ms a line, 80ms apart), then the lead and the buttons fade up 12px (about 520ms each, 60ms apart), and the product frame settles from scale 0.98 as one block. About 1.1s in all, with `--ci-ease-emphasized`; transform and opacity only; never again on scroll, never hiding words a visitor could already read.
2. **One moment** in a section of its own (two on a long page of eight sections or more), big enough to remember: on OmniRoute, the product doing its work, such as a request taking a fallback when a provider fails. It runs once when its section is reached, or is scrubbed by the scrollbar inside that section; its text is live and readable without it.
3. **The hover and press layer** on every link, button, linked card and linked picture, for a fine pointer only (`(hover: hover) and (pointer: fine)`), with the same state on keyboard focus: a button's fill steps toward the ink and the button rises 1px, and a press sinks it 1px and scales it to 0.985; a linked card lifts 2px and its border darkens one step; a link's underline draws left to right; a focus ring is 2px, 2px off the control, with no transition. Hover-in on `--ci-duration-base`, hover-out and press on `--ci-duration-fast`. Nothing resizes or pushes a neighbour.

For software, also:

- **One timed loop** a page, in the hero's product frame or one visual. A loop inside a card's visual cycles in 2.5 to 4s, starts on its finished picture, holds the finished picture over the last 10 to 15% of each cycle, and restarts when the pointer or focus enters its card. Never two self-moving things in one screen.
- **A count** once at most (`NumberTicker`), on load in the hero: the final figure is in the HTML, shown under reduced motion and without script.
- **Pause:** anything still moving 5s after it is seen has a pause button.
- **Scroll moves nothing** outside the moment's own section: no card, row or tile fades, rises or staggers in; no parallax on text.
- **Reduced motion, no script, phones:** everything rests and nothing stays hidden; loops and the moment show their finished frame. Content is whole at rest: motion only adds to a page that already reads.
- **Every motion has a purpose,** written on the plan in a few words ("hero entrance: the name arrives first, then what to do"). A motion with no purpose is cut.

## The Run

The steps keep the upstream numbers, so the references' "step 2" and "step 6" still point at the right place.

1. **Read.** `AGENTS.md`, `docs/architecture/DESIGN_SYSTEM.md`, the feature-PR rule in `docs/guides/I18N.md`, the landing files and the `landing` keys in `src/i18n/messages/en.json`. Write down the kind (software), what OmniRoute is, who runs it, and the one main action.
2. **Write the copy first,** in a draft beside the plan, not on the page: the fact sheet with each fact's source (`npm run facts`, the README, `docs/`), the voice card, the h1, the sub-line, every heading and button (`references/copy-voice.md`, `copy-moves.md`, `copy-registers.md`, within `copy.md`'s rules).
3. **Plan the page as screens.** Line 1: the kind. Line 2: the look (palette tokens used, the one timed loop, the moments, and why). Then one line per section: its id, its one idea, its picture and what kind it is (product UI, diagram, icons, code, type), its screens (1 or 2, from its content height), and any motion with its purpose. When the owner asked for a proposal, stop here and show the plan and the copy.
4. **Settle the look; there is nothing to deal.** The upstream scripts deal palettes, fonts and heroes; here the kit fixes palette and type. Choose the hero's composition from the material the page has (the product frame beside or under the words), the one timed loop and the moments, and write them on plan line 2.
5. **Build** in `src/app/landing/` with kit components, the adapters, Tailwind utilities that name kit tokens, and `en.json` keys. Paste no markup from outside the repository. Leave the other locale files alone.
6. **Check and look:**
   - The guards: `node --import tsx/esm --test tests/unit/dashboard-kit-sweep.test.ts tests/unit/dashboard-kit-sweep-public.test.ts tests/unit/theme-color-classes.test.ts tests/unit/dead-typography-classes.test.ts tests/unit/chart-ink-for-text.test.ts tests/unit/color-alpha-concatenation.test.ts`.
   - `npm run lint`, `npm run check:build-typecheck` (the typecheck that covers `src/app/landing`; `typecheck:core` does not) and `npm run check:ui-icu`.
   - The landing smoke test: `npm run test:e2e -- tests/e2e/smoke.spec.ts`.
   - **Shots:** with the app running (`npm run dev`, port 20128), shoot `/landing` with a throwaway Playwright script kept, with its shots, in `_artifacts/` at the main checkout's root (gitignored; nothing of it is committed). Shoot 1440×900, 1024×768, 820×1180, 768×1024 and 390×844, one shot per screen tile, in light and dark (Playwright's `colorScheme`; the default preference is `system`) and in both palettes (the stored preferences `src/shared/utils/themeBootScript.ts` reads), plus a hovered card and button at 1440 and one run with reduced motion. Read every shot against the checklist below.
   - **Accessibility:** run axe on `/landing` with `@axe-core/playwright` in the same script; `tests/e2e/a11y.spec.ts` does not visit the landing.
   - **Copy:** the upstream `copy-lint.mjs` is not included. Count the tells and devices by hand against `copy-tells.md` and the device budget, run the rival's-name test, and read the page aloud (`copy-voice.md`, section 6).
   - Fix and shoot again. Never edit the kit, a test or its allowlist to clear a finding.
7. **Report:** what changed; the plan; the shots' paths; every check run and what it found; what could not be checked; every fact used, with its source; anything only the owner can supply (a real customer quote, a logo permission).

## Checklist

- **First screen:** says what OmniRoute is and who it is for, with one hard fact; the hero fills it alone at every width, its main button inside it.
- **One section per screen:** every section one or two screens, its h2 first and top-aligned, no neighbour's heading or picture in its tile, nothing sparse.
- **Equal edges:** every block on the container lines or the grid's columns; nothing out to one side; no sideways scroll.
- **Every visual draws** at 1440, 1024, 768 and 390, in both themes and both palettes.
- **No caption** explains or labels a picture; no placeholder text, sample note or `#` link.
- **The real product:** its UI in one app frame, leading at most three sections; real tool and provider icons; nothing invented; every named tool and command exists in the code; every count from `npm run facts`.
- **Motion:** every button, link and linked card answers the pointer; nothing tilts; the hero enters once; one or two moments; card loops cycle in 2.5 to 4s; nothing moves because the page scrolled outside a moment's section; anything moving past 5s has a pause button; under reduced motion everything rests and nothing stays hidden.
- **Keyboard:** every control named, `alt` on pictures, headings one level at a time, no `tabindex` above 0, the focus ring visible and never under the fixed header, the menu button saying its state. A skip link, if added, targets an element on the page (`src/app/layout.tsx` renders none).
- **One system:** one button pair, one card style, one radius scale, one link look; two boxes deep at most; one heading scale; text contrast holds in every theme and palette.
- **Copy and links:** the h1 names the category; headings name things; buttons are a verb and an object; at most two hero actions; one action at most twice on a screen; every link lands (the docs, GitHub and dashboard routes exist); no slop word, stock line or device used as a tic.
- **820, 768, 390 and 320:** sections on their screens; nothing lies on anything else or under the fixed header; links and controls outside running text at least 44px tall; nothing past the screen at 320; one column at 390, buttons full width.
- **Your eyes:** beside figma.com and x.ai it reads as a professional company site; nothing tilted, staggered, cut or overlapping; the hero is the product, not a mood.

## Never

- A card, row or tile that fades in on scroll; a fade-in on every section; parallax on text; scroll-jacking; random blinking (twinkling dots, glitter, flicker, hue cycling, scrambled text).
- A mood ground standing in for the product: drifting gradient orbs, a decorative grid, a glow behind the h1.
- Invented reviews, quotes, customers, figures or benchmarks; a drawn look-alike of a real logo.
- A colour literal or a hue the kit does not have; a new web font; an animation library; stock photographs.
- Copying a reference site's code, copy, pictures or signature effect.
- Editing `packages/ui-kit/src`, a test, or a test's allowlist to clear a check.
- Translated values for other locales in a feature PR.

## References

| File                           | What it holds                                                                                                                           | Not for OmniRoute                                                                                                                                   |
| ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| `references/copy.md`           | The rules every page keeps: the five rules, plain versions, headline lengths, the tech word budget, what may be assumed, what is banned | "Contacts the brief does not give" and the place rules (hours, addresses, maps, phone); `data-assumed` and `names.json` (OmniRoute assumes nothing) |
| `references/copy-voice.md`     | The fact sheet, the voice card, the page's shape from the reader's questions, the device budget, the checks                             | Its lint step: done by hand (step 6 above)                                                                                                          |
| `references/copy-registers.md` | The voices to choose from, and which suit which trade                                                                                   |                                                                                                                                                     |
| `references/copy-moves.md`     | The move for each part of the page: hero forms, headings, features, proof, buttons, microcopy, the footer                               | The about, booking and place moves                                                                                                                  |
| `references/copy-tells.md`     | What gives model copy away, the fix for each, what over-correction breeds, and what is not a tell                                       | The `[copy-*]` ids name checks of the upstream linter                                                                                               |

The five files are copied from upstream without content changes (Prettier aligned their tables). They name upstream files this template does not include (`scripts/copy-lint.mjs`, `system.md`, `sections.md`, `cards.md`, `icons.md`, `gate.md`, `photos.mjs`, the gate): apply the rule they point at by hand with the OmniRoute equivalent above, and skip the script.
