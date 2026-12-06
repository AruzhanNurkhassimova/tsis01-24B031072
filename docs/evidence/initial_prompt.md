Build the first version of my personal website. Follow the requirements, design and rules below exactly.

## Context
- Course: Software Engineering, KBTU, TSIS #01 "Vibe-coded personal website".
- Owner: Aruzhan Nurkhassimova, 3rd year student, KBTU, School of Information Technology and Engineering (SITE), major Computer Systems and Software.
- Hosting: InfinityFree free subdomain, static files uploaded to htdocs/, HTTPS only.
- Full requirements: docs/requirements.csv (FR-01..FR-10, NFR-01..NFR-07, US-01..US-07, AC-01..AC-07). Design: docs/03_design.md.

## Technology and file structure (do not change)
Plain HTML, CSS and JavaScript. No frameworks, no npm, no build step, no backend, no cookies, no analytics.
```
src/
  index.html
  css/style.css
  js/i18n.js        all texts in kk, ru, en (one object: { kk: {...}, ru: {...}, en: {...} })
  js/main.js        language switcher, mobile menu, localStorage
  assets/avatar.png already exists (pixel avatar, transparent background, 361x288)
```

## Page content (one page, sections in this order)
Use ONLY these facts. Do not invent achievements, skills, numbers, links, dates or company names.
1. intro: pixel avatar, name "Aruzhan Nurkhassimova", "3rd year student at KBTU, SITE", major "Computer Systems and Software", one short friendly intro sentence.
2. education: KBTU, School of Information Technology and Engineering, Computer Systems and Software, 3rd year. Previous school: a school in Almaty (no school name).
3. subjects: Programming, Statistics, Databases, Web Development, each with one short neutral sentence about what the subject covers.
4. activities: took part in school olympiads in mathematics and programming (participation, not winning); hobbies: drawing and dancing.
5. projects: (a) "Spam email classifier" — a group machine learning project for the Introduction to Machine Learning course; say it is a team project; no link, no teammate names. (b) "Game Tracker" — a web development course project; no link.
6. plans: continue studying and build a career in machine learning.
7. contact: link to GitHub https://github.com/AruzhanNurkhassimova (opens in new tab, rel="noopener"). No email, no phone, no form.
8. privacy: short statement: the site collects no personal data, uses no cookies or analytics, and only saves the chosen language in the browser (localStorage).
Footer: "© 2026 Aruzhan Nurkhassimova".

## Languages (FR-01, FR-10, NFR-07)
- Kazakh (kk), Russian (ru), English (en). Translate ALL texts: navigation, headings, paragraphs, buttons, avatar alt text, <title>, meta description, footer.
- Write correct Kazakh with Kazakh letters (ә, ғ, қ, ң, ө, ұ, ү, һ, і).
- Every translatable element has data-i18n="key"; main.js replaces texts from i18n.js.
- English text is also written directly in index.html as a fallback if JavaScript fails.
- On switch: set <html lang> to kk / ru / en, update <title> and meta description, set aria-pressed="true" on the active button, save to localStorage key "lang". On load: use saved language, default "en".

## Required markers for automated checks (must exist exactly)
- Language buttons visible in the header on desktop AND mobile: `<button data-testid="lang-kk">KK</button>`, `data-testid="lang-ru"`, `data-testid="lang-en"`.
- Mobile menu button: `data-testid="menu"` (for the navigation links on screens < 768 px).
- Each section: `<section id="..." data-section="intro">` and so on for intro, education, subjects, activities, projects, plans, contact, privacy.
- `<meta charset="utf-8">`, `<meta name="viewport" content="width=device-width, initial-scale=1">`, meaningful `<title>`, meta description.
- Every image has alt text. No horizontal scrolling at 375 px width. No http:// assets, only https.

## Visual style
- Pixel art + neon: dark background (deep navy/purple), neon accents (pink, cyan, purple, yellow to match the avatar's yellow shirt).
- Headings and buttons: Google Font "Press Start 2P"; body text: "VT323" (load from https://fonts.googleapis.com). Fallback: monospace. Body text must stay readable (font size at least 18 px for VT323).
- Pixel-style borders/boxes (square corners, hard box-shadow), cards for subjects/activities/projects.
- Avatar displayed with `image-rendering: pixelated`.
- Light animations are welcome (neon glow, blinking cursor after the intro text), but respect `prefers-reduced-motion`.
- Enough contrast between text and background (WCAG AA).
- Use CSS variables for colors and spacing.

## Accessibility and quality
- Semantic HTML: header, nav, main, section, footer, one h1, h2 per section.
- Visible focus styles, keyboard-accessible menu (aria-expanded on the menu button).
- Sticky header with anchor links to all sections; menu closes after a link is clicked on mobile.
- Clean, commented code; no placeholder text like "Lorem ipsum"; no unused code.

## Output
Give the complete contents of all 4 files (index.html, css/style.css, js/i18n.js, js/main.js), each in its own code block with the file path. Then list anything I must check manually (especially the Kazakh translation).
