# MSIM 1.3.0 Course Experience

## Course instructors
Each course is assigned a faculty member according to discipline. The assigned instructor appears in registration cards and the active course schedule. Teaching style is derived from the faculty member's teaching profile. The instructor ID is stored with the enrollment and final transcript record.

## During the term
Each enrolled course supports three distinct actions:
- **Attend:** records attendance (up to five sessions per course/term), improves mastery and participation skills.
- **Coursework:** submit up to three coursework items. Each submission receives a score based on course skill fit, current mastery, instructor teaching profile and a bounded random component.
- **Study:** independent study improves mastery and course progress.

Actions consume one monthly Action Point. They are optional and compete with research, work and campus-life activities.

## Final grade
The final course score combines:
- 75% exam performance, based on course skill fit, mastery, instructor teaching profile, pressure and a bounded random component;
- 20% coursework average (a baseline score is used when no coursework is submitted);
- 5% baseline participation, plus a small attendance bonus.

The transcript records the instructor, attendance count and coursework average. Core-course pass requirements apply only to courses in the selected Master's program's Core Course Pool or the designated Capstone. A course is not Core merely because its data record carries a generic curriculum tag.

## Course feedback
After a course is completed, the student can submit one 1–5 rating for that course offering. Ratings are aggregated by instructor and displayed in the Faculty Directory. Feedback is optional and does not alter grades.

## Compatibility
Existing v1.2.0 saves are migrated lazily: missing attendance, coursework and evaluation fields are initialized when the academic UI renders. Existing completed records remain readable.
