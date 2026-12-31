import Link from "next/link";
import { discountCopy } from "@/i18n/discountTranslations";
import { WHATSAPP_DISCOUNT, formatWhatsAppDiscountOffer } from "@/lib/whatsappDiscount";
import WhatsAppIcon from "@/components/WhatsAppIcon";

// Offer line for home hero, menu and contact. Flat solid colors,
// percent from config, condition included in the copy itself.
// variant="pill": compact pill for the menu page (owner-approved
// shape, same as Ulaş variant 3): cream, olive/gold border, green
// WhatsApp icon, short title, small-print condition, % badge.
export default function OfferBanner({ lang = "tr", dark = false, variant = "strip" }) {
  const copy = discountCopy[lang] || discountCopy.tr;
  const menuHref = lang === "tr" ? "/menu" : `/${lang}/menu`;

  if (variant === "pill") {
    const badge =
      lang === "tr" ? `%${WHATSAPP_DISCOUNT.percent}` : `${WHATSAPP_DISCOUNT.percent}%`;
    return (
      <div className="flex items-center gap-2.5 rounded-full border border-[#9C7A3F]/60 bg-[#FAF7F0] py-2 ps-3.5 pe-2 shadow-xs">
        <span className="shrink-0 text-[#1DA851]">
          <WhatsAppIcon size={20} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[13px] sm:text-sm font-bold leading-tight text-[#2B2620]">
            {copy.pillTitle || formatWhatsAppDiscountOffer(copy.offer)}
          </span>
          <span className="block text-[10.5px] sm:text-[11px] leading-snug text-[#6B5D4F]">
            {copy.condition}
          </span>
        </span>
        <span className="shrink-0 rounded-full bg-[#4E5F4C] px-2.5 py-1 text-sm font-black text-[#F7F2E7]">
          {badge}
        </span>
      </div>
    );
  }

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
