# MSIM 2.2.0 — University Structure & Graduate Course Catalog

## Design model

The fictional university now follows a real university-style hierarchy:

**University → School / College → Department → Course**

A School or College is the academic unit. Departments are housed within that unit. Courses belong to a department and therefore inherit its school.

## Schools and departments

| School / College | Departments |
|---|---|
| School of Business | Accounting; Finance; Management & Organizations; Marketing; Business Analytics & Operations |
| College of Arts & Sciences | Economics; Mathematics; Statistics; Psychology; Environmental Studies |
| School of Computing & Information | Computer Science; Information Systems & Cybersecurity; Data Science |
| College of Engineering | Engineering & Robotics |
| School of Public Affairs & International Studies | Public Policy; International Affairs |
| School of Public Health & Life Sciences | Public Health & Life Sciences; Biostatistics |
| School of Hospitality & Tourism Management | Hospitality Management; Tourism & Destination Management |
| School of Arts, Media & Design | Arts, Media & Design; Architecture & Built Environment; Journalism & Media Studies |
| School of Education & Social Work | Education & Learning Sciences; Social Work |

### Structural decisions

- Accounting and Finance are departments within the School of Business, not peer schools.
- Economics sits in the College of Arts & Sciences, separate from the business disciplines.
- Mathematics and Statistics are independent departments, not combined into one Data Science department.
- Data Science is housed in the School of Computing & Information.
- Hospitality Management and Tourism are grouped in their own dedicated School.
- Public Health and Biostatistics are housed together, while Statistics remains an independent department in Arts & Sciences.

## Course catalog

The catalog contains 375 courses across the 26 departments.

- Existing program Core options and program-specific capstones remain tied to the student's Master's program.
- Program specialization courses and cross-school courses are available as ordinary electives where eligible.
- Each new department has dedicated graduate-level courses.
- Advanced graduate courses use the 700-level range.
- Doctoral seminars use the 800-level range and are explicitly open to Master's students in this simulator.
- All prerequisite requirements are assumed satisfied by default. Prerequisite metadata does not block registration.
- Existing term limits, duplicate prevention, degree-credit requirements and Core/capstone audit rules remain active.

## Course levels

| Level | Course-code range | Student access |
|---|---|---|
| Graduate | 500–699 | Master's students |
| Advanced Graduate | 700–799, plus existing 580-level advanced options | Master's students |
| Doctoral Seminar | 800–899 | Master's students may enroll in designated seminars |

The course level is a catalog classification, not an admission to a doctoral degree. MSIM remains Master's-only.

## Registration interface

The Course Registration modal now presents courses grouped by School / College and then Department. It includes:
- keyword search across course code, English/Chinese title, department and school;
- School / College filter;
- Department filter;
- Course Level filter;
- course code, credits, difficulty, workload and instructor;
- syllabus preview;
- multi-select registration.

## BSIM connection

The doctoral promotion links to the independently deployed BSIM GitHub Pages website:

https://machine001-code.github.io/bsim-living-academia/

BSIM is not copied into the MSIM project. The two simulators remain separately deployed and independently updatable.
