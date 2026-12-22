"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useBasket } from "../basket";
import { Empty, OrderItems, Total } from "../order-items";

export default function Cart() {
  const { ready, lines } = useBasket();
  if (!ready) return <main className="inner store">Loading cart…</main>;
  if (!lines.length) return <Empty />;
  return <main className="inner store">
    <h1>Your cart</h1>
    <div className="cart-grid">
      <div>
        <OrderItems lines={lines} editable />
        <Link className="text-link" href="/shop">Continue shopping</Link>
      </div>
      <aside className="summary">
        <h2>Order summary</h2>
        <Total lines={lines} label="Subtotal" />
        <p>Sample checkout only. No payment or delivery will be arranged.</p>
        <Link className="button" href="/checkout">Checkout <ArrowRight size={18} /></Link>
      </aside>
    </div>
  </main>;
}
