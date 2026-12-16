> Historical design note: this document records the original 0.3.x university, Quest and Achievement plan. MSIM 1.0.1 now implements the complete 16-campus BSIM-only selector, 42 Quest templates, seven campaigns, 92 evidence-based achievements with separate account/run scopes, a Campus Calendar, Achievement Hunt, deterministic SVG avatars, and the Campus & Cohort system. See `README.md`, `docs/GAME_SYSTEMS.md` and `docs/KNOWN_LIMITATIONS.md` for current behavior.

# MSIM — BSIM University Integration, Quest Mode & Achievement Mode

**Design specification · 0.3.1 implementation notes**

## 1. Source audit: all playable campuses in BSIM 1.6.0

The BSIM source defines nine campuses in the initial `Campus30.schools` array and appends seven more later with `Campus30.schools.push(...)`. The complete playable campus catalog is therefore **16 fictional universities**, matching the BSIM README. MSIM includes all 16 in their original source order.

1. Metropolitan Research University
2. Lakeside School of Business
3. Regional Research University
4. Northbridge Institute of Technology
5. Cedar Behavioral Science University
6. Capital Policy & Economics University
7. Harbor Graduate School of Management
8. Prairie Comprehensive University
9. Summit Interdisciplinary University
10. Redwood University
11. Crown School of Economics
12. Riverbend Agricultural & Policy University
13. Atlantic International Business School
14. Granite Analytics University
15. Willow College of Management
16. Meridian University

BSIM also contains 92 real-named universities in its simulated faculty job-market roster. Those names are fictionalized job-market destinations, not playable BSIM campuses, and are deliberately excluded from MSIM's enrollment directory.

## 2. Institution model

### 2.1 Selectable campus record

Every MSIM campus record has:

- stable ID and original BSIM campus name;
- program-family availability;
- tuition index and monthly living-cost parameter;
- research, industry, teaching and international-support indices;
- source tags and campus archetype.

These are MSIM-specific gameplay parameters. BSIM doctoral stipend, grant and tuition values are not copied into master's finances.

### 2.2 Campus-specific program availability

The selected campus filters the program selector. All 27 program profiles are supported by at least one of the 16 campuses, but not every campus offers every degree family. A campus profile is an initial game abstraction; later versions should expand it into institution-specific ProgramInstances, course sections, faculty rosters, aid policies and RA/TA eligibility.

## 3. Game mode architecture

The mode selector should expose five entries:

1. **Full Master's Journey** — the normal 8–24 month degree journey.
2. **Custom Start** — start at an approved stage with seeded past records; future actions remain subject to normal rules.
3. **Quest Mode** — an isolated, objective-based short run or multi-stage campaign.
4. **Achievement Hunt** — a full journey with a chosen achievement bundle pinned to the dashboard.
5. **Sandbox** — configurable starting resources and no mandatory goal; achievements are still evidence-based, but sandbox-only records are labelled.

Quest Mode and Achievement Hunt are different: a Quest is a local objective in one run; an Achievement is a persistent record across runs.

## 4. Quest Mode

### 4.1 Rules

- Every quest has a unique ID, category, starting conditions, objective predicates, suggested duration, and completion evidence.
- Progress is derived from real game state/events; never use a click-to-claim completion button.
- Suggested duration is a soft target. Missing it removes an on-time distinction but does not invalidate completion.
- Difficulty changes resource pressure and/or objective counts, not hidden success probabilities.
- Random draw is seeded, avoids immediate repeats when alternatives exist, and is fixed in the save after starting.
- Quest saves are separate from Full Journey saves, support resume and JSON export/import, and do not create a degree-completion record unless the player actually completes the degree.
- Quest completion can unlock quest-specific and evidence-qualified global achievements. It cannot award a graduation achievement or duration multiplier without the corresponding degree evidence.

### 4.2 Initial 36-quest catalog

