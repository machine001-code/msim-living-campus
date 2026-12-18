# MSIM 2.7.0 — Interactive Campus Map & Student Services

## Campus map
The in-game navigation now includes a dedicated Campus Map tab. It displays 27 locations:
- 21 academic teaching buildings across the university's Schools and Departments.
- 6 campus-wide student destinations: University Library, Career Center, University Student Union, Campus Recreation Center, University Dining Hall and Graduate Residence Hall.

The map uses a stylized, illustrative campus plan with campus zones, paths, green spaces, water and clickable location pins. It is explicitly marked as not to scale. The building directory remains available from the map and weekly timetable.

## Location details
Every map pin opens a detail view with the official English building name, campus zone, description, facilities and academic departments where applicable. University and building proper names remain in English in both language modes; descriptive interface copy is localized.

## Monthly campus visits
The six student-service locations support one visit per location per in-game month. Each visit costs 1 Action Point and is recorded in the save:
- University Library: +2 Analytical skill, -3 Stress and -2 Energy (study session).
- Career Center: +3 Networking, +1 Communication and a career-center visit record.
- University Student Union: +2 Networking and +1 Leadership.
- Campus Recreation Center: +8 Energy and -6 Stress.
- University Dining Hall: costs $12, +6 Energy and -1 Stress.
- Graduate Residence Hall: +3 Energy and -3 Stress.

A repeat visit to the same service location in the same month is blocked. Dining requires sufficient cash. Visits persist in the local save and reset naturally by month because the visit key includes the in-game month.

## Scope
The game remains a Master's-only simulator. Campus visits are supporting student-life actions and do not create a new degree stage or replace the existing academic, research, employment or career systems.

## QA
`tests/campus-map-smoke.cjs` validates:
- 27 locations each have map coordinates inside the map bounds;
- all map pins are clickable and rendered;
- the directory lists student services in both language modes;
- campus visits consume Action Points and apply the expected effects;
- duplicate visits are blocked within the same month;
- career center and dining effects update the relevant player state.
