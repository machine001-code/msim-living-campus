# QA Report — MSIM 2.1.0

## Course catalog and departments
- 284 total courses, including 72 new department electives.
- 12 departments, each with six new elective courses.
- All 284 course titles have bilingual mappings.
- New department course descriptions have bilingual mappings and language-aware rendering.
- Department classification covers the existing catalog as well as the new department electives.

## Registration
- Department dropdown includes all 12 departments.
- Search index includes course ID, English title, Chinese title and department names.
- Multi-select registration remains available.
- All prerequisites are assumed satisfied: no prerequisite check blocks card selection, single registration or batch registration.
- Cross-department electives are selectable without the former 6-credit bridge cap.
- 15-credit term maximum, course availability, duplicate prevention, tuition, degree audit and capstone timing remain enforced.

## Language
- Course cards use explicit bilingual course names and descriptions.
- Department dropdown uses explicit language-aware department names.
- Syllabus topic titles use the active language's course name.
- Existing bilingual localization regression passed.

## BSIM cross-promotion
- Landing-page and career-page PhD advertisements link directly to `./bsim/index.html`.
- The full BSIM 1.3 HTML app is bundled at `bsim/index.html`.
- Master's-only playable scope remains unchanged.

## Regression
- `npm test`: passed.
- Existing 39 Master's programs, 39 Core plans, 39 unique capstones and all previous game systems retained.
- Full MFE and MPP graduation playthroughs passed.
- 12-department registration smoke passed, including registration of a course with unmet historical prerequisites and a cross-department accounting elective.
