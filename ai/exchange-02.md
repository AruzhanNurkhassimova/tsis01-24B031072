---
id: 2
date: 2026-12-06
tool: Claude (claude.ai)
model: Claude Opus 5.5
stage: implementation
---
## Prompt summary

Generate the first version of the personal website (index.html, style.css, i18n.js, main.js) from my requirements (docs/requirements.csv) and design (docs/03_design.md): static HTML/CSS/JS, three languages, required data-testid and data-section markers, pixel + neon style, only my real facts.

## Exact prompt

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

## Complete response

Below are the four files. They use only the facts you listed. In `index.html` every translatable element has a `data-i18n` key, and the English text is written into the HTML as a fallback.

**`src/index.html`**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title data-i18n="meta.title">Aruzhan Nurkhassimova — Personal Website</title>
  <meta name="description" data-i18n="meta.description" data-i18n-attr="content"
        content="Personal website of Aruzhan Nurkhassimova, a 3rd year Computer Systems and Software student at KBTU (SITE).">
  <meta name="color-scheme" content="dark">
  <meta name="theme-color" content="#0d0b1e">
  <link rel="icon" type="image/png" href="assets/avatar.png">

  <!-- Google Fonts: "Press Start 2P" (headings, buttons) and "VT323" (body text) -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Press+Start+2P&family=VT323&display=swap">

  <link rel="stylesheet" href="css/style.css">

  <!-- Mark that JavaScript is available before first paint (enables the collapsible mobile menu without a flash) -->
  <script>document.documentElement.classList.add('js');</script>
  <script src="js/i18n.js" defer></script>
  <script src="js/main.js" defer></script>
