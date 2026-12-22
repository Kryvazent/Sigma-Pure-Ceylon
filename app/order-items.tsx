"use client";

import Link from "next/link";
import Image from "next/image";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useRef, useState } from "react";
import { useBasket } from "./basket";
import { type Line, money } from "./catalogue";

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
      <Image src={"/teas/" + line.id + ".webp"} alt="" width={76} height={76} unoptimized />
      <div>
        <strong>{line.name}</strong>
        <small>{line.grams} g · {money(line.price)} each</small>
        <button type="button" className="remove" onClick={() => change(line.id, -line.quantity)}
          aria-label={"Remove " + line.name + " from cart"}>Remove</button>
      </div>
      <Quantity line={line} />
      <strong>{money(line.quantity * line.price)}</strong>
    </li>)}
  </ul>;
}
