# Architecture v0.1

- `curriculum/`: versioned academic JSON; stable course, block, unit and topic IDs. Five Level 00, twelve Level 01, twelve Level 02, sixteen Level 03 and eleven Level 04 course drafts. Level 05 is a planned expansion and has no trackable topics. Do not recycle IDs.
- `src/app/`: HashRouter and theme lifecycle.
- `src/layouts/`: responsive navigation and app shell.
- `src/features/`: page-specific components.
- `src/components/ui/`: shared interface components.
- `src/domain/`: pure calculations independent of React.
- `src/services/`: curriculum parsing and storage access.
- `src/stores/`: Zustand, one source of truth for current learning data.
- `src/styles/`: theme tokens, responsive styling and Tailwind entry.
- `tests/`: automated tests.

The sample store persists completed topic IDs and ISO timestamps plus the theme. Percentages are derived from curriculum IDs and completion records. The current storage key is deliberately preview-scoped (`physics-roadmap:phase-01:v1`); migration to a stable format must be explicit. Zod validates the course shape at startup and duplicate IDs and missing prerequisites are checked. Full schema/version validation, cycle detection and build-time validation remain planned.

The CSS uses centralized semantic tokens and regular CSS for the initial design; Tailwind is configured for future components. Relative Vite base and hash routes prepare for static hosting. No deployment pipeline yet.

## Next decisions

Finalize the curriculum and permanent progress schema; design activity events, local-day semantics, goal history, backup, migrations, and cross-tab consistency before implementing the habit engine. Confirm project licensing before publishing.
