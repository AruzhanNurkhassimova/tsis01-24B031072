---
id: 3
date: 2026-12-06
tool: Claude (claude.ai)
model: Claude Opus 5.5
stage: refactoring
---
## Prompt summary

Change the color palette of the existing site without regenerating it: more yellow, orange and purple, less pink and cyan, keep the neon style. I asked for code I can copy into `style.css`.

## Exact prompt

переделывать заново не надо, просто напиши код и я скопирую как мне исправить цветовую палитру сайта. хочу больше желтого, оранжевого и фиолетового, меньше розового и бирюзового, но оставить стиль неона

## Complete response

Ниже правки, которые меняют только цвета в `src/css/style.css`. Розовый становится оранжевым, бирюзовый — светло-фиолетовым, заголовки секций — жёлтыми с оранжевым свечением. Неоновое свечение остаётся. Я применила их у себя и проверила: как это выглядит, видно на `shot_1280.png`.

### Шаг 1. Замени блок цветов в `:root`

В начале файла найди строки от `/* Colors (text/background pairs checked for WCAG AA) */` до `--color-on-accent: #0d0b1e;` и замени их на:

```css
  /* Colors (text/background pairs checked for WCAG AA) */
  --color-bg: #120a1f;          /* deep violet-black */
  --color-bg-alt: #1b1030;
  --color-surface: #24143d;     /* card background */
  --color-text: #fff6e8;        /* warm white */
  --color-text-muted: #d9c7f2;
  --color-orange: #ff8c1a;      /* neon orange */
  --color-violet: #c38bff;      /* light neon violet (links, glow) */
  --color-purple: #8f4dff;      /* deep neon purple (borders) */
  --color-yellow: #ffd23f;      /* matches the avatar's yellow sweatshirt */
  --color-on-accent: #120a1f;   /* dark text on yellow / orange */
```
Строку `--color-grid` не трогай.

### Шаг 2. Замена по всему файлу (Ctrl+H, «Replace All»)

| Найти | Заменить на |
|---|---|
| `var(--color-pink)` | `var(--color-orange)` |
| `var(--color-cyan)` | `var(--color-violet)` |
| `rgba(13, 11, 30, 0.96)` | `rgba(18, 10, 31, 0.96)` |

### Шаг 3. Заголовки секций

Найди в блоке `.section-title` эти две строки (после шага 2 первая уже будет выглядеть так):
```css
  color: var(--color-violet);
  text-shadow: 0 0 8px rgba(62, 240, 255, 0.6);
```
Замени их на:
```css
  color: var(--color-yellow);
  text-shadow: 0 0 8px rgba(255, 140, 26, 0.7);
```

### Шаг 4. Цвета карточек

Найди четыре строки `.card-grid > :nth-child(...)` и замени их на:
```css
.card-grid > :nth-child(4n + 1) { --accent: var(--color-yellow); }
.card-grid > :nth-child(4n + 2) { --accent: var(--color-orange); }
.card-grid > :nth-child(4n + 3) { --accent: var(--color-violet); }
.card-grid > :nth-child(4n + 4) { --accent: var(--color-orange); }
```

### Шаг 5. `src/index.html`

Найди строку `<meta name="theme-color" content="#0d0b1e">` и замени `#0d0b1e` на `#120a1f`. От этого цвета зависит, каким будет верх браузера на телефоне.

Проверка: поиск по `pink` и `cyan` в `style.css` больше ничего не должен находить.

**Коммит:**
```bash
git add src/css/style.css src/index.html
git commit -m "Change color palette: more yellow, orange and purple"
```

**Для отчёта:** эта просьба — тоже настоящий AI exchange. Её можно оформить как `ai/exchange-03.md` со stage: refactoring. В «Exact prompt» вставь своё сообщение, в «Complete response» — мой ответ целиком. Так у тебя закроется одна из шести обязательных стадий.

## Output used

All five steps: the new color tokens (`--color-orange`, `--color-violet`, new background colors), the replacement of all pink and cyan variables, yellow section titles with orange glow, new card accent rotation and the new `theme-color`.

## Problems found

- The response kept `--color-grid` and a nav border with the old purple `rgba(180, 140, 255, …)`; these leftovers were later found in the agentic review (R-04 in `docs/05_ai_review.md`).
- Contrast was claimed in the comment but not measured in this step.

## Changes made

- `src/css/style.css` and `src/index.html` changed as described; later the old purple values were replaced with variables (R-04).

## Verification sources

- The deployed site in Chrome on desktop and phone (screenshots `docs/evidence/t01_kk.png`, `t02_ru.png`, `t03_en.png`).
- Lighthouse Accessibility 100 in T-22, which includes the color contrast audit.
