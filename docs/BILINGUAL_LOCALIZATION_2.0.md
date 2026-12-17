# MSIM 2.0.0 — Bilingual Localization

## Language behavior
- Language choices: Simplified Chinese and English.
- The language preference is stored in local storage under `msim-language`.
- Switching languages updates the current document in place and does not restart the game or reset the current save.
- Newly rendered content is translated by the document observer using the same language preference.
- On reload, the saved language preference is applied automatically.

## Coverage
- Main navigation, dashboard, stats, forms, buttons, placeholders, tooltips, modal titles, toast messages and empty states.
- Academic Center, course registration, program Core pools, specialization electives, syllabus previews, weekly topics, readings, assessment types and assessment feedback.
- Research Hub, Faculty Directory, RA / TA / Grader opportunities, applications, employment and offer states.
- Career & Further Study, Predoc and PhD application flows, research-field selection, interviews, offers and offer comparisons.
- Academic CV, transcript, graduation review, withdrawal history and assessment score summaries.
- Campus calendar, campus/cohort interface, campus feed, club and event labels.
- Quest Board, campaign library, achievement hall, achievement titles, quest titles and campaign titles/descriptions.
- All 39 Master's program names and all course titles in the catalog.

## Terminology policy
- Degree names, course titles, professor names and institution names use their established display names with Chinese equivalents in Chinese mode.
- Standard academic abbreviations such as GPA, Core, RA, TA, CV, PhD and AP are retained where they are clearer and widely used.
- Full interface labels and explanatory sentences are localized; avoid switching languages mid-sentence without a domain reason.

## QA
`tests/bilingual-localization-smoke.cjs` checks:
- all program and course titles have Chinese labels;
- all achievement, quest and campaign titles have Chinese labels;
- Chinese-origin descriptions have English equivalents;
- key UI labels exist in both directions;
- representative translations produce the expected output;
- the language preference persists and switching does not call game reset or new-game actions.

The suite runs as part of `npm test`.
