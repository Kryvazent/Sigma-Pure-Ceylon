"use client";

import { useEffect, useRef, useState } from "react";

const sections = [
  ["home", "Home"],
  ["products", "Products"],
  ["story", "Our Story"],
  ["guide", "Tea Guide"],
  ["contact", "Contact"],
];

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const targets = sections.map(([id]) => document.getElementById(id)!);
    function update() {
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      const current = targets.filter(el => el.getBoundingClientRect().top <= window.innerHeight * 0.35).pop();
      setActive(window.scrollY < 2 ? "home" : atEnd ? "contact" : current?.id ?? "home");
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <nav aria-label="Main" onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
    }} onKeyDown={event => {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    }}>
      <button ref={toggle} aria-label={open ? "Close menu" : "Open menu"}
        aria-controls="links" aria-expanded={open} onClick={() => setOpen(!open)}>
        <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
          <path d={open ? "M5 5l14 14M19 5L5 19" : "M2 5h20M2 12h20M2 19h20"} stroke="currentColor" strokeWidth="2" />
        </svg>
      </button>
      <div id="links" className={open ? "expanded" : ""}>
        {sections.map(([id, title]) => (
          <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined}
            onClick={() => setOpen(false)}>{title}</a>
        ))}
      </div>
    </nav>
  );
}
