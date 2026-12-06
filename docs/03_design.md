# Design

## Sitemap and wireframes

- Sitemap: `docs/diagrams/sitemap.mmd`
- Desktop and mobile wireframes: `docs/diagrams/wireframes.md`

The site is one page (`index.html`) with eight sections. The language is a state of the page, not a separate page.

## UML diagrams

| Diagram | File | Shows |
| --- | --- | --- |
| Sequence diagram | `docs/diagrams/sequence_language_switch.mmd` | Loading the saved language and switching language (FR-01, FR-10) |
| Component diagram | `docs/diagrams/component_diagram.mmd` | Files of the static site and their dependencies |

Both are editable Mermaid sources; GitHub shows them as pictures.

## Architecture and page structure

A static website: HTML, CSS and plain JavaScript, no framework, no backend, no build step. Files in `src/` are uploaded unchanged to `htdocs/` on InfinityFree.

```
src/
  index.html        page structure, sections with data-section and data-i18n
  css/style.css     pixel + neon theme, responsive layout
  js/i18n.js        all texts in kk, ru and en
  js/main.js        language switcher, mobile menu
  assets/avatar.png pixel avatar
```

Sections (`data-section`): intro, education, subjects, activities, projects, plans, contact, privacy.

## Navigation

- Sticky header with anchor links to every section (FR-09).
- On screens narrower than 768 px the links are hidden in a menu opened by the button `data-testid="menu"`.
- Language buttons `lang-kk`, `lang-ru`, `lang-en` are always visible in the header, on desktop and mobile.
- All links to other sites use HTTPS and open in a new tab with `rel="noopener"`.

## Language switching

1. Every text element has an attribute, for example `<h2 data-i18n="education.title">`.
2. `js/i18n.js` contains one object with three dictionaries: `kk`, `ru`, `en`.
3. On click, `main.js` replaces the text of every `[data-i18n]` element, the alt text of the avatar, the `<title>` and the meta description.
4. It sets `<html lang>` to `kk`, `ru` or `en` and highlights the active button (`aria-pressed="true"`).
5. The choice is saved in `localStorage`.

Default language: English. In the HTML file the English text is written directly, so the page is readable even if JavaScript fails.

## Storage

- No database and no server storage.
- Only `localStorage` key `lang` in the visitor's browser. No personal data, no cookies, no analytics.
- Source files are stored in the GitHub repository (backup) and in InfinityFree `htdocs/`.

## Design decisions and trade-offs

### DD-01: One page with a JavaScript dictionary instead of three separate HTML files per language

- Chosen: one `index.html` + `i18n.js` with all translations.
- Pros: the structure is the same in all languages; one place to edit texts (NFR-07); switching is instant and keeps the scroll position.
- Cons: texts in other languages depend on JavaScript; search engines mostly see English.
- Mitigation: English text is written in the HTML as a fallback.

### DD-02: Plain HTML/CSS/JS instead of a framework (React, Tailwind build)

- Chosen: no framework and no build step.
- Pros: InfinityFree serves static files directly; nothing to build or install; small and fast page (NFR-06); I can explain every line.
- Cons: more manual CSS; no reusable components.
- Mitigation: CSS variables for neon colors and spacing.

### DD-03: Fonts from Google Fonts over HTTPS instead of self-hosted font files

- Chosen: Google Fonts link.
- Pros: quick to set up; fonts are free under SIL OFL 1.1.
- Cons: depends on an external server; the visitor's browser contacts Google.
- Mitigation: fallback `monospace` font in CSS, so the page still works if the fonts do not load.

### DD-04: Pixel font only for headings, readable font for body text

- Chosen: "Press Start 2P" for headings and buttons, "VT323" or a system font for paragraphs.
- Pros: keeps the pixel style, but long Kazakh and Russian texts stay readable (NFR-03).
- Cons: the style is less "pure pixel".
- Check: both fonts must support Cyrillic and Kazakh letters (ә, ғ, қ, ң, ө, ұ, ү, һ, і); otherwise use the fallback font for that language.

## Reused components

Only the fonts and the avatar maker parts listed in `LICENSES.md`. No CSS framework, no JavaScript libraries.
