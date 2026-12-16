# Changelog

## 1.1.4 — Flexible Master's Core pools and elective separation
- Replaced fixed, individually required Core lists with a selectable Core Course Pool for each Master's curriculum family.
- Core completion is credit-based: students choose any eligible combination from their program's pool and meet the program's Core credit threshold; no need to complete every pool course.
- Core credit thresholds are program-size aware: 9 credits for programs below 42 total credits and 12 credits for programs with 42 or more total credits.
- Reclassified drawing, painting, filmmaking, screenwriting, editing, acting, music, dance, creative writing and art history as ordinary electives, never Core by default.
- Kept wine appreciation, cooking, tennis, yoga, hiking and photography in the enrichment/interest elective category.
- Updated Degree Audit, course registration labels, transcript credit accounting and regression tests.
- Preserved Master's-only scope: 27 playable Master's programs; PhD remains a post-master pathway.


## 1.1.1 — Master's-only scope and clearer academic records
- Explicitly locked the playable degree catalog to 27 master's programs; undergraduate education remains prior-background context only.
- Clarified Predoc, PhD, and industry as post-master's destinations rather than playable degree tracks.
- Updated onboarding and campus copy to state that the 16 fictional campuses are master's enrollment settings only.
- Clarified Add/Drop versus mid-term Withdraw (W) in the Academic Center and added a dedicated withdrawal-history table.
- Made the Academic Transcript chronological across graded courses and W records; renamed the credit summary to Graded Course Credits.
- Added automated master's-only scope regression checks.


## 1.1.0 — Simplified academic experience
- Removed the generated-avatar customization UI and hid avatar illustrations throughout the campus interface.
- Removed the Campus Calendar from navigation and the dashboard; core monthly progression remains.
- Added a standalone Academic CV with printable / PDF output.
- Added a separate Academic Transcript with course grades, GPA points, credits, and W withdrawal records.
- Added mid-term course withdrawal. Withdrawals post W, do not affect GPA or earned credits, and receive a declining partial tuition refund based on elapsed term progress.
- Kept first-month Add/Drop as a separate action with its existing refund policy.


## 1.0.1 — Complete BSIM Campus Integration

- Corrected the BSIM 1.6.0 campus audit: nine campuses are declared in the initial array and seven additional campuses are appended later, for 16 playable fictional universities total.
- Added Redwood University, Crown School of Economics, Riverbend Agricultural & Policy University, Atlantic International Business School, Granite Analytics University, Willow College of Management, and Meridian University.
- Preserved the original nine campus IDs and source ordering for existing save compatibility.
- Updated enrollment selection, program-family filtering, campus directory, load-status diagnostics, tutorials, and tests to require all 16 campuses.
- Kept the 92 real-named faculty job-market institutions separate; they are not playable enrollment campuses.

## 1.0.0 — Quest Mode Release

- Removed Campus Calendar `.ics` export from UI and calendar engine; calendar remains an in-game planner.
- Rebuilt Quest Engine with explicit eligibility checks, prerequisites, program restrictions, availability windows, suggested deadlines, expiry and abandonment history.
- Added multi-condition objectives with `all` / `any` logic and per-condition progress.
- Campaign stages now advance deterministically from evidence metrics, archive completion, and support replay unless marked `oncePerRun`.
- Random Quest draws only from currently eligible quests and avoids immediately repeating the previous draw where possible.
- Upgraded Quest Board UI with run summary, progress, deadlines, prerequisites, locked reasons, campaign progress and completed history.
- Added dedicated Quest v1 regression tests and removed calendar-export assertions.

## 0.5.2 — Calendar Interoperability & Achievement Overview

- Added iCalendar (.ics) export for the selected academic month or all non-expired events.
- Export uses real calendar dates derived from the academic start date, all-day events, escaped text, stable event UIDs, categories, and MSIM status metadata.
- Added category-level permanent achievement collection progress to Achievement Hall.
- Added regression coverage for iCalendar date conversion, filtering, escaping, and calendar output structure.
- No changes to housing, cohort simulation, or unrelated game systems.


## 0.5.1 — Browser QA fixes

- Added a complete responsive seven-column Campus Calendar layout; fixed the mobile calendar grid and event chips.
- Applied category filters consistently to the Upcoming list and reset the filter after adding a personal item so the new item is visible.
- Prevented starting cash and starting stress from immediately unlocking wellbeing achievements. A Small Cushion now requires three consecutive settled months with at least $5,000 cash; Steady Mind requires three rest actions while stress remains at or below 30.
- Added idempotent monthly cash-reserve tracking and expanded Chromium UI smoke checks.
- Fixed the calendar staying on a previous month after advancing; it now follows the current game month when appropriate.
- Completed a 30-check Chromium UI QA pass across desktop/mobile, task lifecycle, category filters, achievements, import/export and cross-run persistence.


## 0.5.0 — Achievement Hall v2 & Campus Calendar

- Rebuilt the achievement ledger to distinguish permanent account collection from per-run unlock records.
- Run-scoped achievements can be earned again in a new run; permanent Achievement Points are awarded only on the first-ever unlock.
- Added v1 Achievement Hall archive migration, deduplicated imports, account-scope idempotence, and run-specific progress.
- Expanded Achievement Hall to 92 evidence-based achievements, including calendar planning, event attendance, on-time task completion, seminar participation, and clean graduation.
- Added achievement search, category filters, progress / points / name sorting, per-run status, and recent unlock history.
- Added a month-grid Campus Calendar mapped to the academic run (M1 defaults to August 2027).
- Added term registration, add/drop, midterm, project checkpoint, finals, grade release, course reminders, RA/TA check-ins, seminars, career fairs, alumni evenings, cohort events, and club meetups.
- Added player-created personal tasks and events, early task completion, missed-task tracking, and perfect-month evidence.
- Mirrored Cohort event and club attendance into the calendar without double-counting.
- Added calendar and achievement engine smoke tests, UI integration checks, and standalone bundle verification.

