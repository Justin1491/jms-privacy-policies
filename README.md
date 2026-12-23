# JMS App Support and Privacy Pages

This folder is a static GitHub Pages-ready site for JMS app support information and privacy policies.

## Current URLs

GitHub Pages publishes the root of `main` at `https://justin1491.github.io/jms-privacy-policies/`. Leave the Pages custom domain blank and keep the root `CNAME` file absent so GitHub serves these pages directly.

Cloudflare Worker `jmsapps-site` serves the same files at `https://jmsapps.com/` and redirects `www` and HTTP to the secure primary address. Content changes only require publishing to `main`. If the branded domain expires, the GitHub links still work.

For routing changes, run `node --test cloudflare/site.test.mjs` and `wrangler deploy --config cloudflare/wrangler.toml` from the repository root.

```text
https://jmsapps.com/support/
https://jmsapps.com/apps/chatpaste/
https://jmsapps.com/apps/marketmosaic/
https://jmsapps.com/apps/chatgpt-theme-selector/
https://jmsapps.com/apps/upday/
```

## App Store Metadata

- Generic JMS Support URL: `https://justin1491.github.io/jms-privacy-policies/support/`
- ChatPaste Privacy Policy URL: `https://justin1491.github.io/jms-privacy-policies/apps/chatpaste/`
- Market Mosaic Privacy Policy URL: `https://justin1491.github.io/jms-privacy-policies/apps/marketmosaic/`
- ChatGPT Theme Selector Privacy Policy URL: `https://justin1491.github.io/jms-privacy-policies/apps/chatgpt-theme-selector/`
- UpDay Privacy Policy URL: `https://justin1491.github.io/jms-privacy-policies/apps/upday/`
- Support email: `jmsappdevelopment@gmail.com`

## Add Another App

1. Add the app-specific privacy policy at `apps/<app-slug>/index.html`.
2. Add app-specific support notes to `support/index.html` if the app needs them.
3. Update the shared navigation links in `index.html`, `support/index.html`, and each app privacy page.
4. Update each page's `Related Pages` section so users can move between Support, each app, and the app directory.
5. Add the app icon, pitch, and support link to the Apps & Downloads section in `index.html`. Use an app-specific store URL when available. Otherwise show the pending label as plain text.

The homepage AI blog section is the destination for the site-wide blog link. Add the public LinkedIn newsletter or post URL there when it launches.

## Before Publishing

- Confirm the company name and copyright line are correct.
- Confirm the support and privacy text match the shipped app behavior.
- Do not include private user data, logs, API keys, secrets, or unreleased support addresses.
- Run a relative-link check across the static HTML pages before pushing.

## Market Mosaic Disclosure Sync

The October 9, 2026 policy distinguishes local portfolio storage from provider-bound securities, searches, provider account keys, and connection metadata. It also covers provider request analysis, optional local diagnostics, user-selected CSV/diagnostic sharing, retention, and deletion. Keep its substantive sections aligned with `docs/privacy.html` and the disclosure mapping in `docs/PRIVACY_DISCLOSURES.md` in the MarketMosaic app repository. Updating these pages does not update App Store Connect answers.
