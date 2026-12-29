import MenuServer from "@/components/MenuServer";
import { RESTAURANT_INFO } from "@/data/breakfastConfig";
import { getSerpmePriceText, withSerpmePrice } from "@/lib/serpmeMetadata";

// Menu metadata carries the live serpme price from the database; the
// page is static and regenerates on demand when the admin edits a
// price, so the figure follows the database with no timed ISR writes.
export const revalidate = false;

const siteUrl = RESTAURANT_INFO.siteUrl;

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const titles = {
    tr: "Menü Fiyatları | Kardeşler Kebap Cihangir, Taksim",
    en: "Menu and Prices | Kardeşler Kebap Cihangir, Taksim",
    ar: "منيو مطعم كارديشلر والأسعار | كباب جيهانغير قرب تقسيم",
    fa: "منو و قیمت‌های رستوران کاردشلر | کباب جهانگیر نزدیک تکسیم",
    ru: "Меню и цены | Ресторан Kardeşler Kebap, Джихангир",
    fr: "Menu et prix | Restaurant Kardeşler Kebap Cihangir",
    de: "Speisekarte und Preise | Kardeşler Kebap Cihangir",
    it: "Menu e prezzi | Ristorante Kardeşler Kebap Cihangir",
    es: "Menú y precios | Restaurante Kardeşler Kebap Cihangir",
    zh: "菜单和价格 | Kardeşler 烤肉餐厅 吉汉吉尔",
    ko: "메뉴와 가격 | Kardeşler 케밥 지한기르",
  };
  const descriptions = {
    tr: "Cihangir menü fiyatları: kebap, taş fırın pide, lahmacun ve serpme kahvaltı güncel fiyatlarıyla. Taksim Meydanı'na on dakika, her gün 09.00 ile 02.00 arası açık.",
    en: "Cihangir menu with current prices: charcoal kebab, stone-oven pide, lahmacun and serpme Turkish breakfast. Ten minutes from Taksim Square, open daily 09:00 to 02:00.",
    ar: "منيو جيهانغير بالأسعار الحالية: كباب على الفحم، بيدا من الفرن الحجري، لحم بعجين وفطور تركي مشكل. عشر دقائق من ميدان تقسيم، مفتوح يوميًا 09:00 حتى 02:00.",
    fa: "منوی رستوران کاردشلر کباب جهانگیر: کباب‌های اصیل، پیده، لاهماجون و صبحانه سنتی ترکی در جهانگیر استانبول.",
    ru: "Меню ресторана Kardeşler Kebap в Джихангире: традиционные кебабы на углях, пиде, лахмаджун и турецкий завтрак.",
    fr: "Menu du restaurant Kardeşler Kebap à Cihangir : kebabs traditionnels au feu de bois, pides, lahmacun et petit-déjeuner turc.",
    de: "Speisekarte des Kardeşler Kebap Cihangir: traditionelle Holzfeuer-Kebabs, Pide, Lahmacun und reichhaltiges türkisches Frühstück.",
    it: "Menu del ristorante Kardeşler Kebap a Cihangir: autentici kebab alla brace, pide, lahmacun e colazione tradizionale turca.",
    es: "Menú del restaurante Kardeşler Kebap en Cihangir: auténticos kebabs a la leña, pides, lahmacun y desayuno tradicional turco.",
    zh: "Kardeşler 烤肉餐厅吉汉吉尔菜单：正宗木炭烤肉、土耳其烤饼（Pide）、薄饼（Lahmacun）及丰盛土耳其传统早餐。",
    ko: "Kardeşler 케밥 지한기르 메뉴: 장작불에 구운 정통 케밥, 피데, 라흐마준과 푸짐한 터키식 아침 식사.",
  };

  const priceText = await getSerpmePriceText(lang);
  const priced = withSerpmePrice(
    { title: titles[lang] || titles.en, description: descriptions[lang] || descriptions.en },
    lang,
    priceText
  );
  const currentTitle = priced.title;
  const currentDesc = priced.description;

  return {
    title: currentTitle,
    description: currentDesc,
    alternates: {
      canonical: lang === "tr" ? `${siteUrl}/menu` : `${siteUrl}/${lang}/menu`,
      languages: {
        "x-default": `${siteUrl}/menu`,
        en: `${siteUrl}/en/menu`,
        ar: `${siteUrl}/ar/menu`,
        tr: `${siteUrl}/menu`,
        ru: `${siteUrl}/ru/menu`,
        fa: `${siteUrl}/fa/menu`,
        fr: `${siteUrl}/fr/menu`,
        de: `${siteUrl}/de/menu`,
        it: `${siteUrl}/it/menu`,
        es: `${siteUrl}/es/menu`,
        zh: `${siteUrl}/zh/menu`,
        ko: `${siteUrl}/ko/menu`
      }
    },
    openGraph: {
      title: currentTitle,
      description: currentDesc,
      url: lang === "tr" ? `${siteUrl}/menu` : `${siteUrl}/${lang}/menu`,
      type: "website"
    }
  };
}

export default async function LocalizedMenuPage({ params }) {
  const { lang } = await params;
  return (
    <>
            <div data-locale={lang} className="localized-menu-wrapper">
        <MenuServer lang={lang} />
      </div>
    </>
  );
}
