# 04.12.2026 — Excel/XML import formats and "Is my data safe?"

Started from an app session (finassist-app) to bring the site in line with the app as of 04.12.2026.

## What changed (repo only; nothing in Cloudflare or other accounts)

- **Import formats:** everywhere the site named file types it now says PDF, CSV, Excel or XML (or a photo), in all 8 languages:
  `tracks.banks.text`, `tools.import.title` ("Import a file or a photo") and `tools.import.text`, `faq.which.a`; the JSON-LD
  `featureList`; About (banks, investments); Legal → Terms → "Where the data comes from" (English only, like all legal texts).
- **"Is my data safe?"** (`#safety`) in the vault band (`#read-only`), to the right of "What KontoMate can reach". It replaces the
  three old points (no logins/keys, walled off, your data under your control: keys `promise.bank|walled|data.*` removed) with the
  app's six reassurances, same titles, sentences and icons as `finassist-app/src/components/DataSafety.tsx` (keys `safety.*`;
  the text in every locale was copied from the app's `safety.*` keys, so the two say the same). Footer → Product links to it.
  Reassures, doesn't list what is stored (owner's decision, 04.12.2026).
- CSS: `.safety-title`, tighter rows for the six items. Assets restamped.
- Checked at 375 (German), 768 and 1280 px, light and dark: no overflow, no console errors. `check-i18n` 158/158 in every language.

## Decisions

- One band, not two: a separate safety section next to the vault would have repeated the old three points, so the six
  reassurances took their place. "It can look. It can't touch." and the reach card stay.
- The waitlist consent text and the privacy policy were not changed, so `CONSENT_VERSION` stays.

## Follow-ups

- If the app's `safety.*` texts change, change `safety.*` here too (same wording on purpose).
- The app's `docs/legal` may still say "CSV or PDF"; align it when the legal texts go to the lawyer.
- Not pushed; merge `dev` → `main` to deploy when the owner says so.
