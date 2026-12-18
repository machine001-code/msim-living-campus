# MSIM 2.6.0 — Teaching Spaces & Classroom Allocation

## Design principle

A university does not teach every course in a laboratory. The physical teaching space should follow the pedagogy and practical requirements of the course, not merely its department label.

The simulator now separates three independent fields:
- **Teaching format:** Lecture, Seminar, Case Discussion, Lab, Studio, Practicum or Workshop.
- **Room type:** Lecture Hall, Lecture Room, Seminar Room, Case Classroom, Computer Classroom, Teaching Kitchen, Studio, Lab, etc.
- **Campus location:** Building name, room number, floor and campus zone.

## General teaching spaces

Every campus teaching building now includes ordinary teaching rooms alongside any specialist facilities:
- Lecture Hall — large cohort lectures.
- Lecture Room / Classroom — regular graduate instruction.
- Seminar Room / Graduate Seminar Room — small graduate and doctoral discussions.
- Discussion Room — small-group teaching.
- Case Classroom / Active Learning Classroom — interactive case-based instruction.
- Computer Classroom — software-supported teaching without requiring a dedicated lab environment.

## Specialist facilities

Specialist spaces remain available when the course genuinely needs them:
- Computer / Systems / Statistical Computing Labs — hands-on coding, systems or computing labs.
- Teaching Kitchen / Food Science Lab / Tasting Room — culinary and food-production instruction.
- Hotel Training Suite / Revenue Management Classroom — hospitality practice and applied hotel operations.
- Art / Drawing / Architecture Studios — studio-based creative and design instruction.
- Screening Room / Broadcast Studio / Editing Suite — film and media production.
- Clinical Simulation Room / Teaching Lab — clinical and laboratory-based health instruction.
- Engineering Lab / Model Workshop — fabrication, testing and engineering practice.
- Negotiation Room / Policy Classroom — applied policy and negotiation exercises.

## Allocation rules

- Finance, accounting, management, marketing and most economics courses default to lecture rooms, lecture halls or seminar rooms.
- Mathematics and theoretical statistics courses default to lecture rooms; computational methods can use computer classrooms or labs when their course format calls for it.
- Operations Research theory and optimization courses default to lecture/seminar rooms; computational implementation can use computing spaces.
- Hospitality management and tourism theory default to conference classrooms or seminar rooms. Teaching kitchens and hotel training suites are reserved for hands-on culinary or hospitality practicums.
- Arts, architecture and media courses use studios, screening rooms or production spaces only when the course format requires them.
- Public policy and international affairs use classrooms, seminar rooms and negotiation rooms depending on the teaching format.

## Student-facing display

The course-section picker and weekly timetable show both teaching format and physical room type. The Campus Buildings directory separates **General teaching spaces** from **Specialist facilities**, so a building is not presented as if every room were a lab.

## Capacity

Room capacities vary by room type. Large lecture halls can host larger cohorts, ordinary classrooms support standard graduate classes, seminar rooms are smaller, and specialist studios/labs have more limited capacity.

## Compatibility

Existing course section IDs, schedules, instructor assignments, seat reservations and room numbers remain stable. Old saves have their stored room type and teaching format normalized to the current course allocation rules.
