import Image from "next/image";

// Dish names stay Turkish in every language (owner rule). Descriptions
// elsewhere may explain a dish in the page language; the name never changes.
// Moving gallery strip: two rows drifting in opposite directions.
// Real dish photos from the restaurant menu only. Animation pauses on
// hover, touch press and keyboard focus; prefers-reduced-motion turns
// each row into a plain swipeable strip (see globals.css).
const ROWS = [
  [
    {
      "src": "/images/27-Karisik-Kebap_1.webp",
      "name": "Karışık Kebap"
    },
    {
      "src": "/images/17-Vali-Kebabi.webp",
      "name": "Vali Kebabı"
    },
    {
      "src": "/images/Serpme-Kahvalti-2-Kisilik.webp",
      "name": "Serpme Kahvaltı"
    },
    {
      "src": "/images/kasarli_sucuklu_pide.webp",
      "name": "Kaşarlı Sucuklu Pide"
    },
    {
      "src": "/images/21-Ali-Nazik-Kebap.webp",
      "name": "Ali Nazik Kebap"
    },
    {
      "src": "/images/lahmacun.webp",
      "name": "Çıtır Fırın Lahmacun"
    },
    {
      "src": "/images/24-Kuzu-Pirzola.webp",
      "name": "Kuzu Pirzola"
    }
  ],
  [
    {
      "src": "/images/karisik_meze.webp",
      "name": "Karışık Meze Tabağı"
    },
    {
      "src": "/images/18-Iskender-Kebap.webp",
      "name": "İskender Kebap"
    },
    {
      "src": "/images/menemen.webp",
      "name": "Menemen"
    },
    {
      "src": "/images/hunkarbegendi.webp",
      "name": "Hünkâr Beğendi"
    },
    {
      "src": "/images/durum.webp",
      "name": "Adana Dürüm"
    },
    {
      "src": "/images/28-Karisik-Kebap_2.webp",
      "name": "Karışık Kebap 2"
    },
    {
      "src": "/images/kunefe.webp",
      "name": "Hatay Künefesi"
    }
  ]
];

function GalleryCard({ item, duplicate }) {
  const name = item.name;
  return (
    <figure className="gallery-card" aria-hidden={duplicate || undefined}>
      <Image
        src={item.src}
        alt={duplicate ? "" : name}
        fill
        sizes="(max-width: 640px) 260px, 340px"
        className="gallery-card-img"
      />
      <figcaption className="gallery-card-caption" dir="auto">{name}</figcaption>
    </figure>
  );
}

export default function GalleryMarquee() {
  return (
    <div className="gallery-marquee" dir="ltr">
      {ROWS.map((row, rowIndex) => (
        <div key={rowIndex} className="gallery-row">
          <div className={`gallery-track${rowIndex === 1 ? " gallery-track-reverse" : ""}`}>
            {[false, true].map((duplicate) => (
              <div key={String(duplicate)} className="gallery-set" aria-hidden={duplicate || undefined}>
                {row.map((item) => (
                  <GalleryCard key={item.src} item={item} duplicate={duplicate} />
                ))}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
