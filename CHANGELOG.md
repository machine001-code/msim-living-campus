# Changelog

## 2.8.0 — Campus Reservations, Practice & Completed Projects
- Added a bilingual Campus Activities page with study-room bookings, mock interviews, cross-school case challenges and hospitality operations workshops.
- Separated reservation, preparation, participation, cancellation and expiration. Booking/cancellation is free; AP is spent only on preparation and participation.
- Enforced two active reservations, one completion per activity per month, class/activity conflict checks, local simulated seat counts and current/next-month booking windows.
- Completed activities retain their occupied time; cancelled activities release it. Completed results cannot be awarded twice.
- Study sessions support a chosen enrolled course. Mock interview practice supplies a bounded, single-use, time-limited bonus to a matching industry interview, not PhD/Predoc admission.
- Added a separate Campus Projects CV section for completed case and hospitality work; no automatic research output, employment, internship or degree-credit records.
- Connected activities to the Library, Career Center, Harrison Hall and Whitmore Hotel Center map details.
- Protected map/building proper names, directly localized statistics and new activity components, and fixed live language re-rendering with form-choice preservation.
- Added an in-modal language toggle and a Continue Saved Journey entry point.
- Made standalone version metadata derive from package.json.
- Added 21 state-machine checks, application integration tests, and 13 Chromium playthrough checks with actual screenshots. Browser validation limitations are documented in QA_REPORT_2.8.0.md.
- Preserved all existing Master's degree, course registration, teaching-space, career-fair and external BSIM systems. No GitHub deployment performed.


## 2.7.0 — Interactive Campus Map & Student Services
- Added a dedicated Campus Map navigation tab with a stylized, clickable campus plan.
- Mapped all 21 academic buildings and added six university-wide student destinations.
- Added University Library, Career Center, University Student Union, Campus Recreation Center, University Dining Hall and Graduate Residence Hall.
- Added location detail modals with building names, campus zones, descriptions, facilities and department associations.
- Extended the Campus Buildings directory to include campus-wide student services.
- Added monthly campus visits costing 1 AP, with once-per-location-per-month limits.
- Added student-life effects: library study, career-center networking, student-union connections, recreation, dining and graduate-residence recovery.
- Added bilingual translations for campus map controls, zones, student services, facility descriptions and room names; proper building names remain English.
- Added campus-map regression tests covering coordinates, pins, bilingual directory, AP costs, state effects and duplicate-visit prevention.
- Preserved all existing 39 Master's programs, 375 courses, class sections, recruiting, CV, transcript and Master's-only scope.


## 2.6.0 — Realistic Teaching Spaces (Not Every Class Is a Lab)
- Replaced the lab-biased classroom classifier with course-pedagogy-based allocation.
- Added a distinct teaching-format field: Lecture, Seminar, Case Discussion, Lab, Studio, Practicum and Workshop.
- Kept teaching format separate from physical room type and campus building.
- Added ordinary Lecture Room, Seminar Room, Classroom and Discussion Room options to every teaching building, alongside existing specialist spaces.
- Added Computer Classroom and more realistic general teaching spaces for quantitative and computing departments.
- Finance, accounting, management, marketing, mathematics, statistics, economics and Operations Research theory courses now default to ordinary classrooms/lecture halls/seminar rooms rather than labs.
- Hospitality management and tourism theory courses use conference classrooms and seminar rooms; teaching kitchens and hotel training suites are reserved for hands-on practical courses.
- Added Revenue Management Classroom and Demonstration Classroom; not every hospitality analytics or teaching session is classified as a lab.
- Updated the Campus Buildings directory to distinguish general teaching spaces from specialist facilities.
- Updated section picker and weekly timetable to show teaching format and room type separately.
- Normalized old saved section room types and formats while preserving section IDs, time slots, instructors, room numbers and seat reservations.
- Added regression coverage to ensure ordinary graduate courses are not incorrectly assigned labs.
- Preserved 39 Master's programs, 375 courses, 9 Schools, 26 Departments, MFE cross-department curriculum, Career Fair and BSIM GitHub Pages integration.


