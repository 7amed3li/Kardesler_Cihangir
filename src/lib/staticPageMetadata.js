import { RESTAURANT_INFO } from "@/data/breakfastConfig";
import { ARTICLE_LOCALES, ARTICLE_OG_LOCALES } from "@/lib/articleMetadata";

// Titles reuse the existing localized H1 of each page. Descriptions use
// only facts already on the site: since 1998, the Cihangir address,
// daily hours 09:00 to 02:00, and the published phone number.
const PAGES = {
  about: {
    tr: {
      metaTitle: "Hakkımızda | Kardeşler Kebap Cihangir",
      metaDescription:
        "1998'den beri Cihangir'de Kardeşler Kebap: babadan oğula aile geleneği, zırhla çekilen et ve taş fırın. Firuzağa Camii Sok. No:1/A, Taksim'e beş dakika.",
    },
    en: {
      metaTitle: "About Us | Kardeşler Kebap Cihangir",
      metaDescription:
        "Kardeşler Kebap in Cihangir since 1998: a family tradition passed from father to son, hand-minced meat and a stone oven. Firuzağa Camii Sok. No:1/A, five minutes from Taksim.",
    },
    ar: {
      metaTitle: "من نحن | كارديشلر كباب جيهانكير",
      metaDescription:
        "كارديشلر كباب في جيهانكير منذ 1998: تقليد عائلي يتوارثه الأبناء عن الآباء، لحم مفروم يدويًا وفرن حجري. شارع فيروز آغا جامي رقم 1/A، خمس دقائق من تقسيم.",
    },
    ru: {
      metaTitle: "О нас | Kardeşler Kebap, Джихангир",
      metaDescription:
        "Kardeşler Kebap в Джихангире с 1998 года: семейная традиция от отца к сыну, мясо ручной рубки и каменная печь. Firuzağa Camii Sok. No:1/A, пять минут от Таксима.",
    },
    fa: {
      metaTitle: "درباره ما | رستوران کاردشلر کباب جهانگیر",
      metaDescription:
        "رستوران کاردشلر کباب در جهانگیر از سال ۱۹۹۸: سنتی خانوادگی از پدر به پسر، گوشت خرد شده با دست و تنور سنگی. خیابان فیروزآقا جامی پلاک ۱/A، پنج دقیقه از تکسیم.",
    },
    fr: {
      metaTitle: "À Propos | Kardeşler Kebap Cihangir",
      metaDescription:
        "Kardeşler Kebap à Cihangir depuis 1998 : une tradition familiale de père en fils, viande hachée à la main et four à pierre. Firuzağa Camii Sok. No:1/A, à cinq minutes de Taksim.",
    },
    de: {
      metaTitle: "Über Uns | Kardeşler Kebap Cihangir",
      metaDescription:
        "Kardeşler Kebap in Cihangir seit 1998: Familientradition vom Vater zum Sohn, handgehacktes Fleisch und Steinofen. Firuzağa Camii Sok. No:1/A, fünf Minuten vom Taksim-Platz.",
    },
    it: {
      metaTitle: "Chi Siamo | Kardeşler Kebap Cihangir",
      metaDescription:
        "Kardeşler Kebap a Cihangir dal 1998: tradizione di famiglia da padre in figlio, carne tritata a mano e forno a pietra. Firuzağa Camii Sok. No:1/A, cinque minuti da Taksim.",
    },
    es: {
      metaTitle: "Nosotros | Kardeşler Kebap Cihangir",
      metaDescription:
        "Kardeşler Kebap en Cihangir desde 1998: tradición familiar de padre a hijo, carne picada a mano y horno de piedra. Firuzağa Camii Sok. No:1/A, a cinco minutos de Taksim.",
    },
    zh: {
      metaTitle: "关于我们 | Kardeşler 烤肉餐厅 吉汉吉尔",
      metaDescription:
        "Kardeşler 烤肉餐厅自1998年起位于吉汉吉尔：父子相传的家族传统，手工剁肉与石窑。Firuzağa Camii Sok. No:1/A，距塔克西姆广场五分钟。",
    },
    ko: {
      metaTitle: "소개 | Kardeşler 케밥 지한기르",
      metaDescription:
        "1998년부터 지한기르에 있는 Kardeşler 케밥: 아버지에서 아들로 이어지는 가족 전통, 손으로 다진 고기와 돌 화덕. Firuzağa Camii Sok. No:1/A, 탁심 광장에서 도보 5분.",
    },
  },
  contact: {
    tr: {
      metaTitle: "İletişim | Kardeşler Kebap Cihangir",
      metaDescription:
        "Kardeşler Kebap iletişim: Firuzağa Camii Sok. No:1/A, Cihangir, Beyoğlu. Telefon ve WhatsApp +90 543 923 36 96. Her gün 09.00 ile 02.00 arası açık.",
    },
    en: {
      metaTitle: "Contact | Kardeşler Kebap Cihangir",
      metaDescription:
        "Contact Kardeşler Kebap: Firuzağa Camii Sok. No:1/A, Cihangir, Beyoğlu. Phone and WhatsApp +90 543 923 36 96. Open daily 09:00 to 02:00.",
    },
    ar: {
      metaTitle: "التواصل | كارديشلر كباب جيهانكير",
      metaDescription:
        "تواصل مع كارديشلر كباب: شارع فيروز آغا جامي رقم 1/A، جيهانكير، بيوغلو. الهاتف وواتساب ‎+90 543 923 36 96. مفتوح يوميًا 09:00 حتى 02:00.",
    },
    ru: {
      metaTitle: "Контакты | Kardeşler Kebap, Джихангир",
      metaDescription:
        "Контакты Kardeşler Kebap: Firuzağa Camii Sok. No:1/A, Джихангир, Бейоглу. Телефон и WhatsApp +90 543 923 36 96. Открыто ежедневно 09:00–02:00.",
    },
    fa: {
      metaTitle: "تماس با ما | رستوران کاردشلر کباب جهانگیر",
      metaDescription:
        "تماس با رستوران کاردشلر کباب: خیابان فیروزآقا جامی پلاک ۱/A، جهانگیر، بی‌اوغلو. تلفن و واتس‌اپ ‎+90 543 923 36 96. هر روز ۰۹:۰۰ تا ۰۲:۰۰ باز است.",
    },
    fr: {
      metaTitle: "Contact | Kardeşler Kebap Cihangir",
      metaDescription:
        "Contact Kardeşler Kebap : Firuzağa Camii Sok. No:1/A, Cihangir, Beyoğlu. Téléphone et WhatsApp +90 543 923 36 96. Ouvert tous les jours de 09h à 02h.",
    },
    de: {
      metaTitle: "Kontakt | Kardeşler Kebap Cihangir",
      metaDescription:
        "Kontakt Kardeşler Kebap: Firuzağa Camii Sok. No:1/A, Cihangir, Beyoğlu. Telefon und WhatsApp +90 543 923 36 96. Täglich 09:00–02:00 geöffnet.",
    },
    it: {
      metaTitle: "Contatti | Kardeşler Kebap Cihangir",
      metaDescription:
        "Contatti Kardeşler Kebap: Firuzağa Camii Sok. No:1/A, Cihangir, Beyoğlu. Telefono e WhatsApp +90 543 923 36 96. Aperto ogni giorno 09:00–02:00.",
    },
    es: {
      metaTitle: "Contacto | Kardeşler Kebap Cihangir",
      metaDescription:
        "Contacto Kardeşler Kebap: Firuzağa Camii Sok. No:1/A, Cihangir, Beyoğlu. Teléfono y WhatsApp +90 543 923 36 96. Abierto todos los días 09:00–02:00.",
    },
    zh: {
      metaTitle: "联系我们 | Kardeşler 烤肉餐厅 吉汉吉尔",
      metaDescription:
        "Kardeşler 烤肉餐厅联系方式：Firuzağa Camii Sok. No:1/A, Cihangir, Beyoğlu。电话与 WhatsApp +90 543 923 36 96。每天09:00–02:00营业。",
    },
    ko: {
      metaTitle: "연락처 | Kardeşler 케밥 지한기르",
      metaDescription:
        "Kardeşler 케밥 연락처: Firuzağa Camii Sok. No:1/A, Cihangir, Beyoğlu. 전화와 WhatsApp +90 543 923 36 96. 매일 09:00–02:00 영업합니다.",
    },
  },
  kvkk: {
    tr: {
      metaTitle: "KVKK Aydınlatma Metni | Kardeşler Kebap Cihangir",
      metaDescription:
        "Kardeşler Kebap kişisel verilerin korunmasına ilişkin aydınlatma metni ve gizlilik politikası.",
    },
    en: {
      metaTitle: "Privacy Notice (KVKK) | Kardeşler Kebap Cihangir",
      metaDescription:
        "Kardeşler Kebap information notice on the protection of personal data and privacy policy.",
    },
    ar: {
      metaTitle: "نص الإفصاح بشأن حماية البيانات الشخصية | كارديشلر كباب جيهانكير",
      metaDescription:
        "نص الإفصاح بشأن حماية البيانات الشخصية وسياسة الخصوصية لمطعم كارديشلر كباب.",
    },
    ru: {
      metaTitle: "Уведомление о защите персональных данных | Kardeşler Kebap",
      metaDescription:
        "Информационное уведомление Kardeşler Kebap об обработке персональных данных и политике конфиденциальности.",
    },
    fa: {
      metaTitle: "متن اطلاع‌رسانی حفاظت از داده‌های شخصی | رستوران کاردشلر",
      metaDescription:
        "متن اطلاع‌رسانی رستوران کاردشلر کباب درباره حفاظت از داده‌های شخصی و سیاست حریم خصوصی.",
    },
    fr: {
      metaTitle: "Notice d'information sur les données personnelles | Kardeşler Kebap",
      metaDescription:
        "Notice d'information de Kardeşler Kebap sur la protection des données personnelles et politique de confidentialité.",
    },
    de: {
      metaTitle: "Aufklärungstext zum Schutz personenbezogener Daten | Kardeşler Kebap",
      metaDescription:
        "Aufklärungstext von Kardeşler Kebap zum Schutz personenbezogener Daten und Datenschutzerklärung.",
    },
    it: {
      metaTitle: "Informativa sulla protezione dei dati personali | Kardeşler Kebap",
      metaDescription:
        "Informativa di Kardeşler Kebap sulla protezione dei dati personali e politica sulla privacy.",
    },
    es: {
      metaTitle: "Texto informativo sobre protección de datos personales | Kardeşler Kebap",
      metaDescription:
        "Texto informativo de Kardeşler Kebap sobre la protección de datos personales y política de privacidad.",
    },
    zh: {
      metaTitle: "个人数据保护信息告知文本 | Kardeşler 烤肉餐厅",
      metaDescription: "Kardeşler 烤肉餐厅个人数据保护信息告知文本与隐私政策。",
    },
    ko: {
      metaTitle: "개인정보 보호 안내문 | Kardeşler 케밥",
      metaDescription:
        "Kardeşler 케밥 개인정보 보호에 관한 안내문 및 개인정보 처리방침입니다.",
    },
  },
};

