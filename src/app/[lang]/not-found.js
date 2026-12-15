"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { Utensils, Home, MessageCircle, MapPin, Compass, Globe } from "lucide-react";
import { useAppContext } from "@/context/AppContext";

const notFoundI18n = {
  tr: {
    badge: "404 Hata",
    title: "Sayfa Bulunamadı",
    subtitle: "Aradığınız lezzet başka bir masada olabilir!",
    desc: "Sayfa taşınmış veya bağlantı güncellenmiş olabilir. Endişelenmeyin, dijital menümüzden tüm geleneksel lezzetlerimizi hemen keşfedebilirsiniz:",
    menuBtn: "Menüyü İncele",
    homeBtn: "Ana Sayfaya Dön",
    whatsapp: "WhatsApp Hızlı Sipariş",
    location: "Cihangir'deki Konumumuz",
  },
  en: {
    badge: "404 Error",
    title: "Page Not Found",
    subtitle: "The dish you're looking for might be at another table!",
    desc: "The page may have been moved or updated. Don't worry, you can explore our full authentic Turkish menu right away:",
    menuBtn: "Explore Full Menu",
    homeBtn: "Return to Home",
    whatsapp: "Direct WhatsApp Order",
    location: "Find Us in Cihangir",
  },
  ar: {
    badge: "خطأ 404",
    title: "الصفحة غير متوفرة",
    subtitle: "ربما انتقل الطبق الذي تبحث عنه إلى طاولة أخرى!",
    desc: "قد يكون الرابط تم تحديثه أو نقله أثناء تحديث موقعنا. يمكنك تصفح قائمة الطعام الشاملة وطلب أشهى المشويات مباشرة:",
    menuBtn: "قائمة الطعام (المنيو)",
    homeBtn: "الصفحة الرئيسية",
    whatsapp: "طلب واتساب مباشر",
    location: "موقعنا في جيهانكير",
  },
  ru: {
    badge: "Ошибка 404",
    title: "Страница не найдена",
    subtitle: "Возможно, искомое блюдо на другом столе!",
    desc: "Страница была перемещена или обновлена. Вы можете сразу перейти к нашему полному цифровому меню:",
    menuBtn: "Открыть Меню",
    homeBtn: "На Главную",
    whatsapp: "Заказ через WhatsApp",
    location: "Наше расположение в Джихангире",
  },
  fa: {
    badge: "خطای ۴۰۴",
    title: "صفحه مورد نظر یافت نشد",
    subtitle: "شاید غذایی که به دنبال آن هستید روی میز دیگری باشد!",
    desc: "ممکن است پیوند منتقل یا به‌روزرسانی شده باشد. نگران نباشید، می‌توانید منوی کامل غذاهای اصیل ترکی ما را مشاهده کنید:",
    menuBtn: "مشاهده منوی کامل",
    homeBtn: "بازگشت به صفحه اصلی",
    whatsapp: "سفارش مستقیم واتساپ",
    location: "موقعیت ما در جهانگیر",
  },
  fr: {
    badge: "Erreur 404",
    title: "Page Introuvable",
    subtitle: "Le plat que vous cherchez est peut-être sur une autre table !",
    desc: "La page a peut-être été déplacée ou mise à jour. Découvrez dès maintenant notre menu turc authentique :",
    menuBtn: "Explorer le Menu",
    homeBtn: "Retour à l'Accueil",
    whatsapp: "Commande directe WhatsApp",
    location: "Notre adresse à Cihangir",
  },
  de: {
    badge: "404 Fehler",
    title: "Seite nicht gefunden",
    subtitle: "Das gesuchte Gericht steht vielleicht an einem anderen Tisch!",
    desc: "Die Seite wurde möglicherweise verschoben oder aktualisiert. Entdecken Sie jetzt unsere traditionelle türkische Speisekarte:",
    menuBtn: "Speisekarte ansehen",
    homeBtn: "Zur Startseite",
    whatsapp: "WhatsApp Schnellbestellung",
    location: "Unser Standort in Cihangir",
  },
  it: {
    badge: "Errore 404",
    title: "Pagina Non Trovata",
    subtitle: "Il piatto che cerchi potrebbe essere su un altro tavolo!",
    desc: "La pagina potrebbe essere stata spostata o aggiornata. Scopri subito il nostro menu tradizionale turco:",
    menuBtn: "Esplora il Menu",
    homeBtn: "Torna alla Home",
    whatsapp: "Ordine rapido WhatsApp",
    location: "La nostra posizione a Cihangir",
  },
  es: {
    badge: "Error 404",
    title: "Página No Encontrada",
    subtitle: "¡El plato que buscas podría estar en otra mesa!",
    desc: "Es posible que la página se haya movido o actualizado. Descubra de inmediato nuestro menú tradicional turco:",
    menuBtn: "Explorar el Menú",
    homeBtn: "Volver al Inicio",
    whatsapp: "Pedido rápido por WhatsApp",
    location: "Nuestra ubicación en Cihangir",
  },
  zh: {
    badge: "404 错误",
    title: "页面未找到",
    subtitle: "您寻找的美食可能在另一张餐桌上！",
    desc: "页面可能已被移动或更新。无需担心，您可以立即浏览我们正宗的土耳其菜单：",
    menuBtn: "浏览完整菜单",
    homeBtn: "返回首页",
    whatsapp: "WhatsApp 快速订购",
    location: "我们在吉汉吉尔的地址",
  },
  ko: {
    badge: "404 오류",
    title: "페이지를 찾을 수 없습니다",
    subtitle: "찾으시는 요리가 다른 테이블에 있을지도 몰라요!",
    desc: "페이지가 이동되었거나 주소가 바뀌었을 수 있습니다. 정통 터키 메뉴를 바로 확인해 보세요:",
    menuBtn: "전체 메뉴 보기",
    homeBtn: "홈으로 돌아가기",
    whatsapp: "WhatsApp으로 빠르게 주문하기",
    location: "지한기르 매장 위치",
  },
};

