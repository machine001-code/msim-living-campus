# QA Report — MSIM 1.9.0

- Build: passed.
- Data validation: 39 Master's programs, 212 courses, 8 faculty, 16 campus settings.
- Syllabus: 12 weekly topics and reading references for every one of the 212 courses, with shared quantitative/research foundations classified by course tags.
- Assessment model: four assessments per course; weights total 100%; discipline-specific assessment formats.
- Timing: assessments are unavailable before their scheduled term month.
- Submission: each assessment consumes one AP, stores score, type, weight, due month and submission month.
- Instructor effects: teaching and grading profile plus student course fit/mastery contribute to scores; each submission receives rubric-style feedback.
- Pre-registration: course syllabus can be previewed before enrollment.
- Active schedule: Syllabus action displays topics, readings, weights, deadlines and submission results.
- Final grades: submitted assessment evidence contributes to course score; transcript stores assessment summary and result detail.
- Legacy saves: missing assessmentResults are initialized lazily; previous grade records remain intact.
- Regression suite: all existing Master's-only, Core pool, curriculum, full MFE/MPP playthrough, career/PhD, bilingual and standalone tests passed.
