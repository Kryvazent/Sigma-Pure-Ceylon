"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { teas, type Line } from "./catalogue";

type Quantities = Record<string, number>;
const key = "sigma.cart.v1";
const Basket = createContext<{
  ready: boolean;
  lines: Line[];
  count: number;
  change: (id: string, delta: number) => void;
  clear: () => void;
} | null>(null);

export function useBasket() {
  const value = useContext(Basket);
  if (!value) throw new Error("Missing basket provider");
  return value;
}

function readBasket() {
  const result: Quantities = {};
  try {
    const data = JSON.parse(localStorage.getItem(key) || "{}");
    for (const { id } of teas) {
      const quantity = data?.[id];
      if (Number.isSafeInteger(quantity) && quantity > 0 && quantity <= 99) result[id] = quantity;
    }
  } catch { /* Storage may be blocked or contain invalid JSON. */ }
  return result;
}

export function BasketProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Quantities | null>(null);
  useEffect(() => {
    const restore = () => setItems(readBasket());
    restore();
    function sync(event: StorageEvent) {
      if (event.key === key || event.key === null) restore();
    }
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  function save(next: Quantities) {
    setItems(next);
    try { localStorage.setItem(key, JSON.stringify(next)); }
    catch { /* Keep the in-memory cart available. */ }
  }
  function change(id: string, delta: number) {
    if (!items) return;
    const next = { ...items };
    next[id] = Math.min(99, (next[id] || 0) + delta);
    if (next[id] <= 0) delete next[id];
    save(next);
  }

  const lines = teas.filter(tea => items?.[tea.id]).map(tea => ({ ...tea, quantity: items![tea.id] }));
  const count = lines.reduce((sum, line) => sum + line.quantity, 0);
  return <Basket.Provider value={{ ready: !!items, lines, count, change, clear: () => save({}) }}>
    {children}
  </Basket.Provider>;
}
