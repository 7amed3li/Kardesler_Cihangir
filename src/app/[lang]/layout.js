import RootShell, { rootMetadata } from "@/components/RootShell";
import { getSerpmePriceText, withSerpmePrice } from "@/lib/serpmeMetadata";

const LOCALES = ['tr', 'en', 'ar', 'ru', 'fa', 'fr', 'de', 'it', 'es', 'zh', 'ko'];

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

// Only the 11 real locales exist. Without this, any invented root slug
// (for example /siparis or /menuu) is treated as a lang value and serves
// an indexable English homepage clone with a self canonical (soft 404).
export const dynamicParams = false;

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const baseUrl = "https://www.kardeslercihangir.com";
  
  // Set accurate locales based on URL param
  const localeMap = {
    tr: 'tr_TR',
    en: 'en_US',
    ar: 'ar_SA',
    ru: 'ru_RU',
    fa: 'fa_IR',
    fr: 'fr_FR',
    de: 'de_DE',
    it: 'it_IT',
    es: 'es_ES',
    zh: 'zh_CN',
    ko: 'ko_KR'
  };

  // Localized titles per language
  const titles = {
    tr: "Kardeşler Kebap & Pide Cihangir | 1998'den Beri Geleneksel Lezzetler",
    en: "Kardeşler Kebap & Pide Cihangir | Turkish Cuisine Since 1998",
    ar: "مطعم كاردشلر كباب وبيدا جيهانغير | مأكولات تركية أصيلة منذ 1998",
    ru: "Kardeşler Kebap & Pide Cihangir | Турецкая кухня с 1998 года",
    fa: "رستوران کاردشلر کباب و پیده جهانگیر | غذای اصیل ترکی از سال ۱۹۹۸",
    fr: "Kardeşler Kebap & Pide Cihangir | Cuisine turque depuis 1998",
    de: "Kardeşler Kebap & Pide Cihangir | Türkische Küche seit 1998",
    it: "Kardeşler Kebap & Pide Cihangir | Cucina turca autentica dal 1998",
    es: "Kardeşler Kebap & Pide Cihangir | Cocina turca auténtica desde 1998",
    zh: "Kardeşler 烤肉 & 土耳其烤饼（Pide）吉汉吉尔 | 1998年至今的正宗土耳其美食",
    ko: "Kardeşler Kebap & Pide Cihangir | 1998년부터 이어온 정통 터키 요리",
  };

  // Localized descriptions per language
  const descriptions = {
    tr: "Cihangir'de 1998'den beri Kardeşler Kebap: Adana kebap, taş fırın pide, lahmacun, serpme kahvaltı, 100+ lezzet. Taksim'e 10 dakika, her gün 09:00–02:00.",
    en: "Kebab restaurant in Cihangir since 1998, ten minutes from Taksim Square: Adana kebab, stone-oven pide, lahmacun and serpme Turkish breakfast, over 100 dishes. Open daily 09:00 to 02:00.",
    ar: "مطعم كارديشلر كباب في جيهانغير منذ 1998: كباب أضنة، بيدا من الفرن الحجري، لحم بعجين وفطور تركي مشكل، أكثر من 100 طبق. عشر دقائق من ميدان تقسيم، مفتوح يوميًا 09:00 حتى 02:00.",
    ru: "Аутентичная турецкая кухня в сердце Джихангира, 10 мин от площади Таксим. 100+ блюд — Адана-кебаб, пиде, лахмаджун, турецкий завтрак. Ежедневно 09:00–02:00.",
    fa: "غذای اصیل ترکی در قلب جهانگیر، ۱۰ دقیقه از میدان تکسیم. +۱۰۰ غذا — کباب آدانا، پیده سنگی، لاهماجون، صبحانه ترکی. هر روز ۰۹:۰۰–۰۲:۰۰.",
    fr: "Cuisine turque authentique au cœur de Cihangir, à 10 min de Taksim. 100+ plats — kebab Adana, pide au four à pierre, lahmacun, petit-déjeuner turc. Ouvert 09h–02h.",
    de: "Authentische türkische Küche im Herzen von Cihangir, 10 Min. vom Taksim-Platz. 100+ Gerichte — Adana-Kebab, Steinofen-Pide, Lahmacun, türkisches Frühstück. Täglich 09:00–02:00.",
    it: "Cucina turca autentica nel cuore di Cihangir, 10 min da Piazza Taksim. 100+ piatti — Adana kebab, pide al forno in pietra, lahmacun, colazione turca. Aperto 09:00–02:00.",
    es: "Cocina turca auténtica en el corazón de Cihangir, 10 min de la Plaza Taksim. 100+ platos — kebab Adana, pide al horno de piedra, lahmacun, desayuno turco. Abierto 09:00–02:00.",
    zh: "位于吉汉吉尔中心地带的正宗土耳其美食，距塔克西姆广场10分钟。100+道菜——阿达纳烤肉、石窑烤饼（Pide）、薄饼、土耳其早餐。每天09:00–02:00。",
    ko: "지한기르 중심에서 즐기는 정통 터키 요리, 탁심 광장에서 도보 10분. 아다나 케밥, 돌 화덕 피데, 라흐마준, 터키식 아침 식사까지 100가지가 넘는 메뉴. 매일 09:00–02:00 영업합니다.",
  };
  
  const currentLocale = localeMap[lang] || 'tr_TR';
  const url = lang === "tr" ? `${baseUrl}/` : `${baseUrl}/${lang}`;

  // Serpme price from the live price database; omitted entirely when
  // the database does not answer, never a hard-coded figure.
  const priceText = await getSerpmePriceText(lang);
  const priced = withSerpmePrice(
    { title: titles[lang] || titles.en, description: descriptions[lang] || descriptions.en },
    lang,
    priceText
  );

  return {
    ...rootMetadata,
    title: priced.title,
    description: priced.description,
    alternates: {
      canonical: url,
      languages: {
        "x-default": `${baseUrl}/`,
        tr: `${baseUrl}/`,
        en: `${baseUrl}/en`,
        ar: `${baseUrl}/ar`,
        ru: `${baseUrl}/ru`,
        fa: `${baseUrl}/fa`,
        fr: `${baseUrl}/fr`,
        de: `${baseUrl}/de`,
        it: `${baseUrl}/it`,
        es: `${baseUrl}/es`,
        zh: `${baseUrl}/zh`,
        ko: `${baseUrl}/ko`,
      },
    },
    openGraph: {
      ...rootMetadata.openGraph,
      title: priced.title,
      description: priced.description,
      url: url,
      locale: currentLocale,
    },
  };
}

export default async function LangRootLayout({ children, params }) {
  const { lang } = await params;
  const locale = LOCALES.includes(lang) ? lang : 'en';
  return <RootShell locale={locale}>{children}</RootShell>;
}

