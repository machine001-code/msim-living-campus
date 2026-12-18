# QA Report — MSIM 2.4.0

- Two class sections generated for every course.
- Sections include recurring days, time, room, instructor, capacity and remaining seats.
- Registration supports section choice and validates conflicts against enrolled and batch-selected courses.
- Full sections cannot be selected; seats are reserved on registration and released on drop/withdrawal.
- Existing saves are migrated to sections without resetting gameplay state.
- Academic Center displays a weekday timetable.
- Career recruiting now has a three-stage term cycle: information sessions, career fair, on-campus interview week.
- Interview windows are shown on applications and added to Campus Calendar.
- University proper names remain English in both language modes.
- Master's-only scope, 39 programs, 375 courses, 9 schools and 26 departments preserved.
- Full `npm test` suite passed after the final standalone build, including MFE / MPP playthroughs, batch section-conflict rejection, career-fair workflows and bilingual regression checks.
