"use client";

import React from "react";
import { MapPin, Phone, Clock, MessageCircle, Mail, Navigation } from "lucide-react";
import { useAppContext } from "@/context/AppContext";
import RestaurantMap from "@/components/RestaurantMap";
import OfferBanner from "@/components/OfferBanner";

const contactContent = {
  tr: {
    title: "İletişim",
    subtitle: "Bize ulaşın, rezervasyon yapın veya sipariş verin",
    address: "Firuzağa Camii Sok. No:1/A, Firuzağa Mah., Cihangir, Beyoğlu, İstanbul",
    addressLabel: "Adres",
    phoneLabel: "Sipariş Hattı",
    hoursLabel: "Çalışma Saatleri",
    hours: "Her gün: 09:00 - 02:00",
    whatsapp: "WhatsApp Sipariş",
    directions: "Yol Tarifi Al",
    findUs: "Bizi Bulun",
  },
  en: {
    title: "Contact",
    subtitle: "Reach out to us or place an order",
    address: "Firuzağa Camii Sok. No:1/A, Firuzağa Mah., Cihangir, Beyoğlu, Istanbul",
    addressLabel: "Address",
    phoneLabel: "Order Line",
    hoursLabel: "Working Hours",
    hours: "Daily: 9:00 AM to 2:00 AM",
    whatsapp: "WhatsApp Order",
    directions: "Get Directions",
    findUs: "Find Us",
  },
  ar: {
    title: "التواصل",
    subtitle: "تواصل معنا، احجز طاولة، أو قدّم طلبك",
    address: "فيروز آغا مح. شارع فيروز آغا جامي رقم: 1A، جيهانكير، بيوغلو، إسطنبول",
    addressLabel: "العنوان",
    phoneLabel: "خط الطلبات",
    hoursLabel: "ساعات العمل",
    hours: "يومياً: 09:00 صباحاً - 02:00 ليلاً",
    whatsapp: "اطلب عبر واتساب",
    directions: "احصل على الاتجاهات",
    findUs: "موقعنا",
  },
  fa: {
    title: "تماس با ما",
    subtitle: "برای رزرو میز، سفارش یا هرگونه سوال با ما در ارتباط باشید",
    address: "استانبول، بی اوغلو، جهانگیر، محله فیروزآقا، خیابان فیروزآقا جامی، پلاک ۱A",
    addressLabel: "آدرس",
    phoneLabel: "تلفن تماس و سفارش",
    hoursLabel: "ساعات کاری",
    hours: "همه‌روزه: ۰۹:۰۰ صبح تا ۰۲:۰۰ بامداد",
    whatsapp: "سفارش واتس‌اپ",
    directions: "مسیریابی روی نقشه",
    findUs: "ما را پیدا کنید",
  },
  fr: {
    title: "Contact",
    subtitle: "Contactez-nous, réservez ou passez commande",
    address: "Firuzağa Camii Sok. No:1/A, Firuzağa Mah., Cihangir, Beyoğlu, Istanbul",
    addressLabel: "Adresse",
    phoneLabel: "Ligne de commande",
    hoursLabel: "Horaires d'ouverture",
    hours: "Tous les jours : 09h00 - 02h00",
    whatsapp: "Commande WhatsApp",
    directions: "Itinéraire",
    findUs: "Trouvez-nous",
  },
};

