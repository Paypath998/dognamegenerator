# DogNameGen

DogNameGen is a warm, illustration-led dog name discovery website for `dognamegenerator.online`. The planned browser-based tools use curated names, filters, favorites, and original naming guidance for dog owners.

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

The versioned `data/names.v1.json` file contains 600 unique records for the client-side generator. Each record includes gender, life stage, size, personality, style, and a short meaning. Popularity ranks remain `null` until verified source data is available; no ranking values are fabricated.

## Build principles

- The tool is the first interaction on every tool page.
- Every page uses breadcrumbs, a visible FAQ accordion where applicable, schema, and internal links.
- Poppins is the only site font.
- Headings carry the approved colour treatment; body text and card text remain plain cocoa on cream.
- Images are illustration-based, original or licence-free, with descriptive file names and alt text.
- The website is static and the generator runs client-side with no server-side user-data storage.

## Assets and licences

The paw mark, site icons, homepage dog artwork, dog-card illustrations, tool-page benefit illustrations, and blog illustrations are original vector artwork created for this project; they use no third-party images or fonts. `public/sounds/happy-dog-yip.wav` is a short original synthesized sound created for this project and contains no third-party recording. The sound is loaded only after the user generates names while sound is enabled; it is off by default. No external asset licences apply.

## Deployment

Deploy from GitHub to Vercel using the production domain `dognamegenerator.online`. Use HTTPS and redirect the alternate domain form consistently.
