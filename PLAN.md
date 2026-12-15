# Build Plan

Project: `dognamegenerator.online`

This plan follows the Developer Guide in its required batch order. Do not start the next batch until the current batch passes its verification and the changelog is updated.

## Batch 0 - Repository foundation

- [x] Create the Node.js, Next.js App Router, React, and TypeScript project.
- [x] Add the required documentation files.
- [x] Add design tokens for the cream, caramel, amber, cocoa, and teal palette.
- [x] Create the DogNameGen logo, paw favicon, 192px and 512px icons, and Apple touch icon.
- [x] Add the Poppins next/font setup once in the root layout.
- [x] Keep the initial deploy empty and deployable on Vercel.

**Done when:** the repository has the full batch-zero foundation and an empty site deploys successfully on Vercel.

## Batch 1 - Shared page components

- [x] Build the header and footer.
- [x] Build visible breadcrumbs with matching schema support.
- [x] Build the reusable FAQ accordion.
- [x] Add shared metadata and JSON-LD helpers.
- [x] Ensure all interactive components support keyboard and mobile use.

**Done when:** shared components pass mobile and keyboard testing.

## Batch 2 - Names and generator logic

- [x] Create a versioned local JSON name database with at least 600 curated entries.
- [x] Include name, meaning, gender, stage, size, personality, style, popularity rank, and one-line meaning for each entry.
- [x] Balance every filter combination for at least 18 eligible names.
- [x] Generate six names per click from the selected filters.
- [x] Prevent repeats across regeneration until the filtered pool is exhausted.
- [x] Implement favorites persistence, copy, and share behavior with localStorage.

**Done when:** filters return correct results, sets do not repeat early, and favorites work across refreshes.

## Batch 3 - Homepage hero tool

- [x] Put the usable generator tool in the hero above the fold.
- [x] Add the animated moving dog illustration.
- [x] Add floating name chips and paw/heart shapes.
- [x] Add the rotating dog-card strip with hover and touch pause behavior.
- [x] Add the Generate Names, Regenerate, favorite, copy, mute, and favorites interactions.
- [x] Play a short happy-dog sound only after a user action.
- [x] Make the mobile generate action visible and full-width while preserving 44px tap targets.

**Done when:** the tool is usable above the fold on mobile and the hero interaction passes visual and behavior testing.

## Batch 4 - Remaining tool pages

- [x] Build `/puppy-name-generator` for the puppy naming intent.
- [x] Build `/pet-name-generator` for the pet naming intent.
- [x] Build `/random-dog-name-generator` for surprise-me and reroll intent.
- [x] Build `/male-dog-name-generator` for male naming intent.
- [x] Build `/female-dog-name-generator` for female naming intent.
- [x] Give each page the full template, 2,000+ words of original content, unique examples, use cases, illustrations, FAQs, and one target keyword.
- [x] Link each tool from the other tools and relevant content.

**Done when:** every tool page follows the guide template and targets only its own keyword.

## Batch 5 - Blog

- [x] Build the blog index.
- [x] Publish 20 posts, either all at launch or in two waves of 10 within the first month.
- [x] Add a warm-style illustration feature image and 2–3 in-content illustrations to every post.
- [x] Add breadcrumbs, 5 FAQs, an author box, and links to at least two tool pages per post.
- [x] Finalize working titles only after quick keyword checks and keep one intent per post.

**Done when:** every post is complete, illustrated, internally linked, and connected to 2+ tool pages.

## Batch 6 - Trust pages and HTML sitemap

- [x] Build `/about`.
- [x] Build `/contact`.
- [x] Build `/write-for-us`.
- [x] Build `/privacy-policy`.
- [x] Build `/terms`.
- [x] Build `/disclaimer`.
- [x] Build `/sitemap` with links to every tool, post, and information page.
- [x] Add visible links from the HTML sitemap to `/sitemap.xml` and `/llms.txt`.
- [x] Verify every footer and page link resolves.

**Done when:** all trust pages and links resolve and the footer’s page links work.

## Batch 7 - Discovery, analytics, and launch assets

- [x] Generate and validate `/sitemap.xml` with all 34 site pages.
- [x] Add `/robots.txt` with the XML sitemap reference and crawler permissions.
- [x] Add `/llms.txt` with the site summary, page links, and contact.
- [x] Generate 1200×630 Open Graph/Twitter illustrations for all five page types and verify their URLs.
- [x] Add canonical URLs and consistent HTTPS, non-www, and trailing-slash behavior.
- [x] Validate structured data templates and page-level metadata.
- [ ] Configure analytics only if selected by the site owner, and verify Search Console ownership after deployment.

**Implementation done when:** discovery assets are valid and available locally. Analytics and Search Console remain account- and owner-dependent launch tasks.

## Batch 8 - QA and launch