</head>
<body>
  <a class="skip-link" href="#main" data-i18n="skip">Skip to content</a>

  <!-- ===== Header: brand, language switcher, mobile menu button, navigation ===== -->
  <header class="site-header">
    <div class="container header-bar">
      <a class="brand" href="#intro">
        <span aria-hidden="true">AN</span>
        <span class="visually-hidden" data-i18n="brand.name">Aruzhan Nurkhassimova</span>
      </a>

      <div class="header-controls">
        <div class="lang-switcher" role="group" aria-label="Choose language"
             data-i18n="lang.label" data-i18n-attr="aria-label">
          <button type="button" class="pixel-btn lang-btn" data-testid="lang-kk" data-lang="kk" aria-pressed="false">KK</button>
          <button type="button" class="pixel-btn lang-btn" data-testid="lang-ru" data-lang="ru" aria-pressed="false">RU</button>
          <button type="button" class="pixel-btn lang-btn" data-testid="lang-en" data-lang="en" aria-pressed="true">EN</button>
        </div>

        <button type="button" class="pixel-btn menu-toggle" data-testid="menu"
                aria-expanded="false" aria-controls="site-nav">
          <span class="menu-icon" aria-hidden="true"></span>
          <span data-i18n="menu">Menu</span>
        </button>
      </div>
    </div>

    <nav id="site-nav" class="site-nav" aria-label="Main navigation"
         data-i18n="nav.label" data-i18n-attr="aria-label">
      <ul class="container nav-list">
        <li><a class="nav-link" href="#intro" data-i18n="nav.intro">About</a></li>
        <li><a class="nav-link" href="#education" data-i18n="nav.education">Education</a></li>
        <li><a class="nav-link" href="#subjects" data-i18n="nav.subjects">Subjects</a></li>
        <li><a class="nav-link" href="#activities" data-i18n="nav.activities">Activities</a></li>
        <li><a class="nav-link" href="#projects" data-i18n="nav.projects">Projects</a></li>
        <li><a class="nav-link" href="#plans" data-i18n="nav.plans">Plans</a></li>
        <li><a class="nav-link" href="#contact" data-i18n="nav.contact">Contact</a></li>
        <li><a class="nav-link" href="#privacy" data-i18n="nav.privacy">Privacy</a></li>
      </ul>
    </nav>
  </header>

  <main id="main">
    <!-- ===== Intro ===== -->
    <section id="intro" class="section section--intro" data-section="intro">
      <div class="container intro-grid">
        <div class="avatar-frame">
          <img class="avatar" src="assets/avatar.png" width="361" height="288"
               alt="Pixel art avatar of Aruzhan in a yellow shirt"
               data-i18n="intro.avatarAlt" data-i18n-attr="alt">
        </div>
        <div class="intro-text">
          <h1 class="intro-name" data-i18n="intro.name">Aruzhan Nurkhassimova</h1>
          <p class="intro-role" data-i18n="intro.role">3rd year student at KBTU, SITE</p>
          <p class="intro-major" data-i18n="intro.major">Major: Computer Systems and Software</p>
          <!-- The blinking cursor is drawn with CSS (::after), so translation does not remove it -->
          <p class="intro-hello" data-i18n="intro.hello">Hi! I'm Aruzhan, and this is my small corner of the internet. Welcome!</p>
        </div>
      </div>
    </section>

    <!-- ===== Education ===== -->
    <section id="education" class="section" data-section="education">
      <div class="container">
        <h2 class="section-title" data-i18n="education.title">Education</h2>
        <ul class="card-grid">
          <li class="card">
            <h3 class="card-title" data-i18n="education.uni.title">KBTU</h3>
            <dl class="info-list">
              <dt data-i18n="education.uni.schoolLabel">School</dt>
              <dd data-i18n="education.uni.school">School of Information Technology and Engineering (SITE)</dd>
              <dt data-i18n="education.uni.majorLabel">Major</dt>
              <dd data-i18n="education.uni.major">Computer Systems and Software</dd>
              <dt data-i18n="education.uni.yearLabel">Year</dt>
              <dd data-i18n="education.uni.year">3rd year</dd>
            </dl>
          </li>
          <li class="card">
            <h3 class="card-title" data-i18n="education.school.title">Before university</h3>
            <p data-i18n="education.school.text">Studied at a school in Almaty.</p>
          </li>
        </ul>
      </div>
    </section>

    <!-- ===== Subjects ===== -->
    <section id="subjects" class="section" data-section="subjects">
      <div class="container">
        <h2 class="section-title" data-i18n="subjects.title">Subjects</h2>
        <ul class="card-grid">
          <li class="card">
            <h3 class="card-title" data-i18n="subjects.programming.title">Programming</h3>
            <p data-i18n="subjects.programming.text">Writing, testing and debugging code, and solving problems with algorithms and data structures.</p>
          </li>
          <li class="card">
            <h3 class="card-title" data-i18n="subjects.statistics.title">Statistics</h3>
            <p data-i18n="subjects.statistics.text">Collecting, describing and analyzing data to draw conclusions under uncertainty.</p>
          </li>
          <li class="card">
            <h3 class="card-title" data-i18n="subjects.databases.title">Databases</h3>
            <p data-i18n="subjects.databases.text">Designing data models and storing, querying and managing data with SQL.</p>
          </li>
          <li class="card">
            <h3 class="card-title" data-i18n="subjects.web.title">Web Development</h3>
            <p data-i18n="subjects.web.text">Building web pages and web applications with HTML, CSS and JavaScript.</p>
          </li>
        </ul>
      </div>
    </section>

    <!-- ===== Activities ===== -->
    <section id="activities" class="section" data-section="activities">
      <div class="container">
        <h2 class="section-title" data-i18n="activities.title">Activities &amp; hobbies</h2>
        <ul class="card-grid">
          <li class="card">
            <h3 class="card-title" data-i18n="activities.olympiads.title">Olympiads</h3>
            <p data-i18n="activities.olympiads.text">Took part in school olympiads in mathematics and programming.</p>
          </li>
          <li class="card">
            <h3 class="card-title" data-i18n="activities.drawing.title">Drawing</h3>
            <p data-i18n="activities.drawing.text">One of my hobbies: I like to draw in my free time.</p>
          </li>
          <li class="card">
            <h3 class="card-title" data-i18n="activities.dancing.title">Dancing</h3>
            <p data-i18n="activities.dancing.text">My other hobby is dancing.</p>
          </li>
        </ul>
      </div>
    </section>

    <!-- ===== Projects ===== -->
    <section id="projects" class="section" data-section="projects">
      <div class="container">
        <h2 class="section-title" data-i18n="projects.title">Projects</h2>
        <ul class="card-grid">
          <li class="card">
            <h3 class="card-title" data-i18n="projects.spam.title">Spam email classifier</h3>
            <ul class="tags">
              <li class="tag" data-i18n="projects.spam.tagTeam">Team project</li>
              <li class="tag" data-i18n="projects.spam.tagMl">Machine learning</li>
            </ul>
            <p data-i18n="projects.spam.text">A team project for the Introduction to Machine Learning course: classifying emails as spam or not spam with machine learning.</p>
          </li>
          <li class="card">
            <h3 class="card-title" data-i18n="projects.game.title">Game Tracker</h3>
            <ul class="tags">
              <li class="tag" data-i18n="projects.game.tagCourse">Course project</li>
              <li class="tag" data-i18n="projects.game.tagWeb">Web development</li>
            </ul>
            <p data-i18n="projects.game.text">A project for the Web Development course.</p>
          </li>
        </ul>
      </div>
    </section>

    <!-- ===== Plans ===== -->
    <section id="plans" class="section" data-section="plans">
      <div class="container">
        <h2 class="section-title" data-i18n="plans.title">Plans</h2>
        <div class="card panel">
          <p data-i18n="plans.text">Next levels on my map:</p>
          <ul class="quest-list">
            <li data-i18n="plans.study">Continue studying</li>
            <li data-i18n="plans.career">Build a career in machine learning</li>
          </ul>
        </div>
      </div>
    </section>

    <!-- ===== Contact ===== -->
    <section id="contact" class="section" data-section="contact">
      <div class="container">
        <h2 class="section-title" data-i18n="contact.title">Contact</h2>
        <div class="card panel">
          <p data-i18n="contact.text">You can find my code and projects on GitHub.</p>
          <a class="btn" href="https://github.com/AruzhanNurkhassimova" target="_blank" rel="noopener">
            <span data-i18n="contact.button">My GitHub</span>
            <span class="visually-hidden" data-i18n="contact.newTab"> (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </section>

    <!-- ===== Privacy ===== -->
    <section id="privacy" class="section" data-section="privacy">
      <div class="container">
        <h2 class="section-title" data-i18n="privacy.title">Privacy</h2>
        <div class="card panel">
          <p data-i18n="privacy.text">This site collects no personal data and uses no cookies or analytics. It only saves your chosen language in your browser (localStorage).</p>
        </div>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="container">
      <p data-i18n="footer.copy">© 2026 Aruzhan Nurkhassimova</p>
    </div>
  </footer>
</body>
</html>
```

**`src/css/style.css`**

```css
/* ==========================================================================
   Aruzhan Nurkhassimova — personal website
   Theme: pixel art + neon. Plain CSS, no build step.
   Contents:
     1. Design tokens
     2. Base & reset
     3. Utilities (visually hidden, skip link, container)
     4. Header, language switcher, menu button, navigation
     5. Sections & headings
     6. Intro
     7. Cards, tags, lists
     8. Button
     9. Footer
    10. Animations & reduced motion
   ========================================================================== */

/* ---------- 1. Design tokens ---------- */
:root {
  /* Colors (text/background pairs checked for WCAG AA) */
  --color-bg: #0d0b1e;          /* deep navy/purple */
  --color-bg-alt: #151233;
  --color-surface: #1c1840;     /* card background */
  --color-text: #f3efff;
  --color-text-muted: #c9c1ec;
  --color-pink: #ff5fb8;
  --color-cyan: #3ef0ff;
  --color-purple: #b48cff;
  --color-yellow: #ffd23f;      /* matches the avatar's yellow shirt */
  --color-on-accent: #0d0b1e;   /* dark text on yellow */
  --color-grid: rgba(180, 140, 255, 0.06);

  /* Fonts */
  --font-pixel: "Press Start 2P", monospace;
  --font-body: "VT323", monospace;

  /* Spacing scale */
  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1rem;
  --space-5: 1.5rem;
  --space-6: 2rem;
  --space-7: 3rem;

  /* Pixel borders and hard shadows */
  --border-width: 3px;
  --shadow-offset: 6px;

  /* Layout */
  --container-width: 64rem;
  --bar-height: 4.5rem;         /* top row of the header */
  --header-height: 4.75rem;     /* full sticky header height (used for anchor offset) */
}

@media (min-width: 768px) {
  :root {
    --header-height: 8.5rem;    /* header bar + navigation row */
  }
}

/* ---------- 2. Base & reset ---------- */
*,
*::before,
*::after {
  box-sizing: border-box;
}

html {
  -webkit-text-size-adjust: 100%;
}

body {
  margin: 0;
  min-width: 320px;
  color: var(--color-text);
  background-color: var(--color-bg);
  /* Subtle pixel grid in the background */
  background-image:
    linear-gradient(var(--color-grid) 1px, transparent 1px),
    linear-gradient(90deg, var(--color-grid) 1px, transparent 1px);
  background-size: 24px 24px;
  font-family: var(--font-body);
  font-size: 1.375rem;          /* 22px: VT323 stays readable (min 18px) */
  line-height: 1.35;
  overflow-wrap: break-word;
}

img {
  display: block;
  max-width: 100%;
  height: auto;
}

h1,
h2,
h3 {
  margin: 0 0 var(--space-4);
  font-family: var(--font-pixel);
  font-weight: 400;
  line-height: 1.5;
  overflow-wrap: anywhere;
}

p {
  margin: 0 0 var(--space-4);
}

p:last-child {
  margin-bottom: 0;
}

a {
  color: var(--color-cyan);
}

/* Visible keyboard focus everywhere */
:focus-visible {
  outline: 3px solid var(--color-cyan);
  outline-offset: 3px;
}

/* ---------- 3. Utilities ---------- */
.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
  border: 0;
}

