# MSIM 2.4.0 — Course Sections & Recruiting Calendar

## Course sections
Every selectable course offers two simulated class sections. Each section has a section code, recurring weekly meeting days, start/end time, classroom, instructor, capacity and remaining seats. Section times are generated deterministically from the course ID so the catalog is stable across sessions and saves.

## Registration and conflicts
Students choose a section for each selected course before batch registration. The registration system checks the selected sections against the current term timetable and each other. Overlapping meeting days and time ranges are rejected. Students can resolve a conflict by choosing another section. The existing 15-credit term limit, duplicate-course checks, term availability, tuition and capstone rules remain in force.

## Seats and save compatibility
Section capacities are simulated. A deterministic initial occupancy leaves a range of open seats; registrations reserve seats in the save file. Add/Drop and withdrawal release a reserved seat. Existing saves without section assignments are migrated to an available non-conflicting section where possible.

## Weekly timetable
The Academic Center displays the current term's weekly timetable by weekday, including course, section, time, classroom and instructor.

## Recruiting calendar
Each academic term follows a three-stage recruiting cycle: employer information sessions in the term's opening month, a Graduate Career Fair one month later, and an on-campus interview window in the following month. The cycle is displayed on Career & Further Study; the interview week is also added to Campus Calendar. Applications with recruiter contacts carry the next scheduled interview window.

## Scope
The simulator remains Master's-only. Doctoral seminars remain available as individual courses to Master's students, but no doctoral degree stage is added. University proper names remain English in both language modes.
