# MSIM 2.8.0 — QA report

## Release outcome

The standalone build and full `npm test` suite completed successfully. The catalog remains at 39 playable Master's programs, 375 courses, 9 schools, 26 departments and 27 map locations. No playable PhD degree stage was added and the external BSIM GitHub Pages destination was preserved.

## New state-machine coverage: 21 checks

`tests/campus-programs-smoke.cjs` exercises additive legacy migration, free reservation, duplicate prevention, two-active-booking limit, class and activity conflicts, cancellation/seat release, non-refundable preparation, invalid inputs, graduation gating, future-month gating, expiration, completed-slot retention, AP exhaustion, enrolled-course validation, withdrawal invalidation, one-time study effects, required preparation, case/hospitality portfolio records, real interview credit matching, three-month validity, non-stacking and JSON roundtrips.

Tests assert outcomes rather than simply checking that functions exist. Failure paths do not spend AP or create project rewards. Completed project records carry zero degree credits.

## Integration coverage

`tests/campus-programs-integration.cjs` runs the application core and both new modules together. It verifies that booking/preparation do not appear as finished projects, completed projects appear under their own CV section, research/employment records remain untouched, and the actual industry-interview function receives and consumes a bounded practice bonus. Predoc and PhD interviews do not receive the bonus.

Existing tests cover MFE/MPP degree playthroughs, Core/elective accounting, registration, sections, classroom allocation, career fairs, campus visits, course assessments, localization, and Master's-only scope.

## Chromium playthrough: 13 checks

The exact generated standalone HTML was rendered in headless Chromium with live DOM interaction. The test created an MFE student, selected QNT510 through the registration interface, and completed all four campus activity workflows. It also checked:

- 27 campus map labels retain full English proper names in Chinese mode.
- State-bar units are consistent in Chinese.
- A live study-room form can switch Chinese → English → Chinese without losing choices or game state.
- Only completed case/hospitality projects enter the CV.
- AP accounting is correct across the full four-activity flow.
- Future sessions cannot be attended early; cancellation works with zero AP.
- The actual file input/FileReader import handler restores a new save and a pre-2.8 save.
- The new Continue Saved Journey button restores an existing session.
- The activities page has no horizontal overflow at a 390-pixel viewport.
- No uncaught JavaScript exceptions were recorded in these scenarios.

Raw result: `BROWSER_QA_2.8.0.json`. Screenshots: `screenshots/`.

## Limits of validation

The browser sandbox blocks navigation to file and loopback URLs. The test therefore loads the unmodified built HTML with Playwright `set_content` and substitutes an in-memory Storage adapter. This is real Chromium rendering and click testing, but **not** a native disk-persistence test, an external-site test, or a deployed GitHub Pages test. JSON file import was tested with the real FileReader handler.

The screenshot review and interaction testing focus on the map, statistics, new activities, related dialogs, CV addition and save flows. This report does not claim exhaustive visual acceptance of every legacy page or every browser.

## Fixes found through browser inspection

- Previously, shortened map labels could become mixed-language text such as “Foundry 工程” and “Warren 生活 Sciences”. Protected proper names now remain intact.
- The original locale switch checked `window.S`, but the game state is a top-level lexical `let S`; directly localized panels could therefore fail to re-render. The toggle now checks the real state and re-renders the current components.
- New component roots use `data-i18n-skip` to avoid double translation; source-based translation remains for legacy views.
- Modal forms now have an accessible in-modal language button.
- Completed sessions keep their occupied monthly time windows instead of permitting impossible sequential rebooking of the same time.
- The app wrote local saves but provided no resume action. The new saved-journey card restores validated local state explicitly.

## Deployment

This is a local packaged release. No GitHub repository or GitHub Pages deployment was changed during this work.
