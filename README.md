# MSIM — Master's Life Simulator

**MSIM is exclusively a Master's-stage life and academic-career simulator with program-specific specialization electives and distinct curriculum tracks.** Players select one of 39 Master's programs and balance coursework, research, teaching, recruiting, finances, relationships and campus life. Undergraduate study is admission context only; PhD is a post-Master's destination, never a playable degree level.

## Current version

- **Version 2.0.0 — 12-week course syllabi, discipline-specific assessments and full-playthrough QA.**
- Persistent Chinese / English interface switch.
- Multi-select course registration with Core Pool, program / cross-disciplinary electives, and creative / lifestyle electives; all program and course titles have Chinese labels.
- Academic CV excludes career aspirations, unsubmitted applications and unaccepted offers; it shows actual education, research, work and output records.
- One Predoc / Research Associate role, one field-selectable PhD application route, and Industry opportunities appear together in one consistent opportunity board. PhD applicants may cross disciplines by demonstrating transferable coursework, methods, research, writing and references.
- 39 Master's programs, 212 course records, 16 fictional campus settings.
- All 39 Master's programs have distinct Core Course Pools, prerequisite-aware suggested sequences and 39 unique six-credit capstones; specialization electives distinguish MFin/MFE, MSDS/MSAI, MBA/MiM and MPP/MPA.
- Separate printable Academic CV and Academic Transcript; mid-term withdrawal records W.

## Master's curriculum model

Each program has a selectable **Core Course Pool**. Students choose any eligible combination until the program's Core credit threshold is met; they do not need to complete every course in the pool. Drawing, painting, filmmaking, music, cooking, wine appreciation and sports remain ordinary electives, not Core by default.

## Run and test

Open `index.html` in a modern browser, or run `python3 -m http.server 4173`. Use Node.js 20+ and `npm test` for automated checks.

## Curriculum references

- `docs/PROGRAM_CURRICULA_1.7.md` — all 39 program-specific Core pools and capstones.
- `docs/REAL_WORLD_CURRICULUM_BENCHMARKS_1.7.md` — official curriculum references and design rationale.

## Curriculum documentation

- `docs/PROGRAM_CURRICULA_1.8.md` — all 39 individual curriculum plans and Core pools.
- `docs/CURRICULUM_BENCHMARKS_1.8.md` — real-world curriculum references and design rationale.

## Classroom experience

- `docs/COURSE_SYLLABUS_1.9.md` — weekly syllabus, assessment design and grading model.

- Every course has a 12-week syllabus, four scheduled assessments, professor-specific grading approach and recorded assessment feedback.


## Bilingual localization — 2.0.0

- Chinese and English dictionaries now cover all program and course titles, classroom assessments, career/research workflows, campus calendar, quests, achievements and campaigns.
- English mode includes reverse translations for Chinese-origin interface copy and event descriptions.
- Language preference is persisted locally and switching language does not restart or reset the current game.
- See `docs/BILINGUAL_LOCALIZATION_2.0.md` for scope and QA coverage.
