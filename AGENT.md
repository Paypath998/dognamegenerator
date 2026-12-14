# Permanent Agent Rules

This guide is the specification for every future batch. Complete and verify one batch before starting the next, and update `CHANGELOG.md` after every batch.

## Author and contact

- **Author:** Tahir Faheem
- **Contact email:** supportwebmaster899@gmail.com
- **WhatsApp for development or marketing:** https://api.whatsapp.com/send?phone=923014077533

## Required stack

- Node.js
- Next.js App Router
- React
- TypeScript
- SSG for every page
- Client-side local JSON name database
- Tailwind CSS or CSS modules
- One design-token file
- Vercel deployment

## Page and content rules

- Build only the pages specified in the guide.
- Use one target keyword per page and never duplicate another page’s intent.
- Put the tool first in the hero section of every tool page.
- Every tool page opens with a usable above-the-fold tool.
- Generate six names per click.
- Regenerate names without repeats until the filtered pool is exhausted.
- Favorites persist in localStorage and support copy and share.
- The name database has 600+ entries and enough balance that every filter combination returns at least 18 names.
- Tool pages contain 900–1,400 words of original content.
- Blog posts contain 900–1,500 words and must link to at least two tool pages.
- Never invent usage numbers, rankings, popularity claims, or feature claims.
- Do not claim the tool is AI-powered.
- Do not mention the prohibited competitor brand term anywhere in site code or content.
- Keep American English, including “puppy” and “favorite”.
- Use original text and assets only; record every illustration and sound licence in `README.md`.

## Typography and visual system

- Poppins is the font everywhere.
- Load Poppins once in the root layout with `next/font/google` and weights 400, 500, 600, 700, and 800.
- Never set another font family.
- Minimum body text size is 16px on mobile.
- Use warm cream `#FFF6EA` as the background.
- Use caramel `#C96A24`, amber `#F2A950`, cocoa `#3A2415`, and teal `#1F8A8C` only as approved.
- H1 uses the warm caramel-to-amber gradient with a solid fallback.
- H2 is caramel.
- H3 is teal.
- All body text, paragraphs, cards, labels, normal text, and footer text stay plain dark cocoa on cream.
- Never use colourful body text or colourful card text.
- Use 16–24px card and button radii and soft shadows.
- Use transparent, warm, illustration-based artwork wherever images are needed.
- Never use stock photos or watermarks.
- Add reduced-motion support and honor `prefers-reduced-motion`.
- Keep the dog animation lightweight and use lightweight sound clips under 100 KB.
- Sound plays only after a user action, is off by default, is muteable, and remembers its choice.

## Hero and tool behavior

- On every tool page, place the H1, short promise, animated dog, filters, and Generate button in the hero.
- The animated dog must move; a static image is not acceptable.
- Floating name chips and paw/heart shapes drift around the hero.
- Rotating dog cards rotate slowly and pause on hover or touch.
- “Generate Names” triggers a happy hop and optional happy-dog sound.
- Filters include male/female/puppy quick chips and advanced size, personality, and style options.
- Results include name, meaning, gender, life-stage tags, personality line, heart, and copy button.
- The mobile Generate button is full-width and remains visible in the hero.
- Tap targets are at least 44px.

## Required page template

Every tool page must use this section order:

1. Hero and tool
2. Breadcrumbs
3. Answer-first overview
4. Benefits
5. How-to guide
6. Naming method
7. Examples table
8. Name-fit accuracy
9. Details and relationships
10. Use cases
11. More tools
12. FAQ accordion
13. Security and privacy
14. Get in touch

Use one H1, H2 sections in a logical sequence, and H3 only inside sections. Never skip heading levels or use headings only for styling.

## Breadcrumbs

- Show visible breadcrumbs on every page except the home page.
- Use real links and a small paw separator.
- Match BreadcrumbList JSON-LD exactly to the visible breadcrumb path.
- Blog breadcrumb format is `Home > Blog > Post title`.

