# Game Systems

## Monthly loop

1. Monthly briefing: calendar, course milestones, open opportunities, personal state.
2. Allocate discretionary Action Points (AP).
3. Complete research, academic, career, social, or personal actions.
4. Resolve scheduled coursework, appointments, finances, and events.
5. Advance one month and save the state.

The prototype uses a base AP budget of 7, a maximum of 9 during teaching breaks, and a minimum of 3. Course and appointment workloads reduce available AP through the current load model. Contract work is advanced automatically; the same contracted hours must not be charged again as discretionary AP.

## Academic system

- 27 program profiles and 59 course records.
- Prerequisite checks, course offering windows, credits, workload, assessment weights, and program-family curriculum templates.
- Registration, Add/Drop at the start of a term, term-end grading, GPA, retake-compatible credit counting, elective credit audit, and capstone requirements.
- The current alpha does not yet have section-level timetable conflicts or a full waitlist engine.

## Research discovery

Players can read faculty papers, attend seminars, contact professors, discover posted or unposted opportunities, and propose Independent Study. Research evidence is recorded in the Academic Portfolio rather than represented only by a generic skill score.

## Academic employment

RA, TA, and Grader are separate opportunity types. Eligibility can depend on program, completed courses, grades, skills, research fit, and the school's appointment-hour policy. Contracts have weekly hours, duration, monthly pay, and supervisor feedback. Some positions allow equivalent quantitative preparation through an `anyOf` course requirement.

## Open pathways

Program family is not a hard career lock. A player may bridge into a different research field by completing relevant courses, developing the required skills, and producing research or project evidence. The prototype includes Finance, Economics, Engineering, Management, and Policy Predoc/PhD templates plus industry applications.

## Campus Calendar

- Month-grid calendar maps M1 to August 2027 by default; each game turn advances one academic calendar month.
- Shows registration, Add/Drop, Midterm, project checkpoints, Finals, grade release, course reminders, RA/TA check-ins, seminars, career fairs, alumni evenings, cohort events, club meetups, and personal plans.
- Players can create personal tasks and events. Tasks may be completed early; unfinished tasks are marked missed at month close. Personal events can be marked attended in their scheduled month.
- Calendar reminders are in-game planning aids, not real institution deadlines and do not automatically affect course grades.
- Calendar evidence includes events attended, seminars, tasks created/completed, on-time completions, missed tasks, active months, and perfect task months.

## Quest Board and campaigns

- 42 evidence-based Quest templates across academics, research, teaching, career, academic transition and campus life.
- Up to three concurrent Quests; a Quest is completed only when its actual game metric reaches the target.
- Random Quest draws avoid the immediately previous template when alternatives exist and use the saved game RNG.
- Seven multi-stage campaigns use `all` / `any` requirements. The Quant-to-Academia campaign explicitly supports MFE → quantitative foundation → RA or research output → Finance Predoc → Finance PhD application.
- Quest points and completion records are meta progress, not skill bonuses.
- Standalone Quest-only starts and multi-slot Quest saves remain future work; the current Quest Board is integrated into a normal Master's run.

## Campus & Cohort system

- Each run deterministically generates 12 classmates and 4 alumni based on the run seed, selected BSIM campus, and program.
- NPCs have stable local SVG avatars, backgrounds, skills, interests, goals, and autonomous monthly milestones.
- Relationships track familiarity, trust, friendship, respect, collaboration, and interaction history rather than one generic affinity score.
- Player actions include Coffee Chat, helping peers, Study Groups tied to an enrolled course, and multi-session collaborative projects that can create portfolio evidence.
- Campus clubs are filtered by the selected campus/program network. Players may join up to two clubs, attend at most one event per club each month, and run for an officer role after sustained participation.
- Campus events are generated deterministically from a local event pool. Attending events affects relationships, network, stress, research or leadership preparation.
- Alumni Coffee Chats can unlock a one-time industry referral. A matching referral adds a modest, single-use bonus to an industry application; it does not guarantee an offer.
- NPC career milestones and campus feed updates are deterministic within a saved run. They are fictional simulation events, not real people or real recruitment outcomes.

## Avatar system

- Player avatars are generated locally as SVG from a saved seed.
- The current generator combines skin tone, hair style/color, eye color, face variation, accessories, outfit and background palettes (approximately 2.46 million trait combinations before cosmetic frames).
- Faculty NPC avatars derive from stable faculty IDs, so they do not change every time the page renders.
- Players can re-roll all traits or selected trait groups. Unlocked achievement frames are cosmetic only.

## Achievement Hall and Achievement Hunt

- 92 achievements across nine categories: academic, research, teaching, pathways, career, wellbeing, campus, cross-disciplinary and meta.
- Four achievement tiers: Bronze, Silver, Gold and Platinum; some achievements are hidden until unlocked.
- Evidence is checked automatically during save. The v2 ledger separates permanent account collection from per-run unlock records; run achievements can be repeated in new runs, while permanent Achievement Points are awarded only once.
- Completed runs and Quest completions feed meta achievements such as multiple programs, goals and completed Quests.
- Achievement Hunt lets a player select a long-term goal at character creation. It tracks objectives but does not alter gameplay odds.
- The Achievement Hall supports category filters, search, progress/points/name sorting, recent unlock history, hidden achievements, and separate JSON export/import. Version-1 archives migrate to v2.

## Scoring

The graduation score combines degree completion, academic performance, progress toward the player's chosen goal, experience portfolio, skill growth, social/campus participation, wellbeing, and financial management. The duration multiplier rewards an official accelerated program only when degree requirements are met. Cross-disciplinary reward requires actual bridge evidence. Combined multipliers are capped. Achievement and Quest points are excluded from the graduation score.

## Save model

The prototype stores one active run in browser localStorage and supports JSON export/import. Autosave occurs after state-rendering actions and month advancement. Achievement Hall is stored separately and can be exported/imported independently. Multi-slot cloud sync is not part of this alpha.


## University Selection & Campus Directory

- Displays only all 16 fictional playable campuses in BSIM 1.6.0; the 92 real-named universities from BSIM's simulated faculty job-market roster are not MSIM schools.
- Character creation requires a campus choice. Each campus has an MSIM-specific profile for supported program families, tuition index, monthly living cost, research access, industry access, teaching access, and international support.
- The program selector filters to program families supported by the selected campus; all 27 program profiles remain available somewhere in the nine-campus network.
- The directory supports campus search and a per-run shortlist. A current-campus marker shows the selected university.
- BSIM doctoral stipends and funding guarantees are not copied into the master's financial model; tuition and aid remain MSIM-specific game parameters.
