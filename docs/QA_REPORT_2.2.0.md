# QA Report — MSIM 2.2.0

## University structure
- 9 Schools / Colleges.
- 26 departments, each mapped to exactly one School / College.
- Accounting, Finance, Management, Marketing and Business Analytics are housed in the School of Business.
- Mathematics and Statistics are independent departments in the College of Arts & Sciences.
- Hospitality Management and Tourism are housed in the School of Hospitality & Tourism Management.
- Existing 39 Master's programs and their individual Core plans/capstones are preserved.

## Catalog
- 375 unique course records.
- 25 advanced graduate electives (700-level).
- 9 doctoral seminars (800-level) explicitly open to Master's students.
- 13 additional departments with dedicated graduate offerings.
- All new course titles and descriptions have bilingual mappings.
- Existing Core, specialization, creative and lifestyle electives retained.

## Registration
- Course list grouped by School / College, then Department.
- Search, School, Department and Course Level filters.
- Multi-select registration and syllabus preview retained.
- All prerequisites assumed satisfied; no prerequisite gate blocks registration.
- Cross-school electives are not restricted by the former 6-credit bridge cap.
- Existing 15-credit term cap, course offering dates, duplicate checks, tuition and degree audits remain.

## BSIM
- Landing and post-Master's career promotions link directly to https://machine001-code.github.io/bsim-living-academia/
- No local `bsim/` folder is included in the MSIM package.
- BSIM and MSIM remain independently hosted and updated.

## Regression
- `npm test`: passed.
- 39 Master's programs, 375 courses, 9 schools, 26 departments.
- Full MFE 18-month and MPP 24-month playthroughs passed.
- Course registration smoke confirms MFE students can enroll in a doctoral-level Finance seminar without prerequisites.
- Bilingual localization, campus names, CV, transcript, career and academic systems passed.
