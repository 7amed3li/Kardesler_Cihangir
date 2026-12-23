"use client";

import React, { useId, useState } from "react";
import Link from "next/link";
import { BookOpen, ChevronDown } from "lucide-react";

const LABELS = {
  tr: {
    title: "Hikâyelerimiz ve Rehberlerimiz",
    links: [
      "Vali Kebabı'nın Hikâyesi",
      "Hünkâr Beğendi'nin Hikâyesi",
      "Lahmacun Nasıl Yenir",
      "Gerçek Serpme Kahvaltı",
      "Ezogelin Çorbası'nın Hikâyesi",
      "Künefenin Hikâyesi",
      "İlk Kez Kebapçıda Nasıl Sipariş Verilir",
      "Adana mı Urfa mı? Fark Biberde",
      "Cihangir'de Yemek, Saat Saat",
      "Cihangir'de Pide ve Lahmacun",
      "Taksim Yakınında Helal Restoran",
      "Taksim'de Grup ve Aile Yemeği",
      "Karaköy ve Galataport'a Teslimat",
    ],
  },
  ar: {
    title: "قصصنا وأدلتنا",
    links: [
      "حكاية والي كباب",
      "حكاية هونكار بيندي",
      "إزاي تاكل اللحم بالعجين صح",
      "السيربمه الحقيقي",
      "حكاية شوربة إيزوجيلين",
      "حكاية الكنافة",
      "إزاي تطلب في مطعم كباب زي أهل البلد",
      "أضنة أم أورفا؟ الفرق في الفلفل",
      "الأكل في جيهانكير، ساعة بساعة",
      "بيدا ولحم بعجين في جيهانغير",
      "مطعم حلال قرب تقسيم",
      "عشاء العائلات والمجموعات قرب تقسيم",
      "توصيل كاراكوي وغلاطة بورت",
    ],
  },
  en: {
    title: "Our Stories and Guides",
    links: [
      "The Vali Kebabı Story",
      "The Hünkâr Beğendi Story",
      "How to Eat Lahmacun Properly",
      "A Real Serpme Breakfast",
      "The Ezogelin Soup Story",
      "The Künefe Story",
      "Ordering at a Kebab House Like a Local",
      "Adana vs Urfa: The Difference Is the Pepper",
      "Eating in Cihangir, Hour by Hour",
      "Pide & Lahmacun in Cihangir",
      "Halal Restaurant near Taksim",
      "Group & Family Dinner near Taksim",
      "Kebab Delivery to Karaköy & Galataport",
    ],
  },
  fa: {
    title: "داستان‌ها و راهنماهای ما",
    links: [
      "داستان والی کباب",
      "داستان هونکار بگندی",
      "لاهماجون را درست بخورید",
      "صبحانه سرپمه واقعی",
      "داستان سوپ ازوگلین",
      "داستان کونفه",
      "در کبابی مثل محلی‌ها سفارش بدهید",
      "آدانا یا اورفا؟ تفاوت در فلفل است",
      "خوردن در جهانگیر، ساعت به ساعت",
      "پیده و لحم‌عجین در جهانگیر",
      "رستوران حلال نزدیک تقسیم",
      "شام خانوادگی و گروهی نزدیک تقسیم",
      "ارسال به کاراکوی و گالاتاپورت",
    ],
  },
  fr: {
    title: "Nos histoires et guides",
    links: [
      "L'histoire du Vali Kebabı",
      "L'histoire du Hünkâr Beğendi",
      "Manger le lahmacun comme il faut",
      "Un vrai petit-déjeuner serpme",
      "L'histoire de la soupe ezogelin",
      "L'histoire du künefe",
      "Commander dans un kebab comme un habitué",
      "Adana ou Urfa : la différence, c'est le piment",
      "Manger à Cihangir, heure par heure",
      "Pide & Lahmacun à Cihangir",
      "Restaurant Halal près de Taksim",
      "Dîner de groupe & famille près de Taksim",
      "Livraison Karaköy & Galataport",
    ],
  },
  ru: {
    title: "Наши истории и гиды",
    links: [
      "История Вали-кебаба",
      "История Хюнкяр-бегенди",
      "Как правильно есть лахмаджун",
      "Настоящий завтрак серпе",
      "История супа эзогелин",
      "История кюнефе",
      "Как заказать в кебабной как местный",
      "Адана или Урфа: разница в перце",
      "Еда в Джихангире, час за часом",
      "Пиде и лахмаджун в Джихангире",
      "Халяльный ресторан у Таксима",
      "Ужин для групп и семей у Таксима",
      "Доставка в Каракёй и Галатапорт",
    ],
  },
  de: {
    title: "Unsere Geschichten und Guides",
    links: [
      "Die Geschichte des Vali Kebabı",
      "Die Geschichte des Hünkâr Beğendi",
      "Lahmacun richtig essen",
      "Ein echtes Serpme-Frühstück",
      "Die Geschichte der Ezogelin-Suppe",
      "Die Geschichte des Künefe",
      "Im Kebabhaus bestellen wie ein Einheimischer",
      "Adana oder Urfa: Der Unterschied ist der Pfeffer",
      "Essen in Cihangir, Stunde für Stunde",
      "Pide & Lahmacun in Cihangir",
      "Halal-Restaurant nahe Taksim",
      "Gruppen- & Familienessen nahe Taksim",
      "Lieferung nach Karaköy & Galataport",
    ],
  },
  it: {
    title: "Le nostre storie e guide",
    links: [
      "La storia del Vali Kebabı",
      "La storia dell'Hünkâr Beğendi",
      "Come si mangia il lahmacun",
      "Una vera colazione serpme",
      "La storia della zuppa ezogelin",
      "La storia del künefe",
      "Ordinare in una kebabberia da locale",
      "Adana o Urfa: la differenza è il peperoncino",
      "Mangiare a Cihangir, ora per ora",
      "Pide e Lahmacun a Cihangir",
      "Ristorante Halal vicino a Taksim",
      "Cena per gruppi e famiglie vicino a Taksim",
      "Consegna a Karaköy e Galataport",
    ],
  },
  es: {
    title: "Nuestras historias y guías",
    links: [
      "La historia del Vali Kebabı",
      "La historia del Hünkâr Beğendi",
      "Cómo comer lahmacun como se debe",
      "Un desayuno serpme de verdad",
      "La historia de la sopa ezogelin",
      "La historia del künefe",
      "Pedir en un kebab como un local",
      "Adana o Urfa: la diferencia es el pimiento",
      "Comer en Cihangir, hora a hora",
      "Pide y Lahmacun en Cihangir",
      "Restaurante Halal cerca de Taksim",
      "Cena para grupos y familias cerca de Taksim",
      "Entrega a Karaköy y Galataport",
    ],
  },
  zh: {
    title: "我们的故事与指南",
    links: [
      "Vali Kebabı 的故事",
      "Hünkâr Beğendi 的故事",
      "拉赫马俊怎么吃才对",
      "真正的 Serpme 早餐",
      "Ezogelin 汤的故事",
      "Künefe 的故事",
      "像本地人一样在烤肉店点单",
      "阿达纳还是乌尔法：区别就在辣椒",
      "在 Cihangir 吃饭，一个小时一个小时来",
      "吉汉吉尔 Pide 与 Lahmacun",
      "塔克西姆附近清真餐厅",
      "塔克西姆团队与家庭聚餐",
      "卡拉柯伊与加拉塔港外送",
    ],
  },
  ko: {
    title: "우리의 이야기와 가이드",
    links: [
      "발리 케밥 이야기",
      "휜카르 베엔디 이야기",
      "라흐마준 제대로 먹는 법",
      "진짜 세르프메 아침 식사",
      "에조겔린 수프 이야기",
      "퀴네페 이야기",
      "케밥집에서 현지인처럼 주문하기",
      "아다나 vs 우르파: 차이는 고추예요",
      "지한기르에서 먹기, 시간마다",
      "지한기르 피데 & 라흐마준",
      "탁심 근처 할랄 레스토랑",
      "탁심 단체 & 가족 식사",
      "카라쾨이 & 갈라타포트 배달",
    ],
  },
};

