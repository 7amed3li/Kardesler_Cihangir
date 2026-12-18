"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
// Switcher chunks download on first hover/touch of their buttons.
const LanguageSwitcher = dynamic(() => import("./LanguageSwitcher"), { ssr: false });
const CurrencySwitcher = dynamic(() => import("./CurrencySwitcher"), { ssr: false });
import { useAppContext } from "../context/AppContext";
import { Menu, House, BookOpen, Info, Phone, MapPin, Coffee, CalendarDays } from "lucide-react";
import { ariaLabels } from "../lib/ariaLabels";

// Interactive island of the header: reserve button, language/currency
// switchers and the nav dropdown. Logo and labels render on the server.
export default function HeaderActions({ labels, guideHref, breakfastHref, lang = "tr" }) {
  const { setIsReservationOpen } = useAppContext();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [switchersLoaded, setSwitchersLoaded] = useState(false);
  const loadSwitchers = () => setSwitchersLoaded(true);
  const langShort = { tr: "TR", en: "EN", ar: "AR", ru: "RU", fa: "FA", fr: "FR", de: "DE", it: "IT", es: "ES", zh: "ZH", ko: "KO" }[lang] || "TR";
  const langFlag = { tr: "🇹🇷", en: "🇬🇧", ar: "🇸🇦", ru: "🇷🇺", fa: "🇮🇷", fr: "🇫🇷", de: "🇩🇪", it: "🇮🇹", es: "🇪🇸", zh: "🇨🇳", ko: "🇰🇷" }[lang] || "🇹🇷";
  const menuRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const itemClass = "px-4 py-2.5 flex items-center gap-3 text-xs font-semibold text-[#2B2620] hover:bg-[#EDE3CE] transition-colors";
  const guideClass = "px-4 py-2.5 flex items-center gap-3 text-xs text-[#6E4F1A] hover:bg-[#EDE3CE] transition-colors font-bold";

  return (
    <div className="flex items-center gap-1.5 sm:gap-2">
      <button
        onClick={() => setIsReservationOpen(true)}
        className="hidden md:inline-flex items-center gap-1.5 h-10 px-2.5 sm:px-4 rounded-md bg-[#4E5F4C] hover:bg-[#3D4B3B] text-[#EAF0E6] border border-[#4E5F4C] transition-colors shadow-sm"
        aria-label={labels.reserve}
      >
        <CalendarDays size={17} />
        <span className="hidden sm:inline text-xs font-bold uppercase tracking-wider" style={{ fontFamily: "var(--font-cairo)" }}>
          {labels.reserve}
        </span>
      </button>
      {switchersLoaded ? (
        <>
          <CurrencySwitcher />
          <LanguageSwitcher />
        </>
      ) : (
        <>
          <button
            onPointerDown={loadSwitchers}
            onPointerEnter={loadSwitchers}
            onFocus={loadSwitchers}
            aria-label={`TRY ${ariaLabels(lang).selectedCurrency}: Türk Lirası`}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-md border transition-colors h-9 text-xs font-semibold bg-[#F7F2E7] border-[#9C7A3F]/30 text-[#2B2620] hover:border-[#9C7A3F]"
          >
            <span>₺</span><span className="tracking-wider">TRY</span>
          </button>
          <button
            onPointerDown={loadSwitchers}
            onPointerEnter={loadSwitchers}
            onFocus={loadSwitchers}
            aria-label={`${langShort} ${ariaLabels(lang).selectedLanguage}`}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-md border transition-colors h-9 text-xs font-semibold bg-[#F7F2E7] border-[#9C7A3F]/30 text-[#2B2620] hover:border-[#9C7A3F]"
          >
            <span className="text-sm leading-none" aria-hidden="true">{langFlag}</span>
            <span className="tracking-wider">{langShort}</span>
          </button>
        </>
      )}
      <div className="relative" ref={menuRef}>
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className={`w-10 h-10 flex items-center justify-center rounded-md border transition-colors ${isMenuOpen ? "bg-[#9C7A3F]/20 border-[#9C7A3F] text-[#6E4F1A]" : "bg-[#F7F2E7] border-[#9C7A3F]/30 text-[#2B2620] hover:border-[#9C7A3F]"}`}
          aria-label={ariaLabels(lang).navigationMenu}
        >
          <Menu size={20} />
        </button>
        {isMenuOpen && (
          <div className="absolute end-0 mt-2 w-56 rounded-md bg-[#F7F2E7] border border-[#9C7A3F]/30 shadow-lg overflow-hidden z-50 animate-fadeIn">
            <div className="py-2 flex flex-col">
              <Link prefetch={false} href={`/${lang}`} onClick={() => setIsMenuOpen(false)} className={itemClass}>
                <House size={18} className="text-[#4E5F4C]" />
                <span style={{ fontFamily: "var(--font-cairo)" }}>{labels.home}</span>
              </Link>
              <Link prefetch={false} href={`/${lang}/menu`} onClick={() => setIsMenuOpen(false)} className={itemClass}>
                <BookOpen size={18} className="text-[#4E5F4C]" />
                <span style={{ fontFamily: "var(--font-cairo)" }}>{labels.menu}</span>
              </Link>
              <Link prefetch={false} href={`/${lang}/about`} onClick={() => setIsMenuOpen(false)} className={itemClass}>
                <Info size={18} className="text-[#4E5F4C]" />
                <span style={{ fontFamily: "var(--font-cairo)" }}>{labels.about}</span>
              </Link>
              <Link prefetch={false} href={`/${lang}/contact`} onClick={() => setIsMenuOpen(false)} className={itemClass}>
                <Phone size={18} className="text-[#4E5F4C]" />
                <span style={{ fontFamily: "var(--font-cairo)" }}>{labels.contact}</span>
              </Link>
              <button
                onClick={() => { setIsMenuOpen(false); setIsReservationOpen(true); }}
                className="px-4 py-2.5 flex md:hidden items-center gap-3 text-xs font-semibold text-[#2B2620] hover:bg-[#EDE3CE] transition-colors text-start w-full"
              >
                <CalendarDays size={18} className="text-[#4E5F4C]" />
                <span style={{ fontFamily: "var(--font-cairo)" }}>{labels.reserve}</span>
              </button>
              <div className="h-px bg-[#9C7A3F]/20 my-1"></div>
              <Link prefetch={false} href={guideHref} onClick={() => setIsMenuOpen(false)} className={guideClass}>
                <MapPin size={16} className="text-[#6E4F1A]" />
                <span style={{ fontFamily: "var(--font-cairo)" }}>{labels.taksimGuide}</span>
              </Link>
              <Link prefetch={false} href={breakfastHref} onClick={() => setIsMenuOpen(false)} className={guideClass}>
                <Coffee size={16} className="text-[#6E4F1A]" />
                <span style={{ fontFamily: "var(--font-cairo)" }}>{labels.breakfastGuide}</span>
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