## 2.5.0 — Realistic Campus Buildings & Classrooms
- Replaced synthetic department-prefix classroom labels such as `FIN 324` with named buildings and room numbers, e.g. `Harrison Hall, Room 324`.
- Added 21 named academic buildings and specialist facilities across all nine Schools / Colleges.
- Added building-to-department affiliation, campus zones, room types and building descriptions.
- Section records now store building ID, building name, room number, floor, campus zone and room type.
- Added a Campus Buildings & Classroom Directory accessible from course registration and the weekly timetable.
- Updated section selectors and weekly timetable to show real building names and room numbers.
- Added legacy-save migration for existing section room assignments.
- Preserved class schedules, section capacity, conflict checks, Career Fair, 39 Master's programs and the 375-course catalog.


## 2.4.0 — Class Sections, Timetable & Recruiting Cycle
- Added two selectable class sections to every course, with recurring meeting days/times, classroom, instructor, capacity and remaining seats.
- Added section selection to the multi-course registration workflow.
- Added time-conflict detection across current enrollments and batch-selected courses.
- Added seat reservation/release and legacy-save migration for section assignments.
- Added a weekly Monday–Friday timetable to the Academic Center.
- Expanded career recruiting into a three-stage academic-term cycle: information sessions, Graduate Career Fair and on-campus interview week.
- Added interview-window month to recruiter-connected applications and generated Campus Calendar interview-week events.
- Preserved English-only university proper names, department-owned course codes, MFE cross-department curriculum and Master's-only playable scope.


## 2.3.0 — Department-Owned MFE Curriculum & Campus Recruiting
- Removed player-facing Financial Rules and Design Principle text from the setup page.
- University proper names now remain in canonical English regardless of interface language.
- Added an independent Operations Research department under the College of Engineering.
- Removed both MFE- and QF-prefixed course IDs. MFE course requirements now draw from Finance, Operations Research, Mathematics, Statistics and Computer Science departments.
- Reassigned Numerical Methods for Financial Engineering to MATH670, Computational Finance & Monte Carlo Methods to FIN610, and Market Risk Analytics to FIN615.
- Reassigned Advanced Derivatives Pricing to FIN680, Volatility Modeling to STAT680, High-Performance Computing for Finance to CS680, and the MFE capstone to FIN690.
- Added MATH680, OR680, OR710, OR720 and OR810 for advanced and doctoral-level quantitative study.
- Added semester-based Career Fairs, employer information sessions, booth visits, recruiter contacts, referrals and on-campus interview routing.
- Integrated Graduate Career Fair dates into Campus Calendar; attending from either entry point updates the same event state.
- Added save migration for recruiting state.


## 2.2.0 — Real University Hierarchy & Advanced Graduate Catalog
- Replaced the flat department list with a 3-level University → School / College → Department structure.
- Added 9 Schools / Colleges and 25 academic departments.
- Moved Accounting, Finance, Management & Organizations, Marketing and Business Analytics & Operations under the School of Business.
- Made Mathematics and Statistics independent departments in the College of Arts & Sciences; Data Science is separate under Computing & Information.
- Added dedicated School of Hospitality & Tourism Management, with separate Hospitality Management and Tourism departments.
- Added independent International Affairs, Psychology, Environmental Studies, Information Systems & Cybersecurity, Education, Social Work, Biostatistics, Architecture and Journalism departments.
- Expanded the catalog to 370 unique courses, including 25 advanced graduate courses (700-level) and 9 doctoral seminars (800-level) open to Master's students.
- Rebuilt Course Registration to group courses by School and Department, with School, Department, Course Level and keyword filters.
- Added explicit bilingual school, department, course-title and course-description display; added course-level badges and labels.
- Preserved default-satisfied prerequisite policy, cross-school electives, 15-credit term cap, program Core rules and unique capstones.
- Replaced local bundled BSIM copy with direct link to its GitHub Pages website: https://machine001-code.github.io/bsim-living-academia/
- Kept MSIM Master's-only; doctoral seminars are elective courses, not a playable PhD stage.


