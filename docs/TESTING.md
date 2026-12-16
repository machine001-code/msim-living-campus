# Testing

## Run tests

```bash
npm test
```

The test suite uses only Node.js built-in modules.

## Current automated checks (MSIM 1.1.2)

- JavaScript syntax parses.
- Program IDs and course IDs are unique.
- Every prerequisite points to an existing course.
- Every curriculum core, elective, and capstone reference exists.
- Every assessment's percentage weights sum to 100.
- Every program duration is within the configured 8–24 month range.
- RA supervisors, TA courses, and TA program IDs exist.
- Each program has sufficient listed elective capacity, including the allowed bridge-credit allowance.
- Core and capstone courses are offered in at least one term for each configured duration.
- Deterministic runtime smoke test: MFE → course completion → active RA → five months of research experience → Finance Predoc eligibility.
- Cross-disciplinary runtime smoke test: MEng → finance bridge course → Independent Study → Finance RA → Finance Predoc eligibility.
- Autosave writes a recoverable JSON state.
- Deterministic avatar seeds reproduce the same SVG traits; partial re-rolls preserve unrelated traits.
- 92 achievement definitions have unique IDs, evidence metrics and positive point values.
- Achievement Hall v2 distinguishes permanent account unlocks from per-run records; repeated run unlocks do not farm permanent points. v1 archives migrate and imports deduplicate achievements, runs and quests.
- 42 Quest templates and seven multi-stage campaigns pass schema validation.
- Quest progress completes from real metrics; the Quant-to-Academia campaign supports MFE → research evidence → Finance Predoc → Finance PhD application.
- Cohort smoke checks deterministic peers, distinct alumni contacts, Study Groups, clubs, event attendance, referrals and evidence-based campus achievements.
- Calendar smoke checks academic-month mapping, term milestones, idempotent sync, personal tasks/events, early completion, missed tasks, perfect months, cohort event mirroring and calendar achievement evidence.
- UI integration smoke checks setup/profile avatars, faculty and cohort NPC avatars, Campus & Cohort navigation, legacy-save cohort migration, Quest completion, Achievement Hall search and Campus Calendar personal-task persistence.

## Manual QA still required

- Open the app in Chrome, Firefox, and Safari.
- Test mobile and desktop layouts.
- Complete at least one full 12-, 18-, and 24-month run.
- Test all 27 program profiles and every curriculum family.
- Test failed core courses, retakes, withdrawal, recovery terms, and delayed graduation.
- Test MEng → Finance RA bridge and other cross-disciplinary paths.
- Test import/export across prototype versions.
- Test account-wide Achievement Hall export/import across separate browser profiles.
- Test Quest Board, campus Quest category, campaign abandonment, random draw history and three-active-Quest limit.
- Test Campus & Cohort interactions, club limits, monthly events, relationship persistence, alumni referral consumption and mobile card layout.
- Test Campus Calendar navigation, event filters, future personal-task completion, missed-task closure, export/import and 12/18/24-month layouts.
- Test Achievement Hall v1 migration, per-run repeatability, permanent point idempotence, hidden achievements, category filters and JSON import/export.
- Test avatar rendering on Chrome, Firefox and Safari, including small-screen profile layouts.

- Standalone bundle contains no external CSS or script references; all 16 BSIM campuses are embedded and load before the UI integration.


## 0.4.0 Cohort coverage

The feature smoke test validates deterministic cohort creation, 12 peers and 4 alumni, stable local avatars, peer Coffee Chats, course-linked Study Groups, club membership and attendance, officer eligibility thresholds, alumni referrals, campus event attendance, and metric updates. The integration smoke test verifies the Campus & Cohort navigation and rendering. The standalone smoke test verifies that cohort data and the cohort engine are bundled before UI integration.

## 0.5.1 actual Chromium UI QA

A real Chromium headless browser run executed the built standalone DOM with a test-only `localStorage`-compatible adapter injected before app scripts. Direct `file://` and local HTTP navigation are blocked by this sandbox, so the HTML was loaded through Playwright `page.set_content`; the app's UI, JavaScript, event handlers, calendar engine, achievement engine, export/import flows, and storage API calls all ran in Chromium.

**Result: 30 / 30 checks passed.**

- App starts and all 16 BSIM campus options load.
- New run begins with zero permanent achievements; starting cash and starting stress do not auto-award wellbeing achievements.
- Three deliberate rest actions unlock Steady Mind; rest and energy achievements are recorded.
- Campus Calendar renders as a seven-column grid on desktop and mobile.
- Personal tasks can be created, completed, and completed early when scheduled in a future month.
- Adding an item resets the active category filter so the new item is immediately visible.
- Category filters apply to both the month grid and Upcoming list.
- Calendar month navigation and Return to Current Month work; after advancing, a calendar that was following the current month advances with the game.
- Unfinished tasks become Missed when their due month closes.
- A Small Cushion remains locked after two settled months and unlocks after three consecutive settled months above the cash threshold.
- Achievement search, category filters, Export Hall and Import Hall work.
- Re-importing the same achievement archive is idempotent.
- Permanent achievements survive Reset / New Run; run-scoped achievements can be earned again without adding permanent points twice.
- Desktop 1440px and mobile 390px screenshots were reviewed; mobile has no horizontal overflow.
- Zero page errors and zero console errors/warnings during the run.

Screenshots: [Desktop QA](assets/calendar-qa-desktop-0.5.1.png) · [Mobile QA](assets/calendar-qa-mobile-0.5.1.png).

The adapter is a test harness only; native browser storage across separate browser restarts/profiles should still be manually checked in Chrome, Firefox and Safari. The UI and export/import flows were exercised in Chromium, but this run does not replace full cross-browser or 12/18/24-month playthrough testing.


## 1.1.0 manual acceptance checks

- Confirm no avatar customization appears during onboarding or in Profile.
- Confirm Campus Calendar is absent from navigation and the Overview dashboard.
- Open Academic CV and Academic Transcript as independent navigation items; use Print / Save PDF.
- Register a course, advance into the teaching term, withdraw before term end, and confirm W appears on the transcript without changing GPA or earned credits.
- Confirm Add/Drop is still available only in the first teaching month.


## Master's-only regression test (1.1.2)

`tests/master-scope.cjs` checks that the selectable catalog contains only the 27 approved master's program IDs, rejects bachelor's/doctoral degree names, and verifies the UI labels post-master destinations and W withdrawal records clearly.
