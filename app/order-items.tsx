"use client";

import Link from "next/link";
import Image from "next/image";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useRef, useState } from "react";
import { useBasket } from "./basket";
import { type Line, money, total } from "./catalogue";

export function Quantity({ line }: { line: Line }) {
  const { change, ready } = useBasket();
  const increase = useRef<HTMLButtonElement>(null);
  const [interactive, setInteractive] = useState(false);
  const { quantity, name, id } = line;
  const last = quantity === 1;
  return <div className={quantity ? "quantity" : "quantity empty-control"} role="group" aria-label={name}
    data-interactive={interactive}>
    {quantity > 0 && <>
      <button type="button" aria-label={(last ? "Remove " : "Decrease ") + name}
        onClick={() => {
          if (last) increase.current?.focus({ preventScroll: true });
          if (last) setInteractive(true);
          change(id, -1);
        }}>
        {last ? <Trash2 size={16} /> : <Minus size={16} />}
      </button>
      <output aria-label={name + " quantity"}>{quantity}</output>
    </>}
    <button ref={increase} type="button" className="increase" disabled={!ready || quantity >= 99}
      aria-label={quantity ? "Increase " + name : "Add " + name + " to cart"}
      onClick={() => {
        if (!quantity) setInteractive(true);
        change(id, 1);
      }}>
      <span className="add-face" aria-hidden="true">
        <Plus size={16} /><span>Add to cart</span>
      </span>
    </button>
  </div>;
}

export function Empty({ receipt = false }: { receipt?: boolean }) {
  return <main className="inner store empty">
    <h1>{receipt ? "No sample receipt yet" : "Your cart is empty"}</h1>
    <p>{receipt ? "Complete a sample checkout in this tab to see your receipt." : "Choose a tea to start your sample order."}</p>
    <Link href="/shop" className="button">Browse teas</Link>
  </main>;
}

export function OrderItems({ lines, editable = false }: { lines: Line[]; editable?: boolean }) {
  const { change } = useBasket();
  return <ul className="lines">
    {lines.map(line => <li key={line.id}>
      <Image src={"/teas/" + line.id + ".webp"} alt="" width={76} height={76} unoptimized />
      <div>
        <strong>{line.name}</strong>
        <small>{line.grams} g · {money(line.price)} each</small>
        {editable && <button type="button" className="remove" onClick={() => change(line.id, -line.quantity)}
          aria-label={"Remove " + line.name + " from cart"}>Remove</button>}
      </div>
      {editable ? <Quantity line={line} /> : <span>× {line.quantity}</span>}
      <strong>{money(line.quantity * line.price)}</strong>
    </li>)}
  </ul>;
}

export function Total({ lines, label = "Total" }: { lines: Line[]; label?: string }) {
  return <div className="total" aria-live="polite">{label}<strong>{money(total(lines))}</strong></div>;
}
