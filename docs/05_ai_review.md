# AI workflow and agentic review

## Context given to the agent

- Tool: Claude (claude.ai), model Claude Opus 5.5, 2026-12-06. Full prompt and response: `ai/exchange-06.md`.
- I attached all four source files (`index.html`, `css/style.css`, `js/i18n.js`, `js/main.js`) and gave the agent:
  - the deployed URL and hosting facts (InfinityFree, system-wide SSL, anti-bot cookie check);
  - the requirements to check against (FR-01, FR-10, NFR-01, NFR-03 … NFR-07);
  - the required automated-check markers (`data-testid`, `data-section`);
  - known facts (avatar as data URI, VT323 font);
  - the output format: numbered findings with file and selector, problem, requirement, severity and exact code change; "no issue" for areas that are fine; no invented problems; no full rewrite.
- The agent returned 10 findings and a "no issue" list (markers, html lang, i18n keys, localStorage validation, privacy, secrets, semantics, reduced motion, responsiveness).
- I checked every finding myself against the code, my test screenshots and the Lighthouse report before deciding.

## Review findings

| ID | Suggestion | Decision | Reason | Evidence (commit, file, test) |
| --- | --- | --- | --- | --- |
| R-01 | Measure the sticky header height in JS and set `--header-height`, because the nav wraps to two lines at medium widths and hides section headings | accepted | Confirmed on my screenshot at ~950 px: the "Subjects" heading was behind the header | `src/js/main.js` (`updateHeaderHeight`), commit "T7: apply agentic review fixes R-01..R-06", T-23 |
| R-02 | Add `aria-label` with the language name in its own language and a `lang` attribute to the KK / RU / EN buttons | accepted | Screen readers read "K K"; the names must not be translated so visitors find their own language | `src/index.html` lines 39–41, commit "T7: apply agentic review fixes R-01..R-06", T-25 |
| R-03 | VT323 has no Cyrillic; set a consistent fallback font for kk and ru and reduce the font size to 18 px | corrected | I agree with the consistent fallback font ("Courier New"), but I kept the 22 px size: my screenshots of the Russian version show it is readable, and a smaller size would hurt readability on phones | `src/css/style.css` (`html:lang(kk) body, html:lang(ru) body`), commit "T7: apply agentic review fixes R-01..R-06", T-20 |
| R-04 | Replace hard-coded `rgba(180, 140, 255, …)` from the old palette with variables | accepted | Leftover from the palette change in `ai/exchange-03.md`; the next color change would miss these lines | `src/css/style.css` (`--color-grid`, `--color-divider`), commit "T7: apply agentic review fixes R-01..R-06" |
| R-05 | Add security headers in `.htaccess` including a strict Content-Security-Policy | corrected | I added X-Frame-Options, X-Content-Type-Options and Referrer-Policy, but not the CSP: the agent itself warned it can conflict with the InfinityFree anti-bot page, and the site has no forms or user input | `src/.htaccess`, commit "T7: apply agentic review fixes R-01..R-06", T-24 |
| R-06 | Increase `.nav-link` font size from 10 px to 12 px and add padding | accepted | The pixel font at 10 px is hard to read, especially long Russian words | `src/css/style.css` `.nav-link`, commit "T7: apply agentic review fixes R-01..R-06", T-23 |
| R-07 | Use the data URI for the favicon too, because the hosting may block `assets/avatar.png` | rejected | Not a real problem: DevTools Network shows `avatar.png` (favicon) loads with status 200 and type png | `docs/evidence/t12_network.png`, T-12 |
| R-08 | Load scripts synchronously or hide `main` to avoid a short English flash before the saved language | rejected | The flash is a fraction of a second; both fixes would break the English fallback without JavaScript (T-17) or slow the first paint | T-17 PASS, `docs/evidence/t17_nojs.png` |
| R-09 | Self-host the Google Fonts to remove render-blocking requests | rejected | Conscious trade-off DD-03 in `docs/03_design.md`; Performance was 99 in the first Lighthouse run and load time is under 3 s (NFR-06) | `docs/03_design.md` DD-03, T-15, T-22 |
| R-10 | Replace the `text-shadow` neon pulse animation with a composited animation | rejected | Very small effect on one heading; the animation is part of the neon style and is already disabled with `prefers-reduced-motion` | `src/css/style.css` section 10 |

Summary: 4 accepted, 2 corrected, 4 rejected.
