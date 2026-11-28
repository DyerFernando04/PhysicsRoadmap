# Academic and structural audit — curriculum 0.6.0

The RC preserves all 56 course files and 2,679 topic IDs and titles. The validator passes; no empty nodes, repeated normalized titles within the same course, invalid required prerequisites or required cycles were found. The four paths are ordered by required dependencies. Undergraduate Review deliberately assumes Level 00 knowledge (eight direct references to foundational courses). No specialization courses are included.

This is a structural and initial editorial review, not independent accreditation or a semantic assessment of every objective. Review the 29 exact-title groups below in context. Some represent increasing rigor or distinct applications (e.g. proof in real analysis vs use in calculus; classical vs quantum radial potential); others may benefit from clarification. No topic was deleted, merged or reassigned because doing so could invalidate learning history. Future revisions should preserve IDs for unchanged objectives and document migrations for substantive changes. Near-duplicates with different wording are not detected by this exact-title audit.

Run `npm run curriculum:audit -- --full` to reproduce the detailed report. Validation timings are machine-specific and do not measure browser rendering.

| Repeated title | Topic IDs and unit context |
|---|---|
| Increasing and decreasing intervals | FND-03-T007 (Graph properties) / MAT-01-T035 (Qualitative analysis) |
| Phase shifts | FND-03-T042 (Periodic graphs) / PHY-14-T030 (Partial waves) |
| Independent and dependent variables | FND-04-T016 (Physical models) / EXP-01-T025 (Data visualization and fitting) |
| Density and pressure | FND-04-T033 (Matter and thermal phenomena) / PHY-02-T029 (Hydrostatics) |
| Proof by contradiction | FND-05-T016 (Mathematical reasoning) / MAT-07-T003 (Formal reasoning) |
| Absolute and relative error | CMP-01-T039 (Numerical error) / CMP-02-T003 (Numerical error) |
| Repeatability and reproducibility | EXP-01-T006 (Measurement design) / EXP-04-T029 (Quality and safety) |
| Background measurements | EXP-01-T034 (Design and interpretation) / EXP-03-T016 (Acquisition practice) |
| Intermediate value theorem | MAT-01-T016 (Continuity on intervals) / MAT-07-T030 (Continuity) |
| Extreme value theorem | MAT-01-T017 (Continuity on intervals) / MAT-07-T031 (Continuity) |
| Rolle's theorem | MAT-01-T033 (Qualitative analysis) / MAT-07-T035 (Differentiability) |
| LU factorization | MAT-03-T012 (Matrix algebra) / CMP-02-T027 (Solving systems) |
| Continuous charge distributions | PHY-03-T005 (Charge and field) / PHY-07-T001 (Charge and potential) |
| Kelvin-Planck and Clausius statements | PHY-04-T033 (Second law) / PHY-10-T013 (Reversibility and entropy) |
| Spectral resolution | PHY-05-T034 (Optical quantities) / PHY-19-T040 (Optical measurements) |
| Vectorization and memory layout | CMP-02-T055 (Implementation practice) / CMP-03-T037 (Efficient implementation) |
| Atomic emission spectroscopy | EXP-03-T037 (Modern physics experiments) / EXP-04-T014 (Optical and quantum experiments) |
| Initial and boundary data | MAT-05-T002 (Formulation) / MAT-08-T003 (Classification and well-posedness) |
| Effective radial potential | PHY-06-T030 (Two-body reduction) / PHY-13-T032 (Central potentials) |
| Invariant mass reconstruction | PHY-08-T034 (Collisions and decays) / PHY-17-T002 (Relativistic reaction analysis) |
| Inverse-transform sampling | STA-01-T038 (Simulation) / CMP-03-T025 (Monte Carlo methods) |
| Type I and Type II errors | STA-01-T052 (Uncertainty and tests) / STA-02-T024 (Intervals and tests) |
| Sensitivity analysis | CMP-03-T023 (Optimization and inverse problems) / GRD-10-T040 (Verification and validation) |
| Retarded and advanced Green functions | MAT-08-T019 (Green-function methods) / GRD-03-T032 (Field solutions) |
| Casimir operators | MAT-09-T040 (Groups in physics) / GRD-09-T029 (Lie theory) |
| Lippmann-Schwinger equation | PHY-14-T026 (Scattering formalism) / GRD-01-T023 (Scattering operators) |
| Occupation-number representation | PHY-14-T040 (Many-particle states) / GRD-01-T028 (Many-particle methods) |
| Hartree-Fock approximation | PHY-20-T008 (Many-electron atoms) / GRD-01-T030 (Many-particle methods) |
| Posterior predictive checks | STA-02-T038 (Computational inference) / GRD-11-T027 (Bayesian modeling) |
