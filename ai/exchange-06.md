---
id: 6
date: 2026-12-06
tool: Claude (claude.ai)
model: Claude Opus 5.5
stage: review
---
## Prompt summary

Agentic code review of the deployed site: I attached the four source files and gave the requirements, required markers, hosting facts and the expected output format (numbered findings with file, problem, requirement, severity and exact change; no invented problems).

## Exact prompt

[Attached: index.html, style.css, i18n.js, main.js — the current source files]

Act as a code reviewer for my personal website (TSIS #01, Software Engineering, KBTU).

Context:
- Static site: src/index.html, src/css/style.css, src/js/i18n.js, src/js/main.js (attached). Deployed at https://24b031072.kesug.com/ on InfinityFree (free subdomain, system-wide SSL, anti-bot cookie check).
- Requirements: FR-01 language switch kk/ru/en on every page, FR-10 remember language, NFR-01 no horizontal scroll at 375 px, NFR-03 accessibility (alt text, semantic HTML, html lang, contrast), NFR-04 privacy (no phone/address/grades), NFR-05 HTTPS only and no secrets, NFR-06 load under 3 s, NFR-07 all texts in one file.
- Required markers: data-testid="lang-kk|lang-ru|lang-en", data-testid="menu", data-section for intro, education, subjects, activities, projects, plans, contact, privacy.
- Known facts: the avatar is embedded as a data URI because the hosting blocked the image request; VT323 font is used for body text.

Task:
Review the code against requirements, security, accessibility and maintainability. Give a numbered list of concrete findings. For each: file and line or selector, the problem, why it matters (which requirement), severity (high/medium/low) and the exact code change you suggest. Do not invent problems; say "no issue" for areas that are fine. Do not rewrite the whole site.    вот index.html, `style.css`, `i18n.js`, `main.js`.

## Complete response

# Code review: personal website (TSIS #01)

I reviewed the four files against the requirements, the required markers, security, accessibility and maintainability. There are 10 findings, then a list of areas with no issue.

---

**1. Section headings hidden under the sticky header at medium widths**
- **Where:** `style.css`, `:root` (`--header-height: 8.5rem` in the `min-width: 768px` query) and `.section { scroll-margin-top }`
- **Problem:** The header height is hard-coded. Between about 768 and 1000 px the navigation wraps to two lines, so the header gets taller than 8.5rem. Anchor links then scroll the section heading under the header. Your own screenshot at about 950 px shows "Subjects" behind the header.
- **Why it matters:** FR-09 (navigation to every section), NFR-02 (usability).
- **Severity:** medium
- **Fix:** In `main.js`, measure the real header height. Add this before the `/* ---------- Start ---------- */` line:
```js
  /* ---------- Header height for anchor offset ---------- */
  var header = document.querySelector('.site-header');

  function updateHeaderHeight() {
    root.style.setProperty('--header-height', header.offsetHeight + 'px');
  }

  window.addEventListener('resize', updateHeaderHeight);
```
  Then call it after the language is applied, because the label length changes the height:
```js
  applyLanguage(readSavedLang() || DEFAULT_LANG);
  updateHeaderHeight();
```
  Also add `updateHeaderHeight();` as the last line inside the language button click handler. Keep the CSS values as the fallback for when JavaScript is off.

---

**2. Language buttons are read as letters by screen readers**
- **Where:** `index.html`, lines 39–41 (`.lang-btn`)
- **Problem:** A screen reader announces "K K", "R U", "E N". It also reads them with the current page language, so "EN" on the Kazakh page is pronounced in Kazakh.
- **Why it matters:** NFR-03 (accessibility), FR-01.
- **Severity:** medium
- **Fix:** Give each button a full language name in its own language, and a `lang` attribute. Do not translate these names: a visitor looks for their own language in its own words.
```html
<button type="button" class="pixel-btn lang-btn" data-testid="lang-kk" data-lang="kk" lang="kk" aria-label="Қазақша" aria-pressed="false">KK</button>
<button type="button" class="pixel-btn lang-btn" data-testid="lang-ru" data-lang="ru" lang="ru" aria-label="Русский" aria-pressed="false">RU</button>
<button type="button" class="pixel-btn lang-btn" data-testid="lang-en" data-lang="en" lang="en" aria-label="English" aria-pressed="true">EN</button>
```

---

**3. VT323 has no Cyrillic, so Kazakh and Russian body text uses an uncontrolled fallback**
- **Where:** `style.css`, `--font-body: "VT323", monospace;` and `body { font-size: 1.375rem }`
- **Problem:** In kk and ru, every paragraph falls back to the browser's default monospace font, which differs between Windows, Android and macOS. The 22 px size was chosen for VT323's small glyphs, so the fallback text looks larger and less consistent than the English version.
- **Why it matters:** FR-01 (consistent experience in all languages), NFR-03 (readability).
- **Severity:** medium
- **Fix:** Name a predictable fallback and adjust the size for Cyrillic:
```css
  --font-body: "VT323", "Courier New", monospace;
```
```css
/* VT323 has no Cyrillic letters: use a consistent fallback for kk and ru */
html:lang(kk) body,
html:lang(ru) body {
  font-family: "Courier New", monospace;
  font-size: 1.125rem;
  line-height: 1.5;
}
```
  Check the Kazakh letters (ә, ғ, қ, ң, ө, ұ, ү, һ, і) after the change.

---

**4. Leftover colors from the old palette are hard-coded**
- **Where:** `style.css`, line 30 (`--color-grid: rgba(180, 140, 255, 0.06)`) and line 262 (`.nav-list { border-top: 2px dashed rgba(180, 140, 255, 0.35) }`)
- **Problem:** `180, 140, 255` is the old purple (`#b48cff`). After the palette change it is no longer one of the design tokens, and the nav border doesn't use a variable at all.
- **Why it matters:** NFR-07 / maintainability. The next color change will miss these lines again.
- **Severity:** low
- **Fix:**
```css
  --color-grid: rgba(143, 77, 255, 0.08);     /* --color-purple, transparent */
  --color-divider: rgba(143, 77, 255, 0.45);
```
```css
  border-top: 2px dashed var(--color-divider);
```

---

**5. No security headers**
- **Where:** `.htaccess` (only the HTTPS redirect today)
- **Problem:** Lighthouse Best Practices lists no clickjacking protection (X-Frame-Options or CSP), no HSTS and no CSP. The site has no forms or login, so the risk is low, but these are cheap to add on Apache.
- **Why it matters:** NFR-05 (security).
- **Severity:** low
- **Fix:** Append to `.htaccess`:
```apache
<IfModule mod_headers.c>
  Header always set X-Frame-Options "DENY"
  Header always set X-Content-Type-Options "nosniff"
  Header always set Referrer-Policy "strict-origin-when-cross-origin"
  Header always set Content-Security-Policy "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data:; frame-ancestors 'none'"
</IfModule>
```
  `'unsafe-inline'` is needed only for the one-line `classList.add('js')` script. Moving that line into a file would allow removing it. A strict CSP can conflict with the hosting's anti-bot page, so test the site immediately after uploading. If anything breaks, keep only the first three headers.

---

**6. Navigation text is very small**
- **Where:** `style.css`, `.nav-link { font-size: 0.625rem }` (10 px) and `.pixel-btn { font-size: 0.625rem }`
- **Problem:** Press Start 2P at 10 px is hard to read, especially Kazakh and Russian words like "Конфиденциальность". The link's touch target is about 32 px high.
- **Why it matters:** NFR-03 (accessibility), NFR-02 (usability).
- **Severity:** low
- **Fix:**
```css
.nav-link {
  font-size: 0.75rem;
  padding: var(--space-3) var(--space-2);
}
```
  This makes wrapping at medium widths more likely, so do finding 1 first.

---

**7. Favicon still requests the separate PNG**
- **Where:** `index.html`, line 11 (`<link rel="icon" href="assets/avatar.png">`)
- **Problem:** The avatar in the page was moved to a data URI because the hosting blocked the image request, but the favicon still makes that request. The browser tab icon may fail in the same way.
- **Why it matters:** NFR-06 / "no missing files" rule (the automated check looks for missing files).
- **Severity:** low
- **Fix:** Use the same data URI, or check in DevTools → Network that `avatar.png` returns `200` with type `png` (not `text/html`). Your screenshot showed `200 png`, so this works today. Document that check and keep the link.

---

**8. English text flashes before the saved language loads**
- **Where:** `index.html` (English in the HTML), `main.js` (`applyLanguage` runs after parsing because of `defer`)
- **Problem:** A visitor who chose KK sees English for a moment after reloading.
- **Why it matters:** FR-10 (minor).
- **Severity:** low
- **Fix:** Load `i18n.js` and `main.js` synchronously at the end of `<body>`, or hide `main` until the language is applied. Either change trades away the no-JS fallback or the faster first paint.

---

**9. Google Fonts block rendering**
- **Where:** `index.html`, line 16
- **Problem:** Lighthouse lists "render-blocking requests". The font CSS comes from another server.
- **Why it matters:** NFR-06 (performance).
- **Severity:** low
- **Fix:** Self-host the two `.woff2` files in `src/fonts/` with `@font-face` and `font-display: swap`.

---

**10. Neon text-shadow animation is not composited**
- **Where:** `style.css`, `.intro-name { animation: neon-pulse }`
- **Problem:** `text-shadow` animations repaint on every frame (Lighthouse: "Avoid non-composited animations").
- **Why it matters:** NFR-06 (minor CPU use on weak phones).
- **Severity:** low
- **Fix:** Animate `opacity` on a pseudo-element glow, or remove the pulse. `prefers-reduced-motion` already turns it off.

---

### No issue

- **Required markers:** `lang-kk`, `lang-ru`, `lang-en` and `menu` are present. All 8 `data-section` values are present, each on a `<section>`. The language buttons are outside the collapsible menu, so they stay visible on mobile.
- **`<html lang>`:** updated on every switch. `<title>` and meta description are translated.
- **i18n:** all `data-i18n` keys exist in all three dictionaries. No untranslated keys.
- **localStorage:** wrapped in try/catch. Only `kk`, `ru` or `en` is accepted from storage, so invalid input is ignored.
- **Privacy:** no phone, address, grades, email or teammate names. The privacy statement matches the actual behavior.
- **Security:** no secrets in the code. All external URLs use `https`. The external link has `rel="noopener"`. There is no `innerHTML`, only `textContent` and `setAttribute`, so there is no XSS risk from the dictionary.
- **Semantics:** skip link, one `h1`, `h2` per section, `main`/`nav`/`header`/`footer`, `aria-expanded` on the menu, Esc closes the menu and returns focus.
- **Reduced motion:** handled.
- **Responsiveness:** `min(100%, 14rem)` in the grid and `overflow-wrap` prevent horizontal scrolling at 375 px.

---

**Дальше выбираешь ты.** Для таблицы `05_ai_review.md` нужно минимум 3 accepted, 1 corrected и 1 rejected. Пройди по каждой находке и реши сама: проверь, правда ли проблема есть, и согласна ли ты с исправлением. Напиши решения списком, например «1 accepted, 3 corrected (поменяю шрифт по-другому), 9 rejected (потому что…)». Я внесу код, обновлю тесты и оформлю таблицу и `ai/exchange-06.md`.

## Output used

Findings R-01, R-02, R-04 and R-06 were applied as suggested; R-03 and R-05 were applied in a corrected form; R-07 … R-10 were rejected. Decisions, reasons and evidence: `docs/05_ai_review.md`.

## Problems found

- R-03 suggested reducing the Cyrillic body text to 18 px; my screenshots show the Russian text at 22 px is readable, so I kept the size.
- R-05 suggested a strict Content-Security-Policy that the agent itself said may conflict with the hosting anti-bot page; the site has no user input, so I kept only three basic headers.
- R-07 described a possible problem that my Network screenshot shows does not happen (favicon loads with status 200, type png).

## Changes made

- `src/js/main.js`: `updateHeaderHeight()` sets `--header-height` from the real header height on load, resize and language change (R-01).
- `src/index.html`: `lang` and `aria-label` (Қазақша / Русский / English) on the language buttons (R-02).
- `src/css/style.css`: consistent "Courier New" fallback for kk and ru (R-03 corrected), `--color-grid` and `--color-divider` variables (R-04), larger nav links (R-06).
- `src/.htaccess`: X-Frame-Options, X-Content-Type-Options, Referrer-Policy (R-05 corrected).

## Verification sources

- Claude ran the changed page in a headless Chromium at 375, 950 and 1280 px in all three languages: no horizontal scrolling; `--header-height` equals the real header height (75 px mobile, 136 px at 950 and 1280 px); after clicking "Subjects" at 950 px the heading is below the header.
- My retests on the deployed site: T-23 (anchors at ~950 px), T-24 (response headers), T-25 (accessible names of language buttons) in `docs/tests.csv`.