## 0.3.1 — Unified art direction & BSIM campus selection

- Replaced the previous avatar treatment with one restrained editorial-vector portrait system: consistent proportions, line weight, flat fills, and a warm neutral / forest / clay / slate palette.
- Migrated legacy avatar saves to the new portrait style while preserving cosmetic frames and deterministic NPC identities.
- Replaced emoji achievement and navigation symbols with a consistent inline line-icon set.
- Added a university selector to character creation using only the nine playable fictional campuses from BSIM 1.6.0.
- Added MSIM-specific campus profiles for program availability, tuition index, living cost, research access, industry access, teaching access, and international support.
- Filtered the program selector by each campus's supported program families; all 27 program families remain available across the nine-campus network.
- Removed the 92 external real-university names from the MSIM school directory; these remain out of scope as enrollment campuses.
- Updated integration and data tests for the nine-campus-only model and new avatar migration.

## 0.3.0 — Avatars, Quest Board & Achievement Hall

- Added a deterministic local SVG avatar generator for player and faculty NPCs; avatars persist by seed and can be partially re-rolled.
- Added avatar frames unlocked by achievements; cosmetic rewards do not change gameplay statistics.
- Added a persistent account-wide Achievement Hall with 72 evidence-based achievements across nine categories.
- Added Bronze / Silver / Gold / Platinum tiers, hidden achievements, achievement points, and six Achievement Hunt profiles.
- Added separate export/import for the account-wide achievement and quest archive.
- Added a 36-template Quest Board with category filters, random draws, up to three concurrent quests, and persistent completion history.
- Added six multi-stage campaigns, including MFE → research experience → Finance Predoc → Finance PhD application.
- Added quest and achievement state migration for existing saves; legacy saves receive a deterministic avatar and new metadata on load.
- Added NPC faculty avatars with stable identities.
- Added an initial Institution Directory import; Prototype 0.3.1 narrows the selectable campus network to the nine playable BSIM campuses.
- Added feature and integration smoke tests for avatar generation, quest completion, campaign progression, account archives, and UI wiring.

## 0.2.0 — Repository-ready alpha

- Expanded course catalog from 42 to 59 records and repaired missing curriculum references.
- Added program-family elective capacity coverage for Computer Science, Policy, International Affairs, and Public Health.
- Added explicit core/elective/bridge/capstone course categories to enrollment records.
- Added elective-credit checks to the graduation audit.
- Prevented retaken courses from double-counting earned credits.
- Added autosave after state-rendering actions.
- Settled the final month of RA/TA/Grader/industry appointments before graduation.
- Added equivalent quantitative-course options for selected RA requirements to support cross-disciplinary applicants.
- Tightened Predoc field-eligibility checks.
- Adjusted the monthly AP model to 7 base AP, break bonus up to 9, and minimum 3.
- Added data integrity and MFE → RA → Finance Predoc runtime tests.

## 0.1.0 — Initial prototype

- Initial browser-based playable prototype.
- 27 program profiles, course registration, research hub, RA/TA, Predoc/PhD and graduation scoring.


## 0.3.2 — Campus loader fix and standalone build

- Fixed the BSIM campus dropdown failure mode caused by opening/copying `index.html` without its relative `src/` dependencies.
- Added a standalone build that embeds theme CSS and all eight local JavaScript modules into the root `index.html`.
- Added explicit campus loader status: confirms all nine BSIM campuses or displays actionable troubleshooting information.
- Prevented a campus with no configured programs from silently exposing every program.
- Added a Chinese user tutorial covering launch, campus selection, courses, RA/TA, Predoc/PhD, Quest, Achievement, saves, GitHub Pages, and troubleshooting.
- Added standalone smoke tests and made the GitHub Pages deploy job rebuild the standalone HTML before upload.


## 0.4.0 — Campus & Cohort System

- Added a deterministic Cohort Engine that creates 12 classmates and 4 alumni per run, based on the selected BSIM campus, program and run seed.
- Added stable illustrated avatars, peer backgrounds, interests, skills, career goals, relationship dimensions, and autonomous monthly milestones.
- Added Coffee Chats, peer help, course-linked Study Groups, multi-session collaborations, and collaborative portfolio outputs.
- Added eight campus clubs, a two-club membership limit, monthly club participation, contribution tracking, and officer progression.
- Added eight dynamic campus event templates, event attendance, campus feed, alumni networking, and one-time alumni referrals.
- Alumni referrals provide a modest one-time bonus to a matching industry application; they do not guarantee an offer.
- Expanded Achievement Hall from 72 to 80 achievements, Quest Board from 36 to 42 tasks, and campaigns from six to seven with Campus Connector.
- Added Campus Connector Achievement Hunt and campus-specific UI integration.
- Added cohort engine, data validation, relationship, club, event, alumni referral, integration, and standalone bundle tests.


## 1.1.2 — Master's electives and campus-life courses

- Kept the product scope strictly master's-only; no undergraduate or doctoral playable degree tracks were added.
- Clarified the course registration distinction between required courses, program electives, cross-disciplinary electives, and campus-life enrichment electives.
- Added six low-workload, one-credit enrichment courses: wine appreciation, cooking, tennis, yoga/mobility, outdoor leadership/hiking, and photography.
- Enrichment electives count toward the master's elective-credit requirement and appear in the normal grade and transcript lifecycle.
- Registration now filters out unrelated program courses and only presents courses eligible for the selected master's program.
- Updated data validation to cover the expanded course catalog and enrichment course constraints.
