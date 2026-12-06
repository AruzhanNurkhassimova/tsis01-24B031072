# TSIS #01 personal website

Vibe-coded personal website of Aruzhan Nurkhassimova in Kazakh, Russian and English.

## Student

- Aruzhan Nurkhassimova, ID 24B031072
- KBTU, School of Information Technology and Engineering (SITE), Computer Systems and Software, 3rd year
- Software Engineering, group Tue, 13 - 16

## Links

- Website: https://24b031072.kesug.com/
- Repository: https://github.com/AruzhanNurkhassimova/tsis01-24B031072
- Release: tag `v1.0`
- AI coding tool: Claude (claude.ai), model Claude Opus 5.5 — conversation: https://claude.ai/share/f6c85ef4-9761-49e8-9d12-ad477603b7dc

## Scope

- One static page with eight sections: intro, education, subjects, activities, projects, plans, contact, privacy.
- Three languages (kk, ru, en) with a switcher on every screen; the choice is saved in `localStorage`.
- Pixel + neon design, responsive from 375 px, no login, no forms, no tracking.
- Requirements: `docs/requirements.csv` and `docs/01_requirements.md`. Out of scope: authentication, database, contact form, custom domain.

## How to run

No build step and no dependencies.

- **Locally:** open `src/index.html` in a browser (or run `python -m http.server` inside `src/` and open http://localhost:8000).
- **Deploy:** upload the contents of `src/` (including `.htaccess`) to `htdocs/` on InfinityFree with the Online File Manager, keeping the folders `css/`, `js/` and `assets/`. Then open the site over `https://` and run the checks in `docs/tests.csv`.
- **Release:** `git tag v1.0 && git push origin v1.0`.

## Repository map

```
README.md            this file
AGENTS.md            instructions for AI coding agents
LICENSES.md          sources and licenses of reused assets
submission.json      submission metadata
src/                 website files, uploaded to htdocs/
  index.html         page structure (data-section, data-i18n, data-testid)
  css/style.css      pixel + neon theme, responsive layout
  js/i18n.js         all texts in kk, ru and en
  js/main.js         language switcher, mobile menu, header height
  assets/avatar.png  pixel avatar (source; embedded in index.html as data URI)
  .htaccess          HTTPS redirect and security headers
docs/
  01_requirements.md … 08_checkpoints.md   T1–T8 documentation
  requirements.csv   FR, NFR, US, AC
  tests.csv          test cases and results
  diagrams/          sitemap, wireframes, sequence and component diagrams (Mermaid)
  evidence/          initial prompt, first AI output, screenshots
ai/                  exchange-01.md … exchange-06.md (AI exchanges)
submission/          01_Report.pdf, 02_Source.txt, 03_AI_Evidence.pdf, 04_Demo.txt, 05_presentation.pptx
```

> This repository is public. Never commit passwords, tokens, test logins or private data.
> Every hosting platform and public URL used in this project must work over HTTPS.

> In submission.json, `group` must be exactly one of: `Tue, 13 - 16`, `Tue, 16 - 19`, `Thu, 14 - 17`.
