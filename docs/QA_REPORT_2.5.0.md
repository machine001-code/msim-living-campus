# QA Report — MSIM 2.5.0

- Replaced department-code classroom labels with named campus buildings and room numbers.
- Added 21 named buildings / specialist teaching facilities across all nine Schools / Colleges.
- Each section records building ID, building name, room number, floor, campus zone and room type.
- Building assignment is deterministic per course and section.
- Room labels use `Building Name, Room NNN`; no labels such as `FIN 324` are generated.
- Added a campus building directory accessible from registration and the weekly timetable.
- Added bilingual labels and descriptions while preserving proper building names in English.
- Legacy saved section locations are migrated without changing section IDs or meeting schedules.
- Full `npm test` suite: passed, including all prior MFE / MPP degree playthroughs, registration, Career Fair, bilingual localization and legacy-save tests.
