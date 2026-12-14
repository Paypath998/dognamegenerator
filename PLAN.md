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

- [ ] Build `/puppy-name-generator` for the puppy naming intent.
- [ ] Build `/pet-name-generator` for the pet naming intent.
- [ ] Build `/random-dog-name-generator` for surprise-me and reroll intent.
- [ ] Build `/male-dog-name-generator` for male naming intent.
- [ ] Build `/female-dog-name-generator` for female naming intent.
- [ ] Give each page the full template, 900–1,400 words of original content, unique examples, use cases, illustrations, FAQs, and one target keyword.
- [ ] Link each tool from the other tools and relevant content.

**Done when:** every tool page follows the guide template and targets only its own keyword.

## Batch 5 - Blog

- [ ] Build the blog index.
- [ ] Publish 20 posts, either all at launch or in two waves of 10 within the first month.
- [ ] Add a warm-style illustration feature image and 2–3 in-content illustrations to every post.
- [ ] Add breadcrumbs, 3 FAQs, an author box, and links to at least two tool pages per post.
- [ ] Finalize working titles only after quick keyword checks and keep one intent per post.

**Done when:** every post is complete, illustrated, internally linked, and connected to 2+ tool pages.

## Batch 6 - Trust pages and HTML sitemap

- [ ] Build `/about`.
- [ ] Build `/contact`.
- [ ] Build `/write-for-us`.
- [ ] Build `/privacy-policy`.
- [ ] Build `/terms`.
- [ ] Build `/disclaimer`.
- [ ] Build `/sitemap` with links to every tool, post, and information page.
- [ ] Add visible links from the HTML sitemap to `/sitemap.xml` and `/llms.txt`.
- [ ] Verify every footer and page link resolves.

**Done when:** all trust pages and links resolve and the footer’s page links work.

## Batch 7 - Discovery, analytics, and launch assets

- [ ] Generate `/sitemap.xml`.
- [ ] Add `/robots.txt` with the XML sitemap reference and crawler permissions.
- [ ] Add `/llms.txt` with the site summary, tool list, blog index, and contact.
- [ ] Add a 1200×630 Open Graph/Twitter illustration asset for each page type.
- [ ] Add canonicals and consistent trailing-slash behavior.
- [ ] Add analytics and prepare Search Console verification.
- [ ] Validate structured data templates before launch.

**Done when:** sitemaps validate and discovery files are live.

## Batch 8 - QA and launch

- [ ] Complete the guide’s tool and experience acceptance checklist.
- [ ] Complete SEO and structured-data validation.
- [ ] Complete content and trust checks.
- [ ] Complete build, Core Web Vitals, accessibility, responsive, security, and console-error checks.
- [ ] Deploy, verify HTTPS, submit the sitemap, and request indexing for the six tool pages.
- [ ] Record final QA results in `CHANGELOG.md`.

**Done when:** the live domain has zero launch checklist failures and is ready for Search Console follow-up.