.skip-link {
  position: absolute;
  top: var(--space-2);
  left: var(--space-2);
  z-index: 200;
  padding: var(--space-3) var(--space-4);
  font-family: var(--font-pixel);
  font-size: 0.75rem;
  color: var(--color-on-accent);
  background: var(--color-yellow);
  transform: translateY(-200%);
}

.skip-link:focus {
  transform: none;
}

.container {
  width: 100%;
  max-width: var(--container-width);
  margin-inline: auto;
  padding-inline: var(--space-4);
}

@media (min-width: 768px) {
  .container {
    padding-inline: var(--space-6);
  }
}

/* ---------- 4. Header ---------- */
.site-header {
  position: sticky;
  top: 0;
  z-index: 100;
  background: rgba(13, 11, 30, 0.96);
  border-bottom: var(--border-width) solid var(--color-purple);
  box-shadow: 0 var(--border-width) 0 var(--color-pink);
}

.header-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  min-height: var(--bar-height);
}

.brand {
  padding: var(--space-2);
  font-family: var(--font-pixel);
  font-size: 1rem;
  color: var(--color-yellow);
  text-decoration: none;
  text-shadow: 2px 2px 0 var(--color-pink);
}

.header-controls {
  display: flex;
  align-items: center;
  gap: var(--space-2);
}

.lang-switcher {
  display: flex;
  gap: var(--space-1);
}

/* Shared pixel button style (language buttons, menu button) */
.pixel-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  min-width: 2.75rem;
  min-height: 2.5rem;
  padding: 0 var(--space-2);
  font-family: var(--font-pixel);
  font-size: 0.625rem;
  line-height: 1;
  color: var(--color-text);
  background: var(--color-surface);
  border: var(--border-width) solid var(--color-purple);
  border-radius: 0;
  box-shadow: 3px 3px 0 var(--color-purple);
  cursor: pointer;
}

.pixel-btn:hover {
  color: var(--color-yellow);
  border-color: var(--color-yellow);
}

.pixel-btn:active {
  transform: translate(3px, 3px);
  box-shadow: none;
}

/* Active language */
.lang-btn[aria-pressed="true"] {
  color: var(--color-on-accent);
  background: var(--color-yellow);
  border-color: var(--color-yellow);
  box-shadow: 3px 3px 0 var(--color-pink);
}

/* Menu button is only used on small screens (see media query below) */
.menu-toggle {
  display: none;
}

/* Three pixel bars ("hamburger") drawn with box-shadow */
.menu-icon {
  width: 14px;
  height: 3px;
  background: currentColor;
  box-shadow: 0 -5px 0 currentColor, 0 5px 0 currentColor;
}

/* Navigation (desktop: second row of the header) */
.nav-list {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-1) var(--space-3);
  margin: 0 auto;
  padding-block: var(--space-2);
  list-style: none;
  border-top: 2px dashed rgba(180, 140, 255, 0.35);
}

.nav-link {
  display: inline-block;
  padding: var(--space-2);
  font-family: var(--font-pixel);
  font-size: 0.625rem;
  line-height: 1.6;
  color: var(--color-text);
  text-decoration: none;
}

.nav-link:hover {
  color: var(--color-cyan);
  text-shadow: 0 0 6px var(--color-cyan);
}

