# Crispen Gari — personal website

A 2027 portfolio and research blog for Tinashe Crispen Garidzira, AI researcher, full-stack developer and creator of Axonella and dataloom. The site retains the original dark charcoal palette and green terminal accent, along with the original photography.

## Run locally

Use Node.js 22.12+ (or supported Node.js 20.19+) and npm.

```bash
npm ci
npm start
```

Open the URL printed by Vite (normally http://localhost:5173).

## Build and preview

```bash
npm test
npm run build
npm run preview
```

The production website is in `dist/`. A built version is included in this ZIP so it can also be deployed without installing dependencies. Serve the directory through a web server. Do not open its HTML directly with a file URL because the site uses a client-side router and root-relative assets.

Deploy the contents of `dist/` to the website root. In CI or managed hosting, use `npm ci` as the install command, `npm run build` as the build command, and `dist` as the output directory. This replaces the original Create React App output directory (`build`). The included `_redirects` file supports SPA routing on hosts that recognise that convention. For other hosting providers, configure unknown paths to return `index.html` so React Router can display the custom 404 page. No backend or API credentials are required.

## Edit the content

- `src/data.ts` — project cards, packages, profile links and technology stack.
- `src/Blog.tsx` — homepage layout, biography, research focus, featured Axonella example and contact details.
- `src/console.mjs` — local demo tables and supported read-only query syntax. This is a query simulator, not a live dataloom database.
- `src/index.css` — layout, responsive styles and colour variables.
- `public/` — portrait, PairScaleNet architecture illustration, local fonts and site metadata files.
- `index.html` — social sharing metadata, canonical URL and structured data.

The PairScaleNet-Small image is taken from the author's own Axonella documentation. The supplied portraits are preserved in the public assets. Inter, Space Grotesk and DM Mono are bundled with their respective SIL Open Font License notices.

The Axonella example uses three example target classes and a frozen pretrained backbone. The medical weights and applications are for research and have not been clinically validated.

## What's changed

- Updated the introduction and 2027 research focus around uncertainty-aware breast ultrasound classification.
- Featured Axonella, with verified release details, a documented transfer-learning example and links to its docs, PyPI and repository.
- Added dataloom, helperfns, pigmenta and a filterable collection of research and application projects.
- Added ten named professional, research, developer and social profiles.
- Preserved the SQL console as a local read-only demo with example queries and accessible controls.
- Retained React and TypeScript while migrating from react-scripts to Vite and npm's lockfile. No animation or CSS framework is required.
- Added mobile styles, local fonts, metadata, sitemap, custom 404 and reduced-motion support.
