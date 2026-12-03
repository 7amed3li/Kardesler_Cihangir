"use client";

import React from "react";
import { Star, ExternalLink, ShieldCheck } from "lucide-react";
import { reviewsList, platforms } from "../data/reviewsData";

const uiTexts = {
  ar: {
    badge: "تقييمات موثقة ومباشرة من ضيوفنا",
    title: "آراء حقيقية لضيوف مطعم كارديشلر",
    subtitle: "تقييمات حقيقية مسجلة على خرائط Google Maps ومنصات التوصيل الرسمية. انقر على أي تقييم للتحقق منه:",
    verifiedBadge: "تقييم معتمد على Google",
    viewAllReviews: "قراءة كافة التقييمات على خرائط Google Maps (+1280 تقييم)",
    verifyReview: "التحقق من المصدر",
  },
  en: {
    badge: "Authentic & Verified Guest Reviews",
    title: "What Our Real Guests Say",
    subtitle: "Genuine reviews recorded on Google Maps and official platforms. Click any review to verify directly on the source:",
    verifiedBadge: "Verified on Google",
    viewAllReviews: "Read all 1,280+ reviews on Google Maps",
    verifyReview: "Verify on Google",
  },
  tr: {
    badge: "Doğrulanmış Misafir Yorumları",
    title: "Misafirlerimiz Ne Diyor?",
    subtitle: "Google Maps ve resmi sipariş platformlarındaki gerçek yorumlar. Kaynağında doğrulamak için tıklayın:",
    verifiedBadge: "Google'da Doğrulandı",
    viewAllReviews: "Google Maps'teki 1.280+ yorumun tümünü oku",
    verifyReview: "Yorumu İncele",
  },
  ru: {
    badge: "Проверенные отзывы гостей",
    title: "Что говорят наши гости?",
    subtitle: "Реальные отзывы с Google Maps и официальных платформ. Нажмите, чтобы проверить источник:",
    verifiedBadge: "Проверено на Google",
    viewAllReviews: "Читать все 1 280+ отзывов на Google Maps",
    verifyReview: "Проверить отзыв",
  },
  fa: {
    badge: "نظرات تایید شده و واقعی مهمانان",
    title: "دیدگاه مهمانان ما در گوگل مپ",
    subtitle: "نظرات واقعی ثبت شده در Google Maps و پلتفرم‌های معتبر. برای مشاهده و تایید روی هر نظر کلیک کنید:",
    verifiedBadge: "تایید شده در گوگل",
    viewAllReviews: "مشاهده تمام ۱۲۸۰+ نظر در گوگل مپ",
    verifyReview: "مشاهده در گوگل مپ",
  },
  fr: {
    badge: "Avis Vérifiés et Authentiques",
    title: "Ce que disent nos clients",
    subtitle: "Avis réels déposés sur Google Maps et plateformes officielles. Cliquez pour vérifier la source :",
    verifiedBadge: "Vérifié sur Google",
    viewAllReviews: "Lire tous les 1 280+ avis sur Google Maps",
    viewAllGoogle: "Lire tous les avis",
    verifyReview: "Vérifier la source",
  },
  de: {
    badge: "Authentische und verifizierte Gästebewertungen",
    title: "Was unsere echten Gäste sagen",
    subtitle: "Echte Bewertungen auf Google Maps und offiziellen Plattformen. Klicken Sie auf eine Bewertung, um sie direkt an der Quelle zu überprüfen:",
    verifiedBadge: "Auf Google verifiziert",
    viewAllReviews: "Alle 1.280+ Bewertungen auf Google Maps lesen",
    viewAllGoogle: "Alle Bewertungen lesen",
    verifyReview: "Auf Google prüfen",
  },
  it: {
    badge: "Recensioni degli ospiti autentiche e verificate",
    title: "Cosa dicono i nostri ospiti",
    subtitle: "Recensioni autentiche registrate su Google Maps e piattaforme ufficiali. Clicca su qualsiasi recensione per verificarla direttamente alla fonte:",
    verifiedBadge: "Verificato su Google",
    viewAllReviews: "Leggi tutte le 1.280+ recensioni su Google Maps",
    viewAllGoogle: "Leggi tutte le recensioni",
    verifyReview: "Verifica su Google",
  },
  es: {
    badge: "Reseñas de huéspedes auténticas y verificadas",
    title: "Lo que dicen nuestros comensales reales",
    subtitle: "Reseñas genuinas registradas en Google Maps y plataformas oficiales. Haz clic en cualquier reseña para verificarla directamente en la fuente:",
    verifiedBadge: "Verificado en Google",
    viewAllReviews: "Leer las más de 1.280 reseñas en Google Maps",
    viewAllGoogle: "Leer todas las reseñas",
    verifyReview: "Verificar en Google",
  },
  zh: {
    badge: "真实经过验证的宾客评价",
    title: "我们真实宾客的心声",
    subtitle: "记录在 Google 地图和官方平台上的真实评价。点击任意评价可在源网站直接核实：",
    verifiedBadge: "Google 已核实",
    viewAllReviews: "在 Google 地图上阅读全部 1,280+ 条评价",
    viewAllGoogle: "阅读所有评价",
    verifyReview: "在 Google 上核实",
  },
  ko: {
    badge: "검증된 실제 손님 리뷰",
    title: "실제 손님들의 이야기",
    subtitle: "Google 지도와 공식 플랫폼에 기록된 실제 리뷰예요. 리뷰를 누르면 출처에서 바로 확인할 수 있어요:",
    verifiedBadge: "Google에서 검증됨",
    viewAllReviews: "Google 지도에서 1,280개 이상의 리뷰 모두 읽기",
    viewAllGoogle: "모든 리뷰 읽기",
    verifyReview: "Google에서 확인하기",
  },
};

