# Content review — Robert Greenwood

This is an editorial checklist, not website content. Nothing in this file is rendered by the public routes. The initial site uses Robert's supplied brief as its factual source; no employment records, code repositories, metrics, or external profiles have been independently verified.

## Before sharing publicly

- [ ] Review every public statement in `src/content/portfolio.ts` and the page presentation.
- [ ] Supply the public email, LinkedIn URL, GitHub URL, and final résumé. Set `profile.contact` in `src/content/portfolio.ts`. Null entries are omitted, with a neutral availability message rather than broken links.
- [ ] Put the approved résumé in `public/` and set `resume` to its path. Review its metadata and personal information before publishing. A phone number and street address are not included by default.
- [ ] Set `NEXT_PUBLIC_SITE_URL` to the actual production origin and rebuild. Without it, search indexing is disabled, the sitemap is empty, and no canonical domain is invented.
- [ ] Complete desktop/mobile browser and keyboard QA. The browser connection was unavailable during initial implementation; see `VALIDATION.md` for the checks actually performed.
- [ ] Review workplace-project descriptions for employer permission and confidentiality. Do not attach internal screens, customer data, source code, operational details, or proprietary documents without authorization.

## Career and recognition

- [ ] Confirm employment start/end dates and dates of progression to Level 3 Account Management Representative. No exact dates have been invented.
- [ ] Confirm the official title, Spectrum organization naming, and current employment status. Public copy does not assert exact dates or an end date.
- [ ] Confirm Gold Award wording, year, context, and whether an approved award image can be shared.
- [ ] Confirm the top 2% recognition's period, population, and criteria. The public site says only “top 2% performance recognition”; it does not claim an ongoing ranking or ranking across all Spectrum employees.
- [x] A supervisor nominated Robert for a company award for building Sidekick (repo `choiceinorder`); the award came with $500. Corrected by Robert 2026-12-12.
- [ ] Identify which internal tools were adopted by others. The general adoption claim is not attributed to a specific project without confirmation. No adoption counts or time savings are invented.
- [ ] Supply the organization, role, paid/volunteer context, and dates for previous two-way radio work.
- [ ] Confirm official bootcamp/provider names and completion dates. MedCerts PC Technician and CompTIA A+ coursework are not presented as certifications.
- [ ] CompTIA A+ examinations are pending. Update the site to certified only after both exams have been passed and Robert confirms the credential.
- [ ] Supply dates for significant independent projects if they belong in the timeline. The current timeline groups experience without suggesting precise chronology of concurrent projects.

## Technical knowledge categorization

`knowledge` in `src/content/portfolio.ts` is the editable public classification. The separate `src/content/review.ts` holds candidates and is never imported by public routes.

- [ ] Review the four categories: professional, independent, foundational, and currently learning.
- [ ] Review whether each active-learning topic is still current. No numerical proficiency scores are used.
- [ ] Supply specific project evidence and choose the appropriate category for JavaScript, TypeScript, HTML, CSS, React, Next.js, Tailwind CSS, Supabase, relational databases, SQL, REST APIs, JSON, Git, GitHub, Vercel, Stripe, Windows, Linux, networking, and virtual reality.
- [ ] React currently appears only as front-end development coursework. Do not infer employment proficiency from course completion.
- [ ] Supabase and Stripe are not inferred from e-commerce or from familiarity with a framework. Do not attribute a project stack without confirmation.
- [ ] The technologies used to build this portfolio are not automatically added as personal proficiency claims.
- [ ] Three.js is linked to Vesper as explicitly supplied, without asserting advanced expertise.

## Reusable case study template

The schema lives in `src/content/portfolio.ts` (`CaseField`, `caseLabels`, and `Project.sections`). `src/content/review.ts` provides an empty draft. Add only confirmed values to `sections`; absent fields are omitted from the public record. The template supports every field below:

- [ ] The problem
- [ ] Why it mattered
- [ ] My initial observations
- [ ] My approach
- [ ] Technologies and tools used
- [ ] How AI contributed (tools, generated work, direction, review, validation)
- [ ] Challenges and troubleshooting (a concrete failure, investigation, and fix)
- [ ] The resulting solution (current status, working scope, limitations)
- [ ] Measurable outcomes with source and measurement period, where verified
- [ ] What I learned, in Robert's own words
- [ ] What I would improve

The public records are concise overviews, not fabricated detailed case studies. General AI use is disclosed; the precise contribution to each project remains unconfirmed.

| Project | Confirmed scope from brief | Information and assets to request |
| --- | --- | --- |
| Sidekick | Independently developed representative productivity tool | Sanitized problem walkthrough, features, stack, status, specific contribution, AI role, permitted demonstration, adoption evidence if applicable |
| Thermal Note | Learning application exploring retention, fading notes, spaced repetition, study tools | Approved screenshots/demo, precise behavior, stack, implementation decisions, limitations; no efficacy claim without evidence |
| Black Widow Museum | Educational web experience combining research and interactive 3D | Screenshots, approved live link, stack, source references, model/media credits, accessibility of 3D content |
| Vesper | Virtual spider exploring procedural motion, inverse kinematics, web physics, Three.js | Short movement capture, approved demo, parameter explanation, implementation/AI contributions, limitations and lessons |
| Xuvia | Independent e-commerce involving web development, products, payments, operations | Approved live URL/screenshots, confirmed stack, personal responsibilities, status, safe demo without customer/payment information; no revenue claims |

## Visual assets and publication

- [ ] Replace concept illustrations with approved real screenshots or videos when available. Existing diagrams are original SVG topic illustrations explicitly labeled “CONCEPT ILLUSTRATION”; they are not evidence of project interfaces or measured performance.
- [ ] Review the abstract Scorecard diagram. It is a conceptual motif, not an actual performance chart.
- [ ] Confirm ownership/licensing and redact sensitive details in every asset before adding it. Use optimized images with meaningful alternative text, dimensions, and `next/image`.
- [ ] Decide whether any repository or live demo can be linked. No source-code publication is assumed.
- [ ] Test the final domain's canonical URLs, social sharing image, sitemap, and robots after configuring the production origin.
- [ ] Verify all contact and résumé links after adding them. Do not substitute guessed profile URLs.
