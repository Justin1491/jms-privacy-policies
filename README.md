# JMS App Support and Privacy Pages

This folder is a static GitHub Pages-ready site for JMS app support information and privacy policies.

## Current URLs

When published at `https://justin1491.github.io/jms-privacy-policies/`, the current public pages are:

```text
https://justin1491.github.io/jms-privacy-policies/support/
https://justin1491.github.io/jms-privacy-policies/apps/chatpaste/
https://justin1491.github.io/jms-privacy-policies/apps/marketmosaic/
https://justin1491.github.io/jms-privacy-policies/apps/chatgpt-theme-selector/
https://justin1491.github.io/jms-privacy-policies/apps/upday/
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