/* Mobile (< 768px): collapsible dropdown menu.
   Only when JavaScript runs (.js); otherwise the links stay visible. */
@media (max-width: 767.98px) {
  .js .menu-toggle {
    display: inline-flex;
  }

  .js .site-nav {
    display: none;
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    max-height: calc(100vh - var(--header-height));
    overflow-y: auto;
    background: var(--color-bg-alt);
    border-bottom: var(--border-width) solid var(--color-pink);
  }

  .js .site-nav.is-open {
    display: block;
  }

  .js .nav-list {
    flex-direction: column;
    border-top: 0;
  }

  .js .nav-link {
    display: block;
    padding: var(--space-3) var(--space-2);
    font-size: 0.75rem;
  }
}

/* ---------- 5. Sections & headings ---------- */
.section {
  padding-block: var(--space-7);
  scroll-margin-top: var(--header-height);
}

.section-title {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  margin-bottom: var(--space-5);
  font-size: clamp(0.875rem, 2vw + 0.5rem, 1.375rem);
  color: var(--color-cyan);
  text-shadow: 0 0 8px rgba(62, 240, 255, 0.6);
}

/* Decorative pixel block before every section heading */
.section-title::before {
  content: "";
  flex: none;
  width: 0.75em;
  height: 0.75em;
  background: var(--color-pink);
  box-shadow: 4px 4px 0 var(--color-purple);
}

/* ---------- 6. Intro ---------- */
.section--intro {
  padding-top: var(--space-6);
}

.intro-grid {
  display: grid;
  gap: var(--space-6);
  align-items: center;
  text-align: center;
}

.avatar-frame {
  justify-self: center;
  padding: var(--space-4);
  background: var(--color-surface);
  border: var(--border-width) solid var(--color-cyan);
  box-shadow: var(--shadow-offset) var(--shadow-offset) 0 var(--color-pink);
}

.avatar {
  /* Keep pixel art sharp when scaled */
  image-rendering: crisp-edges;
  image-rendering: pixelated;
  animation: float 3s ease-in-out infinite;
}

.intro-name {
  font-size: clamp(1.25rem, 3vw + 0.75rem, 2.25rem);
  color: var(--color-text);
  text-shadow:
    0 0 4px var(--color-pink),
    0 0 12px var(--color-pink),
    3px 3px 0 var(--color-purple);
  animation: neon-pulse 3s ease-in-out infinite;
}

.intro-role {
  font-family: var(--font-pixel);
  font-size: 0.75rem;
  line-height: 1.8;
  color: var(--color-cyan);
}

.intro-major {
  color: var(--color-text-muted);
}

.intro-hello {
  font-size: 1.625rem;
}

/* Blinking pixel cursor after the intro sentence */
.intro-hello::after {
  content: "";
  display: inline-block;
  width: 0.5em;
  height: 1em;
  margin-left: 0.2em;
  vertical-align: -0.15em;
  background: var(--color-yellow);
  animation: blink 1s steps(1, end) infinite;
}

@media (min-width: 1024px) {
  .intro-grid {
    grid-template-columns: auto 1fr;
    text-align: left;
  }
}

/* ---------- 7. Cards, tags, lists ---------- */
.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 14rem), 1fr));
  gap: var(--space-5);
  margin: 0;
  padding: 0;
  list-style: none;
}

/* Rotate neon accent colors between cards */
.card-grid > :nth-child(4n + 1) { --accent: var(--color-pink); }
.card-grid > :nth-child(4n + 2) { --accent: var(--color-cyan); }
.card-grid > :nth-child(4n + 3) { --accent: var(--color-purple); }
.card-grid > :nth-child(4n + 4) { --accent: var(--color-yellow); }

.card {
  --accent: var(--color-cyan);
  padding: var(--space-5);
  background: var(--color-surface);
  border: var(--border-width) solid var(--accent);
  border-radius: 0;
  box-shadow: var(--shadow-offset) var(--shadow-offset) 0 var(--accent);
}

.panel {
  max-width: 48rem;
}

.card-title {
  margin-bottom: var(--space-3);
  font-size: 0.875rem;
  line-height: 1.6;
  color: var(--accent);
}

/* Education details */
.info-list {
  margin: 0;
}

.info-list dt {
  margin-top: var(--space-3);
  font-family: var(--font-pixel);
  font-size: 0.625rem;
  line-height: 1.6;
  color: var(--color-yellow);
}

.info-list dt:first-child {
  margin-top: 0;
}

.info-list dd {
  margin: 0;
}

/* Project tags */
.tags {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  margin: 0 0 var(--space-3);
  padding: 0;
  list-style: none;
}

.tag {
  padding: var(--space-1) var(--space-2);
  font-family: var(--font-pixel);
  font-size: 0.625rem;
  line-height: 1.6;
  color: var(--accent);
  border: 2px solid var(--accent);
}

/* Plans: "quest" list with pixel checkboxes */
.quest-list {
  display: grid;
  gap: var(--space-3);
  margin: var(--space-4) 0 0;
  padding: 0;
  list-style: none;
}

.quest-list li {
  display: flex;
  align-items: baseline;
  gap: var(--space-3);
}

.quest-list li::before {
  content: "";
  flex: none;
  width: 0.8rem;
  height: 0.8rem;
  border: var(--border-width) solid var(--color-yellow);
}

/* ---------- 8. Button (GitHub link) ---------- */
.btn {
  display: inline-flex;
  align-items: center;
  margin-top: var(--space-4);
  padding: var(--space-3) var(--space-4);
  font-family: var(--font-pixel);
  font-size: 0.75rem;
  line-height: 1.5;
  color: var(--color-on-accent);
  text-decoration: none;
  background: var(--color-yellow);
  border: var(--border-width) solid var(--color-yellow);
  box-shadow: 5px 5px 0 var(--color-pink);
  transition: transform 0.1s, box-shadow 0.1s;
}

