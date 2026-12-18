# QA Report — MSIM 2.7.0

- Standalone build: passed.
- Full `npm test`: passed.
- 27 campus locations: 21 academic buildings plus 6 student-service locations.
- All 27 locations have stable map coordinates within the map bounds.
- Campus Map navigation and panel are wired into the normal render lifecycle.
- All 27 map pins render and open a location detail modal.
- Building directory includes academic buildings and campus services in both languages.
- University and building proper names remain in English; descriptions, service labels, zones and facility types have bilingual mappings.
- Library, Career Center, Student Union, Recreation Center, Dining Hall and Graduate Residence Hall each support one visit per month at 1 AP.
- Duplicate visits are blocked; dining requires $12.
- Student-service effects update skill, networking, energy, stress, cash and visit records as expected.
- Existing course, section, classroom, career fair, calendar, bilingual, Master's-only and full MFE/MPP graduation tests remain passing.
