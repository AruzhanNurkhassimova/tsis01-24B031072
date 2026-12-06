# Testing, security and quality

All test cases with results: `docs/tests.csv` (T-01 … T-25). Every acceptance criterion (AC-01 … AC-07) is covered by at least one test.

## Traceability

| AC | User story | Requirement | Tests | Result |
| --- | --- | --- | --- | --- |
| AC-01 | US-01 | FR-01 | T-01, T-02, T-03 | PASS |
| AC-02 | US-02 | FR-03 | T-05 | PASS |
| AC-03 | US-03 | FR-04 | T-06 | PASS |
| AC-04 | US-04 | FR-06 | T-07 | PASS |
| AC-05 | US-05 | FR-08 | T-08 | PASS |
| AC-06 | US-06 | NFR-01 | T-09, T-10 | PASS |
| AC-07 | US-07 | FR-10 | T-04 | PASS |

Extra tests without AC: navigation (T-11), deployed site (T-12, T-18, T-19), security (T-13, T-14), accessibility and performance (T-15), browser compatibility (T-16), error handling (T-17), Kazakh characters (T-20), usability with another person (T-21).

## Automated checks

- Lighthouse in Chrome DevTools, mobile mode, deployed URL (T-15): first run (T-15, 2026-12-06): Performance 99, Accessibility 72, Best Practices 73, SEO 70. Lighthouse reported that the URL was redirected to the hosting security page `sv101.ifastnet.com/cookies.html`, so it audited that page (no title, no lang, no main landmark), not my site — see D-03. Second run without clearing storage (T-22): Performance 72, Accessibility 100, Best Practices 96, SEO 100. Lighthouse warned that Chrome extensions slowed the page load, so the Performance score of this run is lower than the first run (99); First Contentful Paint 0.5 s and Largest Contentful Paint 1.3 s still meet NFR-06 (under 3 s).
- Check during development: every `data-i18n` key in `index.html` exists in the kk, ru and en dictionaries of `js/i18n.js`; no horizontal scrolling at 375 px and 1280 px in all three languages (headless Chromium run by Claude).

## Manual user testing

- Tester: my mother (a non-technical user), date: 2026-12-06, device: Android phone, Chrome.
- Task: switch the site to Russian, find the Projects section, open the GitHub link (T-21).
- Result: she tried all sections and switched languages; everything worked and the site loaded fast. She did not need help.
- Feedback and what I changed: no problems were reported, so no changes were needed after this test.

## Defects and corrections

| ID | Found by | Defect | Cause | Fix | Retest |
| --- | --- | --- | --- | --- | --- |
| D-01 | T-18 on the deployed site | Avatar not displayed, only alt text; the image opened by its direct URL | InfinityFree security check blocked the separate image request from the page | Avatar embedded in `index.html` as a data URI (commit "Fix: embed avatar as data URI, hosting blocked image request") | T-19 PASS |
| D-03 | T-15 Lighthouse | Low Lighthouse scores: missing title, html lang, main landmark, meta description | Lighthouse clears cookies, so InfinityFree's anti-bot system redirected it to its own cookie check page; the audited page was not my site | Rerun with "Clear storage" turned off, after opening the site once in the browser | T-22 PASS |
| D-02 | Review of first AI output | Wrong Kazakh name of the major, "shirt" in alt text, no Game Tracker description | AI translation and missing information in the prompt | Corrected texts in `js/i18n.js` and `index.html` (see `ai/exchange-02.md`) | T-05, T-07 |

## HTTPS, input validation, secrets, authentication, failure handling, backup

- **HTTPS:** the free subdomain is protected by InfinityFree's system-wide certificate (custom certificates are not supported on free subdomains). `.htaccess` redirects http to https. All assets and links use https (T-13, T-14).
- **Input validation:** the site has no forms and accepts no user input. The only stored value is the language from `localStorage`; `main.js` accepts it only if it is `kk`, `ru` or `en`.
- **Secrets:** no passwords, tokens or hosting logins in the repository or its history. Hosting credentials are kept only in my password manager / account.
- **Authentication:** not implemented (`has_auth: false`); there is no private content on the site.
- **Graceful failure:** if JavaScript fails, English text from the HTML is shown (T-17); if `localStorage` is blocked, the site still works and only forgets the language; if Google Fonts do not load, a monospace fallback font is used.
- **Backup:** source files are stored in the public GitHub repository and on InfinityFree `htdocs/`; the release is tagged `v1.0`.
