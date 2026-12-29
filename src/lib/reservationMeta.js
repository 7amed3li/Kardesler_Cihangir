const BASE = "https://www.kardeslercihangir.com";
export const RESERVATION_LOCALES = ["tr", "en", "ar", "ru", "fa", "fr", "de", "it", "es", "zh", "ko"];

export function reservationPath(lang) {
  return lang === "tr" ? "/rezervasyon" : `/${lang}/rezervasyon`;
}

const META = {
  tr: { title: "Masa Rezervasyonu | Kardeşler Kebap Cihangir", description: "Kardeşler Cihangir'de masanızı hemen ayırtın. Her gün 09:00–02:00, Taksim'e 10 dakika." },
  en: { title: "Table Reservation | Kardeşler Kebap Cihangir", description: "Reserve your table at Kardeşler Cihangir. Open daily 09:00–02:00, ten minutes from Taksim." },
  ar: { title: "حجز طاولة | مطعم كاردشلر جيهانغير", description: "احجز طاولتك في مطعم كاردشلر جيهانغير. مفتوح يوميًا 09:00 حتى 02:00، عشر دقائق من تقسيم." },
  ru: { title: "Бронирование столика | Kardeşler Kebap Cihangir", description: "Забронируйте столик в Kardeşler Cihangir. Ежедневно 09:00–02:00, десять минут от Таксима." },
  fa: { title: "رزرو میز | رستوران کاردشلر جهانگیر", description: "میز خود را در رستوران کاردشلر جهانگیر رزرو کنید. هر روز ۰۹:۰۰ تا ۰۲:۰۰، ده دقیقه از تکسیم." },
  fr: { title: "Réservation de table | Kardeşler Kebap Cihangir", description: "Réservez votre table chez Kardeşler Cihangir. Ouvert tous les jours 09h–02h, à dix minutes de Taksim." },
  de: { title: "Tischreservierung | Kardeşler Kebap Cihangir", description: "Reservieren Sie Ihren Tisch im Kardeşler Cihangir. Täglich 09:00–02:00, zehn Minuten vom Taksim." },
  it: { title: "Prenotazione tavolo | Kardeşler Kebap Cihangir", description: "Prenota il tuo tavolo da Kardeşler Cihangir. Aperto ogni giorno 09:00–02:00, a dieci minuti da Taksim." },
  es: { title: "Reserva de mesa | Kardeşler Kebap Cihangir", description: "Reserva tu mesa en Kardeşler Cihangir. Abierto todos los días 09:00–02:00, a diez minutos de Taksim." },
  zh: { title: "餐位预订 | Kardeşler 烤肉吉汉吉尔", description: "在 Kardeşler Cihangir 预订餐位。每天 09:00–02:00，距塔克西姆十分钟。" },
  ko: { title: "테이블 예약 | Kardeşler Kebap Cihangir", description: "Kardeşler Cihangir에서 테이블을 예약하세요. 매일 09:00–02:00, 탁심에서 10분 거리입니다." },
};

export function reservationMetadata(lang) {
  const m = META[lang] || META.en;
  const languages = { "x-default": `${BASE}/rezervasyon` };
  for (const loc of RESERVATION_LOCALES) languages[loc] = `${BASE}${reservationPath(loc)}`;
  return {
    title: m.title,
    description: m.description,
    alternates: { canonical: `${BASE}${reservationPath(lang)}`, languages },
    openGraph: { title: m.title, description: m.description, url: `${BASE}${reservationPath(lang)}`, type: "website" },
  };
}
