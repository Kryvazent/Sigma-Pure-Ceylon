# Sigma Pure Ceylon Tea

A responsive single-page Next.js storefront built with the App Router, TypeScript and local fonts.

## Local development

Use Node.js 22 and npm. Run `npm ci` and `npm run dev`, then open [the local site](http://localhost:3000). Run `npm run lint` and `npm run build` before deploying. Use `npm start` to serve a production build.

## Orders

Copy `.env.example` to `.env.local` and set `WHATSAPP_NUMBER` to the business number including the country code, digits only. Restart the development server or rebuild for production. The number is public and appears in the WhatsApp links and footer.

With the number unset, WhatsApp opens a prefilled message for the visitor to share with a contact. Sending an inquiry happens in WhatsApp. This site does not collect payments or store orders.

## Before launch

- Verify the price, pack size, origin, flavor notes and story copy in [app/page.tsx](app/page.tsx).
- Confirm that the illustrated packaging matches the product. See [artwork and prompts](docs/artwork.md).
- Check the destination number and prefilled order message on a phone.