const SLUGS = [
  "vali-kebabi-story",
  "hunkar-begendi-story",
  "lahmacun-story",
  "serpme-story",
  "ezogelin-soup-story",
  "kunefe-story",
  "first-visit-kebab-guide",
  "adana-vs-urfa-kebab",
  "cihangir-food-guide",
  "pide-lahmacun-cihangir",
  "halal-restaurant-taksim",
  "group-dinner-taksim",
  "galataport-karakoy-delivery",
];

export default function FooterStories({ lang = "tr" }) {
  const [open, setOpen] = useState(false);
  const baseId = useId().replace(/[^a-zA-Z0-9]/g, "");
  const labels = LABELS[lang] || LABELS.en;
  const buttonId = `footer-stories-${baseId}-button`;
  const panelId = `footer-stories-${baseId}-panel`;

  return (
    <div className="mb-10 text-start">
      <div
        className={`bg-[#F7F2E7] border rounded-xl overflow-hidden motion-safe:transition-colors motion-safe:duration-300 ${
          open
            ? "border-[#9C7A3F]/60 shadow-[0_10px_30px_rgba(43,38,32,0.08)]"
            : "border-[#9C7A3F]/25 hover:border-[#9C7A3F]/50"
        }`}
      >
        <h3 className="m-0">
          <button
            type="button"
            id={buttonId}
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => setOpen((value) => !value)}
            className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 text-start cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#4E5F4C]"
          >
            <span className="inline-flex items-center gap-2 font-bold text-[#2B2620] text-sm sm:text-base leading-snug">
              <BookOpen size={17} className="text-[#2B2620] shrink-0" aria-hidden="true" />
              <span>{labels.title}</span>
            </span>
            <span
              aria-hidden="true"
              className={`shrink-0 w-8 h-8 rounded-full border border-[#9C7A3F]/40 flex items-center justify-center text-[#2B2620] motion-safe:transition-transform motion-safe:duration-300 ${
                open ? "rotate-180" : ""
              }`}
            >
              <ChevronDown size={16} />
            </span>
          </button>
        </h3>
        <div
          id={panelId}
          role="region"
          aria-labelledby={buttonId}
          hidden={!open}
          className="px-5 sm:px-6 pb-5 sm:pb-6"
        >
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-2.5 text-xs sm:text-sm">
            {SLUGS.map((slug, index) => (
              <li key={slug}>
                <Link
                  href={`/${lang}/${slug}`}
                  className="text-[#514A3C] hover:text-[#2B2620] font-medium transition-colors inline-flex items-center gap-1.5"
                >
                  <span>{labels.links[index]}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
