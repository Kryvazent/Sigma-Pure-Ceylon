# Sigma tea shop expansion plan

## Scope and references

Add a dedicated 12-item sample catalogue, cart, checkout, and final receipt to the existing Next.js storefront. Keep the Sigma logo, tea focus, white/sage/forest palette, sticky navigation, and mobile sizing. Reference IDs below identify the supplied images; they guide layout only, not content or claims.

- **R1 — botanical landing page** (`codex-clipboard-7260f714-fc58-428e-a85a-deeec1acd984.png`): airy spacing, clear headings, restrained green accents. Apply to the shop header and page rhythm.
- **R2 — order status page** (`codex-clipboard-78cf1e56-0fb1-42a3-b12d-221fd487b740.png`): clear order ID and item summary. Apply to the receipt only; omit delivery stages until real tracking exists.
- **R3 — product grid** (`codex-clipboard-94ae4247-7c18-4c3f-9443-43775f53010e.png`): compact product cards and responsive grid. Replace grocery categories and imagery with tea products.

## Pages and behavior

1. **`/shop` [R1, R3].** Show 12 explicitly marked sample tea products in a responsive grid. Each card needs a tea image, name, pack size, short tasting note, LKR price, and Add to cart action. Include a simple category filter only if categories are meaningful in the sample data. Link the existing collection and navigation to this page while retaining the home feature.
2. **`/cart` [R3].** Show selected products, unit price, quantity controls, line totals, subtotal, and remove action. Persist cart contents across refreshes in browser storage. Provide a clear empty-cart state linking to `/shop`.
3. **`/checkout` [R1, R2].** Collect only required fulfilment details: name, phone, delivery address, and optional note. Show an editable order summary and total. Validate required fields and quantities. Use an explicitly labelled **sample order / enquiry** submission flow; do not imply payment, shipping rates, inventory, or order acceptance without a real service.
4. **`/receipt` [R2].** After submission, show a locally generated reference ID, date, customer delivery details, items, quantities, and total, with a print action and a path back to the shop. Label the receipt as an enquiry record until a real order backend confirms it. Guard direct visits with a helpful missing-order state.

## Data and implementation

- Define one typed product catalogue with 12 plausible sample tea variants and pack sizes. Product IDs and prices are the single source for cards, cart, checkout, and receipt. Clearly label all sample names/prices pending business approval; do not present invented products as confirmed Sigma stock.
- Create tea-specific images for the catalogue with consistent framing and accessible alt text. Reuse existing approved Sigma imagery where appropriate; do not generate fake packaging with inaccurate branding.
- Keep cart state in a small client provider backed by `localStorage`; store IDs and quantities, then calculate prices from the catalogue. Save the submitted receipt snapshot in session storage so refresh and print work in the same browser session. No account, database, payment gateway, or tracking UI is required for this sample flow.
- Share the existing header/footer and design tokens across routes. Use a visible cart count, keyboard-operable controls, form labels, focus states, and responsive layouts without nested page scrolling. Currency formatting should be consistent in LKR.

## Build order and acceptance

1. Add typed catalogue data and images; build `/shop` cards and navigation [R1, R3].
2. Add persistent cart and `/cart`; verify add, update, remove, refresh, and empty state [R3].
3. Add checkout validation and sample submission, then receipt snapshot and print view [R2].
4. Check 320px mobile through desktop, keyboard access, image loading, `npm run lint`, and `npm run build`. Confirm totals match across all pages and no receipt claims a paid or accepted order.

Before taking real orders, obtain approved product names, prices, imagery, fulfilment/shipping rules, and the desired order destination. A production receipt requires server-side order persistence and confirmation.