- [x] Complete the tool and experience acceptance checks: every filter on all six tools, six unique eligible results, FAQs, sound/mute, animation, and carousel behavior.
- [x] Crawl every XML sitemap route for HTTP 200, unique metadata, one H1, canonical URLs, breadcrumbs/schema, and working internal links.
- [x] Complete content, trust-page, sitemap-listing, and prohibited-claim/email checks.
- [x] Run lint, all tests, production build, and `git diff --check`.
- [x] Check all 34 pages at a 320px viewport and confirm no browser console, page, or request errors.
- [x] Record local final QA results in `CHANGELOG.md`.
- [ ] Measure live Core Web Vitals and complete production security checks after deployment.
- [ ] Deploy, verify the live HTTPS site, submit the sitemap, and request indexing for the six tool pages.

**Local QA done when:** all listed local checks pass. The live launch is not complete until the owner-dependent deployment and production checks above are finished.

## Experience redesign - completed 2026-12-15

- [x] Put the full generator experience and six generated-name cards inside one raised panel on the homepage and all five tool pages.
- [x] Keep all six desktop results visible inside the panel without scrolling; smoothly scroll mobile users to results.
- [x] Make Male and Female filters return only names with the matching gender and preserve balanced advanced-filter pools.
- [x] Add real, local dog photos with selection/generation transitions, per-tool starting photos, rotating photo cards, and reduced-motion support.
- [x] Use topic-matched real dog photos and descriptive alt text on the blog index, all 20 posts, and About; record photo sources in `CREDITS.md`.
- [x] Apply the shared warm patterned header/footer and the requested owner contact details to every route.
- [x] Validate lint, tests, production build, all 34 HTTP routes, desktop generator behavior, mobile scrolling, and 320px overflow in a real browser.

**Completed locally:** 19 tests pass; lint and production build pass; all 34 sitemap routes return HTTP 200; no 320px horizontal overflow was found. Deployment, live Core Web Vitals, and production security checks remain owner-dependent.

## Premium polish and content depth - completed 2026-12-15

- [x] Enlarge hero keywords and supporting copy, keep the photo-led generator beside the tool, and use patterned cream page surfaces.
- [x] Apply pill-style active navigation, colourful result-card titles, varied icons, and warm high-contrast content and FAQ panels.
- [x] Expand the local photo pool to 47 credited real dog photos and add dog-and-family travel imagery to the footer.
- [x] Keep featured blog photos at a consistent card-friendly aspect ratio.
- [x] Correct Male/Female page copy so the presets are described as gender-only and Any is the route to unisex records.
- [x] Add unique long-form content to the homepage, five tool pages, and all 20 articles; add focused word-count tests.
- [x] Run final lint, all tests, production build, real-browser interactions, responsive checks, and 34-route HTTP verification.
- [x] Record measured word counts and final QA in `CHANGELOG.md`.

**Completed locally:** 22 tests pass; lint and production build pass; all 34 routes return HTTP 200 with one H1 and no 320px overflow. Desktop results fit inside the generator panel without scrolling, and mobile generation scrolls to the results. Do not deploy or push without owner approval.

## Final design corrections - completed 2026-12-15

- [x] Include the matching target keyword in every hero description and give the DOGNAMEGEN eyebrow its blue premium treatment.
- [x] Use fixed-height, non-cropping blog image frames and replace close-up featured-photo mappings with suitable credited local dog photos.
- [x] Restyle homepage guide cards and the favorites panel in high-contrast warm colors; add a reduced-motion-aware SVG dog ornament.
- [x] Fill the footer area above the two retained family/trail photos, keep mobile content compact, and apply the exact owner credit and WhatsApp link.
- [x] Add at least 200 unique words to the homepage, five tools, and all 20 blog posts; update tests to enforce the measured previous-count baselines.
- [x] Ensure generated results reliably scroll into view on mobile after render and let mobile navigation wrap without horizontal scrolling.
- [x] Run lint, all tests, production build, 34-route browser checks, 320px overflow checks, all 20 blog-card and 20 article-photo checks at desktop/mobile sizes, and reduced-motion checks.

**Completed locally:** Home 2,307 words; tool pages 2,375–2,676; blog articles 2,211–2,547. ESLint, all 22 tests, and production build pass. All 34 routes return HTTP 200 with one H1 and no 320px page overflow. Do not deploy or push without owner approval.

## H1, favorites, and real-photo cleanup - completed 2026-12-15

- [x] Add line-height and bottom space to the shared generator H1s so descenders remain visible across the homepage and all five tool pages.
- [x] Replace remaining visible dog illustrations in blog content, the dog-photo benefit, and Open Graph images with credited local real-dog photos.
- [x] Replace the favorites/footer cartoon with an animated real playing-dog photo and add short name-comparison guidance to the favorites bar.
- [x] Disable the photo animation for reduced-motion preferences and keep it silent.
- [x] Capture homepage hero and favorites screenshots at desktop and 320px; check all 34 sitemap routes, image rendering, and mobile overflow.
- [x] Run lint, all tests, production build, and `git diff --check`.

**Completed locally:** all six generator H1s have visible descender space at desktop and 320px; no mobile overflow was found. All 34 sitemap routes return HTTP 200, five social-image routes return PNGs, lint and all 22 tests pass, and the production build succeeds. Do not deploy or push without owner approval.

