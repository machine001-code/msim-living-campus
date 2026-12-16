> Campus audit correction (1.0.1): the earlier 0.5.x/1.0.0 checks asserted only the nine entries in the initial `Campus30.schools` array. A complete BSIM 1.6.0 source review found seven additional playable campuses appended later in the same file. MSIM 1.0.1 now validates all 16 in source order.

# MSIM 1.0.0 QA Report

Date: 2026-12-16

## Scope

- Removed Campus Calendar `.ics` export from the UI and calendar engine.
- Rebuilt Quest Engine and Quest Board for the 1.0 release.
- Preserved existing achievement, calendar planner, cohort, university and academic pathway systems.

## Automated test results

Command: `npm test`

- Build standalone HTML: PASS
- Validate program/course/faculty/RA/TA/campus/achievement/quest/cohort data: PASS
- Runtime MFE → RA → Finance Predoc: PASS
- Cross-disciplinary MEng → Independent Study → Finance RA → Predoc: PASS
- Avatar / achievement / cohort / Quest feature smoke: PASS
- Quest 1.0 lifecycle tests: PASS
- Calendar / Achievement regression tests: PASS
- UI integration smoke: PASS
- Standalone bundle smoke: PASS

## Quest 1.0 specific checks

- Prerequisite blocks acceptance until the prerequisite quest is completed.
- Duplicate active quest is rejected.
- Maximum three simultaneous quests is enforced.
- Suggested deadline is stored on acceptance.
- Overdue incomplete quest is archived as expired.
- Abandonment is recorded separately.
- Random draw uses the eligible pool.
- Campaign stages advance using `all` / `any` evidence conditions.
- Campaign completion is archived and replay is permitted unless `oncePerRun` is configured.

## Calendar export removal

Verified by source search and regression test that `toICalendar` and the export UI actions are absent. Calendar remains available for in-game planning. Save JSON export/import is unchanged.

## Limitations

This release was verified with automated Node-based regression and standalone bundle tests. A full interactive browser session was not available in this execution environment, so this report does not claim a fresh manual Chromium end-to-end pass.
