# MSIM 1.1.1 QA Report

## Scope

- Confirmed the selectable catalog contains exactly 27 master's program profiles.
- Confirmed no bachelor's, undergraduate, or doctoral degree is a playable program.
- Confirmed Predoc, PhD, and industry are labeled as post-master destinations.
- Confirmed prior academic background and prior GPA are labeled as pre-entry context.

## Academic records

- Academic Center explains first-month Add/Drop and later Withdraw (W) separately.
- Current schedule labels first-month exit as Drop and later exit as Withdraw (W).
- Withdrawn courses appear in a dedicated Withdrawal History table.
- Transcript combines graded and withdrawn records chronologically; W has no GPA points and no earned credits.
- Credit summary is labeled Graded Course Credits, avoiding ambiguity around W.

## Automated verification

`npm test` passed all checks:

- Standalone build
- Data validation (27 programs, 59 courses, 16 fictional campuses)
- Master's-only scope regression
- Runtime and cross-disciplinary progression
- Feature and Quest systems
- Calendar/achievement legacy compatibility
- UI integration
- Standalone bundle verification

## Compatibility

- Existing save schema remains version 1; no save migration is required for this release.
- Calendar and avatar legacy data remain compatible but are not part of the active user workflow.
