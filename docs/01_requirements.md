# Requirements baseline

Project: personal website of Aruzhan Nurkhassimova (24B031072), 3rd year student of KBTU,
School of Information Technology and Engineering (SITE), major Computer Systems and Software.

Full list of requirements with IDs (FR, NFR, US, AC): `docs/requirements.csv`.

## Target audience

- KBTU teachers who assess TSIS #01
- Classmates and other KBTU students
- Possible internship employers and IT recruiters in Kazakhstan
- Visitors who speak Kazakh, Russian or English

## User goals

- Quickly understand who Aruzhan is: study program, interests and skills
- See her education (KBTU SITE, school in Almaty), completed subjects, activities and projects
- Read the site in their own language: Kazakh, Russian or English
- Open her GitHub profile to see her code
- Use the site comfortably on a phone or a computer

## Scope

In scope:
- One static personal website with these sections: intro, education, subjects, activities, projects, plans, contact, privacy
- Content:
  - Education: KBTU, SITE, Computer Systems and Software, 3rd year; previous school in Almaty
  - Subjects: Programming, Statistics, Databases, Web Development
  - Activities: school olympiads in mathematics and programming, drawing, dancing
  - Projects: ML group project (spam email classifier), Game Tracker web project
  - Plans: further study and career in IT
  - Contact: GitHub profile https://github.com/AruzhanNurkhassimova
- Three languages: Kazakh, Russian and English, with a language switcher on every main page
- Visual style: pixel art and neon colors on a dark background
- Responsive layout for desktop and mobile
- Hosting on a free InfinityFree subdomain over HTTPS

## Constraints

- Deadline: 6 December 2026, 23:59 (UTC+5)
- Free tools only: InfinityFree hosting and subdomain, free plan of the AI coding tool
- Static HTML, CSS and JavaScript only; no backend and no build step
- Public GitHub repository: no secrets and no private data
- Individual work; I must be able to explain every line of code

## Risks

| ID | Risk | Effect | Mitigation |
| --- | --- | --- | --- |
| RSK-01 | Very little time before the deadline | Some tasks are not finished | Prioritized backlog; iteration 1 covers all must-have items |
| RSK-02 | Wrong automatic Kazakh translation | Misleading or strange text | I review every Kazakh and Russian text myself |
| RSK-03 | AI adds invented facts or placeholder text | False claims on the site | I check every generated sentence against my real data |
| RSK-04 | Oversharing personal data | Privacy harm | Content classification in `02_content_privacy.md` |
| RSK-05 | Group project published without team agreement | Ethical problem | Describe only my part; ask teammates before adding links |
| RSK-06 | SSL certificate or DNS of the free subdomain is delayed | Site is not reachable over HTTPS | Create the hosting account first and test early |
| RSK-07 | Neon colors have low contrast or pixel font is hard to read | Poor accessibility | Check contrast; use pixel font only for headings |
| RSK-08 | Secrets committed to the public repository | Account takeover | No credentials in files; check history before tag v1.0 |

## Exclusions

- No login or authentication (`has_auth: false`), so no private area
- No database, no backend, no contact form that stores data
- No phone number, home address, grades, documents or private photos
- No exact name of my school, only the city (my choice for privacy)
- No paid domain, hosting or AI subscription

## Backlog and iterations

| Priority | Item | Requirements | Iteration |
| --- | --- | --- | --- |
| 1 | Page structure with all sections and real content | FR-02, FR-03, FR-04, FR-05, FR-08 | 1 |
| 2 | Language switcher kk / ru / en | FR-01, NFR-07 | 1 |
| 3 | Header navigation | FR-09 | 1 |
| 4 | Responsive layout and accessibility | NFR-01, NFR-03 | 1 |
| 5 | Privacy and HTTPS rules | NFR-04, NFR-05 | 1 |
| 6 | Projects and plans sections | FR-06, FR-07 | 2 |
| 7 | Remember the selected language | FR-10 | 2 |
| 8 | Fixes after testing and AI review, usability and performance | NFR-02, NFR-06 | 2 |

- Iteration 1 (6 December 2026, first half of the day): must-have content, three languages, mobile layout, first deploy.
- Iteration 2 (6 December 2026, second half of the day): projects, plans, saved language, fixes after tests and AI review.

Changes after supervision checkpoints are recorded in `docs/08_checkpoints.md`.
