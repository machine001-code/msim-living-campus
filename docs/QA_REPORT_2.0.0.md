# QA Report — MSIM 2.0.0

## Build and regression
- Standalone HTML build: passed.
- Full legacy regression suite: passed.
- Dedicated bilingual localization regression: passed.

## Localization coverage
- 39 Master's program names and all 212 course titles.
- All 12-week syllabus topics, readings, assessment names/types and professor feedback.
- Navigation, dashboard, forms, buttons, tooltips, placeholders, modal headings, toast messages and empty states.
- Academic Center, registration, research, RA/TA/Grader employment, career applications, interview/offer flow, CV and transcript.
- Campus calendar, campus/cohort interface, campus feed, clubs and event descriptions.
- Quest Board, achievement hall, campaign library, achievement/quest/campaign titles and Chinese-origin descriptions.
- Chinese-origin cohort biographies/advice and university taglines.
- Internal category slugs are humanized before display; snake_case taxonomy values are not shown as UI labels.

## Language behavior
- Simplified Chinese and English are both supported.
- `msim-language` is persisted in local storage and restored on load.
- Language switching updates the current document without calling reset-game or new-game actions.
- Newly rendered DOM content is localized through the same document observer.
- Bidirectional mappings are generated for all dictionary entries while preserving explicit preferred English translations.

## Gameplay integrity
- Existing save format and gameplay state remain unchanged by language switching.
- 39 Master's programs, 212 courses, program-specific Core plans, unique capstones, career system and cross-disciplinary PhD destination are retained.
- No undergraduate or playable doctoral stage added.


Superseded by 2.0.1. The 2.0.1 release adds page-level localization coverage, dynamic data translations and word-boundary-aware matching. See `QA_REPORT_2.0.1.md`.
