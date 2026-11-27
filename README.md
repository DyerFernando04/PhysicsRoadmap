# Physics Roadmap

From fundamentals to research. An open-learning tracker for physics, starting with a development preview (v0.2.0).

## Run locally

Install Node.js 24 LTS (or a compatible Node.js 22 release >=22.12) and npm. From the repository root:

```sh
npm install
npm run dev
```

Open the URL printed by Vite (normally http://localhost:5173). Stop the server with Ctrl+C.

```sh
npm run typecheck
npm run test
npm run build
npm run preview
```

The first installation generates `package-lock.json`; commit it after validating the dependencies. No dependencies or production build are included in this archive. The npm registry was unavailable in the generation environment, so the React build and Vitest suite have not been executed there.

## Scope

- Responsive desktop sidebar and mobile navigation; seven routes using HashRouter.
- Light, dark and system appearance, saved locally.
- Four draft courses, 36 sample topics; search, expandable blocks, checkboxes, progress and basic prerequisites.
- LocalStorage preview for topic completion and appearance; real progress displayed on Overview and Statistics. No fabricated history.
- Activity, daily goals, streaks, achievements, path selection, backup, and the full curriculum are not yet implemented. The visible roadmap and activity placeholders are illustrative, not working features.

This is a development preview. Do not depend on it for irreplaceable long-term progress: backup and migrations are not yet implemented. Clearing browser data will remove local progress. Multiple tabs may overwrite one another. No public GitHub repository or deployment is created by this archive.

See `docs/ARCHITECTURE.md` and `docs/ROADMAP.md`.

## v0.2.0 — Core tracker preview

Adds selectable and custom learning paths, prior-knowledge marking, level filtering, unit and prerequisite progress, recent-course ordering and required-prerequisite cycle validation. The sample curriculum is unchanged. Storage retains the v0.1 key and reads the old format. Study sessions, goals, streaks and backups remain planned. Local progress is specific to the browser origin; retain the same localhost URL/port when testing updates.