| Category | Quest | Completion evidence |
|---|---|---|
| Academic (6) | First Registration | Register a valid term plan and pass degree-audit pre-check |
| Academic | Prerequisite Rescue | Resolve a blocked prerequisite through a course, bridge course, placement, or approved waiver |
| Academic | Balanced Semester | Complete a term without overload and within the wellbeing target |
| Academic | GPA Comeback | Recover from an academic warning through completed course results |
| Academic | Cross-Department Explorer | Complete two eligible electives outside the home department |
| Academic | Capstone Sprint | Complete required capstone milestones and pass the project |
| Research (8) | Faculty Discovery | Read a faculty paper, attend a seminar, and identify a research fit |
| Research | Thoughtful Outreach | Send targeted faculty outreach and complete an appropriate follow-up |
| Research | First RA Appointment | Obtain an eligible RA appointment and complete initial milestones |
| Research | RA Research Memo | Submit a supervisor-reviewed research memo or replication package |
| Research | Independent Study | Obtain faculty approval and submit the agreed deliverable |
| Research | Replication Sprint | Reproduce a result and document the workflow |
| Research | Working Paper | Complete a research manuscript or approved applied research report |
| Research | Conference Poster | Submit, receive a simulated acceptance, and present a poster/talk |
| Teaching (4) | First Grader | Obtain a grader appointment and complete a grading cycle |
| Teaching | First TA | Meet program eligibility, obtain a TA appointment, and complete the term |
| Teaching | Lead a Discussion | Deliver a discussion/lab section and record teaching feedback |
| Teaching | Teaching Portfolio | Complete teaching practice and receive a satisfactory evaluation |
| Career (6) | Career Fair Sprint | Attend two employer events and complete follow-up actions |
| Career | Coffee Chat Network | Complete three distinct, relevant informational conversations |
| Career | Internship Pipeline | Submit matched applications and complete interview stages |
| Career | Case Interview | Complete case preparation and a case interview event |
| Career | Technical Interview | Complete a role-relevant technical assessment/interview |
| Career | Return Offer | Complete an internship and obtain a return offer |
| Academic transition (6) | Academic CV | Produce an evidence-based academic CV with verified experience entries |
| Academic transition | Writing Sample | Complete a writing sample and obtain faculty feedback |
| Academic transition | Reference Network | Secure agreement from qualified recommenders |
| Academic transition | Predoc Application Sprint | Submit multiple tailored Predoc applications with required materials |
| Academic transition | PhD Application Package | Complete a program-specific doctoral application package |
| Academic transition | Funding Decision | Compare admission/funding offers and record a decision |
| Campus & Life (6) | Join a Club | Join a student organization and participate in an activity |
| Campus & Life | Organize an Event | Plan and deliver a campus event |
| Campus & Life | Financial Resilience | Maintain a positive, reconciled cash plan over consecutive months |
| Campus & Life | Healthy Semester | Meet wellbeing targets while completing academic obligations |
| Campus & Life | Build Your Circle | Establish and maintain several distinct peer relationships |
| Campus & Life | Global Explorer | Complete an eligible exchange, cross-campus project, or international academic activity |

### 4.3 Quest campaigns

Add linked campaigns with branching routes rather than a single prescribed path:

- **Quant-to-Academia:** MFE → bridge coursework/research fit → faculty outreach → RA or Independent Study → research evidence → Finance Predoc → optional Finance PhD application.
- **Engineer-to-Finance Research:** MEng → economics/finance bridge → finance research project → external or internal RA → Predoc application.
- **Economics Research Track:** MS Economics → RA/Independent Study → working paper → Predoc or direct PhD.
- **Management Research Track:** MiM/MBA/MS Marketing → faculty project → research output → Management/Marketing PhD or industry research.
- **Industry Launch:** courses → networking → internship → interviews → offer/return offer.
- **Working Student:** part-time work/Grader/assistantship → financial stability → degree completion without exceeding work rules.

Every campaign must support more than one valid route. For example, MFE → Predoc may be reached through an RA appointment, Independent Study, prior research evidence, or a combination; it must not force every player through the same sequence.

## 5. Achievement Mode

### 5.1 Two layers

- **Achievement Hall:** persistent account-wide ledger across all saves and modes.
- **Achievement Hunt:** a new-run mode where the player chooses a themed bundle of three to five achievements and pins progress to the dashboard. It uses the normal Full Journey rules; it does not grant extra skills or easier admission outcomes.

### 5.2 Proposed achievement categories

1. Academic Excellence
2. Research & Innovation
3. Teaching & Mentoring
4. Predoc & PhD Pathways
5. Industry & Entrepreneurship
6. Campus & Social Life
7. Financial Resilience & Wellbeing
8. Cross-Disciplinary Mobility
9. Completionist & Hidden Achievements

