import type { Metadata } from "next";
import "@fontsource-variable/dm-sans";
import { BasketProvider } from "./basket";
import Navigation from "./navigation";
import Link from "next/link";
import "./globals.css";
import "./motion.css";

export const metadata: Metadata = {
  title: "Sigma Pure Ceylon Tea | Golden Black Tea",
  description: "Explore Sigma Golden Black Tea from the highlands of Sri Lanka, find brewing tips and order on WhatsApp.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>
    <BasketProvider>
      <Navigation />
      {children}
      <footer>
        <div className="inner">
          <span>© {new Date().getFullYear()} Sigma Pure Ceylon Tea · Sri Lanka</span>
          <Link href="/shop">Shop tea</Link>
          <Link href="/#guide">Tea guide</Link>
          <Link href="/#contact">Contact</Link>
          <a href="https://www.kryvazent.com/">Developed by <strong>Kryvazent</strong></a>
        </div>
      </footer>
    </BasketProvider>
  </body></html>;
}
