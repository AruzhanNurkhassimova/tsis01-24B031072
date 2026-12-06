# Content, privacy and ethics

## Content inventory (kk, ru, en)

Every text item exists in three languages. All texts are stored in one translation file (`src/js/i18n.js` or similar, see `03_design.md`).

| ID | Section | Item | kk | ru | en | Source / owner |
| --- | --- | --- | --- | --- | --- | --- |
| C-01 | intro | Name, short introduction, study program | yes | yes | yes | My own text |
| C-02 | intro | Pixel avatar (not a real photo) | alt text | alt text | alt text | Made by me with the Avatars In Pixels avatar maker; see `LICENSES.md` |
| C-03 | education | KBTU, SITE, Computer Systems and Software, 3rd year | yes | yes | yes | My own text |
| C-04 | education | Previous school: city Almaty only | yes | yes | yes | My own text |
| C-05 | subjects | Programming, Statistics, Databases, Web Development with short descriptions | yes | yes | yes | My own text |
| C-06 | activities | School olympiads in mathematics and programming | yes | yes | yes | My own text |
| C-07 | activities | Hobbies: drawing and dancing | yes | yes | yes | My own text |
| C-08 | projects | ML group project: spam email classifier (my part only) | yes | yes | yes | Team project; text by me |
| C-09 | projects | Game Tracker web project | yes | yes | yes | My own project |
| C-10 | plans | Plan to work in machine learning | yes | yes | yes | My own text |
| C-11 | contact | GitHub link | yes | yes | yes | My own account |
| C-12 | privacy | Short privacy statement | yes | yes | yes | My own text |
| C-13 | all | Navigation labels, buttons, page title and meta description | yes | yes | yes | My own text |
| C-14 | all | Pixel font, icons | — | — | — | See `LICENSES.md` |

Translations: first drafts were prepared with AI help; I reviewed and corrected all Kazakh and Russian texts myself.

## Public / private / omitted

| Personal detail | Class | Reason |
| --- | --- | --- |
| Full name | public | Needed for a personal website |
| University, faculty, major, year | public | Required content |
| City of previous school (Almaty) | public | Required content, low risk |
| Exact name of previous school | omitted | Not needed; reduces location data |
| Completed subjects | public | Required content |
| Grades and GPA | omitted | Forbidden by the assignment |
| Olympiad participation | public | Achievement, no documents shown |
| Certificates and diplomas (scans) | omitted | Contain personal data |
| Hobbies (drawing, dancing) | public | Interests |
| Real photo | omitted | Replaced by a pixel avatar |
| GitHub profile | public | Professional contact |
| Email | omitted | GitHub is enough as a contact |
| Phone number, home address | omitted | Forbidden by the assignment |
| Student ID | private | Only in the repository name and submission form, not on the site |
| Teammates' names (ML project) | omitted | No permission collected |
| Hosting and GitHub passwords | private | Never stored in files or commits |

## Permissions

- The website contains no photos or personal information about other people.
- ML spam classifier is a group project. The site describes only my own part, does not name teammates and does not link to the team repository.
- No third-party photos are used.

## Risk assessment: oversharing, copyright, false claims, bias, account security

| Risk | Example | Mitigation |
| --- | --- | --- |
| Oversharing | Publishing phone, school name, grades, a real photo | Classification table above; pixel avatar instead of a photo; review before every deploy |
| Copyright | Using a font, icon or image without a license | Only free-licensed assets; each item listed in `LICENSES.md` with source, owner and license |
| False claims | AI writes that I won an olympiad or know a technology I did not use | I check every generated sentence; I say "took part in olympiads", not "won" |
| Bias in generated text | AI uses stereotypes, too much self-praise or incorrect Kazakh | I rewrite texts in a neutral tone and review all three languages myself |
| Account security | Leaked hosting or GitHub password, secrets in commit history | No credentials in the repository; two-factor authentication on GitHub; strong unique password for InfinityFree |
| Group work ethics | Presenting the team project as only mine | The text says it is a group project and describes my part |

## Contact method

The only contact is my GitHub profile: https://github.com/AruzhanNurkhassimova.
There is no contact form, so the site does not collect or store any visitor data.
The privacy section says that the site uses no cookies or tracking and only saves the chosen language in the browser (`localStorage`).
