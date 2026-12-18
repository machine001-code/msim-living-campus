# QA Report — MSIM 2.0.2

## Root cause found and fixed
- The previous localization dictionary accidentally used 39 Master's program IDs (MFE, MBA, MIM, MFin, etc.) as free-text translation keys, with the values set to long curriculum-focus paragraphs. This caused occurrences of acronyms in ordinary copy to be replaced with unrelated text.
- Removed the erroneous program-ID mapping block from the source dictionaries, not merely at runtime. Program IDs and academic abbreviations remain intact.
- Added exact, full-sentence translations for the entire initial character-creation screen, including headings, descriptions, form labels, dropdown options, scholarship options, financial rules and design principles.
- Fixed the standalone build script, which had hard-coded the prototype's 1.0.1 title and metadata.

## Direct HTML audit
- Parsed the generated standalone `index.html` and audited all visible initial-screen text nodes.
- Chinese mode: 0 untranslated English text nodes; only intentional brand/acronym tokens (MSIM, GPA, RA, TA, MFE, MEng, MiM, PhD) are retained.
- English mode: 0 initial-screen text nodes unexpectedly changed.
- Standalone title and build metadata both identify version 2.0.2.

## Regression validation
- `npm test`: passed.
- 39 Master's program names and 212 course names: bilingual coverage passed.
- Program IDs: verified not to exist as free-text translation keys.
- Initial-screen translations: bidirectional sentence-level checks passed.
- Existing academic, course, syllabus, career, PhD, calendar, quest, cohort and full MFE/MPP playthrough tests passed.
