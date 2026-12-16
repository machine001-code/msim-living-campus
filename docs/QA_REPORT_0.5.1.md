> Historical note: this 0.5.1 report reflects the then-current MSIM selector, which mistakenly included only the nine entries in the initial BSIM campus array. A later complete source audit found seven additional playable campuses appended in BSIM 1.6.0. MSIM 1.0.1 now includes and validates all 16.

# MSIM 0.5.1 — Actual Browser QA Report

**Date:** 2026-12-16  
**Browser:** Chromium headless  
**Build:** Standalone `index.html`, 0.5.1  
**Result:** 30 / 30 checks passed

## Scope

This QA run focused only on the two requested systems: Achievement Hall and Campus Calendar. No Housing, NPC, or other gameplay systems were changed in this release.

## Test scenarios

1. App boot and nine BSIM campus options.
2. New run starts with no automatic wellbeing achievement awards.
3. Three intentional rest actions unlock `Steady Mind`.
4. Desktop calendar renders as a seven-column month grid.
5. Create a current-month personal task and complete it.
6. Create a future task while a category filter is active; the new task is visible after creation.
7. Complete a future task early.
8. Verify category filters apply to both month events and Upcoming list.
9. Navigate months and return to the current month.
10. Advance the game month and verify the calendar follows the current month.
11. Leave a task incomplete and verify it becomes `Missed` after month close.
12. Verify `A Small Cushion` is not awarded after two settled months and is awarded after three consecutive settled months above $5,000.
13. Achievement Hall search and category filtering.
14. Export and re-import the same achievement archive without duplicate points or records.
15. Reset and start a new run; permanent achievements persist, while a run achievement can be earned again without farming permanent points.
16. Mobile calendar layout at 390px: seven columns, no horizontal page overflow.
17. Browser page errors and console errors/warnings.

## Result summary

| Area | Result |
|---|---|
| App boot / BSIM campuses | Pass |
| Achievement start-state gating | Pass |
| Rest / stress achievement | Pass |
| Cash-reserve achievement | Pass |
| Achievement search / filters | Pass |
| Achievement export / import idempotence | Pass |
| Cross-run persistence | Pass |
| Calendar grid / navigation | Pass |
| Personal task lifecycle | Pass |
| Category filtering | Pass |
| Missed-task handling | Pass |
| Desktop and mobile layout | Pass |
| Console / page errors | 0 |

## Notes and limitations

Direct `file://` and local HTTP navigation are blocked in this sandbox. The standalone HTML was loaded into Chromium using Playwright `page.set_content`, with a test-only `localStorage`-compatible adapter injected before the app scripts. This allowed the actual app JavaScript and UI interactions, including export/import and reset/new-run behavior, to execute in Chromium. It does not replace manual checks of native browser storage across browser restarts or separate browser profiles.

The automated project suite (`npm test`) also passes. Full 12-, 18-, and 24-month playthroughs and cross-browser checks in Firefox/Safari remain future manual QA.