## 2.1.0 — Department-Based University Course Registration
- Expanded the catalog from 212 to 284 courses with 72 new department electives.
- Added 12 academic departments with bilingual names and six new courses each.
- Added course search and department filters to the registration modal.
- Added course code, department, credit, difficulty, workload, instructor and syllabus preview to course cards.
- Added explicit bilingual display names and descriptions for new department courses; syllabus topics now use the active-language course title.
- Changed registration so all prerequisite requirements are assumed satisfied by default; prerequisite history no longer blocks course selection, single registration or batch registration.
- Removed the artificial 6-credit cross-disciplinary elective cap. Courses across departments count toward ordinary elective credits; the 15-credit term cap and degree audit remain.
- Replaced the generic doctoral teaser with direct links to the bundled BSIM Business School Simulator from the landing and career pages.
- Bundled the full BSIM 1.3 HTML simulator at `bsim/index.html`.
- Preserved the 39 Master's programs, program-specific Core pools, unique capstones, CV, transcript, withdrawal system and Master's-only playable scope.


## 2.0.3 — University Name Localization & Doctoral Preview
- Added explicit Chinese display names for all 16 fictional campuses while preserving canonical English names and stable institution IDs.
- Updated the campus selector and campus preview to use a dedicated language-aware proper-name resolver.
- Stored both English and Chinese institution names in new saves; legacy saves resolve the correct localized name from their institution ID.
- Updated the Dashboard, Profile, Academic CV and Transcript to display the university name in the active language.
- Clarified that the 16 selectable institutions are fictional campuses.
- Added a bilingual PhD-stage promotional banner to the landing page and post-Master's pathways page.
- Added a doctoral-life preview modal covering advisors, dissertation research, qualifying exams, funding, publications and postdoctoral/industry/faculty destinations.
- Kept the release Master's-only: doctoral life is advertised as a future expansion, while PhD applications remain a post-Master's destination.
- Added a dedicated university-name and doctoral-promotion regression suite.


## 2.0.2 — Fix Initial Screen and Acronym Corruption
- Root cause: 39 Master's program IDs had accidentally been inserted as free-text translation keys, so acronyms such as MFE and MBA were replaced by unrelated curriculum-focus paragraphs wherever they appeared.
- Removed all program-ID keys from the global localization dictionaries; academic abbreviations and identifiers remain intact.
- Rewrote the entire initial character-creation screen with complete, sentence-level Chinese and English copy, including every field, dropdown option, scholarship option, explanatory note and feature summary.
- Added bidirectional first-screen copy tests and a regression check that no program ID is used as a free-text translation key.
- Corrected the standalone build script's stale 1.0.1 title and metadata; generated HTML now identifies as 2.0.2.
- Preserved all existing gameplay systems, saves, 39 Master's programs and 212 courses.


## 2.0.1 — Bilingual UI Repair
- Reworked the localization layer after reviewing the mixed-language output in 2.0.0.
- Converted the main dashboard, Academic Center, Research Hub, employment, career pathways, CV and transcript templates to canonical English source copy with complete Chinese translations.
- Added translations for career opportunity titles and descriptions, RA/TA roles, PhD research fields, course descriptions, campus/cohort UI, calendar labels and dynamic messages.
- Added word-boundary-aware trie matching so short English labels are not replaced inside unrelated words.
- Added consistent bilingual calendar day labels and expanded regression coverage across all major pages and data modules.
- Preserved the 39 Master's programs, 212 courses, all save data and all gameplay systems.


## 2.0.0 — Bilingual Localization Overhaul
- Expanded Chinese and English localization across the main app shell, all 39 Master's program names, all 212 course titles, syllabus topics, reading labels, assessments and professor feedback.
- Added complete translations for career and further-study opportunities, research positions, employment actions, application states, interview/offer messages, CV and transcript labels.
- Localized the campus calendar, campus/cohort interface, quest board, achievement hall, campaign names, achievement titles and quest titles.
- Added English translations for Chinese-origin event, achievement, quest, campaign and interface descriptions.
- Added reverse dictionary generation so every English-to-Chinese mapping also has an English counterpart unless a preferred translation already exists.
- Standardized ambiguous availability labels and added translations for toast messages, modal titles, form labels and empty states.
- Validated stored language preference and preserved current game state when switching languages.
- Added a dedicated bilingual localization regression suite covering all program/course titles and achievement/quest/campaign descriptions.
- Preserved 39 Master's programs, 212 courses, Master's-only scope and all existing gameplay systems.


