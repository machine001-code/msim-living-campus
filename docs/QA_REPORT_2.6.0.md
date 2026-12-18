# QA Report — MSIM 2.6.0

- Build: passed.
- Full `npm test`: passed.
- 375 courses and 39 Master's programs retained.
- 21 campus buildings retained; every building includes ordinary teaching rooms as well as any specialist spaces.
- Course section records now distinguish teaching format from physical room type.
- Default format is Lecture, not Lab; a catalog-wide audit confirms ordinary Lecture formats are the clear majority and Lab is a small minority.
- Finance, Mathematics, Statistics and Operations Research theory courses use ordinary lecture/classroom spaces.
- Hospitality theory uses conference/seminar classrooms; hands-on food preparation maps to the Culinary Innovation Lab and Teaching Kitchen. Culinary lifestyle electives are classified under Hospitality for their teaching location.
- Specialist rooms remain available for actual lab, studio, practicum, workshop, screening, clinical and fabrication courses.
- Course section picker and weekly timetable show teaching format and room type separately. The section option summary also displays both.
- Campus Buildings directory separates general teaching spaces from specialist facilities in both languages.
- Room capacities remain valid for 18–90 seat spaces.
- Old section schedules are normalized without changing section IDs, meeting times, instructors, room numbers or seat reservations.
- Existing conflict detection, registration, career fair, bilingual, MFE/MPP full-playthrough and Master's-only regression tests passed.
