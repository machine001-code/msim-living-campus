# MSIM 1.0.1 — BSIM Campus Completeness QA

## Source audit

The BSIM 1.6.0 source contains 16 playable fictional campuses: nine declared in the initial `Campus30.schools` array and seven appended later through `Campus30.schools.push(...)`. The previous MSIM registry had imported only the initial nine. Version 1.0.1 corrects this and preserves the original nine IDs and order for save compatibility.

The 92 real-named institutions used by BSIM's simulated faculty job-market generator are a separate list of fictionalized job-market destinations, not playable campus entries. They are intentionally excluded from MSIM enrollment selection.

## Imported campus list

1. Metropolitan Research University
2. Lakeside School of Business
3. Regional Research University
4. Northbridge Institute of Technology
5. Cedar Behavioral Science University
6. Capital Policy & Economics University
7. Harbor Graduate School of Management
8. Prairie Comprehensive University
9. Summit Interdisciplinary University
10. Redwood University
11. Crown School of Economics
12. Riverbend Agricultural & Policy University
13. Atlantic International Business School
14. Granite Analytics University
15. Willow College of Management
16. Meridian University

## Automated checks

`npm test` passes all seven test stages:

- 27 program profiles and 59 course records validate.
- Institution registry contains exactly 16 unique campus IDs, names and source indices, in the BSIM source order.
- All 16 campus profiles expose at least one program family; every program family is available at one or more campuses.
- The 16 campus records are bundled into the standalone HTML before UI integration.
- Character-creation selector exposes 16 options and reports all 16 loaded.
- University Directory renders all 16 names and 16 campus cards.
- Program filtering works for an original campus and a newly appended campus (Crown School of Economics).
- The 92 external job-market institution names are not included in the playable campus directory.
- MFE → Finance Predoc and MEng → Finance RA → Finance Predoc runtime smoke paths still pass.
- Quest, Achievement, Campus Calendar, Cohort and standalone bundle regression suites pass.

## Scope and limitation

This is an automated data, runtime and UI-integration test suite using Node.js VM-based browser stubs. It is not a fresh manual cross-browser visual QA run. The seven newly added campuses have MSIM-specific fictional resource and program-family profiles; their MSIM tuition, living-cost and access indices are game-balance parameters, not values copied from BSIM doctoral funding or claims about real institutions.