## FAQ accordion

- Every page that contains an FAQ uses real `<button>` elements with `aria-expanded`.
- The question is always visible.
- Pressing `+` opens the answer; pressing `-` closes it.
- Answers are present in the HTML and support keyboard interaction.
- Only one answer open at a time is acceptable.
- FAQ JSON-LD must match visible questions and answers word for word.

## Schema

Generate JSON-LD from the same data that renders visible content.

- Home: WebSite and Organization
- Tool pages: WebPage or WebApplication
- Every page except home: BreadcrumbList
- Tool pages and blog posts: FAQPage
- Tool pages: HowTo and ItemList
- Blog posts: BlogPosting and Person
- Author: Tahir Faheem
- Validate every template in Rich Results testing before launch and after schema changes.

## Internal linking

- No page may be orphaned.
- Every page links out contextually and is linked from at least two other pages.
- Header links: Home, Puppy, Male, Female, Random, Pet, and Blog.
- Footer links include all tools, Blog, About, Contact, Write for Us, Privacy, Terms, Disclaimer, and HTML Sitemap.
- Tool pages link the five sister tools, relevant contextual pages, and relevant blog posts.
- Blog posts link the matching tool in the first third, one sister tool, and 2 related posts.
- Use descriptive anchor text and never use a page’s own target keyword as a link back to itself.
- When adding a page, update the navigation or a hub, HTML sitemap, XML sitemap, and `llms.txt` in the same commit.

## Illustration and SEO requirements

- Every major section that benefits from an image uses an original illustration.
- Use descriptive, keyword-aware file names and alt text.
- Set width and height; lazy-load below-the-fold images.
- Prefer WebP or AVIF.
- Use unique title tags and meta descriptions.
- Keep title tags at 60 characters or fewer.
- Keep meta descriptions at 140–160 characters.
- Include the target keyword naturally in the H1 and relevant H2 headings.
- Add canonical URLs and consistent trailing slashes.
- Add branded 1200×630 Open Graph and Twitter card images.
- Refresh popular-name content yearly.
- Add answer-first content that starts with a short direct answer.

## Sitemaps and trust pages

- `/sitemap` is the HTML sitemap and contains links to `/sitemap.xml` and `/llms.txt`.
- `/sitemap.xml` is generated and submitted to Search Console.
- `/robots.txt` references the XML sitemap and allows approved crawler access.
- `/llms.txt` contains the site summary, tool list, blog index, and contact.
- Build About, Contact, Write for Us, Privacy Policy, Terms, and Disclaimer pages.
- Add a cookie-consent banner before ads or analytics cookies.
- Never place ads over the tool or make ads resemble buttons.

## Footer

- Use the warm pattern background.
- Include the DogNameGen logo and short free-tool promise.
- Include tool links, Blog, company links, Write for Us, and HTML Sitemap.
- Show `supportwebmaster899@gmail.com`.
- End with exactly: “Made with ❤️ by Web Master Team”

## Responsive, accessibility, and performance

- Support 320px to 1440px+ viewports.
- Keep the hero usable one-handed on mobile.
- Maintain AA colour contrast and visible keyboard focus.
- Add labels to icon buttons.
- Add descriptive alt text.
- Keep sound off until user action.
- Target mobile LCP under 2.5 seconds, CLS near zero, and INP under 200ms.
- Reserve layout space for images and cards.
- Use HTTPS and security headers.
- Do not store user data on the server.
- Keep dependencies updated and avoid console errors.

## Verification

Before any commit or batch completion:

- Run lint and build.
- Verify mobile and desktop behavior.
- Verify all links and schema.
- Verify FAQ open/close and keyboard behavior.
- Verify favorites, copy, share, mute, and regeneration behavior.
- Verify all sitemap and robots files.
- Verify no invented claims or prohibited terms appear.
- Record batch results in `CHANGELOG.md`.
