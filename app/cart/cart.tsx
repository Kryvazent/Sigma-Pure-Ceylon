"use client";

import Link from "next/link";
import { money, packSize, total, type Line } from "../catalogue";
import { WhatsAppIcon, whatsappUrl } from "../whatsapp";
import { useBasket } from "../basket";
import { Empty, OrderItems } from "../order-items";

function enquiry(lines: Line[]) {
  return [
    "Hello Sigma! I'd like to order these teas:",
    "",
    ...lines.map(line => `• ${line.quantity} × ${line.name} (${packSize(line)}) — ${money(line.quantity * line.price)}${line.estimated ? " (estimated)" : ""}`),
    "",
    `Estimated subtotal: ${money(total(lines))}`,
    "Could you confirm availability, final prices and delivery charges?",
  ].join("\n");
}

export default function Cart({ phone }: { phone: string }) {
  const { ready, lines } = useBasket();
  if (!ready) return <main className="inner store" aria-busy="true" aria-label="Loading cart">
    <h1>Your cart</h1>
    <div className="cart-grid skeleton" aria-hidden="true">
      <div><div /><div /></div>
      <aside />
    </div>
  </main>;
  if (!lines.length) return <Empty />;
  return <main className="inner store">
    <h1>Your cart</h1>
    <div className="cart-grid">
      <div>
        <OrderItems lines={lines} />
        <Link className="text-link" href="/shop">Continue shopping</Link>
      </div>
      <aside className="summary">
        <h2>Cart summary</h2>
        <div className="total" aria-live="polite">Estimated subtotal<strong>{money(total(lines))}</strong></div>
        <p>{phone
          ? "Send your list to Sigma on WhatsApp to confirm prices, availability and delivery."
          : "Choose Sigma in WhatsApp and send your list to confirm prices, availability and delivery."}</p>
        <a className="button" href={whatsappUrl(phone, enquiry(lines))} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon /> Continue to WhatsApp
        </a>
      </aside>
    </div>
  </main>;
}
