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

## 2026-12-14 - Batch 4

- Added the five guide-mapped tool pages using a shared template, with page-specific generator presets, original copy, database-backed examples, illustrated sections, FAQs, breadcrumbs, schema, metadata, and links to the homepage and sibling tools.
- Added the HTML sitemap, generated XML sitemap, and `llms.txt` with the current tool routes, as required by the permanent project rules. The sitemap's links to static files use regular anchors to avoid invalid page-prefetch requests.
- No blog page or post was created.
- Validation: ESLint passed; all 10 tests passed; production build passed; all five tool routes and sitemap resources returned HTTP 200; each sitemap format contains all five tool routes; browser navigation across all five pages and the HTML sitemap recorded no failed requests.

## 2026-12-14 - Batch 5

- Added the blog index and all 20 requested static article routes with original, topic-specific guidance, unique metadata, canonical URLs, and one H1 per page.
- Each article includes a warm original feature illustration plus two in-content illustrations with descriptive alt text and reserved dimensions, visible Home > Blog > Post breadcrumbs, three topic-specific FAQs, and an author box for Tahir Faheem.
- Added BlogPosting/Person, breadcrumb, FAQ, and index collection schemas; linked each post to the homepage tool, two relevant sister tools, and two related posts. The homepage features the first six guides.
- Updated the HTML sitemap, XML sitemap, and `llms.txt` with the blog index and all 20 article URLs. Updated README asset-license notes.
- Validation: ESLint passed; all 12 tests passed; production build passed; visible article word counts are 946–1,093; all article titles are under 60 characters and descriptions are 131–150 characters. Browser checks passed for all 20 routes, FAQ open/close and single-open behavior, keyboard Enter/Space, article schemas and links, and 320px layouts with no horizontal overflow. No browser console errors or failed requests were recorded.
- Trust pages remain deferred to Batch 6.

## 2026-12-14 - Batch 6

- Added static About Us, Contact Us, Privacy Policy, Terms of Use, Write For Us, and Disclaimer pages with unique metadata, one H1, shared header/footer, visible breadcrumbs, BreadcrumbList and WebPage schema, and contextual links.
- Added real FAQ accordions and matching FAQ schema to About Us and Write For Us only. Contact details use the supplied email and WhatsApp link; the response-time note makes no specific promise.
- Documented browser-local favorites and sound preference storage, the absence of an account, and the current lack of analytics, AdSense, and analytics/advertising cookies. Added a note that the privacy policy will be updated if those practices change.
- Updated footer company labels and added all six pages to the HTML sitemap, XML sitemap, and `llms.txt`.
- Validation: ESLint passed; all 16 tests passed; production build passed. All six pages returned HTTP 200; browser checks confirmed one H1 and no horizontal overflow at 320px. About and Write For Us accordions opened with `+` and closed with `−`. Sitemap resources returned HTTP 200, and all six information pages appear in each listing.

## 2026-12-14 - Batches 7 and 8

- Added `robots.txt` with public crawling allowed and the canonical XML sitemap URL. Confirmed the HTML sitemap, XML sitemap, and `llms.txt` include every canonical page; the HTML sitemap now links to itself as well as the XML and LLMs files.
- Added static 1200×630 PNG social illustrations for the home, tool, blog index, blog post, and trust page types. Verified all five image URLs return valid PNGs and that Open Graph/Twitter metadata is present on all 34 sitemap pages.
- Added page-specific social metadata, HTTPS/non-www redirects, consistent trailing-slash handling, and a themed 404 page. Verified all referenced favicon/app icon URLs return HTTP 200.
- Removed unsupported popularity/training-time claims from the homepage FAQ and aligned blog meta descriptions with the project guide.
- Validation: ESLint passed; all 19 tests passed; production build completed without warnings; `git diff --check` passed.
- Route crawl: all 34 sitemap URLs returned HTTP 200 with unique titles and descriptions, one H1, canonical URLs, BreadcrumbList and page schema, and no broken internal links. Metadata lengths met the guide's limits.
- Browser QA: all four filters produced six unique eligible results on the homepage and five tool pages; FAQ accordions opened/closed with plus/minus and allowed one open item at a time; keyboard Enter/Space worked. Sound was silent before interaction and while muted, and requested only after Generate when enabled.
- Responsive/motion QA: all 34 pages had no horizontal overflow at 320px and no browser console, page, or request errors. The hero tail/head animations and Generate-triggered hop were observed; reduced-motion disabled animations. The dog-card carousel paused on hover/touch without changing its viewport geometry.
- Content scan found no prohibited claims, incorrect support email, or unsupported large-number-plus claims in site content. Analytics is not installed. Production Core Web Vitals/security checks, deployment, Search Console verification, sitemap submission, and indexing requests remain pending owner/deployment access.

## 2026-12-15 - Generator device and photo-led redesign

- Rebuilt the shared homepage and five tool-page generators as raised device panels with filters, advanced options, Generate and sound controls, and all six result cards inside the same panel.
- Added mobile smooth scrolling to results and a rotating showroom photo that changes on filter selection and generation. Respects reduced-motion settings.
- Made Male and Female filters exclude Unisex names, then added gender-specific entries so all tested advanced filter combinations still return at least 18 options.
- Replaced the hero and rotating dog-card artwork with locally downloaded Unsplash dog photos. Added topic-matched photo features to all 20 blog posts and About, descriptive alt text, Next.js Image optimization, and `CREDITS.md`.
- Updated the shared patterned header/footer, DogNameGen wordmark, footer Resources/Legal sections, and required owner contact details.
- Validation: 19 tests passed; ESLint and production build passed. All 34 sitemap pages and `robots.txt`/`llms.txt` returned HTTP 200.
- Browser QA: all six generator routes showed six results inside the panel within a 900px desktop viewport; Male and Female produced exclusively matching names; photos changed with the selection animation and on Generate. At 320px, all 34 pages had no horizontal overflow and Generate scrolled to results.
- No AI, competitor, or unsupported large-number claims were found in site content. Deployment and production-only checks remain pending owner access.

