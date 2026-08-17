# `front/` — interactive mockups

Static, dependency-free HTML/CSS/JS mockups of the platform. No build step, no package manager, no
network calls. Open `index.html` directly, or serve the directory:

```bash
python3 -m http.server 8080 --directory front
# then open http://localhost:8080/
```

These are **design mockups, not the frontend implementation**. They exist to make the requirements
concrete, to test the investor journey with real people during Phase 0 demand validation, and to serve as
the reference the real Next.js frontend is built against. See
`docs/architecture/11_frontend_spec.md` for how they map onto the production stack.

## Screens

| File | Screen | Requirements exercised |
|---|---|---|
| `index.html` | Landing, how-it-works, SPV structure, fee table, demand-intent capture | FR-24, FR-21, NFR-35, master doc §22–24 |
| `marketplace.html` | Project listing with client-side filter/sort | FR-07, FR-29 |
| `property.html` | Project detail: figures, risks, documents, valuation history, timeline, fees, investment calculator | FR-04, FR-05, FR-06, FR-08, FR-23, FR-24 |
| `invest.html` | Six-step investment flow: amount → terms → risk acknowledgement → agreement → payment → confirmation | FR-09, FR-10, FR-21, FR-24, NFR-16, NFR-17 |
| `portfolio.html` | Investor dashboard: holdings, estimated vs realised, transactions, documents, notifications | FR-03, FR-11, FR-12, FR-13, FR-22, FR-23 |
| `kyc.html` | Verification progress, document status, suitability and knowledge questionnaire | FR-02, FR-03, FR-28, NFR-31 |
| `voting.html` | Exit vote weighted by economic interest, live tally, threshold, past votes | FR-16, FR-17 |
| `secondary.html` | Order book, own orders, order entry, market rules — flagged Phase 2 | FR-19, FR-20 |
| `admin.html` | Admin overview, KYC queue, project pipeline, audit log, role matrix | FR-04, FR-14, FR-25, FR-26, FR-27, NFR-03 |

## Shared files

- `assets/styles.css` — design tokens and component styles. Light/dark via `prefers-color-scheme`,
  responsive down to ~360px.
- `assets/data.js` — mock data plus money helpers.
- `assets/app.js` — header/footer chrome, tabs, filter chips, the project-card component.

## Conventions the mockups deliberately follow

These are not stylistic choices; they are requirements made visible, and the real frontend must keep them.

- **Money is integer minor units.** Every amount in `data.js` is an integer number of eurocents with an
  explicit currency, and all arithmetic (`money()`, `applyBps()`) stays in integers. No float touches a
  monetary value even in a mockup — NFR-14.
- **Units are integers.** Economic interest is derived as `units / unitsTotal` and displayed rounded;
  it is never *stored* rounded. Amounts that don't divide by the unit price are rounded down with a
  visible message — FR-11.
- **Four different values, never blended.** Purchase price, independent valuation, current estimated
  value and realised sale price are distinct fields with distinct labels everywhere they appear —
  FR-06, NFR-35.
- **Estimates are labelled as estimates,** including in the portfolio totals, which carry an explicit
  "this is not profit" banner — FR-08, NFR-35.
- **Risk before money.** The investment flow cannot advance past step 3 until five specific risk
  acknowledgements are individually checked, including the possibility of total loss — FR-24.
- **Every fee is shown before commitment,** with the funding fee marked non-refundable — FR-21.
- **The demo banner is permanent** across every page, per the Phase-0 requirement that the simulation be
  unmistakably a simulation — master doc §22.
- **The secondary market carries a Phase-2 warning** rather than looking shippable — master doc §11.

Small `FR-xx` tags appear in card headers to link a UI region back to its requirement. Strip these before
any public-facing use; they are scaffolding for the team.

## Known limitations

- Filtering, sorting and the order book are client-side over six fixed projects. The real versions are
  server-side and paginated.
- No authentication, no routing, no i18n runtime — the language selector is inert and all copy is English.
  Production must ship RO/RU/EN (NFR-25).
- Accessibility is partial: semantic landmarks, labelled controls, visible focus rings, keyboard-operable
  tabs and adequate contrast are in place, but the mockups have not been screen-reader tested and the
  tab components do not yet implement full arrow-key roving focus (NFR-24).
- The pages have been syntax-checked, not visually reviewed in a browser.
