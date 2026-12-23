"use client";

import Image from "next/image";
import { useState } from "react";
import { teas, money } from "../catalogue";
import { useBasket } from "../basket";
import { Quantity } from "../order-items";

const categories = ["All teas", ...new Set(teas.map(tea => tea.category))];

export default function Shop() {
  const [category, setCategory] = useState(categories[0]);
  const { lines } = useBasket();
  const selection = teas.filter(tea => category === categories[0] || category === tea.category);

  return <main className="inner store">
    <h1>Tea collection</h1>
    <p>Sample range and prices. Confirm availability and delivery on WhatsApp.</p>
    <div className="filters" role="group" aria-label="Tea category">
      {categories.map(label => <button key={label} aria-pressed={category === label}
        onClick={event => {
          setCategory(label);
          event.currentTarget.closest("main")?.scrollIntoView({ behavior: "instant" });
        }}>{label}</button>)}
    </div>
    <div className="catalogue">
      {selection.map(tea => {
        const line = lines.find(item => item.id === tea.id);
        return <article key={tea.id}>
          <div className="tea-image">
            <Image src={"/teas/" + tea.id + ".webp"} alt={"A bowl of " + tea.name} width={350} height={350} unoptimized />
          </div>
          <div className="tea-details">
            <small>{tea.category} · {tea.grams} g</small>
            <h2>{tea.name}</h2>
            <p>{tea.note}</p>
          </div>
          <div className="buy">
            <strong>{money(tea.price)}</strong>
            <Quantity line={line ?? { ...tea, quantity: 0 }} />
          </div>
        </article>;
      })}
    </div>
  </main>;
}