.btn:hover {
  transform: translate(-2px, -2px);
  box-shadow: 7px 7px 0 var(--color-pink);
}

.btn:active {
  transform: translate(5px, 5px);
  box-shadow: none;
}

/* ---------- 9. Footer ---------- */
.site-footer {
  padding-block: var(--space-5);
  font-size: 1.25rem;
  text-align: center;
  color: var(--color-text-muted);
  border-top: var(--border-width) solid var(--color-purple);
}

/* ---------- 10. Animations & reduced motion ---------- */
@keyframes blink {
  0%, 49% { opacity: 1; }
  50%, 100% { opacity: 0; }
}

@keyframes neon-pulse {
  0%, 100% {
    text-shadow: 0 0 4px var(--color-pink), 0 0 12px var(--color-pink), 3px 3px 0 var(--color-purple);
  }
  50% {
    text-shadow: 0 0 2px var(--color-pink), 0 0 6px var(--color-pink), 3px 3px 0 var(--color-purple);
  }
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-6px); }
}

@media (prefers-reduced-motion: no-preference) {
  html {
    scroll-behavior: smooth;
  }
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation: none !important;
    transition: none !important;
  }
}
```

**`src/js/i18n.js`**

```js
/**
 * i18n.js — all site texts in Kazakh (kk), Russian (ru) and English (en).
 * Keys match the data-i18n attributes in index.html.
 * Strings for visually hidden suffixes (contact.newTab) start with a space on purpose.
 */
