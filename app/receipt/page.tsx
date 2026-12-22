"use client";

import { useEffect, useState } from "react";
import { Printer } from "lucide-react";
import Link from "next/link";
import { receiptKey, type Receipt } from "../catalogue";
import { Empty, OrderItems, Total } from "../order-items";

function readReceipt(): Receipt | null {
  try {
    const data = JSON.parse(sessionStorage.getItem(receiptKey) || "null");
    if (!data || !Array.isArray(data.lines) || !data.lines.length ||
      ![data.reference, data.name, data.phone, data.address, data.note, data.date].every(v => typeof v === "string") ||
      !Number.isFinite(Date.parse(data.date)) ||
      !data.lines.every((item: Receipt["lines"][number]) => /^[a-z]+$/.test(item.id) &&
        typeof item.name === "string" && Number.isInteger(item.grams) && Number.isInteger(item.price) &&
        Number.isInteger(item.quantity) && item.quantity > 0 && item.quantity <= 99)) return null;
    return data;
  } catch { return null; }
}

export default function ReceiptPage() {
  const [record, setRecord] = useState<Receipt | null>();
  useEffect(() => {
    const restore = () => setRecord(readReceipt());
    restore();
  }, []);
  if (record === undefined) return <main className="inner store">Loading receipt…</main>;
  if (!record) return <Empty receipt />;

  return <main className="inner store receipt">
    <p className="eyebrow">Sigma Pure Ceylon Tea</p>
    <h1><svg className="receipt-check" viewBox="0 0 32 32" aria-hidden="true">
      <circle cx="16" cy="16" r="16" fill="currentColor" />
      <path d="m8 16 5 5 11-11" pathLength="1" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>Sample receipt</h1>
    <p>Enquiry saved in this tab only. No order was sent or payment taken.</p>
    <div className="reference"><strong>{record.reference}</strong>
      <time dateTime={record.date}>{new Date(record.date).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" })}</time>
    </div>
    <div className="receipt-details">
      <section><h2>Contact details</h2><p>{record.name}</p><p>{record.phone}</p></section>
      <section><h2>Delivery address</h2><p>{record.address}</p></section>
    </div>
    {record.note && <p>Note — {record.note}</p>}
    <OrderItems lines={record.lines} />
    <Total lines={record.lines} />
    <div className="actions">
      <button className="button" onClick={() => window.print()}><Printer size={18} /> Print receipt</button>
      <Link className="text-link" href="/shop">Back to shop</Link>
    </div>
  </main>;
}
