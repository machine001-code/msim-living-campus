# Known Limitations

This is an alpha prototype. The following are not represented as finished features.

1. **Curricula:** Several programs share a family curriculum template. The catalog has 59 courses, but it is not yet a complete institution-specific curriculum for all 27 profiles.
2. **Scheduling:** Course offering terms and prerequisites are checked, but section-level timetable conflicts, rooms, registration priority, and waitlists are not complete. Mid-term withdrawal is modeled at the term-month level rather than by exact institutional calendar dates.
3. **Assessment:** Course assessment weights are represented, while detailed assignment-by-assignment simulation remains simplified.
4. **Research:** Faculty, research topics, and RA positions are fictional. Professor contact is simulated; the game does not send real email.
5. **Employment eligibility:** Appointment policies are simplified to a fictional university. Real work authorization, visa, union, funding, and appointment rules vary by institution and jurisdiction.
6. **Predoc / PhD:** These are fictional application simulations. Their match scores are not real admission probabilities and should not be interpreted as predictions.
7. **Finance:** Tuition, living costs, aid, and stipends are initial game parameters. A full per-institution financial ledger and country-specific aid rules remain future work.
8. **Post-graduation:** Predoc, PhD, and industry offers can be recorded, but the full multi-year post-graduation career simulation is not yet implemented.
9. **University continuity:** Character creation now supports the 16 playable fictional campuses in BSIM 1.6.0. Campus profiles provide program-family availability and initial MSIM resource modifiers, but institution-specific section schedules, full scholarship rules, department-level RA/TA policies, and faculty rosters still need deeper modeling. The 92 external names from BSIM's simulated faculty job-market roster are intentionally not treated as MSIM schools.
10. **Quest mode:** The 42-template Quest Board and seven campaigns are currently integrated into a normal Master's run. A separate short-form Quest-only mode with multiple independent slots is planned.
11. **Achievement persistence:** Achievement Hall is account-wide within the same browser origin and can be exported/imported as JSON. It is not cloud-synced; clearing browser storage without an export removes the local archive.
12. **Campus Calendar (legacy engine):** The calendar is no longer exposed in the 1.1.0 interface. Existing calendar data may remain in older saves but is not part of the active user workflow. Previous behavior: The calendar maps M1 to August 2027 and uses generated in-game reminders for terms, courses and campus activities. It is not a real institution calendar or a daily scheduler; generated reminders are not verified real-world deadlines. Player-created tasks are tracked, but automatic assignment-level grade consequences are not yet modeled.
13. **Cohort & campus life:** The first Cohort system generates 12 classmates and 4 alumni, eight clubs and eight event templates. NPC progression is a lightweight deterministic simulation; it does not yet model a full class timetable, housing assignments, long-form conversations, detailed club budgets, or a complete multi-year alumni world.
14. **Visuals & avatars:** Generated avatar customization and avatar illustrations are removed from the visible 1.1.0 interface. Legacy avatar fields may remain in saved data for migration compatibility.
15. **UI architecture:** The core simulation remains embedded in `index.html`; avatar, quest, achievement, institution and cohort systems are modular scripts. Full core modularization remains future work.
16. **License:** No open-source license has been selected yet.


## Master's-only scope

The only playable degree level is Master's. Undergraduate background and prior GPA are entry-context inputs. Predoc, PhD, and industry are post-master destinations only; the product does not simulate undergraduate enrollment or a playable doctoral program.
