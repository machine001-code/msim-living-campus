# MSIM 1.1.0 QA Report

## Scope
- Simplified onboarding and navigation by removing visible avatar customization and Campus Calendar surfaces.
- Added independent Academic CV and Academic Transcript pages.
- Added in-term course withdrawal with W notation, GPA/credit exclusion, and partial tuition refund.

## Automated results
- `npm test` passed.
- Data validation: 27 programs, 59 courses, 16 campuses, 92 achievements, 42 quests, and cohort templates validated.
- Runtime smoke tests passed for MFE-to-RA-to-Predoc and cross-disciplinary MEng-to-Finance pathways.
- Quest, achievement, integration, and standalone build smoke tests passed.

## Manual checks still recommended
- Browser visual review of CV and transcript layouts at desktop and mobile widths.
- End-to-end registration and mid-term withdrawal in a live browser save.
- Print dialog / PDF output review.

## Policy
Mid-term withdrawal is simulated by in-game month, not institution-specific calendar dates. The refund rate declines with elapsed term progress and bottoms at zero; W does not affect GPA or earned credits.