## 2026-12-15 - Premium polish and content depth

- Enlarged hero headings and supporting copy, refined the raised generator panel, and tightened the desktop layout so all six generated cards fit inside the panel and viewport without scrolling.
- Added colorful name-card treatments, warm patterned surfaces, pill navigation with active-page styling, and richer high-contrast content panels.
- Expanded the locally stored, credited real-dog photo pool to 47 images; corrected photo descriptions, kept puppy imagery in the puppy pool, and added two dog-and-family trail photos to the footer.
- Kept blog feature images at a consistent card-friendly aspect ratio and use descriptive photo-specific alt text.
- Added unique long-form content to the homepage, five generator pages, and 20 blog articles. Updated Male/Female copy to describe strict gender filtering and Any for unisex entries.
- Added tests for page word-count thresholds, photo files and credits, and selection of a different photo on interaction.
- Measured visible text: homepage 2,087 words; tool pages 2,160–2,463; blog articles 2,010–2,325.
- Validation: 22 tests passed; ESLint and production build passed; `git diff --check` passed.
- Browser QA: all 34 sitemap routes returned HTTP 200 and had one H1, the shared header/footer, and no horizontal overflow at 320px. Male and Female each generated six matching names inside the device; filter selection and Generate changed the real photo. Desktop cards fit within a 900px viewport without scrolling; mobile generation scrolled to the results.
- No deployment or push was made; owner approval remains required.

## 2026-12-15 - Final design corrections

- Added the main keyword naturally to each hero description and styled the DOGNAMEGEN eyebrow with a restrained blue glow.
- Changed blog-card and article photos to fixed-height, centered `object-fit: contain` frames; replaced close-up photo mappings with better-matched images from the existing credited real-dog pool.
- Restyled the six homepage guide cards in a high-contrast warm palette and added hover lift.
- Restyled the favorites panel as a deep warm card and filled its right side with a lightweight original shaded SVG dog animation. The animation stops for reduced-motion preferences.
- Added a footer story band above the two existing trail photos and updated the exact owner credit line, WhatsApp link, and © 2026 line.
- Added unique 200+ word sections to the homepage, each tool page, and all 20 blog posts. Moved mobile result scrolling to a post-render effect so results scroll reliably after the cards mount. Wrapped mobile navigation links instead of requiring horizontal scrolling.
- Updated focused tests to enforce at least 200 added words against the previous page-count baselines and to check tool hero keywords.
- Visible word counts — Home 2,307; Puppy 2,676; Pet 2,529; Random 2,467; Male 2,396; Female 2,375.
- Blog word counts — Perfect Name 2,547; Name a Puppy 2,440; Small Dogs 2,360; Large Dogs 2,284; Cute Names 2,285; Funny Names 2,274; Unique Names 2,244; Classic Names 2,345; Food Names 2,326; Girl Names 2,314; Boy Names 2,323; First Week 2,211; Name Length 2,313; Easy to Call 2,303; Calm Dogs 2,221; Playful Dogs 2,278; Brave Dogs 2,225; Smart Dogs 2,213; Adopted Dog 2,272; Naming Mistakes 2,219.
- Validation: ESLint passed; all 22 tests passed; production build passed; `git diff --check` passed.
- Browser QA: all 34 routes returned HTTP 200 with one H1 and no 320px page overflow; all 20 blog-card images and all 20 featured images loaded at desktop and mobile sizes with full-image containment; Male/Female generated six matching names; filter and Generate actions changed the dog photo; reduced-motion disabled photo and SVG animations. Desktop/mobile screenshots were reviewed for the homepage hero, blog index, a blog post, favorites panel, and footer.
- No deployment or push was made; owner approval remains required.

## 2026-12-15 - H1, favorites, and real-photo cleanup

- Increased the shared generator H1 line-height and bottom space so the final “g” descender is visible on the homepage and all five tool pages at desktop and 320px widths.
- Replaced the favorites/footer SVG dog with a locally credited playing-dog photo, animated with a five-second CSS loop that stops for reduced-motion preferences; added guidance for comparing saved names aloud.
- Replaced the remaining visible dog illustrations in blog-body images, the variety benefit, and generated Open Graph cards with real local dog photos. Removed obsolete dog-art components and the unused blog SVG generator; retained non-dog interface icons.
- Reused the existing photo pool and credits; no video or new stock assets were needed.
- Validation: ESLint passed; all 22 tests passed; production build passed; all 34 sitemap routes returned HTTP 200; all five social-image routes returned PNGs.
- Browser QA: all six generator H1s had positive space below their text at desktop and 320px with no horizontal overflow. Homepage hero and favorites-bar screenshots were captured at desktop and 320px; the favorites photo loaded and its animation resolved to `none` under reduced motion. A blog article rendered its feature and two in-content photos from the credited local pool.
- No deployment or push was made; owner approval remains required.

## 2026-12-15 - Homepage breadcrumb removal

- Removed the Home breadcrumb and its breadcrumb schema from the homepage only; all other page breadcrumb components remain unchanged.
- Validation: ESLint passed; all 22 tests passed; production build passed.
- No push or deployment was made.
