# Elijah Lekomo portfolio

Static HTML, CSS and JavaScript. Live site: https://elijahlekomo.vercel.app/

Run `python -m http.server 8765 --bind 127.0.0.1` and open http://127.0.0.1:8765. There is no package manifest or production build command: these files are the production assets. No deployment was performed.

## December 2026 update

Updated hero, services, selected work, process, biography, grouped skills and enquiry form using existing fonts, palette, portrait, theme and ScrollReveal animation. Removed unsupported counters and older homepage projects. Employment and certification details remain. Google verification file and canonical URL are unchanged. Metadata and Person structured data match visible content; sitemap lists only the real homepage URL, and robots allows rendering assets.

## Contact configuration

Original EmailJS service `service_bp17b9a`, template `template_cfhahf2` and public browser key remain in `assets/js/main.js`. No server credentials were added. Existing template fields `user_name`, `user_email`, and `user_project` remain; service and timeline are included in `user_project` so no new template fields are required.

Validation, loading, duplicate-send prevention, a basic honeypot and accessible feedback are included. Failures retain entered details. Only a provider response with status 200 clears the form and records success. Email fallback remains available, including without JavaScript. No existing anti-spam implementation was found; provider-side settings could not be inspected.

Before release, verify the connected EmailJS service, allowed origin, recipient (intended public address: lekomoe@gmail.com), and sender/reply-to mappings in the dashboard. Actual inbox delivery is NOT verified: dashboard/inbox access was unavailable and no real test enquiry was sent. Arrange an explicitly identified end-to-end test and confirm receipt. Mocked tests do not prove delivery.

The biography's `gmial.com` typo was corrected to match the original contact section and brief. WhatsApp remains +27678486435.

## Analytics

The repository contained `GA_MEASUREMENT_ID`, not a live ID. Replace that placeholder in `assets/js/analytics.js` with the real GA4 ID. Only one gtag installation loads, and only when a valid ID is configured. No consent controls were present.

Events: `project_enquiry_click`, `whatsapp_click`, `email_click`, `contact_form_success`. Only fixed event names are sent, without form values or contact details. Search Console verification is separate: `google3b2b5395806d66c2.html` remains unchanged.

## Facts and assets to confirm

- Confirm UNISA study/completion status. The site only states BSc Computing studies began January 2022, as recorded in the repository.
- CV opens, but lists expected completion in December 2024 and older projects/skills. Its secondary download is labelled as an earlier version. Supply an updated CV; the PDF was not altered.
- Supply authentic screenshots for ChangeCue, OneDoc, n8n examples and poultry operations tracking. Existing poultry website images do not document the tracking app. Featured work uses text cards.
- OneDoc and workflow examples rely on the supplied brief; no implementation materials or public demo URLs exist in this repository. OneDoc is labelled in development, workflows as demos. No signing, client deployment or production-readiness claims were added.
- Verified ChangeCue URLs: https://changecue.com and https://changecue.com/Changes/Sample.
- Verified public poultry app: https://github.com/Elijahlekomo/Poultry-Management-App. Its README supports the listed records/authentication features. This is distinct from the old static poultry site.
- GitHub profile verified. LinkedIn and freeCodeCamp URLs are preserved, but automated access was blocked; check manually. Email/WhatsApp destinations match the brief/repository; no messages were sent.

## Validation

No pre-existing test runner or build command exists. Syntax checks: `node --check assets/js/main.js` and `node --check assets/js/analytics.js`. HTML parsed/formatted with Prettier. `git diff --check` passed.

Browser regression check: `tests/browser.cjs` requires Playwright outside production dependencies. Start the local server first. Set `PLAYWRIGHT_MODULE` to an installed module path if necessary and `BROWSER_PATH` to your browser executable, then run `node tests/browser.cjs`. Otherwise it uses the installed Playwright package and default Chromium. Screenshots go to the OS temporary directory.

Checks cover 320, 390, 768, 1024 and 1440 pixel widths, overflow, one H1, anchors, local assets/CV, themes, keyboard menu controls, service selection, required fields, loading, mocked success/failure/missing provider, analytics payloads and JavaScript errors. EmailJS API requests are blocked during tests. Real delivery remains a release check.
