# QA Report — MSIM 2.3.0

## Interface and identity
- Removed player-facing Financial Rules and Design Principle notes from the character-creation page.
- University proper names remain canonical English in both language modes across selector, preview, dashboard, profile, CV and transcript.
- School and Department names remain bilingual.

## Academic organization and course ownership
- 9 Schools / Colleges and 26 Departments, including an independent Operations Research department under the College of Engineering.
- Mathematics and Statistics remain independent departments in the College of Arts & Sciences.
- Hospitality Management and Tourism & Destination Management remain in a dedicated School of Hospitality & Tourism Management.
- 375 unique course records across 26 departments.
- MFE remains a Master's degree program, not a course-owning department. No MFE- or QF-prefixed course IDs remain. Numerical Methods for Financial Engineering is MATH670; Computational Finance & Monte Carlo Methods is FIN610; Market Risk Analytics is FIN615.
- MFE Core pool includes Finance (FIN), Operations Research (OR), Mathematics (MATH), Statistics (STAT), Computer Science (CS) and Economics courses.
- MFE elective pool includes FIN680, STAT680, CS680, MATH680, OR680, OR710, OR720, MATH670, FIN610 and FIN615. MFE Core includes OR510 and OR530 alongside Finance, Mathematics, Statistics, Computer Science and Economics courses.
- MFE capstone is FIN690, owned by the Finance department.
- Added OR710/OR720 advanced graduate courses and OR810 doctoral seminar; Master's students can register for advanced and doctoral-level offerings without prerequisite gating.

## Career Fair and recruiting
- 10 fictional employers across Finance, Consulting, Technology, Engineering, Public Policy, Hospitality, Marketing and Accounting.
- Semester-based Graduate Career Fairs occur one month after each term begins.
- Employer information sessions are scheduled in the preceding month.
- Students can check in to the fair, visit employer booths, attend information sessions, collect recruiter contacts and referrals, and access an on-campus interview pipeline.
- Recruiter contacts improve matching application fit and are included in the existing industry referral logic.
- Career Fair events appear in Campus Calendar on the same academic months as the Career & Further Study page. Attending from either entry point marks the calendar event complete. Employer-session reminders link back to Career & Further Study.
- Career recruiting state is initialized for new games and migrated for older saves.

## Regression
- `npm test`: passed after the final standalone rebuild; all existing and new regression tests are green.
- 39 Master's programs, 375 unique courses, 9 Schools, 26 Departments and 10 doctoral-level courses validated.
- Full MFE 18-month and MPP 24-month graduation playthroughs passed.
- Bilingual localization, English-only university proper names, campus calendar, career fair, recruiter contacts, cross-department registration and Master's-only scope passed.
