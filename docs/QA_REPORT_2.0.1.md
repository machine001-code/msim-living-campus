# QA Report — MSIM 2.0.1

## Build and regression
- Standalone HTML build: passed.
- Full legacy gameplay regression suite: passed.
- Dedicated bilingual localization suite: passed.

## Localization coverage
- All 39 Master's program names and 212 course titles.
- Main Dashboard, Academic Center, Research Hub, RA/TA/Grader employment, Career & Further Study, Academic CV and Transcript use canonical English source copy and Chinese translations.
- Predoc, PhD and industry opportunity titles/descriptions, RA/TA roles, PhD research-field names, eligibility labels and offer statuses.
- Course catalog descriptions, 12-week syllabus, assessments and professor feedback.
- Campus calendar, day labels, event descriptions, campus/cohort, clubs, quests, achievements and campaigns.
- Cohort biographies/advice and institution taglines.
- Dynamic toast messages, log entries, empty states, modal labels and application feedback.

## Localization behavior
- Simplified Chinese and English language preference persists across reloads.
- Switching languages updates current and newly rendered content without resetting the current game or save.
- Translation uses longest-match trie lookup with ASCII word boundaries to avoid partial-word substitutions.
- Calendar day labels use locale-aware formatting.

## Gameplay integrity
- 39 playable Master's programs; PhD remains a post-Master's destination.
- 212 courses, program-specific Core pools, unique capstones and all existing gameplay systems retained.
- Save schema unchanged.
