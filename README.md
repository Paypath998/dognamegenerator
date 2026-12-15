# DogNameGen

DogNameGen is a warm, photo-led dog name discovery website for `dognamegenerator.online`. The browser-based tools use curated names, filters, favorites, and original naming guidance for dog owners.

## Author

- **Author:** Tahir Faheem
- **Contact:** supportwebmaster899@gmail.com
- **Development or marketing WhatsApp:** https://api.whatsapp.com/send?phone=923014077533

## Tech stack

- Node.js
- Next.js App Router
- React
- TypeScript
- CSS with a shared design-token stylesheet
- Static generation (SSG)
- Local JSON name database
- Vercel deployment
- Poppins via `next/font/google`

## Local development

Use Node.js with npm from the repository root.

```powershell
npm install
npm run dev
```

Open `http://localhost:3000`.

Before deployment, run:

```powershell
npm test
npm run lint
npm run build
```

## Name database

The versioned `data/names.v1.json` file contains over 600 unique records for the client-side generator. Each record includes gender, life stage, size, personality, style, and a short meaning. Popularity ranks remain `null` until verified source data is available; no ranking values are fabricated.

## Build principles

- The tool is the first interaction on every tool page.
- Every page uses breadcrumbs, a visible FAQ accordion where applicable, schema, and internal links.
- Poppins is the only site font.
- Headings carry the approved colour treatment; body text stays readable on warm cream, with colourful name-card titles.
- Real dog photos are downloaded into `public/images/real-dogs/`, optimized on delivery with `next/image`, and described with meaningful alt text.
- A rotating pool of 47 locally stored dog photos supports the generator, photo strip, editorial features, and footer.
- The homepage, five generator pages, and 20 blog posts include at least 2,000 visible words of page-specific guidance below their primary tools or article introductions.
- The website is static and the generator runs client-side with no server-side user-data storage.

## Assets and licences

The paw mark, site icons, and non-dog tool-interface icons are original artwork created for this project. All dog imagery uses locally stored real dog photos sourced from Unsplash; source URLs and filenames are listed in `CREDITS.md`. The images are served through Next.js `Image` for responsive optimization, including the blog's in-content photos. Open Graph images are rendered as 1200×630 PNGs with Next.js `ImageResponse` and include a local real dog photo. The Poppins font files are from [Google Fonts' Poppins family](https://github.com/google/fonts/tree/main/ofl/poppins) and are distributed under the SIL Open Font License included at `assets/fonts/OFL.txt`; local font copies are used only when rendering those images. The site UI loads Poppins through `next/font/google`. `public/sounds/happy-dog-yip.wav` is a short original synthesized sound created for this project and contains no third-party recording. The sound is loaded only after the user generates names while sound is enabled; it is off by default.

## Deployment

Deploy from GitHub to Vercel using the production domain `dognamegenerator.online`. Use HTTPS and redirect the alternate domain form consistently.
