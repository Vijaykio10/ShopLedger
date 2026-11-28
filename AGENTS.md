# ShopLedger project guidelines

ShopLedger uses CommonJS on Node.js, Express 4 and body-parser. The browser uses HTML, CSS and JavaScript.

## Module map
- `server.js` serves `public/`, mounts API routers and renders printable invoices.
- `routes/` contains product, order, customer and report endpoints.
- `routes/orders.js` validates checkout and records billed totals.
- `lib/pricing.js` computes checkout totals using `lib/coupons.js` and `lib/tax.js`.
- `config.js` defines GST slabs and coupon rules.
- `lib/invoice.js` computes invoice figures and renders printable HTML.
- `lib/store.js` persists application state in `data/db.json`.

## Commands
- Start the application with installed dependencies using `npm start`.
- Run tests from the repository root with `node --test`. The package test script is a placeholder.

## Ticket 1 — Invoice and GST mismatch
- Match checkout's per-line GST, pre-tax coupon allocation, caps and totals.
- Write passing characterization tests before changing production behavior. Demonstrate a failing regression before applying the smallest targeted fix.
- Use synthetic in-memory fixtures only. Never test against the store or modify `data/db.json`.
- Workshop files are `docs/architecture.svg`, `AGENTS.md` and `test/invoice.test.js`.
- Limit production changes to `lib/invoice.js`. Change `lib/tax.js` only if necessary. Ask before editing other production modules.
- Add no dependencies. Keep lockfiles and unrelated edits out of the commit.
