# Changelog

## 2026-12-14 - Planning batch

- Read the complete Developer Guide.
- Created `PLAN.md` with the full build sequence for batches 0 through 8.
- Created `README.md` with the project purpose, run steps, author details, and fixed technology stack.
- Created `AGENT.md` with the permanent build and quality rules.
- No website code or scaffolding was added in this batch.

## 2026-12-14 - Batches 0 and 1

- Scaffolded the Next.js App Router, React, and TypeScript project.
- Added the warm cream, amber, caramel, cocoa, and teal theme tokens and Poppins setup.
- Added the DogNameGen wordmark, paw mark, and shared site header and footer.
- Added reusable breadcrumbs, FAQ accordion, and JSON-LD schema helpers.
- Added the patterned home hero and footer; no tool pages or blog pages were created.
- Added favicon and app icon assets.
- Added the guide's homepage FAQ content and connected it to the accessible accordion and FAQ schema.
- Validation: ESLint passed; production build passed; npm audit found 0 vulnerabilities; local development server returned HTTP 200.
- Browser check: FAQ opens with `+`, closes with `−` using Enter, and the 320px viewport has no horizontal overflow.
- A transient JSX parse error during FAQ integration was corrected before final validation.

## 2026-12-14 - Batch 2

- Added `data/names.v1.json`, a versioned database of 600 unique names with gender, stage, size, personality, style, and meaning fields.
- Left popularity ranks `null` until verified source data is available.
- Added runtime database validation and filter/generation logic for Male, Female, Puppy, and Any, plus size, personality, and style filters.
- Added six-name batches, duplicate prevention within results, and non-repeating regeneration until the eligible pool is exhausted.
- Added localStorage favorite helpers with copy and share operations.
- Added tests covering all quick filters, gender/stage pairs, all 1,080 gender/stage/size/personality/style combinations, generation cycles, and favorites.
- Validation: 7 tests passed; ESLint passed; production build passed; npm audit found 0 vulnerabilities.
- No homepage or tool page was built or modified in this batch.

## 2026-12-14 - Batch 3

- Replaced the homepage placeholder with the usable name generator as the hero's first interaction, connected to the local name database and all four quick filters.
- Added six-name results with meaning, gender, stage, size, personality, favorite, copy, and regenerate controls.
- Added persisted sound mute preference and an original synthesized 15,920-byte dog-yip sound that is requested only after Generate Names while sound is enabled.
- Added an original animated SVG dog, floating name chips and hearts, and an illustrated dog-card strip that pauses on hover and touch.
- Added reduced-motion behavior, visible home breadcrumbs and matching schema, WebApplication and FAQ schema, and links to the five planned tool routes.
- Updated the README with the homepage illustration and sound-asset details. No tool pages or blog pages were created.
- Validation: 7 tests passed; ESLint and production build passed. Browser checks passed for all four quick filters, six unique results per set, regeneration without repeats, favorites persistence, mute preference persistence, no sound request before a user action, carousel pause, reduced motion, and the 320px mobile viewport with the Generate button visible and no horizontal overflow.
- Development browser emitted Next.js font-preload warnings; no runtime errors were observed.
