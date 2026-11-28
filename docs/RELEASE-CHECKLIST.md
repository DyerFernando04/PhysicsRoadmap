# First public release checklist

This RC keeps 56 draft courses and does not implement Level 05 specializations. Structural checks are not independent academic peer review.

## Automated checks
- `npm install` and commit the updated `package-lock.json`.
- `npm run check` (curriculum structure, five Node tests, TypeScript, Vitest, production build).
- `npm run curriculum:audit` (empty nodes, identical normalized topic titles, dependency order and missing prerequisites, except explicitly assumed Level 00 foundations in Undergraduate Review).
- Push to main and require successful Quality checks in GitHub Actions.

## Browser acceptance (not certified by the automated tests)
Use a separate browser profile or private window. Do not reset a personal profile for testing. At desktop 1440×900, mobile widths 320, 375, 390 and 768 CSS px and a real Android Chrome / iOS Safari device where possible:

- [ ] New profile: Overview shows setup; select a path, goal and rest days, save; reload, verify values and no repeated welcome. Skip also works. Older profile opens normally. Open setup again from Settings; historical goals remain unchanged.
- [ ] Navigation: all pages, back/forward, More menu scrolling and Escape, long titles and no page-wide horizontal overflow. Heatmap/table may scroll internally. Check light/dark/system and zoom 200%.
- [ ] Keyboard: Tab, visible focus, skip link, form labels, checkboxes, search and bookmarks. Screen reader announces labels and status. Contrast checks and touch targets on mobile.
- [ ] Curriculum: search a broad term (e.g. `a`), confirm the first 40 results, Show more and level filter; search by topic ID. Open a result and check that it scrolls to the correct topic. Review path order and prerequisites.
- [ ] Mark a new topic, a prior-knowledge topic and a bookmark; reload; check that the resume link and counts are accurate. Record a learning and a review session, check goals, heatmap, statistics and achievements.
- [ ] Export a JSON backup, change a topic, restore, verify previous state; reload. Reject invalid JSON. Verify reset in a disposable profile, and recovery snapshot. Test conflicting browser tabs without overwriting a real profile.
- [ ] Performance: in DevTools Performance record initial render and a broad search; check input responsiveness, scroll and memory with the full catalog. Record device, browser, timings and any bottlenecks.
- [ ] About & feedback: open links, check public issue forms and privacy warning; no test issue needs to be submitted.
- [ ] Capture real screenshots from a clean profile at 1440×900 and 390×844; save `docs/screenshots/overview.png`, `docs/screenshots/curriculum.png`, `docs/screenshots/mobile.png`. Add Markdown image links to README only after the files exist. Do not use a mockup as a screenshot or expose real personal data.
- [ ] Have a physicist review representative objectives in each academic area and evaluate the repeated-title candidates. Correct substantive errors before release or explicitly label the curriculum draft.
- [ ] Confirm licensing and rights; adopt license files per LICENSING.md; check external attribution.
- [ ] Test published origin and a direct hash URL (e.g. `/#/curriculum/course/PHY-01` appended to the project path), reload, CSS/assets, backup transfer from localhost, and the feedback links.

## Release gate
Only after checks pass and the maintainer approves the public draft, set the package and UI version to `1.0.0`, update the lockfile, run checks, commit, and deploy manually following DEPLOYMENT.md. Create a tag/release after confirming the deployed URL. PWA/offline cache and specialization content are deliberately deferred. This project has no analytics; feedback is collected via public GitHub Issues, not silent tracking.