const I18N = {
  kk: {
    'meta.title': 'Аружан Нурхасимова — жеке сайт',
    'meta.description': 'Аружан Нурхасимованың жеке сайты. ҚБТУ 3-курс студенті, мамандығы — «Есептеуіш техника және бағдарламалық қамтамасыз ету».',
    'skip': 'Негізгі мазмұнға өту',
    'brand.name': 'Аружан Нурхасимова',
    'lang.label': 'Тілді таңдау',
    'nav.label': 'Негізгі навигация',
    'menu': 'Мәзір',

    'nav.intro': 'Мен туралы',
    'nav.education': 'Білім',
    'nav.subjects': 'Пәндер',
    'nav.activities': 'Белсенділік',
    'nav.projects': 'Жобалар',
    'nav.plans': 'Жоспарлар',
    'nav.contact': 'Байланыс',
    'nav.privacy': 'Құпиялылық',

    'intro.avatarAlt': 'Сары көйлек киген Аружанның пиксельдік аватары',
    'intro.name': 'Аружан Нурхасимова',
    'intro.role': 'ҚБТУ 3-курс студенті, SITE',
    'intro.major': 'Мамандығы: Есептеуіш техника және бағдарламалық қамтамасыз ету',
    'intro.hello': 'Сәлем! Мен — Аружан, ал бұл — интернеттегі менің шағын бұрышым. Қош келдіңіз!',

    'education.title': 'Білім',
    'education.uni.title': 'ҚБТУ',
    'education.uni.schoolLabel': 'Мектеп',
    'education.uni.school': 'Ақпараттық технологиялар және инженерия мектебі (SITE)',
    'education.uni.majorLabel': 'Мамандық',
    'education.uni.major': 'Есептеуіш техника және бағдарламалық қамтамасыз ету',
    'education.uni.yearLabel': 'Курс',
    'education.uni.year': '3-курс',
    'education.school.title': 'Университетке дейін',
    'education.school.text': 'Алматыдағы мектепте оқыдым.',

    'subjects.title': 'Пәндер',
    'subjects.programming.title': 'Бағдарламалау',
    'subjects.programming.text': 'Код жазу, тестілеу және жөндеу, сондай-ақ алгоритмдер мен деректер құрылымдары арқылы есептер шығару.',
    'subjects.statistics.title': 'Статистика',
    'subjects.statistics.text': 'Белгісіздік жағдайында қорытынды жасау үшін деректерді жинау, сипаттау және талдау.',
    'subjects.databases.title': 'Дерекқорлар',
    'subjects.databases.text': 'Деректер модельдерін жобалау және SQL арқылы деректерді сақтау, іздеу және басқару.',
    'subjects.web.title': 'Веб-әзірлеу',
    'subjects.web.text': 'HTML, CSS және JavaScript арқылы веб-беттер мен веб-қосымшалар жасау.',

    'activities.title': 'Белсенділік және хобби',
    'activities.olympiads.title': 'Олимпиадалар',
    'activities.olympiads.text': 'Мектепте математика және бағдарламалау бойынша олимпиадаларға қатыстым.',
    'activities.drawing.title': 'Сурет салу',
    'activities.drawing.text': 'Хоббиімнің бірі: бос уақытымда сурет салғанды ұнатамын.',
    'activities.dancing.title': 'Би',
    'activities.dancing.text': 'Тағы бір хоббиім — би.',

    'projects.title': 'Жобалар',
    'projects.spam.title': 'Спам-хаттарды жіктеуіш',
    'projects.spam.tagTeam': 'Командалық жоба',
    'projects.spam.tagMl': 'Машиналық оқыту',
    'projects.spam.text': '«Машиналық оқытуға кіріспе» (Introduction to Machine Learning) курсы бойынша командалық жоба: машиналық оқыту арқылы электрондық хаттарды спам және спам емес деп жіктеу.',
    'projects.game.title': 'Game Tracker',
    'projects.game.tagCourse': 'Оқу жобасы',
    'projects.game.tagWeb': 'Веб-әзірлеу',
    'projects.game.text': 'Веб-әзірлеу курсы бойынша жоба.',

    'plans.title': 'Жоспарлар',
    'plans.text': 'Менің картамдағы келесі деңгейлер:',
    'plans.study': 'Оқуымды жалғастыру',
    'plans.career': 'Машиналық оқыту саласында мансап құру',

    'contact.title': 'Байланыс',
    'contact.text': 'Менің кодым мен жобаларымды GitHub-тан табуға болады.',
    'contact.button': 'Менің GitHub парағым',
    'contact.newTab': ' (жаңа қойындыда ашылады)',

    'privacy.title': 'Құпиялылық',
    'privacy.text': 'Бұл сайт жеке деректерді жинамайды, cookie файлдары мен аналитиканы пайдаланбайды. Ол тек таңдалған тілді браузеріңізде (localStorage) сақтайды.',

    'footer.copy': '© 2026 Аружан Нурхасимова'
  },

  ru: {
    'meta.title': 'Аружан Нурхасимова — личный сайт',
    'meta.description': 'Личный сайт Аружан Нурхасимовой, студентки 3 курса КБТУ (ШИТиИ), специальность «Вычислительная техника и программное обеспечение».',
    'skip': 'Перейти к содержимому',
    'brand.name': 'Аружан Нурхасимова',
    'lang.label': 'Выбор языка',
    'nav.label': 'Основная навигация',
    'menu': 'Меню',

    'nav.intro': 'Обо мне',
    'nav.education': 'Образование',
    'nav.subjects': 'Предметы',
    'nav.activities': 'Активности',
    'nav.projects': 'Проекты',
    'nav.plans': 'Планы',
    'nav.contact': 'Контакты',
    'nav.privacy': 'Конфиденциальность',

    'intro.avatarAlt': 'Пиксельный аватар Аружан в жёлтой рубашке',
    'intro.name': 'Аружан Нурхасимова',
    'intro.role': 'Студентка 3 курса КБТУ, ШИТиИ',
    'intro.major': 'Специальность: Вычислительная техника и программное обеспечение',
    'intro.hello': 'Привет! Я Аружан, и это мой маленький уголок интернета. Добро пожаловать!',

    'education.title': 'Образование',
    'education.uni.title': 'КБТУ',
    'education.uni.schoolLabel': 'Школа',
    'education.uni.school': 'Школа информационных технологий и инженерии (ШИТиИ)',
    'education.uni.majorLabel': 'Специальность',
    'education.uni.major': 'Вычислительная техника и программное обеспечение',
    'education.uni.yearLabel': 'Курс',
    'education.uni.year': '3 курс',
    'education.school.title': 'До университета',
    'education.school.text': 'Училась в школе в Алматы.',

    'subjects.title': 'Предметы',
    'subjects.programming.title': 'Программирование',
    'subjects.programming.text': 'Написание, тестирование и отладка кода, решение задач с помощью алгоритмов и структур данных.',
    'subjects.statistics.title': 'Статистика',
    'subjects.statistics.text': 'Сбор, описание и анализ данных, чтобы делать выводы в условиях неопределённости.',
    'subjects.databases.title': 'Базы данных',
    'subjects.databases.text': 'Проектирование моделей данных, хранение, выборка и управление данными с помощью SQL.',
    'subjects.web.title': 'Веб-разработка',
    'subjects.web.text': 'Создание веб-страниц и веб-приложений на HTML, CSS и JavaScript.',

    'activities.title': 'Активности и хобби',
    'activities.olympiads.title': 'Олимпиады',
    'activities.olympiads.text': 'Участвовала в школьных олимпиадах по математике и программированию.',
    'activities.drawing.title': 'Рисование',
    'activities.drawing.text': 'Одно из моих хобби: люблю рисовать в свободное время.',
    'activities.dancing.title': 'Танцы',
    'activities.dancing.text': 'Ещё одно моё хобби — танцы.',

    'projects.title': 'Проекты',
    'projects.spam.title': 'Классификатор спам-писем',
    'projects.spam.tagTeam': 'Командный проект',
    'projects.spam.tagMl': 'Машинное обучение',
    'projects.spam.text': 'Командный проект по курсу «Введение в машинное обучение» (Introduction to Machine Learning): классификация электронных писем на спам и не спам с помощью машинного обучения.',
    'projects.game.title': 'Game Tracker',
    'projects.game.tagCourse': 'Учебный проект',
    'projects.game.tagWeb': 'Веб-разработка',
    'projects.game.text': 'Проект по курсу веб-разработки.',

    'plans.title': 'Планы',
    'plans.text': 'Следующие уровни на моей карте:',
    'plans.study': 'Продолжать учиться',
    'plans.career': 'Построить карьеру в машинном обучении',

    'contact.title': 'Контакты',
    'contact.text': 'Мой код и проекты можно найти на GitHub.',
    'contact.button': 'Мой GitHub',
    'contact.newTab': ' (откроется в новой вкладке)',

    'privacy.title': 'Конфиденциальность',
    'privacy.text': 'Этот сайт не собирает персональные данные и не использует cookie и аналитику. Он только сохраняет выбранный язык в вашем браузере (localStorage).',

    'footer.copy': '© 2026 Аружан Нурхасимова'
  },

  en: {
    'meta.title': 'Aruzhan Nurkhassimova — Personal Website',
    'meta.description': 'Personal website of Aruzhan Nurkhassimova, a 3rd year Computer Systems and Software student at KBTU (SITE).',
    'skip': 'Skip to content',
    'brand.name': 'Aruzhan Nurkhassimova',
    'lang.label': 'Choose language',
    'nav.label': 'Main navigation',
    'menu': 'Menu',

    'nav.intro': 'About',
    'nav.education': 'Education',
    'nav.subjects': 'Subjects',
    'nav.activities': 'Activities',
    'nav.projects': 'Projects',
    'nav.plans': 'Plans',
    'nav.contact': 'Contact',
    'nav.privacy': 'Privacy',

    'intro.avatarAlt': 'Pixel art avatar of Aruzhan in a yellow shirt',
    'intro.name': 'Aruzhan Nurkhassimova',
    'intro.role': '3rd year student at KBTU, SITE',
    'intro.major': 'Major: Computer Systems and Software',
    'intro.hello': "Hi! I'm Aruzhan, and this is my small corner of the internet. Welcome!",

    'education.title': 'Education',
    'education.uni.title': 'KBTU',
    'education.uni.schoolLabel': 'School',
    'education.uni.school': 'School of Information Technology and Engineering (SITE)',
    'education.uni.majorLabel': 'Major',
    'education.uni.major': 'Computer Systems and Software',
    'education.uni.yearLabel': 'Year',
    'education.uni.year': '3rd year',
    'education.school.title': 'Before university',
    'education.school.text': 'Studied at a school in Almaty.',

    'subjects.title': 'Subjects',
    'subjects.programming.title': 'Programming',
    'subjects.programming.text': 'Writing, testing and debugging code, and solving problems with algorithms and data structures.',
    'subjects.statistics.title': 'Statistics',
    'subjects.statistics.text': 'Collecting, describing and analyzing data to draw conclusions under uncertainty.',
    'subjects.databases.title': 'Databases',
    'subjects.databases.text': 'Designing data models and storing, querying and managing data with SQL.',
    'subjects.web.title': 'Web Development',
    'subjects.web.text': 'Building web pages and web applications with HTML, CSS and JavaScript.',

    'activities.title': 'Activities & hobbies',
    'activities.olympiads.title': 'Olympiads',
    'activities.olympiads.text': 'Took part in school olympiads in mathematics and programming.',
    'activities.drawing.title': 'Drawing',
    'activities.drawing.text': 'One of my hobbies: I like to draw in my free time.',
    'activities.dancing.title': 'Dancing',
    'activities.dancing.text': 'My other hobby is dancing.',

    'projects.title': 'Projects',
    'projects.spam.title': 'Spam email classifier',
    'projects.spam.tagTeam': 'Team project',
    'projects.spam.tagMl': 'Machine learning',
    'projects.spam.text': 'A team project for the Introduction to Machine Learning course: classifying emails as spam or not spam with machine learning.',
    'projects.game.title': 'Game Tracker',
    'projects.game.tagCourse': 'Course project',
    'projects.game.tagWeb': 'Web development',
    'projects.game.text': 'A project for the Web Development course.',

    'plans.title': 'Plans',
    'plans.text': 'Next levels on my map:',
    'plans.study': 'Continue studying',
    'plans.career': 'Build a career in machine learning',

    'contact.title': 'Contact',
    'contact.text': 'You can find my code and projects on GitHub.',
    'contact.button': 'My GitHub',
    'contact.newTab': ' (opens in a new tab)',

    'privacy.title': 'Privacy',
    'privacy.text': 'This site collects no personal data and uses no cookies or analytics. It only saves your chosen language in your browser (localStorage).',

    'footer.copy': '© 2026 Aruzhan Nurkhassimova'
  }
};
```

**`src/js/main.js`**

```js
/**
 * main.js — language switcher, mobile menu and saving the language in localStorage.
 * Requires js/i18n.js (global I18N object). Both scripts are loaded with "defer",
 * so they run in order after the HTML is parsed.
 */
