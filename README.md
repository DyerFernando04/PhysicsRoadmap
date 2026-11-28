# Physics Roadmap

**From fundamentals to research.**

Physics Roadmap is an independent, browser-based learning tracker for physics. Explore **56 draft courses and 2,679 learning objectives** across pre-university foundations, undergraduate physics, and graduate physics. Choose a learning path, track topics, build study habits, and resume exactly where you left off.

**Status:** v1.0.0-rc.1 — release candidate. Intended public URL: https://dyerfernando04.github.io/PhysicsRoadmap/ (deployment pending maintainer verification).

## Features

- Searchable curriculum with course, block, unit and topic progress; advisory prerequisites.
- Four predefined learning paths, custom paths, prior knowledge and resume bookmarks.
- Daily goals, scheduled rest days, manually logged learning/review sessions and activity heatmap.
- Historical statistics and 13 derived achievements.
- Responsive desktop/mobile navigation, light/dark/system themes and first-run setup.
- Local storage, versioned JSON backups, safe restore and recovery. No account, backend or application analytics.

The tracker does not provide lessons, solutions, certificates or accreditation. Completion is self-reported and the curriculum remains a draft. Research specializations are planned for after community feedback.

## Quick start

Install Node.js 24 LTS (or a supported Node 22 release >=22.12), then:

```sh
npm install
npm run dev
```

Open the URL printed by Vite. For the production build:

```sh
npm run check
npm run preview
```

Commit the npm lockfile; CI uses `npm ci`. Export backups before switching browser, site origin or device. Do not commit personal backups. Clearing browser data removes local progress. Restore replaces, rather than merges, data.

## Project and feedback

- [Curriculum design and sources](docs/CURRICULUM.md) · [Academic audit](docs/CURRICULUM-AUDIT.md)
- [Architecture](docs/ARCHITECTURE.md) · [Roadmap](docs/ROADMAP.md)
- [Release checklist](docs/RELEASE-CHECKLIST.md) · [Deployment](docs/DEPLOYMENT.md)
- [Report a bug or suggest a topic](https://github.com/DyerFernando04/PhysicsRoadmap/issues/new/choose) · [Contributing](CONTRIBUTING.md)
- [Licensing proposal](docs/LICENSING.md): MIT code / CC BY 4.0 original curriculum, pending maintainer adoption.

GitHub Issues are public. Do not include personal learning data. Real application screenshots will be added after browser acceptance; see [capture instructions](docs/screenshots/README.md).

## Development history

## v0.2.0 — Core tracker preview

Adds selectable and custom learning paths, prior-knowledge marking, level filtering, unit and prerequisite progress, recent-course ordering and required-prerequisite cycle validation. The sample curriculum is unchanged. Storage retains the v0.1 key and reads the old format. Study sessions, goals, streaks and backups remain planned. Local progress is specific to the browser origin; retain the same localhost URL/port when testing updates.

## v0.2.1 — Resume learning

Overview links directly to the saved pending topic or the next unfinished topic after the last normal completion. Use the bookmark beside a pending topic to save it without completing it. Prior knowledge does not move the study point. After finishing the current course, the active path supplies the next unfinished topic. Existing v0.2.0 local progress is preserved.

## Habit tracking (v0.3.0)

Daily goals (time, topics or both), scheduled rest days, study sessions, streaks and a 52-week activity heatmap. Existing topic progress is preserved; habit history starts on the first visit to v0.3.0. Default goal: 60 minutes daily. Goal changes apply tomorrow. Study time is entered manually; prior knowledge and bookmarks do not count as new activity. The browser time zone is saved at migration. Sessions can be deleted, and unchecking a topic corrects its activity record. Data remains local; export/import is planned.

## Statistics and achievements (v0.4.0)

7-, 30- and 90-day statistics, study time by course, learning versus review, cumulative tracked topics, lifetime consistency and academic coverage. Thirteen milestones are derived from the existing records; corrections may change unlocked status. No storage changes or additional dependencies. Historical topic counts exclude prior knowledge and activity before v0.3.0.


## Data management and quality (v0.5.0)

Settings → Data & backup exports a versioned JSON backup and restores validated backups after an explicit confirmation. Restore replaces, not merges, personal data. The previous persisted snapshot is retained in a separate recovery key before restore/reset; if the copy or replacement cannot be written, the operation fails. A recovery copy is local, not a substitute for an external backup. Raw saved snapshots from earlier versions can be imported if valid. Reset requires typing RESET and keeps the current appearance. Storage schema version 1 retains the original browser key and supports unversioned saves from v0.1–v0.4. Unknown future formats are rejected. Unknown curriculum IDs are preserved for future migrations, not mapped automatically.

```sh
npm run curriculum:validate
npm run test:curriculum
npm run check
```

The CI workflow uses `npm ci` and requires a committed `package-lock.json`. Deployment is manual until the curriculum is ready. See [deployment instructions](docs/DEPLOYMENT.md). No user progress is uploaded to GitHub by the application. Do not commit personal backup files.

## v0.6.0 — Level 00 foundations

The five Level 00 courses are now available as draft syllabi. Existing topic IDs are unchanged. See [curriculum design notes](docs/CURRICULUM.md). The Level 01 courses remain previews. The Vitest command is scoped to `tests/` to avoid collecting the separate Node.js curriculum tests.

## v0.7.0 — Introductory Physics

All twelve Level 01 courses now have original draft syllabi; the three existing course previews are expanded without changing previous IDs or titles. Level 00 is unchanged. Existing paths have been expanded; personal custom paths and storage are unchanged. See [curriculum design notes](docs/CURRICULUM.md).

## v0.8.0 — Intermediate Undergraduate Physics

Twelve new Level 02 draft syllabi cover differential equations, mathematical physics, real analysis, analytical mechanics, field-based electromagnetism, special relativity, modern physics, thermodynamics, probability, computational physics and experimental methods. Levels 00–01 are unchanged. Predefined paths are expanded; the undergraduate review path assumes prior foundational knowledge. No new dependencies or storage changes. See [curriculum design notes](docs/CURRICULUM.md).

## v0.9.0 — Advanced Undergraduate Physics

Sixteen new Level 03 draft courses extend the curriculum to advanced mathematical methods, classical and quantum mechanics, electrodynamics, statistical mechanics, nuclear and particle physics, condensed matter, photonics, atomic and molecular physics, computation, inference, experiments and research methods. All earlier course files are unchanged. The four predefined paths are expanded; personal paths and learning data are unchanged. See [curriculum design notes](docs/CURRICULUM.md).

## v0.10.0 — Graduate Physics

Eleven original graduate course drafts complete the planned 56-course core. Level 05 remains a planned expansion with no trackable courses or topics until the community has had a chance to use the core roadmap. All previous courses and personal data are unchanged; undergraduate review deliberately excludes graduate courses. The next milestone is release review and a public GitHub Pages launch, not additional specialization content.
