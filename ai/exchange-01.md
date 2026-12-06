---
id: 1
date: 2026-12-06
tool: Claude (claude.ai)
model: Claude Opus 5.5
stage: planning
---
## Prompt summary

I uploaded the TSIS #01 Submission Guide and the Lesson 14 slides and asked the AI to explain how to do the assignment and to work through it step by step together in the chat.

## Exact prompt

[Attached: TSIS_01_Submission_Guide_1.pdf, Lesson_14_-_Software_Engineering_-_TSIS_01.pdf]

помоги и объясни как мне лучше сделать это задание, напиши в чате, вместе постепенно сделаем

## Complete response

До дедлайна осталось около 22 часов: сдать нужно **сегодня, 6 декабря, до 23:59**. Задание большое, поэтому делаем по порядку и без перфекционизма.

## Что от тебя хотят

Нужен личный сайт на трёх языках (kk/ru/en). Его генерируют в вайб-кодинг платформе (например, Bolt.new) и выкладывают на InfinityFree по HTTPS. Сайт — примерно половина оценки, вторая половина — инженерные доказательства: требования, дизайн, тесты, AI-переписка, ревью, отчёт и презентация. В слайдах прямо сказано: сайт без доказательств считается незаконченной работой.

## План на день

| # | Что делаем | Задачи | ~Время |
|---|---|---|---|
| 0 | **Сначала аккаунты.** InfinityFree + субдомен (новому домену и SSL-сертификату нужно время, чтобы заработать), GitHub-репо `tsis01-<StudentID>` из шаблона курса, сразу public | — | 30 мин |
| 1 | Требования: аудитория, цели, риски, `requirements.csv` (8 FR, 6 NFR, 6 US + AC, 2 итерации) | T1 | 1.5 ч |
| 2 | Контент и приватность: что публикуем и что нет, риски | T2 | 45 мин |
| 3 | Дизайн: sitemap, Mermaid-диаграммы, wireframes, 2 design decisions | T3 | 1 ч |
| 4 | Генерация в Bolt: сохраняем **точный первый промпт** и скриншот первого результата | T4 | 2–3 ч |
| 5 | Чистим код, проверяем переводы, добавляем `data-testid` / `data-section` | T4–T5 | 1.5 ч |
| 6 | Деплой на InfinityFree, проверка HTTPS, мобильной версии и трёх языков | T8 | 1 ч |
| 7 | 12+ тестов, `tests.csv`, тест с другим человеком (друг, сосед) | T6 | 1.5 ч |
| 8 | AI-ревью (3 принятых / 1 исправленный / 1 отклонённый), 6 файлов exchange | T7 | 1 ч |
| 9 | Рефлексия, checkpoints, `submission/` (PDF, pptx, txt), тег `v1.0`, форма | T8 | 2 ч |

**Коммить после каждого этапа** с понятным сообщением. Один коммит со всем сразу запрещён правилами.

## Что я советую по архитектуре

Сделать простой **статический сайт** на HTML + CSS + JS, без логина (`has_auth: false`):
- одна страница с секциями `data-section="intro"`, `education`, `subjects`, `activities`, `projects`, `plans`, `contact`, `privacy`;
- переводы лежат в JS-объекте или JSON, у элементов стоит атрибут `data-i18n="key"`;
- при смене языка скрипт подставляет тексты и меняет `<html lang>`, выбранный язык запоминается в `localStorage`.

Это проще всего задеплоить, протестировать и объяснить на защите. Логин даёт бонус только с настоящим контролем доступа и моделью угроз, а это уже много лишней работы.

## Правила, на которых легко потерять баллы

- **Всё должно быть настоящим.** Тесты, AI-переписка и checkpoints только реальные. Если на каком-то checkpoint тебя не было, в `08_checkpoints.md` так и пиши.
- **Наш чат можно использовать как AI exchanges** (tool: Claude, model: Claude Opus 5.5). Копируй промпт и ответ полностью, слово в слово. Переписку с Bolt тоже сохраняй.
- **В репозитории ничего личного:** ни телефона, ни адреса, ни оценок, ни паролей, в том числе в истории коммитов.
- **Сайт должен быть твоим.** Если он похож на чужой, проваливаются оба автора.

## Шаг 1. Ответь мне на несколько вопросов

1. **Что уже сделано?** Есть ли репозиторий, аккаунт InfinityFree, что-то в Bolt?
2. Есть ли у тебя ссылка на **шаблон репозитория** курса (она в Teams)?
3. Какая платформа для вайб-кодинга: Bolt.new или другая?
4. Данные для сайта: специальность в KBTU, курс, школа, 4–6 пройденных предметов, хобби и достижения, 1–3 проекта (например Spamurai по ML), планы на будущее, какой контакт не жалко публиковать (email или GitHub).

Пока отвечаешь, зарегистрируйся на InfinityFree и создай субдомен: это самое долгое ожидание во всём задании. Получу ответы, и сразу пишем `01_requirements.md` и `requirements.csv`.

## Output used

- The order of work (requirements → privacy → design → AI generation → deploy → tests → AI review → report) and the time plan for the day.
- The architecture idea: one static page, translations in a JS object with `data-i18n`, `localStorage` for the language. It became DD-01 and DD-02 in `docs/03_design.md`.
- The integrity rules (only real tests, exchanges and checkpoints; no private data in the public repository).

## Problems found

- The plan assumed Bolt.new; I asked if the work can be done without Bolt and chose Claude as the vibe-coding tool instead.
- The response mentions the group project name; I decided not to name the team or link the team repository on the site.

## Changes made

- Used Claude (claude.ai) as the AI coding tool instead of Bolt.new (`submission.json`, `vibe_platform`).
- Followed the plan, but deployment came before testing because the InfinityFree subdomain was ready quickly.

## Verification sources

- TSIS #01 Submission Guide (required files, formats, markers, rules) and Lesson 14 slides (tasks T1–T8, checkpoints, definition of done).
- Slide 47: "Use any vibe coding platform, including Bolt.New".