(function () {
  'use strict';

  var STORAGE_KEY = 'lang';
  var DEFAULT_LANG = 'en';
  var SUPPORTED_LANGS = ['kk', 'ru', 'en'];
  // Must match the mobile breakpoint in style.css
  var MOBILE_QUERY = window.matchMedia('(max-width: 767.98px)');

  var root = document.documentElement;
  var langButtons = document.querySelectorAll('.lang-btn[data-lang]');
  var menuButton = document.querySelector('[data-testid="menu"]');
  var nav = document.getElementById('site-nav');

  /* ---------- Language ---------- */

  /** Returns the saved language, or null if none is saved or storage is blocked. */
  function readSavedLang() {
    try {
      var saved = window.localStorage.getItem(STORAGE_KEY);
      return SUPPORTED_LANGS.indexOf(saved) !== -1 ? saved : null;
    } catch (error) {
      return null;
    }
  }

  /** Saves the language; the site still works if storage is blocked. */
  function saveLang(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (error) {
      // Ignore: language just will not be remembered.
    }
  }

  /**
   * Replaces all texts marked with data-i18n.
   * If an element has data-i18n-attr (e.g. "alt", "content", "aria-label"),
   * that attribute is translated instead of the text content.
   * <title> is translated through its text content.
   */
  function applyLanguage(lang) {
    var dictionary = typeof I18N !== 'undefined' ? I18N[lang] : null;
    if (!dictionary) {
      return; // Keep the English fallback from index.html
    }

    root.setAttribute('lang', lang);

    document.querySelectorAll('[data-i18n]').forEach(function (element) {
      var text = dictionary[element.getAttribute('data-i18n')];
      if (typeof text !== 'string') {
        return;
      }
      var attribute = element.getAttribute('data-i18n-attr');
      if (attribute) {
        element.setAttribute(attribute, text);
      } else {
        element.textContent = text;
      }
    });

    langButtons.forEach(function (button) {
      button.setAttribute('aria-pressed', String(button.getAttribute('data-lang') === lang));
    });
  }

  langButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      var lang = button.getAttribute('data-lang');
      applyLanguage(lang);
      saveLang(lang);
    });
  });

  /* ---------- Mobile menu ---------- */

  function isMenuOpen() {
    return menuButton.getAttribute('aria-expanded') === 'true';
  }

  function setMenuOpen(open) {
    nav.classList.toggle('is-open', open);
    menuButton.setAttribute('aria-expanded', String(open));
  }

  menuButton.addEventListener('click', function () {
    setMenuOpen(!isMenuOpen());
  });

  // Close the menu after a navigation link is chosen on mobile
  nav.addEventListener('click', function (event) {
    if (event.target.closest('a') && MOBILE_QUERY.matches) {
      setMenuOpen(false);
    }
  });

  // Close with Escape and return focus to the menu button
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && isMenuOpen()) {
      setMenuOpen(false);
      menuButton.focus();
    }
  });

  // Close when clicking outside the header
  document.addEventListener('click', function (event) {
    if (isMenuOpen() && !event.target.closest('.site-header')) {
      setMenuOpen(false);
    }
  });

  // Reset the menu state when the screen becomes desktop-sized
  function handleViewportChange(event) {
    if (!event.matches) {
      setMenuOpen(false);
    }
  }

  if (MOBILE_QUERY.addEventListener) {
    MOBILE_QUERY.addEventListener('change', handleViewportChange);
  } else {
    MOBILE_QUERY.addListener(handleViewportChange); // Older Safari
  }

  /* ---------- Start ---------- */
  applyLanguage(readSavedLang() || DEFAULT_LANG);
})();
```

## Things to check by hand

**Kazakh text (most important).** Ask a fluent speaker to read the whole `kk` block. Pay most attention to:
- **Official names:** the major «Есептеуіш техника және бағдарламалық қамтамасыз ету» and the school «Ақпараттық технологиялар және инженерия мектебі». Compare them with how KBTU writes them on its Kazakh pages. I wasn't sure of the official Kazakh abbreviation for SITE, so I kept "SITE".
- **Wording:**
  - "көйлек" for "shirt" in the avatar alt text
  - "жіктеуіш" for "classifier"
  - "Мен — Аружан, ал бұл — интернеттегі менің шағын бұрышым"
  - "табуға болады"
- **Kazakh letters:** check that ә, ғ, қ, ң, ө, ұ, ү, і display correctly in both fonts on a real phone.

**Your name in Cyrillic.** In the ru/kk versions I used "Аружан Нурхасимова" for the h1, title and footer. Make sure that's the spelling you want, or change those strings back to the Latin spelling.

**Russian text.** Check the abbreviation "ШИТиИ" and the word "Активности" in the menu. If you prefer "Увлечения" or "Деятельность", change it.

**Fonts with Cyrillic.** VT323 has no Cyrillic letters, so in the ru/kk versions the body text uses the monospace fallback. That follows your fallback rule, but look at it to make sure you like it. Press Start 2P does include Cyrillic, but check that the Kazakh-only letters display in it and don't fall back to monospace.

**Content I kept neutral on purpose:**
- The Game Tracker card only says it's a Web Development course project. Add a one-line description if you have one.
- The drawing and dancing sentences are intentionally plain.
- The avatar alt text mentions the yellow shirt. Make sure that matches the picture.

**Technical checks:**
- In DevTools at 375 px width, test all three languages for horizontal scrolling. The Russian headings ("Конфиденциальность") are the longest.
- Check that after a reload the saved language comes back and the right button shows `aria-pressed="true"`.
- On mobile, check that the menu opens and closes, closes after you tap a link, and closes with Esc.
- Check that anchor links don't end up hidden under the sticky header on desktop or mobile. The offset is set with `--header-height`; adjust it if a heading gets covered.
- Turn on reduced motion in your OS settings and make sure the cursor, glow and avatar animations stop.
- Run Lighthouse or axe to check contrast and accessibility.

**Hosting.** Upload the contents of `src/` into `htdocs/` so that `index.html` is at the root. Make sure `assets/avatar.png` is the exact name (Linux servers care about upper/lower case). In InfinityFree, install the free SSL certificate and force HTTPS. Then open the site and confirm that no `http://` requests appear in the DevTools Network tab.

