# QA Report — MSIM 1.3.0

## Build and regression
- `npm run build`: passed; standalone `index.html` generated.
- `npm test`: passed, including data validation, 27-program Master's-only scope, Core pool rules, batch registration, bilingual UI, CV/opportunity behavior, runtime, integration, standalone output, and course-experience smoke tests.

## Course experience
- Course instructor assigned and persisted at registration.
- Teaching style shown in registration and current schedule.
- Attendance action records up to five sessions per course/term.
- Coursework action supports up to three scored submissions per course.
- Independent Study action remains available.
- Instructor teaching profile, coursework and attendance feed into final grade.
- Transcript stores instructor, attendance and coursework average.
- One optional 1–5 course evaluation per completed offering; instructor rating aggregates in Faculty Directory.

## Academic rules
- Only courses in the selected Master's program's Core Course Pool count as Core.
- Generic curriculum tags do not override the program's Core pool.
- Creative arts and lifestyle courses remain ordinary electives.
- Existing v1.2.0 saves initialize newly introduced course fields lazily.

## Scope
- 27 playable Master's programs remain the only playable degree programs.
- PhD remains a post-Master's destination only.
