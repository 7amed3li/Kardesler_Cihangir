"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { X, ArrowRight, ArrowLeft } from "lucide-react";
import { useAppContext } from "@/context/AppContext";
import { discountCopy } from "@/i18n/discountTranslations";
import { WHATSAPP_DISCOUNT, formatWhatsAppDiscountOffer } from "@/lib/whatsappDiscount";

const DISMISS_KEY = "kardesler-offer-popup-dismissed-until";
const SESSION_KEY = "kardesler-offer-popup-shown";

// Approved card design (2026-12-30) recreated as HTML/CSS: cream
// ground, 1998 seal, arch photo, big percent and word, site line,
// condition small print, CTA with arrow and no link capsule.
export default function OfferPopup() {
  const pathname = usePathname() || "/";
  const { lang } = useAppContext();
  const [open, setOpen] = useState(false);
  const closeRef = useRef(null);
  const copy = discountCopy[lang] || discountCopy.tr;
  const rtl = lang === "ar" || lang === "fa";
  const menuHref = lang === "tr" ? "/menu" : `/${lang}/menu`;
  const percentText =
    lang === "tr" ? `%${WHATSAPP_DISCOUNT.percent}` : `${WHATSAPP_DISCOUNT.percent}%`;

  const dismiss = useCallback((rememberDays = 14) => {
    setOpen(false);
    try {
      sessionStorage.setItem(SESSION_KEY, "1");
      if (rememberDays > 0) {
        localStorage.setItem(
          DISMISS_KEY,
          String(Date.now() + rememberDays * 24 * 60 * 60 * 1000)
        );
      }
    } catch {}
  }, []);

  useEffect(() => {
    if (pathname.startsWith("/admin")) return undefined;
    let dismissedUntil = 0;
    let shown = false;
    try {
      dismissedUntil = Number(localStorage.getItem(DISMISS_KEY) || 0);
      shown = sessionStorage.getItem(SESSION_KEY) === "1";
    } catch {}
    if (shown || dismissedUntil > Date.now()) return undefined;

    let done = false;
    const show = () => {
      if (done) return;
      done = true;
      try {
        sessionStorage.setItem(SESSION_KEY, "1");
      } catch {}
      setOpen(true);
    };
    const timer = window.setTimeout(show, 12000);
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max > 0 && window.scrollY / max >= 0.5) show();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    };
  }, [pathname]);

  useEffect(() => {
    if (!open) return undefined;
    closeRef.current?.focus();
    const onKey = (event) => {
      if (event.key === "Escape") dismiss();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, dismiss]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[99997] flex items-center justify-center bg-black/70 p-4"
      onClick={() => dismiss()}
      role="dialog"
      aria-modal="true"
      aria-label={formatWhatsAppDiscountOffer(copy.offer)}
    >
      <div
        dir={rtl ? "rtl" : "ltr"}
        className="relative w-full max-w-[420px] max-h-[92dvh] overflow-y-auto rounded-2xl bg-[#EDE3CE] text-[#2B2620] px-6 pt-7 pb-6 text-center shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeRef}
          type="button"
          onClick={() => dismiss()}
          aria-label={copy.close}
          className="absolute top-3 end-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#F7F2E7] text-[#2B2620] border border-[#9C7A3F]/30 hover:bg-white"
        >
          <X size={18} />
        </button>

        <div className="mx-auto mb-3 flex h-[92px] w-[92px] flex-col items-center justify-center rounded-full border-[3px] border-[#9C7A3F] outline outline-2 outline-offset-4 outline-[#9C7A3F] bg-[#F7F2E7] text-[#7A5A24]">
          <span className="text-[11px] tracking-[4px] text-[#9C7A3F] leading-none">✦ ✦ ✦</span>
          <span className="text-[27px] font-bold leading-tight" style={{ fontFamily: "Georgia, serif" }}>
            1998
          </span>
          <span className="text-[10px] font-bold tracking-[3px] text-[#A0422E] leading-none">
            DEN BERİ
          </span>
        </div>

        <p className="text-[30px] font-bold tracking-[2px] leading-none" style={{ fontFamily: "Georgia, serif" }}>
          KARDEŞLER
        </p>
        <p className="mt-1.5 text-[12px] font-semibold tracking-[6px] text-[#4E5F4C]">
          KEBAP &amp; BREAKFAST
        </p>
        <p className="mt-3 text-[11px] font-bold tracking-[3px] text-[#A0422E]">{copy.tag}</p>

        <div className="relative mt-4 h-[190px] overflow-hidden rounded-t-[160px] rounded-b-xl border-[3px] border-[#9C7A3F]">
          <Image
            src="/images/27-Karisik-Kebap_1.webp"
            alt={copy.alt}
            fill
            sizes="420px"
            className="object-cover"
          />
        </div>

        <div className="mt-4 flex items-baseline justify-center gap-3" dir="ltr">
          <span className="text-[64px] leading-none text-[#9C7A3F]" style={{ fontFamily: "Georgia, serif" }}>
            {percentText}
          </span>
          <span className="text-[34px] font-extrabold tracking-wide text-[#A0422E]" dir={rtl ? "rtl" : "ltr"}>
            {copy.word}
          </span>
        </div>

        <p className="mt-2 text-[15px] font-bold text-[#4E5F4C]">kardeslercihangir.com</p>
        <p className="mt-1 text-[13px]">Cihangir · Beyoğlu</p>
        <p className="mx-auto mt-2 max-w-[330px] text-[12px] leading-relaxed text-[#7A7364]">
          {copy.condition}
        </p>

        <Link
          href={menuHref}
          onClick={() => dismiss(0)}
          className="mt-5 inline-flex items-center gap-2 text-[16px] font-extrabold text-[#4E5F4C] underline underline-offset-4 hover:text-[#3D4B3B]"
        >
          {copy.cta}
          {rtl ? <ArrowLeft size={18} /> : <ArrowRight size={18} />}
        </Link>
      </div>
    </div>
  );
}
