export const revalidate = 604800;
import { menuData } from "@/data/menuData";
import { RESTAURANT_INFO } from "@/data/breakfastConfig";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { getLivePricesMap } from "@/lib/services/priceService";
import { formatPrice } from "@/lib/formatPrice";
import { buildWhatsAppDishUrl } from "@/lib/whatsappOrder";
import trLocale from "@/i18n/locales/tr.json";

import tr from "@/i18n/menu/tr.json";
import en from "@/i18n/menu/en.json";
import ar from "@/i18n/menu/ar.json";
import ru from "@/i18n/menu/ru.json";
import fa from "@/i18n/menu/fa.json";
import fr from "@/i18n/menu/fr.json";
import de from "@/i18n/menu/de.json";
import it from "@/i18n/menu/it.json";
import es from "@/i18n/menu/es.json";
import zh from "@/i18n/menu/zh.json";
import ko from "@/i18n/menu/ko.json";

const translations = { tr, en, ar, ru, fa, fr, de, it, es, zh, ko };
const lang = "tr"; // Root layer is the Turkish canonical layer

export async function generateStaticParams() {
  const params = [];
  
  menuData.forEach((category) => {
    category.items.forEach((item) => {
      if (item.id) {
        params.push({ id: item.id });
      }
    });
  });
  
  return params;
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  
  let itemData = null;
  for (const cat of menuData) {
    const found = cat.items.find(i => i.id === id);
    if (found) {
      itemData = found;
      break;
    }
  }

  if (!itemData) return { title: "Not Found" };

  const t = translations[lang] || translations.tr;
  const itemName = t.items?.[id]?.name || itemData.id;
  const itemDesc = t.items?.[id]?.desc || "";

  const siteUrl = RESTAURANT_INFO.siteUrl;

  const alternates = {
    canonical: `${siteUrl}/dish/${id}`,
    languages: {
      "x-default": `${siteUrl}/dish/${id}`,
    }
  };
  
  Object.keys(translations).forEach(l => {
    alternates.languages[l] = l === "tr" ? `${siteUrl}/dish/${id}` : `${siteUrl}/${l}/dish/${id}`;
  });

  return {
    title: `${itemName} | Kardeşler Cihangir`,
    description: itemDesc || `${itemName}, Kardeşler Kebap Cihangir menüsünde.`,
    alternates,
    openGraph: {
      title: `${itemName} | Kardeşler Cihangir`,
      description: itemDesc,
      url: `${siteUrl}/dish/${id}`,
      images: itemData.image ? [{ url: `${siteUrl}${itemData.image}` }] : [],
    }
  };
}

export default async function DishPage({ params }) {
  const { id } = await params;
  
  let itemData = null;
  let categoryData = null;
  for (const cat of menuData) {
    const found = cat.items.find(i => i.id === id);
    if (found) {
      itemData = found;
      categoryData = cat;
      break;
    }
  }

  if (!itemData) {
    return <div className="p-20 text-center">Dish not found</div>;
  }

  const t = translations[lang] || translations.tr;
  const itemName = t.items?.[id]?.name || itemData.id;
  const itemDesc = t.items?.[id]?.desc || "";
  
  const isRTL = lang === "ar" || lang === "fa";

  const livePrices = await getLivePricesMap();
  const displayPrice = livePrices[id] || 0;
  const hasPrice = displayPrice > 0;
  const whatsappUrl = buildWhatsAppDishUrl(
    trLocale.whatsappOrder?.dishOrder,
    itemName,
    hasPrice ? formatPrice(displayPrice, "tr") : null
  );

  return (
    <main className="min-h-screen bg-[#EDE3CE]" dir={isRTL ? "rtl" : "ltr"}>
            
      <div className="max-w-3xl mx-auto p-4 sm:p-6 lg:p-8 pt-24">
        <Link 
          href={`/menu#${id}`}
          className="inline-flex items-center gap-2 text-[#6E4F1A] font-bold mb-6 hover:text-[#2B2620] transition-colors"
        >
          <ChevronLeft size={20} className={isRTL ? "rotate-180" : ""} />
          <span>Menüye Dön</span>
        </Link>
        
        <div className="bg-[#F7F2E7] rounded-2xl shadow-xl overflow-hidden border border-[#9C7A3F]/30 flex flex-col md:flex-row">
          {itemData.image && (
            <div className="w-full md:w-1/2 h-64 md:h-auto relative bg-[#EDE3CE]">
              <Image 
                src={itemData.image} 
                alt={itemName} 
                fill 
                style={{ objectFit: "contain", padding: "1rem" }} 
                priority
              />
            </div>
          )}
          
          <div className="p-6 md:p-8 flex flex-col justify-center flex-1">
            <div className="flex justify-between items-start gap-4 mb-4">
              <h1 className="text-3xl font-black text-[#2B2620] leading-tight" style={{ fontFamily: "var(--font-cairo)" }}>
                {itemName}
              </h1>
              {hasPrice && (
                <span className="shrink-0 text-xl font-bold text-[#6E4F1A] bg-[#EDE3CE] px-3 py-1 rounded-md border border-[#9C7A3F]/30" style={{ fontFamily: "var(--font-inter)" }}>
                  {formatPrice(displayPrice, "tr")}
                </span>
              )}
            </div>
            
            <div className="flex flex-wrap gap-2 mb-6">
              {itemData.tags?.includes("signature") && (
                <span className="px-3 py-1 bg-gold/10 text-gold border border-gold/30 text-xs font-bold rounded-full uppercase tracking-wider">
                  İmza Lezzet
                </span>
              )}
              {itemData.tags?.includes("spicy") && (
                <span className="px-3 py-1 bg-brick/10 text-brick border border-brick/30 text-xs font-bold rounded-full uppercase tracking-wider">
                  Acılı
                </span>
              )}
              {itemData.tags?.includes("vegetarian") && (
                <span className="px-3 py-1 bg-teal/10 text-teal border border-teal/30 text-xs font-bold rounded-full uppercase tracking-wider">
                  Vejetaryen
                </span>
              )}
            </div>

            {itemDesc && (
              <p className="text-[#514A3C] text-lg leading-relaxed mb-8" style={{ fontFamily: isRTL ? "var(--font-cairo)" : "var(--font-inter)" }}>
                {itemDesc}
              </p>
            )}

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 text-center bg-[#25D366] text-white font-bold py-3 px-4 rounded-xl hover:bg-[#1DA851] transition-colors"
              >
                {trLocale.whatsappOrder?.button || "WhatsApp ile Sipariş Ver"}
              </a>
              <a
                href="tel:+905439233696"
                className="flex-1 text-center bg-[#6E4F1A] text-white font-bold py-3 px-2 rounded-xl whitespace-nowrap hover:bg-[#2B2620] transition-colors"
              >
                <span dir="ltr">+90 543 923 36 96</span>
              </a>
            </div>

          </div>
        </div>
      </div>
    </main>
  );
}
