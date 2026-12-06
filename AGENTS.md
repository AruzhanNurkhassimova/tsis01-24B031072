# Agent instructions

## Scope

- Personal website of Aruzhan Nurkhassimova (KBTU, SITE, Computer Systems and Software, 3rd year) for Software Engineering TSIS #01.
- Edit only the files in `src/` and the documentation in `docs/` and `ai/` when asked.
- Use only the facts in `docs/02_content_privacy.md` (content inventory). Never invent achievements, skills, links, dates, grades or names.
- Do not add a login, database, contact form, analytics, cookies or new external services.

## Commands

- No build step, no package manager, no dependencies.
- Run locally: open `src/index.html` in a browser, or `cd src && python -m http.server 8000`.
- Check before finishing: switch kk / ru / en at 375 px and 1280 px; no horizontal scrolling; every `data-i18n` key exists in all three dictionaries of `src/js/i18n.js`.
- Deploy: upload the contents of `src/` to `htdocs/` on InfinityFree (done by the student, not by the agent).

## Conventions

- Plain HTML, CSS and JavaScript (ES5 style in `main.js`, IIFE, `'use strict'`), no frameworks.
- Every visible text has `data-i18n="section.key"`; translations live only in `src/js/i18n.js` (kk, ru, en). English text stays in `index.html` as the no-JavaScript fallback.
- Translated attributes use `data-i18n-attr` (`alt`, `content`, `aria-label`). Use `textContent` / `setAttribute`, never `innerHTML`.
- Colors, spacing and fonts are CSS variables in `:root` of `src/css/style.css`; do not hard-code colors.
- Keep these markers unchanged: `data-testid="lang-kk"`, `"lang-ru"`, `"lang-en"`, `"menu"`, and `data-section` values `intro`, `education`, `subjects`, `activities`, `projects`, `plans`, `contact`, `privacy`.
- All URLs and assets use `https://`. Images need `alt` text in all three languages.
- Commit messages: `T<n>: <what changed>` or `Fix: <defect>`.

## Acceptance criteria

- AC-01: clicking KK / RU / EN changes all visible text and `<html lang>` to kk / ru / en.
- AC-02: Education shows KBTU, SITE, the major and the school in Almaty.
- AC-03: four subjects, each with a name and a short description in the selected language.
- AC-04: each project has a title, tags and a description; no unsafe or broken links.
- AC-05: the Contact section has a working GitHub link and no phone number or address.
- AC-06: at 375 px there is no horizontal scrolling and all language buttons are reachable.
- AC-07: the selected language is restored after reload.
- Full list: `docs/requirements.csv`; tests: `docs/tests.csv`.

- Public repository: no secrets and no private data.
- All hosting platforms, URLs and assets use HTTPS.
