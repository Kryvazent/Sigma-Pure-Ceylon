import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { money, teas } from "./catalogue";
import highlands from "../public/highlands.webp";
import cup from "../public/ceylon-cup.webp";
import ritual from "../public/daily-ritual.webp";
import brewing from "../public/brewing.webp";

import Gallery from "./gallery";

const phone = process.env.WHATSAPP_NUMBER?.replace(/\D/g, "") ?? "";
const order = "Hello Sigma! I'd like to order Golden Black Tea (BP1, 400g). Could you confirm availability and delivery?";
const inquiry = "Hello Sigma! I'd like to know more about your Pure Ceylon Tea.";

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width="21" height="21" aria-hidden="true">
      <path fillRule="evenodd" d="M12 1a11 11 0 0 0-9.6 16.38L.9 23.1l5.85-1.5A11 11 0 1 0 12 1Zm0 2a9 9 0 1 1-4.97 16.51l-3.31.88.88-3.25A9 9 0 0 1 12 3Z"/>
      <path d="M8.4 6.6c-.5-.1-.9 0-1.3.5-1.1 1.2-1.3 2.6-.4 4.3 1.4 2.9 4.3 5.6 7.5 6.1 1.8.3 3.5-.9 3.5-2.5 0-.4-.1-.5-.6-.8l-2.3-1.1c-.4-.2-.7-.1-.9.2l-1 1.2c-.2.2-.4.2-.8 0a9 9 0 0 1-3.2-3.1c-.2-.4-.1-.5.2-.8l.7-.9c.2-.3.2-.6.1-.9L8.98 7c-.1-.3-.3-.4-.58-.4Z"/>
    </svg>
  );
}

function WhatsApp({ children, message = inquiry, className = "" }: {
  children: React.ReactNode;
  message?: string;
  className?: string;
}) {
  return (
    <a className={`whatsapp ${className}`} target="_blank" rel="noopener noreferrer"
      href={`https://wa.me/${phone}?text=${encodeURIComponent(message)}`}>
      <WhatsAppIcon /><span>{children}</span>
    </a>
  );
}

function Hero() {
  return (
    <section className="hero" aria-labelledby="title">
      <div className="inner split">
        <div>
        <h1 id="title">Pure Ceylon tea<br />from Sri Lanka’s<br /><span>highlands</span>
          <svg className="sprig" viewBox="0 0 64 70" aria-hidden="true">
            <path d="M13 68Q26 36 50 19M23 48Q22 35 16 26M20 55Q27 48 39 49" fill="none" stroke="currentColor" strokeWidth="2"/>
            <path fill="currentColor" d="M21 43Q6 35 10 3Q32 19 23 41Q20 21 13 9Q20 27 21 43M32 35Q34 17 59 12Q48 31 34 36L53 17Z M24 52Q36 32 64 49Q47 59 26 53Q42 48 58 49Q44 45 24 52"/>
          </svg>

        </h1>
        <p>Hand-picked in the hills of Nuwara Eliya and Kandy, our Golden Black Tea brews a rich, malty cup with a hint of honey.</p>
        <div className="actions">
          <Link className="button" href="/shop">Shop our teas <ArrowRight size={18} /></Link>
          <a className="text-link" href="#products">Explore Golden Black</a>
        </div>
        </div>
        <Image className="cup" src={cup} sizes="(max-width: 760px) 90vw, 48vw" alt="Amber Ceylon tea with fresh tea leaves and a scoop of black tea" fetchPriority="high" loading="eager" />

      </div>
    </section>
  );
}

