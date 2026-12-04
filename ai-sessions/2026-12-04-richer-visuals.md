# 04.12.2026 — Richer visuals (client feedback: "the diagram", "only text")

Client feedback: doesn't like the diagram; the page is only text, wants "more details as emojis".
Reviewed with the ui-ux-pro-max skill first, then fixed in two parallel work packages (subagents), checked and committed here.

## Review findings (ui-ux-pro-max)

- "The diagram" = the hero net-worth mock: one decorative line, no values, no labels, no text alternative
  (`trend-emphasis`, `axis-labels`, `screen-reader-summary`). The demo card repeated the same figure as a stacked bar.
- "Only text": every block was icon + heading + one grey line, no product imagery. **No emoji** (rule `no-emoji-icons`:
  font-dependent, ignore tokens, break light/dark); richer pictures instead: product vignettes, icon tiles, steps.

## What changed (repo only)

- **Hero card** (`.mock-*`): net worth + allocation donut (cash, stocks and ETFs, crypto, gold and silver; `--seg-1..3`,
  `--chart-1`), legend rows with icons, amounts and percent, 6-month sparkline (Jun/Sep/Dec). `role="img"` + `mock.donut`
  label; animations only without reduced motion; chat bubble in flow below 640px.
- **Demo card** (`.demo-*`): "Budget this month" (4 bars, the over-budget one says "Over by €12" in text), a reminder row
  and a subscriptions row; labelled "Sample figures".
- **Header:** below 360px the language button shows only the globe (keeps its label for screen readers).
- **Features** (`#tracks`): each of the six tiles has an aria-hidden vignette (`.vis-*`: format chips PDF/CSV/XLSX/XML/photo,
  positions, coin sparklines, gold grams, wallet, home/car cost bars).
- **How KontoMate works** (`.how-*`): three numbered steps, texts from the app's How it works.
- **Tools** as icon cards; **trust strip**, **safety list** and **FAQ** questions get icon tiles/icons. Pricing already had checks
  and one primary button.
- New keys `mock.*`, `demo.*`, `how.*`, `tracks.vis.*` in all 8 languages; `mock.investments` removed.
- Checked 375/768/1280, light and dark: no overflow, no console errors; check-i18n 190/190; assets restamped.

## Follow-ups

- Show the client the result; if they still want emoji, explain the no-emoji rule (icons stay consistent in both themes).
- Merge `dev` → `main` to deploy when the owner says so.
