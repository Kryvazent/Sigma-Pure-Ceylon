"use client";

import Link from "next/link";
import Image from "next/image";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useRef, useState } from "react";
import { useBasket } from "./basket";
import { type Line, money, packSize } from "./catalogue";

export function Quantity({ line, inCart = false }: { line: Line; inCart?: boolean }) {
  const { change, ready } = useBasket();
  const increase = useRef<HTMLButtonElement>(null);
  const [interactive, setInteractive] = useState(false);
  const { quantity, id } = line;
  const name = line.name + " " + packSize(line);
  const last = quantity === 1;
  return <div className={quantity ? "quantity" : "quantity empty-control"} role="group" aria-label={name}
    data-interactive={interactive}>
    {quantity > 0 && <>
      <button type="button" disabled={inCart && last} aria-label={(last && !inCart ? "Remove " : "Decrease ") + name}
        onClick={() => {
          if (last) increase.current?.focus({ preventScroll: true });
          if (last) setInteractive(true);
          change(id, -1);
        }}>
        {last && !inCart ? <Trash2 size={16} /> : <Minus size={16} />}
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

export function Empty() {
  return <main className="inner store empty">
    <h1>Your cart is empty</h1>
    <p>Choose a tea to start your list.</p>
    <Link href="/shop" className="button">Browse teas</Link>
  </main>;
}

export function OrderItems({ lines }: { lines: Line[] }) {
  const { change } = useBasket();
  return <ul className="lines">
    {lines.map(line => <li key={line.id}>
      <div className="tea-image" data-tea={line.productId}>
        <Image src={"/teas/" + line.productId + ".jpg"} alt="" fill sizes="64px" />
      </div>
      <div>
        <strong>{line.name}</strong>
        <small>{packSize(line)} · {line.estimated && "Est. "}{money(line.price)} each</small>
        <button type="button" className="remove" onClick={() => change(line.id, -line.quantity)}
          aria-label={"Remove " + line.name + " " + packSize(line) + " from cart"}><Trash2 size={16} /> Remove</button>
      </div>
      <Quantity line={line} inCart />
      <strong>{money(line.quantity * line.price)}</strong>
    </li>)}
  </ul>;
}
