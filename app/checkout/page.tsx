"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { useBasket } from "../basket";
import { receiptKey, type Receipt } from "../catalogue";
import { Empty, OrderItems, Total } from "../order-items";

export default function Checkout() {
  const router = useRouter();
  const { ready, lines, clear } = useBasket();
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (saving || !lines.length) return;
    const form = new FormData(event.currentTarget);
    const field = (name: string) => String(form.get(name) || "").trim();
    const name = field("name"), phone = field("phone");
    const street = field("street"), city = field("city"), postalCode = field("postalCode");
    if (!name || !street || !city) return setError("Enter your name, street address and city.");
    const address = [street, field("addressExtra"), [city, postalCode].filter(Boolean).join(" ")].filter(Boolean).join("\n");
    if (!/^\+?[\d ()-]+$/.test(phone) || !/^\d{7,15}$/.test(phone.replace(/\D/g, ""))) {
      return setError("Enter a phone number with 7 to 15 digits.");
    }
    const record: Receipt = {
      reference: "SIG-" + crypto.getRandomValues(new Uint32Array(1))[0].toString(16).toUpperCase().padStart(8, "0"),
      date: new Date().toISOString(), name, phone, address, note: field("note"), lines,
    };
    try {
      sessionStorage.setItem(receiptKey, JSON.stringify(record));
    } catch {
      return setError("Allow browser storage to create a receipt. Your cart is still here.");
    }
    setSaving(true);
    clear();
    router.replace("/receipt");
  }

  if (!ready || saving) return <main className="inner store">Loading…</main>;
  if (!lines.length) return <Empty />;
  return <main className="inner store">
    <h1>Sample checkout</h1>
    <p>Use sample details. They stay in this tab. No order or payment will be sent.</p>
    <form className="checkout-grid" onSubmit={submit}>
      <div className="fields">
        <fieldset>
          <legend>Contact details</legend>
          <label>Full name<input required name="name" autoComplete="name" maxLength={100} /></label>
          <label>Phone number<input required type="tel" name="phone" autoComplete="tel" maxLength={24} /></label>
        </fieldset>
        <fieldset>
          <legend>Delivery address</legend>
          <label>House number and street<input required name="street" autoComplete="shipping address-line1" maxLength={160} /></label>
          <label>Apartment, floor or area (optional)<input name="addressExtra" autoComplete="shipping address-line2" maxLength={120} /></label>
          <div className="locality">
            <label>City or town<input required name="city" autoComplete="shipping address-level2" maxLength={100} /></label>
            <label>Postal code (optional)<input name="postalCode" autoComplete="shipping postal-code" maxLength={16} /></label>
          </div>
        </fieldset>
        <label>Order note (optional)<textarea name="note" rows={2} maxLength={300} /></label>
      </div>
      <aside className="summary">
        <h2>Your teas</h2>
        <OrderItems lines={lines} editable />
        <Total lines={lines} />
        {error && <p role="alert">{error}</p>}
        <button className="button" type="submit">Create sample receipt</button>
      </aside>
    </form>
  </main>;
}
