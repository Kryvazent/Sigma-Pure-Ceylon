"use client";

import Image from "next/image";
import { useState } from "react";
import { teas, packs, money, packSize } from "../catalogue";
import { useBasket } from "../basket";
import { Quantity } from "../order-items";

const categories = ["All teas", ...new Set(teas.map(tea => tea.category))];

export default function Shop() {
  const [category, setCategory] = useState(categories[0]);
  const [sizes, setSizes] = useState<Record<string, string>>({});
  const { lines } = useBasket();
  const selection = teas.filter(tea => category === categories[0] || category === tea.category);

  return <main className="inner store">
    <h1>Tea collection</h1>
    <p>Loose tea photos show 400 g packs. Confirm prices and delivery on WhatsApp.</p>
    <div className="filters" role="group" aria-label="Tea category">
      {categories.map(label => <button key={label} aria-pressed={category === label}
        onClick={event => {
          setCategory(label);
          event.currentTarget.closest("main")?.scrollIntoView({ behavior: "instant" });
        }}>{label}</button>)}
    </div>
    <div className="catalogue">
      {selection.map(tea => {
        const options = packs.filter(pack => pack.productId === tea.id);
        const selected = options.find(pack => pack.id === (sizes[tea.id] ?? tea.id))!;
        const inCart = lines.filter(item => item.productId === tea.id);
        const line = inCart.find(item => item.id === selected.id);
        return <article key={tea.id}>
          <div className="tea-image" data-tea={tea.id}>
            <Image src={"/teas/" + tea.id + ".jpg"} alt={tea.name} fill sizes="(max-width: 600px) 35vw, 380px" />
          </div>
          <div className="tea-details">
            <h2>{tea.name}</h2>
            {"bags" in tea ? <small>{packSize(tea)}</small> :
              <select aria-label={tea.name + " weight"} value={selected.id}
                onChange={event => setSizes({ ...sizes, [tea.id]: event.target.value })}>
                {options.map(pack => <option key={pack.id} value={pack.id}>{packSize(pack)}</option>)}
              </select>}
          </div>
          <div className="buy">
            <strong aria-live="polite">{selected.estimated && "Est. "}{money(selected.price)}</strong>
            <Quantity line={line ?? { ...selected, quantity: 0 }} />
          </div>
          {(inCart.length > 1 || (inCart.length === 1 && !line)) && (
            <div className="cart-weights" role="group" aria-label={tea.name + " weights in cart"}>
              <span>In cart</span>
              {inCart.map(item => (
                <button key={item.id} type="button" aria-pressed={item.id === selected.id}
                  aria-label={packSize(item) + ", quantity " + item.quantity}
                  onClick={() => setSizes({ ...sizes, [tea.id]: item.id })}>
                  {packSize(item)} × {item.quantity}
                </button>
              ))}
            </div>
          )}
        </article>;
      })}
    </div>
  </main>;
}
