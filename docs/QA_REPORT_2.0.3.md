# QA Report — MSIM 2.0.3

## University identity and bilingual display
- All 16 selectable fictional campuses have a canonical English name and a dedicated Chinese display name.
- Campus dropdown and live campus preview use a language-aware name resolver, rather than substring translation.
- New saves preserve both English and Chinese institution names.
- Dashboard, profile, Academic CV and transcript resolve the institution name in the active language.
- Existing saves without the Chinese field resolve the translated name through the institution ID.
- The selector explicitly identifies the catalog as fictional campuses.

## Doctoral-stage promotion
- Added a doctoral-life promotional banner to the landing page and post-Master's pathways page.
- Added a bilingual preview modal describing advisors, dissertation research, qualifying exams, funding, publications and post-PhD careers.
- Clearly labels the doctoral simulation as a future expansion.
- Current release remains Master's-only; PhD remains a post-Master's destination and is not a playable degree.

## Regression
- Full `npm test`: passed after final standalone rebuild.
- 39 Master's programs and 212 courses retained.
- 16 bilingual institution identities passed.
- Campus name localization across dropdown, preview, dashboard, profile, CV and transcript passed.
- Doctoral promotion bilingual content and Master's-only scope passed.
- Existing academic, research, employment, career, PhD application, calendar, campus, quest and full-playthrough tests passed.
