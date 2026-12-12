# Validation record

Initial implementation: December 3, 2026.

## Passed

- `npm run lint`: no errors or warnings.
- `npm run typecheck`: TypeScript passes, including route components and DOM tests.
- `npm test`: all project-category filters and result counts; process next steps, direct selection, completion and reset; menu open/close, Escape-key closing and focus return, link closing, active route state; missing, invalid, non-HTTP, and valid site-URL handling.
- `npm run build`: Next.js 16.5.0 production build passes with Webpack. Content routes are prerendered. No metadata warnings in the final build.
- Production application started successfully from `/home/arris/Projects/jobs/portfolio` on local port 3120.
- HTTP smoke checks pass for all 15 content routes: home, six main sections, and eight project records.
- Every content page has one H1, the main skip-link target, page title, and consistent unconfigured-origin indexing behavior.
- All public internal navigation links and fragment targets resolve to known pages/anchors.
- Open Graph PNG, SVG favicon, robots, sitemap, and unknown-project 404 responses verified.
- No draft placeholder strings or editorial backlog data found in rendered page HTML.
- npm dependency audit at installation: zero reported vulnerabilities.

## Verification limits

The computer-use tool reported “The browser access host is unavailable” and returned no browsers. Real-browser screenshots, rendered viewport measurements, mouse/touch testing, full keyboard traversal, and assistive-technology testing could not be performed. DOM interaction tests and source inspection are useful checks but do not establish visual or accessibility conformance.

Responsive CSS has desktop, tablet, and mobile layouts, including a menu below 900px, stacked content below 700px, responsive typography, visible focus styles, and reduced-motion support. These are implemented, not browser-verified.

Before launch, use a real browser at 320, 375/390, 768, 1024, and 1440px, checking:

- No horizontal overflow or clipped headlines, navigation, cards, diagrams, and case-study content.
- Menu opens and closes, closes after following a link, and returns focus on Escape.
- Project filters and process controls work with Tab, Enter, and Space.
- Skip-to-content lands on main; focus remains visible; anchors clear the sticky header.
- Touch targets, 200% zoom, text enlargement, reduced motion, and content order remain usable.
- Actual email, profile, résumé, domain, canonical, and sharing links after they are supplied.

The public contact details, final résumé, exact dates, full case-study evidence, and uncertain technology classifications remain intentionally unset. See `CONTENT_REVIEW.md`. With no production origin configured, robots disallows crawling, pages are `noindex`, and sitemap has no URLs. Production-origin behavior is implemented and URL-validation-tested; final-domain integration must be checked after configuration.
