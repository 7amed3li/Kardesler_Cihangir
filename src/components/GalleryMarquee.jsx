import Image from "next/image";

// Moving gallery strip: two rows drifting in opposite directions.
// Real dish photos from the restaurant menu only. Animation pauses on
// hover, touch press and keyboard focus; prefers-reduced-motion turns
// each row into a plain swipeable strip (see globals.css).
const ROWS = [
  [
    {
      "src": "/images/27-Karisik-Kebap_1.webp",
      "names": {
        "tr": "Karışık Kebap",
        "en": "Mixed Kebab Platter",
        "ar": "مشكل كباب",
        "fa": "کباب مخلوط",
        "ru": "Ассорти-кебаб",
        "fr": "Assiette de kebabs assortis",
        "de": "Gemischte Kebabplatte",
        "it": "Piatto di kebab misti",
        "es": "Parrillada mixta de kebab",
        "zh": "什锦烤肉拼盘",
        "ko": "모둠 케밥"
      }
    },
    {
      "src": "/images/17-Vali-Kebabi.webp",
      "names": {
        "tr": "Vali Kebabı",
        "en": "Vali Kebab",
        "ar": "كباب الوالي",
        "fa": "والی کباب",
        "ru": "Вали-кебаб",
        "fr": "Kebab du Vali",
        "de": "Vali-Kebab",
        "it": "Kebab Vali",
        "es": "Kebab Vali",
        "zh": "瓦利烤肉",
        "ko": "발리 케밥"
      }
    },
    {
      "src": "/images/Serpme-Kahvalti-2-Kisilik.webp",
      "names": {
        "tr": "Serpme Kahvaltı",
        "en": "Serpme Breakfast",
        "ar": "فطور سيربمه تركي",
        "fa": "صبحانه سرپمه ترکی",
        "ru": "Серпме-завтрак",
        "fr": "Petit-déjeuner serpme",
        "de": "Serpme-Frühstück",
        "it": "Colazione serpme",
        "es": "Desayuno serpme",
        "zh": "土耳其 serpme 早餐",
        "ko": "세르프메 아침식사"
      }
    },
    {
      "src": "/images/kasarli_sucuklu_pide.webp",
      "names": {
        "tr": "Kaşarlı Sucuklu Pide",
        "en": "Pide with Kaşar and Sucuk",
        "ar": "بيدا بالجبن والسجق التركي",
        "fa": "پیده با پنیر و سوجوک",
        "ru": "Пиде с сыром и суджуком",
        "fr": "Pide au fromage et sucuk",
        "de": "Pide mit Käse und Sucuk",
        "it": "Pide con formaggio e sucuk",
        "es": "Pide de queso y sucuk",
        "zh": "奶酪香肠土耳其烤饼（Pide）",
        "ko": "치즈 수주크 피데"
      }
    },
    {
      "src": "/images/21-Ali-Nazik-Kebap.webp",
      "names": {
        "tr": "Ali Nazik Kebap",
        "en": "Ali Nazik Kebab",
        "ar": "كباب علي نازك",
        "fa": "علی نازیک کباب",
        "ru": "Али-Назик кебаб",
        "fr": "Kebab Ali Nazik",
        "de": "Ali-Nazik-Kebab",
        "it": "Kebab Ali Nazik",
        "es": "Kebab Ali Nazik",
        "zh": "阿里纳齐克烤肉",
        "ko": "알리 나직 케밥"
      }
    },
    {
      "src": "/images/lahmacun.webp",
      "names": {
        "tr": "Çıtır Fırın Lahmacun",
        "en": "Crispy Stone-Oven Lahmacun",
        "ar": "لحم بعجين مقرمش من الفرن",
        "fa": "لاهماجون ترد تنوری",
        "ru": "Хрустящий лахмаджун из печи",
        "fr": "Lahmacun croustillant au four",
        "de": "Knuspriges Lahmacun aus dem Ofen",
        "it": "Lahmacun croccante al forno",
        "es": "Lahmacun crujiente al horno",
        "zh": "石炉脆皮土耳其薄饼",
        "ko": "바삭한 화덕 라흐마준"
      }
    },
    {
      "src": "/images/24-Kuzu-Pirzola.webp",
      "names": {
        "tr": "Kuzu Pirzola",
        "en": "Lamb Chops",
        "ar": "ريش ضأن مشوية",
        "fa": "شیشلیک بره",
        "ru": "Бараньи рёбрышки",
        "fr": "Côtelettes d'agneau",
        "de": "Lammkoteletts",
        "it": "Costolette di agnello",
        "es": "Chuletas de cordero",
        "zh": "烤羊排",
        "ko": "양갈비"
      }
    }
  ],
  [
    {
      "src": "/images/karisik_meze.webp",
      "names": {
        "tr": "Karışık Meze Tabağı",
        "en": "Mixed Meze Platter",
        "ar": "طبق مقبلات مشكلة",
        "fa": "بشقاب مزه مخلوط",
        "ru": "Ассорти мезе",
        "fr": "Assiette de mezzés assortis",
        "de": "Gemischte Mezeplatte",
        "it": "Piatto di meze misti",
        "es": "Plato de mezes variados",
        "zh": "什锦开胃菜拼盘",
        "ko": "모둠 메제"
      }
    },
    {
      "src": "/images/18-Iskender-Kebap.webp",
      "names": {
        "tr": "İskender Kebap",
        "en": "İskender Kebab",
        "ar": "كباب إسكندر",
        "fa": "اسکندر کباب",
        "ru": "Искендер-кебаб",
        "fr": "Kebab İskender",
        "de": "İskender-Kebab",
        "it": "Kebab İskender",
        "es": "Kebab İskender",
        "zh": "伊斯肯德尔烤肉",
        "ko": "이스켄데르 케밥"
      }
    },
    {
      "src": "/images/menemen.webp",
      "names": {
        "tr": "Menemen",
        "en": "Menemen",
        "ar": "منمن بالبيض والطماطم",
        "fa": "منمن تخم‌مرغ و گوجه",
        "ru": "Менемен",
        "fr": "Menemen aux œufs et tomates",
        "de": "Menemen mit Ei und Tomate",
        "it": "Menemen uova e pomodoro",
        "es": "Menemen de huevo y tomate",
        "zh": "土耳其番茄炒蛋",
        "ko": "메네멘"
      }
    },
    {
      "src": "/images/hunkarbegendi.webp",
      "names": {
        "tr": "Hünkâr Beğendi",
        "en": "Hünkâr Beğendi",
        "ar": "هنكار بيندي بالباذنجان واللحم",
        "fa": "هونکار بگندی",
        "ru": "Хюнкяр-бегенди",
        "fr": "Hünkâr Beğendi",
        "de": "Hünkâr Beğendi",
        "it": "Hünkâr Beğendi",
        "es": "Hünkâr Beğendi",
        "zh": "苏丹最爱炖羊肉茄泥",
        "ko": "훈카르 베옌디"
      }
    },
    {
      "src": "/images/durum.webp",
      "names": {
        "tr": "Adana Dürüm",
        "en": "Adana Wrap",
        "ar": "ساندويتش أضنة كباب",
        "fa": "دوروم آدانا",
        "ru": "Адана-дюрюм",
        "fr": "Dürüm Adana",
        "de": "Adana-Dürüm",
        "it": "Dürüm di Adana",
        "es": "Dürüm de Adana",
        "zh": "阿达纳烤肉卷",
        "ko": "아다나 뒤륌"
      }
    },
    {
      "src": "/images/28-Karisik-Kebap_2.webp",
      "names": {
        "tr": "Karışık Kebap 2",
        "en": "Mixed Kebab Platter 2",
        "ar": "مشكل كباب ٢",
        "fa": "کباب مخلوط ۲",
        "ru": "Ассорти-кебаб 2",
        "fr": "Assiette de kebabs assortis 2",
        "de": "Gemischte Kebabplatte 2",
        "it": "Piatto di kebab misti 2",
        "es": "Parrillada mixta de kebab 2",
        "zh": "什锦烤肉拼盘 2",
        "ko": "모둠 케밥 2"
      }
    },
    {
      "src": "/images/kunefe.webp",
      "names": {
        "tr": "Hatay Künefesi",
        "en": "Hatay Künefe",
        "ar": "كنافة هاتاي بالجبن",
        "fa": "کنافه هاتای",
        "ru": "Кюнефе из Хатая",
        "fr": "Künefe de Hatay",
        "de": "Hatay-Künefe",
        "it": "Künefe di Hatay",
        "es": "Künefe de Hatay",
        "zh": "哈塔伊奶酪甜点",
        "ko": "하타이 퀴네페"
      }
    }
  ]
];

function GalleryCard({ item, lang, duplicate }) {
  const name = item.names[lang] || item.names.en;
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

export default function GalleryMarquee({ lang }) {
  return (
    <div className="gallery-marquee" dir="ltr">
      {ROWS.map((row, rowIndex) => (
        <div key={rowIndex} className="gallery-row">
          <div className={`gallery-track${rowIndex === 1 ? " gallery-track-reverse" : ""}`}>
            {[false, true].map((duplicate) => (
              <div key={String(duplicate)} className="gallery-set" aria-hidden={duplicate || undefined}>
                {row.map((item) => (
                  <GalleryCard key={item.src} item={item} lang={lang} duplicate={duplicate} />
                ))}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
