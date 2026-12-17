# QA Report — MSIM 1.8.0

- Build: passed.
- Data validation: 39 Master's programs, 212 courses, 16 campus settings.
- Individual curriculum plans: 39/39 programs have a distinct Core pool, focus statement, Core-credit threshold and unique capstone.
- Capstones: 39 unique six-credit program-specific capstones.
- Core prerequisite closure: every prerequisite of a selectable Core course is included in that program's Core pool.
- Recommended sequence: topological ordering covers every Core option once and places each in-pool prerequisite before its dependent course.
- Capstone registration: rejected before Core completion, before the final six-month segment, and before the pre-capstone credit threshold; full MFE and MPP playthroughs pass.
- Core/elective accounting: Core and capstone credits are not double-counted; Core overage offsets ordinary-elective requirements.
- Instructor mapping: MFE, MFin, MSAI and MPP capstones resolve to relevant faculty.
- Bilingual: all 39 program names, 212 course titles, program focus statements, new capstone names and sequence labels have Chinese translations.
- Master's-only: 39 playable Master's programs; PhD remains a post-Master's destination.
- Regression suite: all tests passed, including full MFE 18-month and MPP 24-month graduation runs.
