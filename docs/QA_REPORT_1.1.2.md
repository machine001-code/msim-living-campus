# MSIM 1.1.2 QA Report

## Scope

- One playable degree level only: master's programs.
- 27 master's program profiles remain selectable.
- Predoc, PhD, and industry remain post-master's destinations only.

## Course updates

- Expanded the course catalog from 59 to 65 records.
- Added six optional one-credit campus-life enrichment electives: wine appreciation, cooking, tennis, yoga/mobility, outdoor leadership/hiking, and photography.
- Enrichment electives have a two-hour weekly workload, follow the standard term, grade, tuition, and transcript lifecycle, and count toward the program's elective-credit requirement.
- Registration filters out courses that are not eligible for the selected master's program.
- Registration labels required courses, program electives, capstones, cross-disciplinary electives, and enrichment electives.

## Automated checks

`npm test` passed all checks: build, data validation, master's-only scope, enrichment elective smoke, runtime, feature, quest, calendar/achievement regression, integration, and standalone build.
