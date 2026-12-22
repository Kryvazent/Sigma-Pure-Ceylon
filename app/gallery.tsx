import Image from "next/image";
import { Leaf, Package } from "lucide-react";
import pack from "../public/golden-black.webp";
import leaves from "../public/loose-leaf.webp";

const views = [
  { label: "Tea Pack", icon: Package, src: pack, alt: "Sigma Golden Black Tea BP1 in a 400g pouch" },
  { label: "Loose Leaf", icon: Leaf, src: leaves, alt: "Loose black tea in a wooden scoop" },
];

export default function Gallery() {
  return (
    <div className="gallery">
      <div className="thumbnails" role="radiogroup" aria-label="Product views">
        {views.map(({label, src, icon: Icon}, i) => (
          <label key={label}>
            <input className="sr-only" type="radio" name="product-view"
              value={label} defaultChecked={i === 0} aria-controls={`product-view-${i} product-details-${i}`} />
            <Image src={src} alt="" sizes="75px" />
            <Icon size={16} aria-hidden="true" />
            {label}
          </label>
        ))}
      </div>
      <div className="featured">
        {views.map((view, i) => (
          <Image key={view.label} id={`product-view-${i}`} src={view.src} alt={view.alt}
            sizes="(max-width: 740px) 62vw, 340px" />
        ))}
      </div>
    </div>
  );
}