function Collection() {
  return (
    <section className="collection" id="products" aria-labelledby="collection-heading">
      <div className="inner">
        <p className="eyebrow">Fresh from the estate</p>
        <h2 id="collection-heading">Our signature collection</h2>
        <div className="product">
          <Gallery />
          <article>
            <div id="product-details-0">
              <h3>SIGMA Golden Black Tea <span>BP1 · 400g</span></h3>
              <p>A bold, full-bodied breakfast tea.</p>
              <dl>
                <div><dt>Aroma</dt><dd>Malty with a hint of honey</dd></div>
                <div><dt>Strength</dt><dd>Strong</dd></div>
                <div><dt>Origin</dt><dd>Nuwara Eliya &amp; Kandy Highlands</dd></div>
              </dl>
            </div>
            <div id="product-details-1">
              <h3>Golden Black Tea Leaves <span>Loose leaf · BP1</span></h3>
              <p>Let the leaves open in a pot or infuser.</p>
              <dl>
                <div><dt>Measure</dt><dd>1 teaspoon per cup</dd></div>
                <div><dt>Water</dt><dd>Freshly boiled</dd></div>
                <div><dt>Steep</dt><dd>3–5 minutes, then strain</dd></div>
              </dl>
            </div>
            <p className="price"><strong>{money(teas[0].price)}</strong> <span>per 400 g pack</span></p>
            <div className="actions">
              <Link className="button" href="/shop">Shop all teas <ArrowRight size={18} /></Link>
              <WhatsApp message={order}>{phone ? "Order on WhatsApp" : "Share on WhatsApp"}</WhatsApp>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

const guide = [
  ["Shared Origins", "Green and black teas both come from Camellia sinensis."],
  ["The Color of Tea", "Oxidation turns fresh green leaves into black tea."],
  ["Measure the Leaves", "Use one teaspoon of loose tea per cup of water."],
  ["The Brewing Secret", "Steep black tea in freshly boiled water for 3–5 minutes."],
  ["A Ceylon Cup", "Try it plain first, then add a splash of milk to taste."],
];

function TeaGuide() {
  return (
    <section id="guide" className="guide" aria-labelledby="guide-heading">
      <div className="inner">
        <p className="eyebrow">Tea guide</p>
        <h2 id="guide-heading">From leaf to cup</h2>

        <div className="tips">
          <Image src={brewing} alt="A glass of black tea alongside fresh tea leaves" unoptimized />
          {guide.map(([title, description], index) => (
            <div className="tip" key={title}>
              <span>{index + 1}</span>
              <div><h3>{title}</h3><p>{description}</p></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const facebook = process.env.FACEBOOK_PROFILE_URL || "https://web.facebook.com/p/SIGMA-TEA-61559954895054/";
  const instagram = process.env.INSTAGRAM_PROFILE_URL;
  const channels = [
    { name: "WhatsApp", image: ritual, icon: <WhatsAppIcon />, action: phone ? "Message Sigma" : "Share an enquiry", href: `https://wa.me/${phone}?text=${encodeURIComponent(inquiry)}` },
    { name: "Instagram", image: brewing, icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ), action: instagram ? "Visit our profile" : "Explore #CeylonTea", href: instagram || "https://www.instagram.com/explore/tags/ceylontea/" },
    { name: "Facebook", image: highlands, icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M14 22v-9h3l.5-3.5H14V7.3c0-1 .3-1.7 1.8-1.7H18V2.4c-.7-.1-1.7-.2-2.8-.2-3 0-5 1.8-5 5.2v2.1H7V13h3.2v9z" />
      </svg>
    ), action: "Visit our page", href: facebook },
  ];
  return (
    <section id="contact" className="social-contact" aria-labelledby="contact-title">
      <div className="inner social-layout">
        <div className="social-intro">
          <p className="eyebrow">Contact</p>
          <h2 id="contact-title">Connect with Sigma</h2>
          <p>Ask about our teas, delivery or bulk orders.</p>
          {phone && <a href={`tel:+${phone}`}>+{phone}</a>}
        </div>
        <div className="social-links">
          {channels.map(channel => (
            <a key={channel.name} href={channel.href} target="_blank" rel="noopener noreferrer">
              <Image src={channel.image} alt="" sizes="112px" />
              <strong><i className={`platform-icon ${channel.name.toLowerCase()}`}>{channel.icon}</i>{channel.name}</strong>
              <span>{channel.action} <span aria-hidden="true">↗</span></span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
      <main id="home">
        <Hero />
        <Collection />
        <section className="story" id="story" aria-labelledby="story-heading">
          <Image src={ritual} unoptimized alt="Two mugs of Sigma tea on a sunlit table" />
          <div>
            <p className="eyebrow">Our story</p>
            <h2 id="story-heading">A daily ritual in the hills</h2>
            <p>In the cool hills of Sri Lanka, the day starts with the picking of tender tea leaves. Our Golden Black Tea brings the rich aroma of those hills to your table.</p>
            <p>We like ours strong, with just enough time for a second cup. Put the kettle on, warm the pot and share a little of our daily ritual.</p>
            <strong><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M3 7h14v7a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6zM17 8h2a3 3 0 0 1 0 6h-2M7 1v3m6-3v3"/></svg>100% Pure Ceylon Tea</strong>
          </div>
        </section>
        <TeaGuide />
        <Contact />
      </main>
  );
}