Target 72 achievements for the first full release, with Bronze/Silver/Gold/Platinum tiers and a small number of hidden achievements. Examples include First RA, First TA, Independent Researcher, Working Paper, Conference Presenter, Predoc Applicant, Predoc Offer, PhD Offer, Cross-Disciplinary Pivot, No-Debt Graduate, Campus Explorer, and Balanced Graduate.

### 5.3 Achievement integrity

- Achievements are unlocked from evidence, not manually claimed.
- Each achievement has a stable ID and unlocks only once in the persistent ledger.
- Run achievements and account-wide achievements are displayed separately.
- Quest Mode can unlock evidence-qualified achievements, but a quest cannot fake degree completion.
- Custom-start seeded history does not retroactively unlock achievements for events that were not performed in the current run, unless explicitly marked as imported legacy evidence.
- Achievement points are a meta collection score only. They do not increase GPA, job/Predoc/PhD probabilities, or the degree final score.
- Cosmetic rewards may include titles, profile frames, and new challenge presets; no permanent gameplay stat bonuses.

### 5.4 Achievement Hunt bundles

- **Quant-to-Academia:** bridge skills, complete research experience, prepare a Predoc/PhD portfolio.
- **Cross-Disciplinary Scholar:** complete bridge courses, a cross-field project, and a matched opportunity.
- **Teaching Scholar:** obtain a teaching appointment, lead a section, and receive strong feedback.
- **Industry Launch:** build a network, complete an internship, and reach an offer decision.
- **Balanced Graduate:** complete the degree while maintaining financial and wellbeing targets.
- **Global Explorer:** study or collaborate across multiple institutions and complete a cross-campus activity.

## 6. Reuse BSIM challenge concepts, but translate them for master's life

BSIM's optional challenge concepts can become MSIM challenge modifiers: Open Science, Pure Theorist, Lone Wolf, Polymath, Academic Nomad, The Teacher, Policy in Practice, Against All Odds, The Comeback, Three Fields One Project, No Publications No Problem, On the Clock, and Free Exploration. Their objectives must be rewritten for master's-level coursework, RA/TA, internships, Predoc, PhD, and personal life.

## 7. Scoring and duration multiplier

- The existing short-program duration multiplier applies only to a completed official master's program and only once.
- Quest Mode does not receive a graduation duration multiplier.
- Achievement Hunt uses normal degree scoring; achievement points are separate and never multiplied by program duration.
- A shorter official program receives a challenge bonus only after workload/intensity and on-time completion checks. A player cannot create a short program by skipping requirements.

## 8. Target data and code structure

Data files:

- `data/institutions.json` — all 16 selectable BSIM legacy campuses with MSIM-specific profiles.
- `data/quests.json` — quest templates and objective predicates.
- `data/quest-campaigns.json` — branching multi-stage campaigns.
- `data/achievements.json` — stable achievement IDs, categories, tiers, and evidence rules.

Target modules:

- `src/systems/institution-registry.js`
- `src/systems/quest-engine.js`
- `src/systems/quest-archive.js`
- `src/systems/achievement-engine.js`
- `src/systems/achievement-ledger.js`

Tests:

- institution IDs/names are unique; exactly exactly 16 selectable legacy campuses are present;
- all quest IDs and achievement IDs are unique;
- every quest has a valid category, start condition, objective predicate, and save-safe progress state;
- quest resume does not redraw a random quest;
- deleting a quest save does not delete the quest archive or achievement ledger;
- achievements are idempotent and cannot be unlocked by a UI-only claim;
- Quest Mode cannot accidentally mark a degree as graduated;
- duration multipliers apply once, only to eligible completed degree runs;
- MFE → Finance Predoc and MEng → Finance RA → Predoc campaigns can complete through multiple valid branches.

## 9. Implementation order

1. Import and validate the institution registry; reconcile the README's 16-vs-9 campus discrepancy.
2. Add the institution directory UI and configure all 16 playable campuses for MSIM program offerings.
3. Implement Quest Mode with six categories, 36 quests, isolated saves, and evidence-based progress.
4. Implement the persistent Achievement Hall and Achievement Hunt bundles.
5. Add cross-mode tests, save migration, and bilingual UI.
6. Only then expand the number of campuses and add real-world institution-specific program profiles.
