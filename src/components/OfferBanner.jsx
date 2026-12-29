import Link from "next/link";
import { discountCopy } from "@/i18n/discountTranslations";
import { formatWhatsAppDiscountOffer } from "@/lib/whatsappDiscount";

// Offer line for home hero, menu and contact. Flat solid colors,
// percent from config, condition included in the copy itself.
export default function OfferBanner({ lang = "tr", dark = false }) {
  const copy = discountCopy[lang] || discountCopy.tr;
  const menuHref = lang === "tr" ? "/menu" : `/${lang}/menu`;
  return (
    <Link
      href={menuHref}
      className={
        dark
          ? "inline-block rounded-xl bg-[#F7F2E7] px-5 py-3 text-center text-sm sm:text-base font-bold text-[#4E5F4C] shadow-sm hover:bg-white"
          : "block rounded-xl bg-[#4E5F4C] px-5 py-3.5 text-center text-sm sm:text-base font-bold text-[#F7F2E7] hover:bg-[#3D4B3B]"
      }
    >
      {formatWhatsAppDiscountOffer(copy.offer)}
    </Link>
  );
}