## 1.9.0 — Graduate Classroom Experience
- Added 12-week topic and reading outlines to every course, adapted by discipline family.
- Added discipline-specific Problem Set, Midterm, Group Project and Final assessment plans with weights totaling 100%.
- Added assessment submission windows tied to the simulated academic term; each submission uses one Action Point.
- Added course syllabus preview before registration and a Syllabus action in the active course schedule.
- Added professor grading profiles alongside teaching profiles; instructor grading and teaching characteristics contribute to assessment scores, with explicit rubric approaches and submission feedback.
- Incorporated submitted assessment results into final course scores and recorded assessment summaries and individual scores in transcript records.
- Preserved old-save compatibility for enrollments without assessment records.
- Preserved 39 Master's programs, 212 courses, program-specific Core pools, unique capstones, cross-disciplinary PhD destinations and Master's-only scope.


## 1.8.0 — Curriculum Sequencing and Unique Capstones
- Added prerequisite closure to the Core Course Pool for all 39 Master's programs.
- Added a prerequisite-aware recommended sequence (Foundations → Methods & Core Theory → Advanced Core Options) to the Academic Center; sequence remains advisory.
- Assigned a unique six-credit capstone to every program (39 unique capstones, no shared capstone IDs).
- Added 18 program-specific capstone course records, including dedicated Accounting, Marketing, Data Science, Operations Research, Supply Chain, Information Systems, Engineering Management, Applied Economics, Public Administration, International Affairs, Statistics, Applied Mathematics, Mathematics, Computational Social Science, Biostatistics, Quantitative Economics, Financial Engineering and Financial Economics projects.
- Restricted capstone registration to the final six months, after Core completion and the pre-capstone credit threshold.
- Improved course-to-instructor assignment for specialist finance, economics, policy, computing, engineering and social-science courses.
- Preserved 39 Master's programs, bilingual interface, cross-disciplinary PhD destination and all prior systems.


## 1.7.0 — Real-World-Informed Individual Master's Curricula
- Replaced family-only Core templates with individually defined Core Course Pools for all 39 Master's programs.
- Added a program focus statement, a 9- or 12-credit Core threshold, a selectable pool of eligible courses and a designated capstone for every program.
- Added 17 dedicated six-credit capstone/project courses for management, MBA, MFin, CS, MPH, HCI, AI, cybersecurity, robotics, urban planning, development, education, social work, journalism, architecture, hospitality and environmental sustainability; also added Environmental Economics & Policy as a supporting elective.
- Added advanced-course prerequisite chains and prerequisite-aware registration based on previously completed coursework.
- Corrected Core/elective accounting so Core and capstone credits cannot be double-counted; Core credits above the minimum reduce ordinary-elective requirements.
- Restricted other programs' capstones from being taken as cross-disciplinary electives; other programs' specialization electives remain subject to the bridge-credit cap.
- Added real-world curriculum benchmark notes based on official MIT Sloan, Harvard Kennedy School, Carnegie Mellon, UC Berkeley and University of Michigan program materials.
- Preserved 39 Master's programs, 194 courses, bilingual UI, unified career board and cross-disciplinary PhD destination.
- No Social Life, Housing or Financial Life systems added.


## 1.6.0 — Program-Specific Curriculum Tracks
- Added program-specific elective pools for MFin, MFE, MSDS, MSAI, MSCS, MBA, MiM, MPP, MPA, MS Economics, MS Applied Economics, MSOR, HCI and Robotics.
- Added 24 program-specific specialization electives covering corporate valuation, portfolio management, derivatives pricing, volatility, financial computing, data engineering, statistical learning, neural networks, reinforcement learning, generative AI, advanced systems, compilers, executive strategy, public policy evaluation, advanced economic theory, stochastic optimization, HCI studio and robot learning.
- Program-specific courses are ordinary electives; they do not count toward Core unless explicitly included in the program Core Course Pool.
- Added a Program-Specific Electives panel in the Academic Center to show optional courses for the selected Master's program.
- Standardized all 39 program display names to conventional US graduate-degree wording, preserving stable internal IDs.
- Expanded the course catalog from 176 to 194 records.
- Preserved cross-disciplinary PhD application, Master's-only scope, bilingual UI and prior save compatibility.


