# MSIM — Master's Life Simulator

**MSIM is exclusively a master's-degree life and academic-career simulator.** The only playable degree level is a master's program. Players select one of 27 master's profiles and experience graduate coursework, research, teaching, recruiting, finances, relationships, and campus life.

Predoc, PhD, and industry are represented only as possible **post-master's destinations**. They are not playable degree programs. Undergraduate background and prior GPA are admission-context inputs only; there is no undergraduate gameplay, course registration, or bachelor's degree track.

> A master's degree opens the door. What you do next is up to you.

## Current version

- **Version 1.1.4 · Flexible program Core pools and correctly separated electives**
- Browser-only; no backend or external API dependency.
- Chinese-first interface with English academic terminology.
- Root `index.html` is a standalone build with local CSS and scripts embedded.
- Existing 1.1.0 saves remain compatible.

## Master's programs

27 playable master's profiles: MiM, MBA, MFin, MFE, MS Financial Economics, MAcc, MS Marketing, MSBA, MSDS, MSCS, MEng, MSOR, Supply Chain Management, MIMS, MS Engineering Management, MS Economics, MS Applied Economics, MPP, MPA, MIA, MPH, MS Statistics, MS Applied Mathematics, MS Mathematics, Computational Social Science, Biostatistics, and Quantitative Economics.

## Included systems

| Area | Master's-stage experience |
|---|---|
| Academics | Required courses, program electives, campus-life enrichment electives, prerequisites, credits, GPA, degree audit, Add/Drop and mid-term withdrawal |
| Research | Faculty discovery, seminars, RA opportunities, Independent Study and research outputs |
| Academic Employment | RA, TA and Grader applications and appointments during the master's program |
| Campus & Cohort | Classmates, alumni, study groups, clubs and campus events |
| Post-Master's Options | Predoc, PhD and industry applications as graduation destinations only |
| Academic CV | Separate CV generated from the active master's save; print / PDF |
| Academic Transcript | Separate chronological record of grades, credits and W withdrawals; print / PDF |
| Progression | Monthly turns, tuition, aid, living costs, debt, stress and graduation audit |

## Course exit rules

- **Add/Drop:** available in the first month of a term; follows the existing drop/refund rule.
- **Mid-term withdrawal:** records `W` on the transcript. W does not affect GPA and does not award earned credits. The tuition refund declines as the term progresses.
- **W is not F:** it is a withdrawal notation, not a failing grade. A withdrawn course can be retaken if the program and course rules permit it.

## Campuses

The 16 fictional campuses are institutional settings for master's enrollment only. Their profiles affect program availability, tuition, living costs, research access, industry access, teaching access, and international support. They do not introduce undergraduate or doctoral enrollment tracks.

## Run locally

Open `index.html` in a modern browser, or run:

```bash
python3 -m http.server 4173
```

Then visit `http://localhost:4173`.

Run automated checks with Node.js 20+:

```bash
npm test
```

## Scope guardrails

1. The only playable degree level is Master's.
2. Undergraduate education is represented only by prior-background and prior-GPA inputs.
3. Predoc, PhD and industry are post-master's options, not playable degree tracks.
4. No bachelor's application, undergraduate course, undergraduate calendar, or PhD enrollment system should be added to MSIM.
5. Program-specific academic rules should deepen the 27 master's profiles rather than broaden the degree levels.

## Elective structure

Course registration separates required courses, program electives, capstones, and optional campus-life enrichment electives. The enrichment pool currently includes Wine Appreciation & Tasting, Cooking Fundamentals, Tennis & Racquet Sports, Yoga / Mobility, Outdoor Leadership & Hiking, and Photography & Visual Storytelling. Each enrichment course is one credit with a light two-hour weekly workload and may count toward the master's elective-credit requirement, subject to the normal overall degree audit. Wine education includes responsible-consumption framing and is restricted to students of legal drinking age.
