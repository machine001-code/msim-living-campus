# MSIM 2.5.0 — Campus Buildings & Classroom Directory

## Classroom location model
Classrooms are now represented as a campus building plus a room number. Department prefixes are not used as building or room names. Example: `Harrison Hall, Room 324`.

## Building directory
The fictional university campus includes named teaching buildings and specialist facilities across the nine Schools / Colleges: Harrison Hall, Merrick Analytics Center, Emerson Hall, Maxwell Mathematics Building, Sterling Statistics Center, Greenfield Environmental Sciences Building, Northbridge Computing Center, Information Commons, Foundry Engineering Hall, Operations Research Center, Kennedy Policy Center, International Affairs House, Warren Life Sciences Building, Biostatistics Research Center, Whitmore Hotel & Conference Center, Culinary Innovation Lab, Benton Arts Center, Design Studio Building, Media & Communications Hall, Learning Sciences Building and Community Practice Center.

Each building has a campus zone, affiliated departments, teaching-room types and a short description. The building directory is accessible from the course registration modal and weekly timetable.

## Section records
Each course section now stores `buildingId`, `building`, `roomNumber`, `floor`, `zone`, `roomType`, capacity, seats available, instructor and weekly meeting time. Room assignments are deterministic by course and section, so they remain stable across reloads.

## Legacy saves
Existing saved sections are normalized when loaded. Old synthetic room strings such as `FIN 324 · Business Hall` are replaced with the appropriate named building and room number without losing the selected section, meeting time or instructor.
