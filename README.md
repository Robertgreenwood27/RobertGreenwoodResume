# Robert Greenwood — Professional Portfolio

An editorial portfolio for a technical support professional and independent builder. Next.js App Router, TypeScript, Tailwind CSS, Lucide icons, and primarily static server-rendered pages. No database, authentication, form backend, analytics, or external runtime services are required.

## Run locally

Use Node.js 20.9 or newer (validated here with Node 26) and npm:

```sh
npm ci
npm run dev
```

Visit http://localhost:3000. For a production run:

```sh
npm run lint
npm run typecheck
npm test
npm run build
npm start
```

Development and production builds explicitly use Next.js's supported Webpack builder. The default Turbopack build did not complete in the restricted execution environment. There is no framework replacement or custom server.

## Editing content

- `src/content/portfolio.ts`: identity, availability, contact links, recognition, projects and case-study fields, knowledge categories, process steps, AI disclosure, timeline.
- `src/content/review.ts`: private editorial drafts and uncertain technology classifications. Never imported by public routes.
- `CONTENT_REVIEW.md`: missing facts, review tasks, and recommended assets. Not served as a web page.
- `src/content/metadata.ts`: URL validation and shared metadata helper.
- `src/app/globals.css`: visual tokens, typography, layout, responsive breakpoints, focus states, reduced-motion support.
- `src/components/`: reusable navigation, project cards/illustrations, filtering, process exploration, contact and footer.
- `src/app/`: home, project collection, dynamic project records, knowledge, thinking, AI, experience, contact, not-found, sitemap, robots, favicon, and generated Open Graph image.

To add a project, add a typed entry to `projects`. Its route, collection card, and sitemap entry are generated automatically. Case study sections appear only when content is supplied; never fill missing facts with plausible inventions. All eleven case-study fields are supported. Existing project records deliberately remain short where the source brief is short.

Contact configuration example (replace with real values only):

```ts
contact: {
  email: null,    // approved public email
  linkedin: null,// complete approved HTTPS profile URL
  github: null,  // complete approved HTTPS profile URL
  resume: null,  // e.g. '/robert-greenwood-resume.pdf' after adding the final file
}
```

Null values produce no fake links or disabled download buttons. Local fonts are self-hosted Latin WOFF2 files, loaded and preloaded with `next/font/local`, with licenses beside the files. The illustrative SVGs are original code assets and explicitly labeled as concepts. They do not represent actual application screens. Actual project images have not been supplied.

## Design and accessibility

Pure black background, off-white type, dark red accents (rules, hover states, a few italic words). Cormorant Garamond for display type, Manrope for body text. Motion: Lenis smooth scrolling, slow scroll-triggered fade-ups (`data-reveal`, see `src/components/motion.tsx`), and a page fade (`src/app/template.tsx`). All motion is disabled under prefers-reduced-motion. Reusable CSS tokens are defined in `:root`. Responsive layouts cover mobile, tablet, and desktop. The navigation switches to a button-driven menu on mobile/tablet, using `aria-expanded` and `aria-controls`. There is a skip link, semantic navigation and landmarks, visible keyboard focus, labeled filter buttons, a live result count, and reduced-motion support. The process walkthrough is button-driven and does not depend on hover, dragging, or animation.

## Deploy to Vercel

1. Finish the launch tasks in `CONTENT_REVIEW.md`, including contact details and content approval.
2. Push this directory to your own Git repository and import it into Vercel.
3. Select the **Next.js** framework preset. Use this directory as the project root. The default install (`npm ci`), build (`npm run build`), and Next.js output settings apply. Do not set a custom output directory.
4. Set `NEXT_PUBLIC_SITE_URL` to the final production origin, such as your actual `https://…` domain, with no path. Rebuild when it changes.
5. Deploy and verify the production routes, real contact links, résumé, Open Graph preview, `/robots.txt`, and `/sitemap.xml`.

Without the production URL, the site deliberately uses `noindex`, disallows crawling, emits an empty sitemap, and omits canonical links. No domain is fabricated. The URL must be present at build time. Keep Vercel preview deployments protected or set their environment URL policy appropriately; a production-origin setting is not a substitute for access controls.

This task builds a local repository and documents deployment. No external hosting account or public publication has been configured.

## Verification

`VALIDATION.md` records checks and their limits. `npm test` runs DOM interaction tests for filtering, process exploration, responsive-menu state and keyboard behavior, and URL validation. It does not emulate visual viewport layout. To repeat the HTTP route check against a running server:

```sh
node scripts/check-site.mjs http://localhost:3000
```

For the route check's production-origin mode, build with the real environment variable first and set `EXPECTED_SITE_ORIGIN` when running the script. Browser interaction and viewport QA remain separate from these HTTP checks.
