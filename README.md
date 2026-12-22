# Sigma Pure Ceylon Tea

A responsive Next.js tea storefront built with the App Router, TypeScript and local fonts.

## Local development

Use Node.js 22 and npm. Run `npm ci` and `npm run dev`, then open [the local site](http://localhost:3000). Run `npm run lint` and `npm run build` before deploying. Use `npm start` to serve a production build.

## Orders

Copy `.env.example` to `.env.local` and replace the `WHATSAPP_NUMBER` example with the verified business number including its country code. Set the same variable in the hosting environment and rebuild. The number is public in the WhatsApp links and contact section.

The cart opens a WhatsApp draft with product names, pack sizes, quantities, line estimates and the estimated subtotal. With the example or an empty number, visitors choose the recipient in WhatsApp. The cart stays in the browser. Prices and delivery are confirmed in chat. The site does not accept orders, generate receipts or collect payments.

## Before launch

- Verify the price, pack size, origin, flavor notes and story copy in [app/page.tsx](app/page.tsx).
- Confirm that the illustrated packaging matches the product. See [artwork and prompts](docs/artwork.md).
- Check the destination number and prefilled order message on a phone.