**About the h1.** The intro section uses the page's single `h1` (your name) instead of an `h2`; every other section has its own `h2`. If your automated checks need an `h2` in every section, let me know and I'll adjust it.

## Output used

All four files were used as the first version in `src/` (index.html, css/style.css, js/i18n.js, js/main.js). The exact prompt and the first output are also saved in `docs/evidence/initial_prompt.md` and `docs/evidence/first_output.md`.

## Problems found

- Kazakh name of the major was wrong: "Есептеуіш техника" instead of "Есептеу техникасы".
- Avatar alt text said "көйлек" / "рубашка" / "shirt", but the avatar wears a sweatshirt.
- Game Tracker card had no real description (only "a project for the Web Development course").
- VT323 font has no Cyrillic letters, so Kazakh and Russian body text uses the monospace fallback (left for the review stage).

## Changes made

- `src/js/i18n.js`: "Есептеуіш техника және ..." → "Есептеу техникасы және ..." in 3 places (meta.description, intro.major, education.uni.major).
- `src/js/i18n.js`, `src/index.html`: avatar alt → "Сары толстовка киген ...", "в жёлтой толстовке", "in a yellow sweatshirt".
- `src/js/i18n.js`, `src/index.html`: Game Tracker description in kk / ru / en: a website where you can sign up and keep a collection of games imported from Steam or add your own games that are not on Steam.

## Verification sources

- My own knowledge of the official Kazakh name of my major and of my own Game Tracker project.
- Claude ran the page in a headless Chromium at 375 px and 1280 px: all three language buttons change the text and `<html lang>`, no horizontal scrolling.
- I opened the site in my own Chrome: the three languages, the avatar and the mobile menu worked (see tests T-01 … T-10).
- Checked that every `data-i18n` key in index.html exists in kk, ru and en dictionaries.
