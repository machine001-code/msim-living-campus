# QA Report — MSIM 1.6.0

- Build: passed.
- Data validation: 39 Master's programs, 194 courses, 16 campus settings.
- Program display names: standardized; stable program IDs preserved.
- Program-specific elective pools: 14 programs have dedicated specialization pools. All 39 programs now have individually defined Core pools, Core-credit thresholds and capstone requirements.
- New specialization electives: 24, all ordinary electives and excluded from Core by default. Added program-specific capstone records for 17 tracks.
- Program-specific course classification: regression tests verify correct project mapping, registration eligibility and non-Core status.
- Cross-program handling: a dedicated MFE elective is recognized as a bridge elective in MFin rather than mislabelled as MFin's own specialization.
- Full MFE degree playthrough: 18-month track, 36 credits, Core overage offsets ordinary elective requirement, capstone and GPA audit passed.
- Full MPP degree playthrough: 24-month track, 42 credits, policy-specific courses and capstone audit passed.
- MSAI catalog discovery: AI specialization courses visible.
- Regression suite: bilingual UI, batch registration, Core pool, career/PhD, transcript/CV, course experience and standalone build passed.
- Master's-only scope preserved; no Social Life, Housing or Financial Life systems added.

- Dedicated specialization-course playthroughs: MFE, MFin, MSAI and MPP courses registered, received grades and counted toward ordinary elective credits without inflating Core credits.
