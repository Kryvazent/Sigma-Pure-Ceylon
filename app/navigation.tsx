"use client";

import { useEffect, useRef, useState } from "react";

import { Menu, X, ShoppingBag } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import logo from "../public/sigma.webp";
import { usePathname } from "next/navigation";
import { useBasket } from "./basket";

const sections = [
  ["home", "Home"],
  ["shop", "Shop"],
  ["story", "Our Story"],
  ["guide", "Tea Guide"],
  ["contact", "Contact"],
];

export default function Navigation() {
  const path = usePathname();
  const { count, ready } = useBasket();
  const badge = useRef<HTMLSpanElement>(null);
  const previousCount = useRef<number | null>(null);
  useEffect(() => {
    if (!ready) return;
    const previous = previousCount.current;
    previousCount.current = count;
    const element = badge.current;
    if (!element || previous === null || previous === count ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const curve = getComputedStyle(element).getPropertyValue("--settle").trim();
    const animation = element.animate(
      [{ transform: `translateY(${count > previous ? 4 : -4}px) scale(.8)` }, { transform: "none" }],
      { duration: 333, easing: CSS.supports("animation-timing-function", curve) ? curve : "ease-out" },
    );
    return () => animation.cancel();
  }, [count, ready]);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const toggle = useRef<HTMLButtonElement>(null);
  const progress = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const targets = document.querySelectorAll("main > section[id]");
    function update() {
      const distance = document.documentElement.scrollHeight - window.innerHeight;
      const fraction = distance > 0 ? window.scrollY / distance : 0;
      progress.current?.style.setProperty("--progress", String(Math.max(0, Math.min(1, fraction))));
      const atEnd = window.scrollY >= distance - 2;
      const current = Array.from(targets).filter(el => el.getBoundingClientRect().top <= window.innerHeight * 0.35).pop();
      setActive(window.scrollY < 2 ? "home" : atEnd ? "contact" : current?.id ?? "home");
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    const resize = new ResizeObserver(update);
    resize.observe(document.body);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      resize.disconnect();
    };
  }, [path]);

  useEffect(() => {
    const home = document.getElementById("home");
    if (!home || !window.IntersectionObserver || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const items = Array.from(home.querySelectorAll<HTMLElement>([
      ".eyebrow", "h2", ".featured img", ".thumbnails label",
      ".product h3", ".product article p", ".product dl > div", ".product .actions a",
      ".story img", ".story p", ".story strong", ".tips img", ".tip",
      ".social-intro p", ".social-links a",
    ].join(", ")));
    items.push(...document.querySelectorAll<HTMLElement>("footer .inner > *"));

    // Space out arrivals even when scrolling produces several small observer batches.
    let nextStart = 0;
    const observer = new IntersectionObserver(entries => {
      const now = performance.now();
      const incoming = entries.filter(entry => {
        if (entry.isIntersecting) return true;
        entry.target.classList.remove("home-enter");
        return false;
      });
      const gap = Math.min(90, 600 / Math.max(1, incoming.length));
      nextStart = Math.max(now, Math.min(nextStart, now + gap));
      for (const entry of incoming) {
        const item = entry.target as HTMLElement;
        item.style.setProperty("--arrival", (nextStart - now) + "ms");
        item.classList.add("home-enter");
        nextStart += gap;
      }
    }, { rootMargin: "24px 0px" });
    items.forEach(item => observer.observe(item));
    return () => {
      observer.disconnect();
      items.forEach(item => {
        item.classList.remove("home-enter");
        item.style.removeProperty("--arrival");
      });
    };
  }, [path]);

  return (
    <header>
    <div className="inner">
    <Link href="/" aria-label="Sigma home"><Image src={logo} className="logo" alt="Sigma Pure Ceylon Tea" unoptimized /></Link>
    <nav aria-label="Main" onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
    }} onKeyDown={event => {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    }}>
      <span ref={progress} className="scroll-progress" aria-hidden="true" />
      <button ref={toggle} aria-label={open ? "Close menu" : "Open menu"}
        aria-controls="links" aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? <X /> : <Menu />}
      </button>
      <div id="links" className={open ? "expanded" : ""}>
        {sections.map(([id, title]) => (
          <a key={id} href={id === "shop" ? "/shop" : "/#" + id}
            aria-current={(path === "/" ? (active === "products" ? "shop" : active) === id : path === "/" + id) ? "location" : undefined}
            onClick={() => setOpen(false)}>{title}</a>
        ))}
        <Link className="menu-cart" href="/cart" onClick={() => setOpen(false)}>Cart ({count})</Link>
        <a className="menu-visit" href="https://www.kryvazent.com/" target="_blank" rel="noopener noreferrer"
          onClick={() => setOpen(false)}>Visit Kryvazent <span aria-hidden="true">↗</span></a>
      </div>
    </nav>
    <Link href="/cart" className="cart-link" data-floating={count > 0 && path !== "/cart" && !open} aria-current={path === "/cart" ? "page" : undefined}
      aria-label={`Cart, ${count} ${count === 1 ? "item" : "items"}`}>
      <ShoppingBag size={20} strokeWidth={1.75} /> <span className="cart-label">Cart</span>
      <i key={count} className="cart-ripple" aria-hidden="true" />
      <span ref={badge} aria-live="polite" data-empty={!count}>{count}</span>
    </Link>
    </div>
    </header>
  );
}
