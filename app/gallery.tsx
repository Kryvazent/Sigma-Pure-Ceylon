"use client";

import Image from "next/image";
import { useState } from "react";
import pack from "../public/golden-black.webp";
import leaves from "../public/loose-leaf.webp";

const views = [
  { label: "Tea Pack", src: pack, alt: "Sigma Golden Black Tea BP1 in a 400g pouch" },
  { label: "Loose Leaf", src: leaves, alt: "Loose black tea in a wooden scoop" },
];

export default function Gallery() {
  const [selected, setSelected] = useState(0);
  const view = views[selected];

  return (
    <div className="gallery">
      <div className="thumbnails" role="group" aria-label="Product views">
        {views.map(({label, src}, i) => (
          <button key={label} aria-pressed={selected === i} onClick={() => setSelected(i)}>
            <Image src={src} alt="" sizes="75px" />
            {label}
          </button>
        ))}
      </div>
      <div className="featured" aria-live="polite">
        <Image key={view.label} src={view.src} alt={view.alt} sizes="(max-width: 740px) 62vw, 340px" />
      </div>
    </div>
  );
}
