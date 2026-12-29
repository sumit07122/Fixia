# FIXIA — Official Agency & Portfolio Website

Welcome to the official repository for **FIXIA** (`www.fixia.in`).

FIXIA is an independent technology studio that designs and builds websites, business software, SaaS platforms, AI tools and automation.

---

## 1. Overview

The FIXIA studio website: static pages, plain CSS and JavaScript, and three
serverless functions on Vercel. No framework and no runtime libraries in the
browser. The design direction is in [docs/design/direction.md](docs/design/direction.md).

## 2. Structure

```text
src/data.js        Services, projects, questions and contact details
src/pages/         Page content
src/layout.js      Shared head, navigation and footer
src/build.js       Writes the HTML pages and sitemap.xml
css/site.css       Design system
js/form.js         The 3D block signature (WebGL2, no library)
js/site.js         Navigation, reveals, service showcase
js/*.js            Contact form, estimator, ideas, results, solution outline
api/               inquiry, generate-ideas, generate-solution
ideas-data.js      112 software ideas in 14 industries
```

The HTML files in the root and `work/` are generated. Edit `src/`, then run:

```bash
node src/build.js
```

## 3. Run and check

```bash
npm install
node serve.js     # http://localhost:3000
npm test          # pages up to date, inline scripts, internal links
```

The contact form stores enquiries in PostgreSQL. Set `DATABASE_URL` in Vercel.
Without it the form tells people it could not save and offers WhatsApp.
Optional: `GEMINI_API_KEY` for AI-written ideas.

### Telegram assistant

One bot tells the owner about new enquiries, answers `/new`, `/today`, `/week`,
`/find` and `/sites`, and sends a summary each morning. It only answers the
chat in `TELEGRAM_CHAT_ID`. It needs `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`,
`TELEGRAM_WEBHOOK_SECRET` and `CRON_SECRET` in Vercel. Code: `api/telegram.js`,
`api/daily.js` and `api/_lib/`. Watched sites are listed in `api/_lib/sites.js`.

---

## 4. Security & Quality Standards

- **Zero Client-Side Admin Credentials:** Administrative and data modifications require authenticated server-side APIs.
- **Edge Security Headers:** Strict Content Security Policy (CSP), `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, and `Strict-Transport-Security`.
- **Automated CI Validation:** HTML validation, JavaScript syntax checks, JSON verification, asset checks, and secret scans via GitHub Actions.

For vulnerability reporting procedures, see [SECURITY.md](SECURITY.md).
