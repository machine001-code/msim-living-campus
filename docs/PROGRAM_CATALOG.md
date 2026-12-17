# Program Catalog

MSIM separates a **degree family**, a **program profile**, and a **duration track**. Display names use conventional US graduate-degree wording; stable internal IDs are retained for save compatibility. A program profile supplies its credit requirement, permitted durations, intensity, and academic-employment availability. Each curriculum family defines a selectable Core Course Pool; students meet a program-size-aware Core credit threshold by choosing from that pool rather than completing every listed course.

All durations below are game configuration options, not claims that every university offers the same format.

| ID | Program | Credits | Duration options (months) | Family |
|---|---|---:|---|---|
| MIM | Master of Science in Management (MiM) | 30 | 10, 12, 18 | business |
| MBA | Master of Business Administration | 42 | 20, 24 | business |
| MFIN | Master of Science in Finance (MSF) | 36 | 12, 18 | finance |
| MFE | Master of Financial Engineering | 36 | 12, 18, 24 | quantfinance |
| MSFE | Master of Science in Financial Economics | 36 | 18, 24 | financeecon |
| MACC | Master of Accounting | 30 | 8, 10, 12 | accounting |
| MSMKT | Master of Science in Marketing | 30 | 10, 12, 18 | marketing |
| MSBA | Master of Science in Business Analytics | 36 | 12, 16, 18 | analytics |
| MSDS | Master of Science in Data Science | 36 | 12, 18, 24 | datascience |
| MSCS | Master of Science in Computer Science | 45 | 18, 24 | computer |
| MENG | Master of Engineering | 33 | 12, 18, 24 | engineering |
| MSOR | Master of Science in Operations Research | 36 | 9, 12, 18 | operations |
| MSSCM | Master of Science in Supply Chain Management | 30 | 10, 12, 18 | operations |
| MIMS | Master of Information Management and Systems (MIMS) | 36 | 12, 18, 24 | information |
| MSEM | Master of Science in Engineering Management | 33 | 12, 18, 24 | engmanagement |
| MSECON | Master of Science in Economics | 36 | 18, 24 | economics |
| MSAE | Master of Science in Applied Economics | 30 | 12, 16, 18, 24 | appliedecon |
| MPP | Master of Public Policy | 42 | 24 | policy |
| MPA | Master of Public Administration | 36 | 12, 18, 24 | policy |
| MIA | Master of International Affairs | 42 | 24 | international |
| MPH | Master of Public Health | 42 | 18, 24 | publichealth |
| MSSTAT | Master of Science in Statistics | 36 | 12, 18, 24 | statistics |
| MSAM | Master of Science in Applied Mathematics | 36 | 18, 24 | math |
| MSMATH | Master of Science in Mathematics | 36 | 18, 24 | math |
| CSS | Master of Science in Computational Social Science | 36 | 12, 18, 24 | css |
| BIOSTAT | Master of Science in Biostatistics | 36 | 18, 24 | biostatistics |
| MSQE | Master of Science in Quantitative Economics | 36 | 18, 24 | quantitativeecon |
| MSHCI | Master of Science in Human-Computer Interaction | 36 | 12, 18, 24 | information |
| MSAI | Master of Science in Artificial Intelligence | 36 | 12, 18, 24 | datascience |
| MSCYBER | Master of Science in Cybersecurity | 36 | 12, 18, 24 | computer |
| MSROBOT | Master of Science in Robotics | 36 | 18, 24 | engineering |
| MSURP | Master of Urban and Regional Planning | 48 | 24 | policy |
| MSDEV | Master of International Development | 36 | 18, 24 | international |
| MSED | Master of Education | 36 | 12, 18, 24 | policy |
| MSW | Master of Social Work | 60 | 24 | policy |
| MSJOUR | Master of Science in Journalism | 36 | 12, 18, 24 | css |
| MARCH | Master of Architecture | 48 | 24 | engineering |
| MSHOSP | Master of Science in Hospitality Management | 36 | 12, 18, 24 | business |
| MSENV | Master of Science in Environmental Science and Management | 36 | 18, 24 | engineering |

## Design rules

- A course's institutional credits are not a universal measure of workload. The game stores course credits and weekly workload separately.
- Program credit requirements are checked independently from GPA and required core/capstone completion.
- Elective credits must come from the program's permitted elective pool or an explicitly allowed cross-disciplinary bridge course.
- Cross-disciplinary bridge credits are capped at 6 credits in the current alpha.
- Accelerated tracks receive a final-score multiplier only if the official track is completed and the degree audit passes.
- A cross-disciplinary multiplier requires completed bridge coursework plus relevant research or project evidence; changing the program label alone is not enough.

## 1.7.0 curriculum plans

All 39 programs now have individually defined Core Course Pools, 9- or 12-credit thresholds, program focus statements and capstone mappings. See `PROGRAM_CURRICULA_1.7.md` for the full course-by-course matrix and `REAL_WORLD_CURRICULUM_BENCHMARKS_1.7.md` for official curriculum references.
