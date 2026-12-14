# DogNameGen

DogNameGen is a warm, illustration-led dog name discovery website for `dognamegenerator.online`. It provides free browser-based naming tools, curated name meanings, filters, favorites, and original naming guidance for dog owners.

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
npm run lint
npm run build
```

## Build principles

- The tool is the first interaction on every tool page.
- Every page uses breadcrumbs, a visible FAQ accordion where applicable, schema, and internal links.
- Poppins is the only site font.
- Headings carry the approved colour treatment; body text and card text remain plain cocoa on cream.
- Images are illustration-based, original or licence-free, with descriptive file names and alt text.
- The website is static and the generator runs client-side with no server-side user-data storage.

## Assets and licences

The paw mark and site icons in this foundation are original, simple vector artwork created for this project; they use no third-party images or fonts. Licence details for illustrations and sound clips must be recorded here before those assets are added. AI-generated or licence-free assets only may be used, and all copied or external assets require a clear source and licence.

## Deployment

Deploy from GitHub to Vercel using the production domain `dognamegenerator.online`. Use HTTPS and redirect the alternate domain form consistently.