## 1.5.1 — Full Playthrough QA & Curriculum Audit Fixes
- Played complete 18-month MFE and 24-month MPP routes using the actual game state and progression functions.
- Fixed degree audit accounting so Core credits earned above the minimum threshold reduce the remaining elective-credit requirement; students are no longer forced to exceed the program's total credits when Core courses are selected in 3-credit increments.
- Added FIN580, FIN585 and FIN586 to the MFE / quantitative-finance elective pool so finance electives are not incorrectly treated as cross-disciplinary bridge credits.
- Added complete Chinese labels for all 39 Master's program titles and all 152 course titles.
- Added regression coverage for batch registration, term progression, prerequisites, Core credits, elective credits, capstones, final GPA, transcript/CV, and program-specific MPP / AI course discovery.
- Preserved Master's-only scope and the single cross-disciplinary PhD application route.


## 1.5.0 — Academic Catalog Expansion
- Standardized all 39 Master's program display names to conventional US graduate-degree wording while preserving stable internal IDs.
- Expanded the course catalog from 76 to 152 records with 76 new discipline-specific graduate electives.
- Added deeper course coverage in management, finance, financial engineering, economics, applied economics, computer science, AI, engineering, data science, statistics, operations research, policy, international affairs, public health, biostatistics, marketing, accounting, information systems, technology management, HCI, AI governance, cybersecurity, robotics, urban planning, education, social work, journalism, architecture, hospitality and environmental science.
- Added new courses to matching program-family elective pools; they are ordinary electives and do not automatically count as Core.
- Preserved existing Core Course Pool thresholds, cross-disciplinary PhD application route, bilingual interface and Master's-only scope.
- No Social Life, Housing or Financial Life systems added.


## 1.4.1 — Cross-disciplinary PhD and expanded Master's catalog
- Consolidated Predoctoral Research Associate and Predoctoral Research Fellow into one general Predoctoral Research Associate opportunity.
- Replaced discipline-specific doctoral tracks with one PhD Admission opportunity and a research-field selector.
- Removed the same-Master's-family restriction for PhD applications. Eligibility now checks selected-field skills, transferable coursework or stronger skills, research evidence, writing sample, references and timing.
- Added a regression case for MFE → PhD Economics through transferable quantitative coursework and research evidence.
- Expanded the playable Master's catalog from 27 to 39 programs: HCI, AI, Cybersecurity, Robotics, Urban Planning, International Development, Education, Social Work, Journalism, Architecture, Hospitality Management and Environmental Science & Management.
- Kept PhD as a post-Master's destination only. No playable doctoral stage was introduced.
- Did not add Social Life, Housing or Financial Life systems.


## 1.4.0 — Unified Career & Recruiting
- Replaced separate Predoc, PhD and Industry sections with one flat, equal-status opportunity catalog.
- Removed discipline-specific Finance PhD pathways from the user-facing catalog; PhD is represented as a general research-track destination with applicant-selected field.
- Added 11 opportunities across research, further study, finance, consulting, technology, policy, engineering, marketing and entrepreneurship.
- Added evidence-based eligibility checks using GPA, program-family bridge evidence, skills, research/work experience, references and writing samples.
- Added a shared application process: Apply → Interview invitation → Interview → Offer / Rejection.
- Added interview preparation as an action-point activity; communication, analytical, writing and leadership skills influence interview outcomes.
- Added offer details for location, estimated compensation and contract, plus accept/decline decisions.
- Kept post-Master's accepted offers separate from current employment and CV experience.
- Preserved the Master's-only boundary: PhD is a post-Master's destination, not a playable degree stage.


## 1.3.0 — Faculty-led course experience
- Assign a course instructor to every registered course using its academic discipline.
- Display instructor and teaching style in course registration and the active schedule.
- Add course-level actions: attend class, submit up to three coursework items, and study independently.
- Reflect instructor teaching quality, coursework scores, attendance and mastery in end-of-term grades.
- Record instructor, attendance and coursework summary on the academic transcript.
- Add optional 1–5 course feedback; aggregate student ratings appear in the Faculty Directory.
- Preserve the flexible program Core Pool rule: only courses in the selected program's pool count toward Core credits. Course metadata alone never makes a course Core.
- Preserve old-save compatibility and Master's-only scope.