export default function ContactPage() {
  const { t, lang } = useAppContext();
  const c = t.contactPage || {};

  return (
    <div className="min-h-screen bg-[#EDE3CE] text-[#2B2620] pb-16">
      {/* Header */}
      <section className="pt-12 pb-8 px-4 text-center animate-fadeInUp">
        <h1 className="text-3xl sm:text-4xl font-bold text-[#2B2620] mb-3" style={{ fontFamily: "var(--font-cairo)" }}>
          {c.title}
        </h1>
        <div className="ottoman-divider max-w-xs mx-auto my-6"></div>
        <p className="text-[#514A3C] text-sm sm:text-base font-medium max-w-md mx-auto leading-relaxed" style={{ fontFamily: "var(--font-inter)" }}>
          {c.subtitle}
        </p>
      </section>

      <div className="max-w-3xl mx-auto px-4 space-y-6">
        <OfferBanner lang={lang} />
        {/* Contact Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {/* Address */}
          <a
            href="https://www.google.com/maps/place/?q=place_id:ChIJMz3TWu23yhQRZJD_LzDM82g"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#F7F2E7] border border-[#9C7A3F]/30 rounded-xl p-6 flex items-start gap-4 hover:border-[#9C7A3F] transition-colors shadow-sm group"
          >
            <div className="w-12 h-12 rounded-md bg-[#EDE3CE] text-[#6E4F1A] flex items-center justify-center shrink-0 border border-[#9C7A3F]/20">
              <MapPin size={20} />
            </div>
            <div>
              <h3 className="font-bold text-[#2B2620] text-sm mb-1">{c.addressLabel}</h3>
              <p className="text-[#514A3C] text-sm font-medium leading-relaxed" style={{ fontFamily: "var(--font-inter)" }}>
                {c.address}
              </p>
            </div>
          </a>

          {/* Phone */}
          <a
            href="tel:+905439233696"
            className="bg-[#F7F2E7] border border-[#9C7A3F]/30 rounded-xl p-6 flex items-start gap-4 hover:border-[#9C7A3F] transition-colors shadow-sm group"
          >
            <div className="w-12 h-12 rounded-md bg-[#EDE3CE] text-[#4E5F4C] flex items-center justify-center shrink-0 border border-[#9C7A3F]/20">
              <Phone size={20} />
            </div>
            <div>
              <h3 className="font-bold text-[#2B2620] text-sm mb-1">{c.phoneLabel}</h3>
              <p className="text-[#514A3C] text-sm font-medium" style={{ fontFamily: "var(--font-inter)" }}>
                <bdi dir="ltr" className="whitespace-nowrap">+90 543 923 36 96</bdi>
              </p>
            </div>
          </a>

          {/* Hours */}
          <div
            className="bg-[#F7F2E7] border border-[#9C7A3F]/30 rounded-xl p-6 flex items-start gap-4 shadow-sm"
          >
            <div className="w-12 h-12 rounded-md bg-[#EDE3CE] text-[#6E4F1A] flex items-center justify-center shrink-0 border border-[#9C7A3F]/20">
              <Clock size={20} />
            </div>
            <div>
              <h3 className="font-bold text-[#2B2620] text-sm mb-1">{c.hoursLabel}</h3>
              <p className="text-[#514A3C] text-sm font-medium" style={{ fontFamily: "var(--font-inter)" }}>
                {c.hours}
              </p>
            </div>
          </div>
        </div>



        <a
          href={`https://wa.me/905439233696?text=${encodeURIComponent({ tr: "Merhaba, sipariş vermek istiyorum.", en: "Hello, I would like to place an order.", ar: "مرحباً، أريد تقديم طلب.", fa: "سلام، می‌خواهم سفارش بدهم.", ru: "Здравствуйте, хочу сделать заказ.", fr: "Bonjour, je souhaite passer une commande.", de: "Hallo, ich möchte bestellen.", it: "Buongiorno, vorrei fare un ordine.", es: "Hola, quiero hacer un pedido.", zh: "您好，我想点餐。", ko: "안녕하세요, 주문하고 싶습니다." }[lang] || "Hello")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-[#25D366] text-white font-bold hover:bg-[#1DA851] transition-colors"
        >
          <MessageCircle size={18} />
          <span>{c.whatsapp || "WhatsApp"}</span>
        </a>

        {/* Map */}
        <div className="pt-4">
          <h2 className="text-xl font-bold text-[#2B2620] mb-4 text-center" style={{ fontFamily: "var(--font-cairo)" }}>
            {c.findUs}
          </h2>
          <div className="rounded-xl overflow-hidden shadow-sm border border-[#9C7A3F]/30">
            <RestaurantMap showDirectionsButton={true} />
          </div>
        </div>
      </div>
    </div>
  );
}
