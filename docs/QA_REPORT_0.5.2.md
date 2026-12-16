# MSIM 0.5.2 QA Report

## Scope

This release is intentionally limited to Achievement Hall and Campus Calendar.

## Changes

- Added iCalendar export for the selected academic month and all non-expired calendar events.
- Export maps academic month/day to Gregorian dates using the run's configured academic start date.
- Export emits RFC-style all-day VEVENT records, escapes title/description/category text, assigns stable UIDs, and includes MSIM metadata.
- Completed events are retained; missed, past, and cancelled events are excluded.
- Achievement Hall now displays permanent collection progress by category.

## Automated checks

`npm test` passed:

- Program/course/faculty/RA/TA/campus data validation.
- MFE → RA → Finance Predoc runtime path.
- MEng → Independent Study → Finance RA → Predoc runtime path.
- Avatar, achievement, quest, campaign, cohort, club, event, and referral feature checks.
- Achievement scope, cross-run point idempotency, legacy migration, calendar sync idempotency, task lifecycle, missed/perfect month logic, and calendar achievement checks.
- iCalendar export date mapping, month filtering, escaping, and structure checks.
- Integration and standalone bundling checks.

## Limitations

- Exported entries are all-day events because the current calendar model stores a day but not a time or timezone.
- This is a download/export, not a live subscription feed. Re-export after changing the in-game calendar.
- No housing, cohort, career, or other unrelated systems were changed in this release.
