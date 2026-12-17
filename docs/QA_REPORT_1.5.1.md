# QA Report — MSIM 1.5.1

## Full gameplay simulations
- MFE, 18 months: completed three academic terms, 36 credits, 12 Core credits, 18 elective credits, 6-credit Capstone, GPA threshold and graduation audit. Passed.
- MPP, 24 months: completed four academic terms, 42 credits, policy Core pool, term-specific course availability, prerequisites and Policy Practice Capstone. Passed.
- MSAI: verified AI510 and AI520 appear in the program's elective catalog. Passed.

## Defects found and fixed
- Core credits above the program minimum were not offsetting the elective-credit requirement. Fixed the degree audit formula to use actual earned Core credits, while preserving the minimum Core threshold.
- MFE could not select several finance courses as program electives and was incorrectly consuming cross-disciplinary bridge credits. Added FIN580, FIN585 and FIN586 to the quantitative-finance elective pool.
- Chinese mode lacked translations for program and course titles. Added mappings for all 39 program names and 152 course titles.

## Regression suite
- Build and standalone generation: passed.
- 39 Master's programs / 152 courses / 16 campuses: passed.
- Bilingual labels, batch registration, Core pools, career and cross-disciplinary PhD: passed.
- Full MFE and MPP graduation playthrough: passed.
- Master's-only boundary: passed; no playable PhD or undergraduate degree.