## 1.2.0 — Bilingual interface and academic / career workflow redesign
- Added persistent Chinese / English language switching for the interface, including dynamic panels, modal content and common form labels.
- Rebuilt course registration as a multi-select course planner: group courses by Core Pool, program / cross-disciplinary electives, and creative / lifestyle electives; validate prerequisites, duplicates, term credit caps and cross-disciplinary limits before batch registration.
- Removed career aspirations from the Academic CV. The CV now reports actual education, research activity, active/completed appointments, completed coursework, skills and outputs only; future goals, applications and unaccepted offers are excluded.
- Unified Predoc, PhD and Industry opportunities into one equal-format opportunity list with consistent eligibility and application controls. Doctoral opportunities use neutral “Doctoral Program” titles rather than a separate “Finance PhD” career track.
- Changed the default career interest to open exploration; Predoc and PhD are independent post-Master's options, not a bundled route.
- Preserved Master's-only scope and all existing save data.

# Changelog

## 1.1.4 — Flexible Master's Core pools and elective separation
- Replaced fixed, individually required Core lists with a selectable Core Course Pool for each Master's curriculum family.
- Core completion is credit-based: students choose any eligible combination from their program's pool and meet the program's Core credit threshold; no need to complete every pool course.
- Core credit thresholds are program-size aware: 9 credits for programs below 42 total credits and 12 credits for programs with 42 or more total credits.
- Reclassified drawing, painting, filmmaking, screenwriting, editing, acting, music, dance, creative writing and art history as ordinary electives, never Core by default.
- Kept wine appreciation, cooking, tennis, yoga, hiking and photography in the enrichment/interest elective category.
- Updated Degree Audit, course registration labels, transcript credit accounting and regression tests.
- Preserved Master's-only scope: 27 playable Master's programs; PhD remains a post-master pathway.


## 1.1.1 — Master's-only scope and clearer academic records
- Explicitly locked the playable degree catalog to 27 master's programs; undergraduate education remains prior-background context only.
- Clarified Predoc, PhD, and industry as post-master's destinations rather than playable degree tracks.
- Updated onboarding and campus copy to state that the 16 fictional campuses are master's enrollment settings only.
- Clarified Add/Drop versus mid-term Withdraw (W) in the Academic Center and added a dedicated withdrawal-history table.
- Made the Academic Transcript chronological across graded courses and W records; renamed the credit summary to Graded Course Credits.
- Added automated master's-only scope regression checks.


## 1.1.0 — Simplified academic experience
- Removed the generated-avatar customization UI and hid avatar illustrations throughout the campus interface.
- Removed the Campus Calendar from navigation and the dashboard; core monthly progression remains.
- Added a standalone Academic CV with printable / PDF output.
- Added a separate Academic Transcript with course grades, GPA points, credits, and W withdrawal records.
- Added mid-term course withdrawal. Withdrawals post W, do not affect GPA or earned credits, and receive a declining partial tuition refund based on elapsed term progress.
- Kept first-month Add/Drop as a separate action with its existing refund policy.


## 1.0.1 — Complete BSIM Campus Integration

- Corrected the BSIM 1.6.0 campus audit: nine campuses are declared in the initial array and seven additional campuses are appended later, for 16 playable fictional universities total.
- Added Redwood University, Crown School of Economics, Riverbend Agricultural & Policy University, Atlantic International Business School, Granite Analytics University, Willow College of Management, and Meridian University.
- Preserved the original nine campus IDs and source ordering for existing save compatibility.
- Updated enrollment selection, program-family filtering, campus directory, load-status diagnostics, tutorials, and tests to require all 16 campuses.
- Kept the 92 real-named faculty job-market institutions separate; they are not playable enrollment campuses.

## 1.0.0 — Quest Mode Release