export default function NotFound() {
  const { lang, changeLang } = useAppContext();
  const t = notFoundI18n[lang] || notFoundI18n.tr;

  useEffect(() => {
    document.title = `${t.title} | Kardeşler Kebap Cihangir`;
  }, [t.title]);
  const isRTL = lang === "ar" || lang === "fa";

  const languages = [
    { code: "tr", label: "TR" },
    { code: "en", label: "EN" },
    { code: "ar", label: "العربية" },
    { code: "ru", label: "RU" },
    { code: "fa", label: "فارسی" },
    { code: "fr", label: "FR" },
    { code: "de", label: "DE" },
    { code: "it", label: "IT" },
    { code: "es", label: "ES" },
    { code: "zh", label: "中文" },
    { code: "ko", label: "한국어" },
  ];

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-16 text-center bg-[#EDE3CE]" dir={isRTL ? "rtl" : "ltr"}>
      <div className="max-w-lg mx-auto space-y-6 bg-[#F7F2E7] p-8 sm:p-10 rounded-xl border border-[#9C7A3F]/30 shadow-sm relative overflow-hidden">

        {/* 404 Badge & Language Selector */}
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md bg-[#9C7A3F]/15 border border-[#9C7A3F]/30 text-[#6E4F1A] text-xs font-bold tracking-widest uppercase">
            <Compass size={14} className="animate-spin" style={{ animationDuration: "12s" }} />
            <span>{t.badge}</span>
          </div>

          {/* Inline Language Selector */}
          <div className="inline-flex items-center gap-1 bg-[#EDE3CE] p-1 rounded-md border border-[#9C7A3F]/30">
            <Globe size={13} className="text-[#6E4F1A] ms-1.5 me-0.5" />
            {languages.map((l) => (
              <button
                key={l.code}
                onClick={() => changeLang(l.code)}
                className={`px-2 py-0.5 rounded-md text-[11px] font-bold transition-colors ${
                  lang === l.code
                    ? "bg-[#4E5F4C] text-[#EAF0E6]"
                    : "text-[#514A3C] hover:text-[#2B2620]"
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>

        {/* Big Heading */}
        <div className="space-y-2 pt-2">
          <h1
            className="text-3xl sm:text-4xl font-black text-[#2B2620]"
            style={{ fontFamily: isRTL ? "var(--font-cairo)" : "var(--font-inter)" }}
          >
            {t.title}
          </h1>
          <p className="text-sm sm:text-base text-[#6E4F1A] font-bold">
            {t.subtitle}
          </p>
          <p className="text-xs sm:text-sm text-[#514A3C] leading-relaxed font-medium pt-2 max-w-md mx-auto">
            {t.desc}
          </p>
        </div>

        {/* Quick Action Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4">
          <Link
            href="/menu"
            className="flex items-center justify-center gap-2 px-5 py-3.5 rounded-md bg-[#4E5F4C] hover:bg-[#3D4B3B] text-[#EAF0E6] font-bold text-xs uppercase tracking-wider transition-colors shadow-sm"
          >
            <Utensils size={17} />
            <span>{t.menuBtn}</span>
          </Link>

          <Link
            href="/"
            className="flex items-center justify-center gap-2 px-5 py-3.5 rounded-md bg-[#F7F2E7] hover:bg-[#EDE3CE] border border-[#9C7A3F]/30 text-[#2B2620] font-bold text-xs uppercase tracking-wider transition-colors"
          >
            <Home size={17} />
            <span>{t.homeBtn}</span>
          </Link>
        </div>

        {/* Secondary Links: WhatsApp & Map */}
        <div className="pt-4 border-t border-teal-dim/20 flex items-center justify-center gap-6 text-xs text-cream-dim flex-wrap">
          <a
            href="https://wa.me/905439233696"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 hover:text-[#25D366] transition-colors"
          >
            <MessageCircle size={15} className="text-[#25D366]" />
            <span>{t.whatsapp}</span>
          </a>
          <span className="opacity-30">&bull;</span>
          <Link
            href="/contact"
            className="flex items-center gap-1.5 hover:text-gold transition-colors"
          >
            <MapPin size={15} className="text-copper" />
            <span>{t.location}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