export default function LandingVerifiedReviews({ currentLocale = "ar" }) {
  const texts = uiTexts[currentLocale] || uiTexts.en;

  // Pick top 3 verified google reviews from reviewsList
  const googleReviews = reviewsList.filter((r) => r.platform === "google").slice(0, 3);
  const googlePlatform = platforms.find((p) => p.id === "google") || {
    link: "https://www.google.com/maps/place/?q=place_id:ChIJMz3TWu23yhQRZJD_LzDM82g",
    rating: "4.6",
    reviewsCount: "1,280+",
  };

  return (
    <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto space-y-10">
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-md bg-[#9C7A3F]/15 border border-[#9C7A3F]/30 text-[#9C7A3F] text-xs font-bold uppercase tracking-wider">
          <Star size={13} className="text-[#9C7A3F] fill-[#9C7A3F]" />
          <span>{texts.badge}</span>
        </div>
        <h2
          className="text-2xl sm:text-3xl md:text-4xl font-black text-[#2B2620]"
          style={{ fontFamily: "var(--font-cairo)" }}
        >
          {texts.title}
        </h2>
        <div className="h-0.5 w-20 bg-[#9C7A3F]/30 mx-auto"></div>
        <p className="text-[#7A7364] text-xs sm:text-sm font-medium leading-relaxed">
          {texts.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
        {googleReviews.map((review) => {
          const reviewText = review.text[currentLocale] || review.text.en;
          const reviewDate = review.date[currentLocale] || review.date.en;
          const reviewTag = review.tag?.[currentLocale] || review.tag?.en;

          return (
            <div
              key={review.id}
              className="p-5 sm:p-6 rounded-xl bg-[#F7F2E7] border border-[#9C7A3F]/30 shadow-sm flex flex-col justify-between space-y-4 hover:border-[#9C7A3F] transition-colors group"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-[#9C7A3F]">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} size={14} className="fill-[#9C7A3F]" />
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-[#EDE3CE] text-[#2B2620] border border-[#9C7A3F]/30 text-[10px] font-bold">
                    <ShieldCheck size={11} className="text-[#4E5F4C]" />
                    <span>Google Maps</span>
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-[#2B2620] italic font-medium leading-relaxed">
                  &ldquo;{reviewText}&rdquo;
                </p>
              </div>

              <div className="pt-4 border-t border-[#9C7A3F]/20 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-md bg-[#EDE3CE] border border-[#9C7A3F]/30 text-[#9C7A3F] flex items-center justify-center font-bold text-xs">
                    {review.initial}
                  </div>
                  <div>
                    <h4 className="text-[#2B2620] font-bold text-xs sm:text-sm">{review.author}</h4>
                    <span className="text-[10px] text-[#7A7364] font-medium">
                      {reviewTag ? `${reviewTag} • ` : ""}{reviewDate}
                    </span>
                  </div>
                </div>

                <a
                  href={googlePlatform.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] text-[#9C7A3F] hover:text-[#2B2620] flex items-center gap-1 font-semibold group-hover:underline underline-offset-2 transition-colors"
                >
                  <span>{texts.verifyReview}</span>
                  <ExternalLink size={11} />
                </a>
              </div>
            </div>
          );
        })}
      </div>

      <div className="text-center pt-2">
        <a
          href={googlePlatform.link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3.5 rounded-xl bg-ink/90 border border-gold/30 text-cream hover:border-gold hover:text-gold text-xs sm:text-sm font-bold transition-all shadow-lg hover:scale-[1.01]"
        >
          <div className="flex items-center gap-1 text-gold">
            <Star size={14} className="fill-gold" />
            <span>4.6</span>
          </div>
          <span>•</span>
          <span>{texts.viewAllReviews}</span>
          <ExternalLink size={14} />
        </a>
      </div>
    </section>
  );
}