- Removed Campus Calendar `.ics` export from UI and calendar engine; calendar remains an in-game planner.
- Rebuilt Quest Engine with explicit eligibility checks, prerequisites, program restrictions, availability windows, suggested deadlines, expiry and abandonment history.
- Added multi-condition objectives with `all` / `any` logic and per-condition progress.
- Campaign stages now advance deterministically from evidence metrics, archive completion, and support replay unless marked `oncePerRun`.
- Random Quest draws only from currently eligible quests and avoids immediately repeating the previous draw where possible.
- Upgraded Quest Board UI with run summary, progress, deadlines, prerequisites, locked reasons, campaign progress and completed history.
- Added dedicated Quest v1 regression tests and removed calendar-export assertions.

## 0.5.2 — Calendar Interoperability & Achievement Overview

- Added iCalendar (.ics) export for the selected academic month or all non-expired events.
- Export uses real calendar dates derived from the academic start date, all-day events, escaped text, stable event UIDs, categories, and MSIM status metadata.
- Added category-level permanent achievement collection progress to Achievement Hall.
- Added regression coverage for iCalendar date conversion, filtering, escaping, and calendar output structure.
- No changes to housing, cohort simulation, or unrelated game systems.


## 0.5.1 — Browser QA fixes

- Added a complete responsive seven-column Campus Calendar layout; fixed the mobile calendar grid and event chips.
- Applied category filters consistently to the Upcoming list and reset the filter after adding a personal item so the new item is visible.
- Prevented starting cash and starting stress from immediately unlocking wellbeing achievements. A Small Cushion now requires three consecutive settled months with at least $5,000 cash; Steady Mind requires three rest actions while stress remains at or below 30.
- Added idempotent monthly cash-reserve tracking and expanded Chromium UI smoke checks.
- Fixed the calendar staying on a previous month after advancing; it now follows the current game month when appropriate.
- Completed a 30-check Chromium UI QA pass across desktop/mobile, task lifecycle, category filters, achievements, import/export and cross-run persistence.


## 0.5.0 — Achievement Hall v2 & Campus Calendar

- Rebuilt the achievement ledger to distinguish permanent account collection from per-run unlock records.
- Run-scoped achievements can be earned again in a new run; permanent Achievement Points are awarded only on the first-ever unlock.
- Added v1 Achievement Hall archive migration, deduplicated imports, account-scope idempotence, and run-specific progress.
- Expanded Achievement Hall to 92 evidence-based achievements, including calendar planning, event attendance, on-time task completion, seminar participation, and clean graduation.
- Added achievement search, category filters, progress / points / name sorting, per-run status, and recent unlock history.
- Added a month-grid Campus Calendar mapped to the academic run (M1 defaults to August 2027).
- Added term registration, add/drop, midterm, project checkpoint, finals, grade release, course reminders, RA/TA check-ins, seminars, career fairs, alumni evenings, cohort events, and club meetups.
- Added player-created personal tasks and events, early task completion, missed-task tracking, and perfect-month evidence.
- Mirrored Cohort event and club attendance into the calendar without double-counting.
- Added calendar and achievement engine smoke tests, UI integration checks, and standalone bundle verification.

## 0.3.1 — Unified art direction & BSIM campus selection

- Replaced the previous avatar treatment with one restrained editorial-vector portrait system: consistent proportions, line weight, flat fills, and a warm neutral / forest / clay / slate palette.
- Migrated legacy avatar saves to the new portrait style while preserving cosmetic frames and deterministic NPC identities.
- Replaced emoji achievement and navigation symbols with a consistent inline line-icon set.
- Added a university selector to character creation using only the nine playable fictional campuses from BSIM 1.6.0.
- Added MSIM-specific campus profiles for program availability, tuition index, living cost, research access, industry access, teaching access, and international support.
- Filtered the program selector by each campus's supported program families; all 27 program families remain available across the nine-campus network.
- Removed the 92 external real-university names from the MSIM school directory; these remain out of scope as enrollment campuses.
- Updated integration and data tests for the nine-campus-only model and new avatar migration.

## 0.3.0 — Avatars, Quest Board & Achievement Hall

