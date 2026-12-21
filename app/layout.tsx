import type { Metadata } from "next";
import "@fontsource-variable/roboto";
import "@fontsource-variable/playfair-display";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sigma Pure Ceylon Tea | Golden Black Tea",
  description: "Explore Sigma Golden Black Tea from the highlands of Sri Lanka, find brewing tips and order on WhatsApp.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
