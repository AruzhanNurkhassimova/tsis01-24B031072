# Reflection (400-600 words)

## From first prompt to launch

I did not start with code. First I wrote the requirements, the content and privacy review and the design, and only then I gave the AI one long prompt built from them: file structure, my real facts, rules for three languages, the required `data-testid` and `data-section` markers and the pixel and neon style. Because of this context, the first output was already usable: the page structure, the language switcher and the mobile menu worked from the beginning.

The first version still needed my corrections. The Kazakh name of my major was wrong ("Есептеуіш техника" instead of "Есептеу техникасы"), the avatar alt text described a shirt instead of a sweatshirt, and the Game Tracker card had no real description because I had not given one in the prompt. Later I changed the color palette to more yellow, orange and purple. These changes showed me that AI output must be read line by line, especially translations.

The biggest surprises came after deployment. The avatar was not displayed on the hosted site, although the file opened by its direct URL. We decided that the InfinityFree security check most likely blocked the separate image request and embedded the image as a data URI. Lighthouse first gave low scores, but the report showed that it had audited the hosting's cookie check page instead of my site. After a second run without clearing storage, Accessibility and SEO were 100.

## What I verified

I executed 25 tests on the public HTTPS URL: three languages and the `html lang` attribute, all sections, the 375 px layout and mobile menu, navigation, network requests, HTTPS, security headers, a second browser and a real phone, the site without JavaScript and Lighthouse. Every acceptance criterion is covered by at least one test. My mother tested the site on her phone without help. I also asked the AI to review the code against my requirements. I accepted four suggestions, corrected two and rejected four. For example, I rejected the favicon problem because my Network screenshot showed that the file loads with status 200, and I added only simple security headers instead of a strict Content Security Policy that could break the hosting check.

## Remaining limitations

The free subdomain depends on the hosting's shared SSL certificate and on its anti-bot cookie check, which can confuse automated tools. The VT323 font has no Cyrillic letters, so Kazakh and Russian paragraphs use a fallback font. A visitor who chose Kazakh or Russian sees English for a moment after reloading. The site has no Content Security Policy. All work was done in one day, so I did not have checkpoint meetings with the teacher.

## Next improvement

My next step would be to find a pixel font with full Kazakh and Russian support and host the fonts myself, so that all three languages look the same and the page does not depend on Google Fonts. I would also add a project page for Game Tracker with screenshots, and ask a native Kazakh speaker to review all Kazakh texts once more.
