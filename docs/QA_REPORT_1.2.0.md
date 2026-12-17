# MSIM 1.2.0 QA Report

## Scope

Master's-only simulation retained: 27 playable Master's programs. Predoc, PhD and Industry remain post-Master's options.

## Changes verified

- Chinese / English language switch with persisted preference and dynamic-content translation hooks.
- Batch course registration with checkboxes, course grouping, selection summary, 15-credit term cap, prerequisite checks, duplicate checks, program eligibility checks and cumulative cross-disciplinary credit validation.
- Academic CV no longer prints the selected career interest or any unsubmitted application / unaccepted offer. It displays actual education, active/completed appointments, completed coursework, research activity, skills and outputs.
- Predoc, doctoral and Industry options appear in one consistent opportunity list. Doctoral opportunities use neutral program titles.
- Career interest defaults to open exploration rather than Predoc.

## Automated verification

`npm test` passed: data validation, Master's-only scope, enrichment and creative electives, Core pools, runtime, feature, quest, calendar, integration, standalone build and 1.2.0 regression smoke tests.

## Known boundary

Course and proper-name labels remain in their canonical English form where appropriate; common interface labels, descriptions and dynamic UI phrases use the built-in bilingual dictionary. This is a local, offline interface and does not call a translation API.