- Added a deterministic local SVG avatar generator for player and faculty NPCs; avatars persist by seed and can be partially re-rolled.
- Added avatar frames unlocked by achievements; cosmetic rewards do not change gameplay statistics.
- Added a persistent account-wide Achievement Hall with 72 evidence-based achievements across nine categories.
- Added Bronze / Silver / Gold / Platinum tiers, hidden achievements, achievement points, and six Achievement Hunt profiles.
- Added separate export/import for the account-wide achievement and quest archive.
- Added a 36-template Quest Board with category filters, random draws, up to three concurrent quests, and persistent completion history.
- Added six multi-stage campaigns, including MFE → research experience → Finance Predoc → Finance PhD application.
- Added quest and achievement state migration for existing saves; legacy saves receive a deterministic avatar and new metadata on load.
- Added NPC faculty avatars with stable identities.
- Added an initial Institution Directory import; Prototype 0.3.1 narrows the selectable campus network to the nine playable BSIM campuses.
- Added feature and integration smoke tests for avatar generation, quest completion, campaign progression, account archives, and UI wiring.

## 0.2.0 — Repository-ready alpha

- Expanded course catalog from 42 to 59 records and repaired missing curriculum references.
- Added program-family elective capacity coverage for Computer Science, Policy, International Affairs, and Public Health.
- Added explicit core/elective/bridge/capstone course categories to enrollment records.
- Added elective-credit checks to the graduation audit.
- Prevented retaken courses from double-counting earned credits.
- Added autosave after state-rendering actions.
- Settled the final month of RA/TA/Grader/industry appointments before graduation.
- Added equivalent quantitative-course options for selected RA requirements to support cross-disciplinary applicants.
- Tightened Predoc field-eligibility checks.
- Adjusted the monthly AP model to 7 base AP, break bonus up to 9, and minimum 3.
- Added data integrity and MFE → RA → Finance Predoc runtime tests.

## 0.1.0 — Initial prototype

- Initial browser-based playable prototype.
- 27 program profiles, course registration, research hub, RA/TA, Predoc/PhD and graduation scoring.


## 0.3.2 — Campus loader fix and standalone build

- Fixed the BSIM campus dropdown failure mode caused by opening/copying `index.html` without its relative `src/` dependencies.
- Added a standalone build that embeds theme CSS and all eight local JavaScript modules into the root `index.html`.
- Added explicit campus loader status: confirms all nine BSIM campuses or displays actionable troubleshooting information.
- Prevented a campus with no configured programs from silently exposing every program.
- Added a Chinese user tutorial covering launch, campus selection, courses, RA/TA, Predoc/PhD, Quest, Achievement, saves, GitHub Pages, and troubleshooting.
- Added standalone smoke tests and made the GitHub Pages deploy job rebuild the standalone HTML before upload.


## 0.4.0 — Campus & Cohort System

- Added a deterministic Cohort Engine that creates 12 classmates and 4 alumni per run, based on the selected BSIM campus, program and run seed.
- Added stable illustrated avatars, peer backgrounds, interests, skills, career goals, relationship dimensions, and autonomous monthly milestones.
- Added Coffee Chats, peer help, course-linked Study Groups, multi-session collaborations, and collaborative portfolio outputs.
- Added eight campus clubs, a two-club membership limit, monthly club participation, contribution tracking, and officer progression.
- Added eight dynamic campus event templates, event attendance, campus feed, alumni networking, and one-time alumni referrals.
- Alumni referrals provide a modest one-time bonus to a matching industry application; they do not guarantee an offer.
- Expanded Achievement Hall from 72 to 80 achievements, Quest Board from 36 to 42 tasks, and campaigns from six to seven with Campus Connector.
- Added Campus Connector Achievement Hunt and campus-specific UI integration.
- Added cohort engine, data validation, relationship, club, event, alumni referral, integration, and standalone bundle tests.


## 1.1.2 — Master's electives and campus-life courses

- Kept the product scope strictly master's-only; no undergraduate or doctoral playable degree tracks were added.
- Clarified the course registration distinction between required courses, program electives, cross-disciplinary electives, and campus-life enrichment electives.
- Added six low-workload, one-credit enrichment courses: wine appreciation, cooking, tennis, yoga/mobility, outdoor leadership/hiking, and photography.
- Enrichment electives count toward the master's elective-credit requirement and appear in the normal grade and transcript lifecycle.
- Registration now filters out unrelated program courses and only presents courses eligible for the selected master's program.
- Updated data validation to cover the expanded course catalog and enrichment course constraints.