// Metadata for the static about/contact/kvkk pages. These pages are
// client components, so the metadata lives in their segment layout.
// Without it they inherited the homepage title and canonical from the
// [lang] layout. canonicalPath overrides the URL for the root (site)
// variants, which serve the Turkish page at /about, /contact, /kvkk.
export function buildStaticPageMetadata(slug, lang, canonicalPath) {
  const siteUrl = RESTAURANT_INFO.siteUrl;
  const translations = PAGES[slug];
  const t = translations[lang] || translations.en;
  const url = canonicalPath
    ? `${siteUrl}${canonicalPath}`
    : lang === "tr"
      ? `${siteUrl}/${slug}`
      : `${siteUrl}/${lang}/${slug}`;

  const languages = { "x-default": `${siteUrl}/${slug}` };
  for (const locale of ARTICLE_LOCALES) {
    languages[locale] = locale === "tr" ? `${siteUrl}/${slug}` : `${siteUrl}/${locale}/${slug}`;
  }

  return {
    title: t.metaTitle,
    description: t.metaDescription,
    alternates: {
      canonical: url,
      languages,
    },
    openGraph: {
      title: t.metaTitle,
      description: t.metaDescription,
      url,
      siteName: RESTAURANT_INFO.name,
      locale: ARTICLE_OG_LOCALES[lang] || "en_US",
      type: "website",
    },
  };
}
