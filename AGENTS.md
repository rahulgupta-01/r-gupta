# Teaching Portfolio

This repository contains Rahul Gupta's public teaching portfolio. Treat the current source and the owner's latest instructions as authoritative.

## Working in the repository

- Start in the primary Windows checkout at `C:\teaching-portfolio`. Confirm the repository root, branch, working tree, staged changes and remote before editing. The expected origin is `rahulgupta-01/r-gupta`.
- Compare local HEAD with the current GitHub `main` before each change and again before publishing. A cached tracking ref alone is insufficient. Inspect any differences and preserve unrelated work. Fast-forward a clean, behind-only checkout when appropriate.
- Work directly in the primary checkout whenever possible. Never start from an old preview, release copy or generated output. If permissions block an operation, use supported approval prompts or the connected GitHub app. Keep Windows security and sandbox protections intact.
- Read the relevant files first. Keep changes focused. Avoid unrelated refactoring, formatting, dependency upgrades and content changes.
- Prefer Command Prompt or Git Bash for any instructions Rahul needs to run. Handle routine operations directly when permitted. If a fallback is necessary, provide a verified patch or bundle and minimise manual commands.

## Site structure

- Vite builds five HTML entries under `src`. The clean routes are `/`, `/about`, `/experience`, `/classroom` and `/contact`. Keep entries in sync with `vite.config.js`, navigation and the sitemap.
- Shared Handlebars templates and icons live in `src/_partials`. Styles live in `src/css`. Keep shared styles and page-specific styles separate.
- `src/js/navigation.js` swaps the main content while retaining the header and footer. Preserve direct page loads, history, scroll restoration, focus, active links, stylesheet changes, metadata updates and reduced-motion behaviour. Keep contact copy buttons working after dynamic navigation.
- Firebase Hosting serves `dist` with clean URLs. Edit source files and regenerate output through Vite. Keep repository instructions outside the public build.

## Design and content

- Preserve the deep green and warm cream palette, Australian coastal imagery, typography and responsive layout. Use concise, natural Australian English and accessible semantic HTML.
- Present a broad teaching identity. Mathematics is Rahul's first preference. Digital Technologies is his assessed teaching area. Distinguish employment, supervised placements and university coursework. Never invent credentials, experiences or student outcomes.
- Preserve the approved bilingual Acknowledgement of Country in the shared footer verbatim, including the final full stop. Retain the approved public email, phone number and profile links. Keep public contact details discoverable.
- Keep the concise page titles, unique descriptions, favicon, homepage WebSite and Person JSON-LD, robots.txt and sitemap. Use `https://rahulgupta.com.au/` as the canonical origin. Preserve metadata during internal navigation.
- Retain the responsive teaching philosophy dialog, keyboard dismissal and full-size poster link. Preserve the Six Seasons Journal PDF and its stable URL.
- Keep credentials, private records and unpublished student information out of source control. Leave DNS, Google Workspace and hosting configuration unchanged unless explicitly requested.

## Review and testing

1. For website changes, run `npm run dev` from the repository root and provide the actual localhost URL for review. Use HTTP so clean routes and assets resolve correctly.
2. Run `npm run build` and check the generated output. If the default output directory is blocked, use a fresh temporary output directory and disclose the difference.
3. Test affected pages on desktop and mobile. Check direct loads, internal navigation, Back and Forward, scroll position, overflow, broken links and console errors. Check keyboard focus, Escape, mobile menu state, reduced motion and relevant controls.
4. For binary assets, check format, size, contents and SHA-256 across source, build and deployed downloads. An HTTP success code alone cannot verify a file. Confirm the favicon sizes and open the PDF or poster when affected.
5. For documentation-only changes, verify the diff and that the published site output remains unchanged. Report actual checks and any gaps.

## Commit and deployment

- Wait for Rahul's explicit approval before committing or publishing. Approval applies only to the specified changes. A push to `main` deploys to production.
- Review the diff, stage only intended paths and check the staged diff. Never stage everything indiscriminately, discard unrelated work or force-push.
- Publish the approved commit to `main`. If using the GitHub app, verify the resulting commit and synchronise the primary checkout without overwriting local changes.
- Verify the GitHub Actions push workflow for that exact commit. Separately check the deployed site at `https://r-gupta.web.app/` and `https://rahulgupta.com.au/`. Confirm local and remote HEAD match and report any outstanding changes or verification limits.
