# Deployment and launch

## Hosting platforms (all must use HTTPS)

| Platform | Use | HTTPS |
| --- | --- | --- |
| InfinityFree (free plan) | Static hosting, `htdocs/`, free subdomain `24b031072.kesug.com` | Yes, system-wide certificate of the hosting |
| GitHub | Public source repository | Yes |
| Google Fonts | "Press Start 2P" and "VT323" fonts | Yes |
| Claude (claude.ai) | AI coding tool (no hosting of the site) | Yes |

## Public URL

https://24b031072.kesug.com/

## Release tag

`v1.0`. The full 40-character commit SHA (`git rev-parse v1.0`) is given in the submission form.

## Launch date

6 December 2026 (first upload; review fixes uploaded the same evening).

## Steps

1. Created an InfinityFree hosting account and the free subdomain `24b031072.kesug.com`.
2. Tried to request an SSL certificate: the panel said free subdomains no longer support custom certificates and are protected by a system-wide certificate. No action needed.
3. Uploaded the contents of `src/` to `htdocs/` with the Online File Manager. Uploading folders failed ("Directory creation is only allowed in htdocs folders") because I was outside `htdocs/`; I opened `htdocs/` and created `css/`, `js/` and `assets/` there.
4. Added `.htaccess` with the HTTPS redirect, later with three security headers (review R-05).
5. Tested the public URL (see below), fixed defect D-01 (avatar) and re-uploaded `index.html`.

## Screenshots

- `docs/evidence/deploy_https.png`: Chrome "Connection is secure" for `24b031072.kesug.com`.
- `docs/evidence/t01_kk.png`, `t02_ru.png`, `t03_en.png`: desktop in three languages.
- `docs/evidence/t09_375.png`, `t10_menu.png`, `t16_phone_en.png`, `t16_phone_ru.png`: mobile.
- `docs/evidence/t12_network.png`, `t24_headers.png`: network requests and response headers.
- `docs/evidence/defect_avatar_before.png`, `defect_avatar_after.png`: defect D-01.

## Checks on hosted site

All checks were done on the public HTTPS URL; details in `docs/tests.csv`:

- three languages and `<html lang>` (T-01 … T-04, T-20), content (T-05 … T-08);
- mobile layout and menu at 375 px (T-09, T-10), navigation (T-11, T-23);
- no failed requests and no `http://` assets (T-12, T-14), HTTPS and redirect (T-13), security headers (T-24);
- Lighthouse (T-15 FAIL because of the hosting redirect, T-22 PASS), second browser and real phone (T-16), no JavaScript (T-17), avatar defect (T-18, T-19), user test (T-21).

## Hosting limitations

- Free subdomains use the hosting's system-wide SSL certificate; a custom certificate cannot be installed.
- InfinityFree's anti-bot system redirects clients without its cookie to a check page (`sv101.ifastnet.com/cookies.html`). This affected Lighthouse (D-03) and probably the separate image request (D-01). Automated checks of the site may meet the same redirect.
- Response headers are cached for 30 days (`cache-control: max-age=2592000`), so after an upload a hard reload (Ctrl+Shift+R) is needed.
- No server-side code is used, so no PHP or database limits apply.
