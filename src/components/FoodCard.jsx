"use client";

import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { useAppContext } from "../context/AppContext";
import PortionSelector from "./PortionSelector";
import AskAiButton from "./AskAiButton";
import { useMounted } from "../hooks/useMounted";
import { ariaLabels } from "../lib/ariaLabels";
import { X, MagnifyingGlassPlus, Plus, Minus, ShareNetwork, Check, CaretRight } from "@phosphor-icons/react";
import Image from "next/image";

/**
 * Inline cart counter — shows (+) when qty is 0, or (- N +) when qty > 0.
 * Used both on the card and inside the modal.
 * `compact` mode is for the card itself (smaller).
 * `footer` mode is the modal footer slot beside Kapat: fixed width,
 * stretched to the footer row height.
 * `portion` selects which (dish + portion) cart line the counter drives.
 */
function CartCounter({ item, compact = false, portion = "full", footer = false }) {
  const { addToCart, removeFromCart, getPortionQuantity, lang } = useAppContext();
  const a = ariaLabels(lang);
  const qty = getPortionQuantity(item.id, portion);

  const handleAdd = (e) => {
    e.stopPropagation();
    addToCart(item, portion);
  };

  const handleRemove = (e) => {
    e.stopPropagation();
    removeFromCart(item.id, portion);
  };

  if (qty === 0) {
    return (
      <button
        onClick={handleAdd}
        aria-label={a.addToList}
        className={`flex items-center justify-center rounded-md border border-[#9C7A3F] text-[#6E4F1A] hover:bg-[#9C7A3F] hover:text-white transition-colors ${footer ? "w-11 shrink-0 self-stretch" : compact ? "w-8 h-8" : "w-10 h-10"}`}
      >
        <Plus size={compact ? 16 : 20} weight="bold" />
      </button>
    );
  }

  return (
    <div
      className={`flex items-center min-h-[44px] rounded-lg border border-[#9C7A3F]/30 bg-[#EDE3CE] px-1.5 py-1 gap-1 shrink-0 ${footer ? "self-center" : ""}`}
      onClick={(e) => e.stopPropagation()}
    >
      <button
        onClick={handleRemove}
        aria-label={a.decreaseQty}
        className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-md text-[#2B2620] hover:text-[#A0422E] transition-colors"
      >
        <Minus size={14} weight="bold" />
      </button>
      <span
        key={qty}
        className="text-center font-bold text-[#2B2620] w-5 text-xs"
      >
        {qty}
      </span>
      <button
        onClick={handleAdd}
        aria-label={a.increaseQty}
        className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-md text-[#2B2620] hover:text-[#4E5F4C] transition-colors"
      >
        <Plus size={14} weight="bold" />
      </button>
    </div>
  );
}

export default function FoodCard({ item, index, isVertical = false }) {
  const { menuT, t, convertPrice, getLivePrice, getPortionUnitPrice, getCurrencySymbol, getItemQuantity, lang, pricesLoading, pricesError } = useAppContext();
  const isRTL = lang === "ar" || lang === "fa";
  const a = ariaLabels(lang);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isFullscreenImage, setIsFullscreenImage] = useState(false);
  const isMounted = useMounted();
  const [isCopied, setIsCopied] = useState(false);
  // Selected portion for this card — default "full" keeps plain add-to-cart one tap.
  // Reset when the card is reused for a different dish (render-phase adjustment).
  const [portion, setPortion] = useState("full");
  const [prevItemId, setPrevItemId] = useState(item.id);
  if (item.id !== prevItemId) {
    setPrevItemId(item.id);
    setPortion("full");
  }

  const name = menuT.items[item.id]?.name || item?.name?.en || "Yeni Ürün";
  const description = menuT.items[item.id]?.desc || item?.description?.en || "";

  const rawPrice = getPortionUnitPrice(item, portion);
  const displayPrice = rawPrice !== null ? convertPrice(rawPrice) : null;
  const symbol = getCurrencySymbol();
  const qty = getItemQuantity(item.id);
  const isFeatured = item.tags?.includes("signature") || item.trending;

  const handleCopyLink = async (e) => {
    e.stopPropagation();
    try {
      const baseUrl = window.location.origin;
      const dishUrl = lang === "en" ? `/dish/${item.id}` : `/${lang}/dish/${item.id}`;
      await navigator.clipboard.writeText(`${baseUrl}${dishUrl}`);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy link:", err);
    }
  };

  return (
    <>
      <div
        id={item.id}
        dir={isRTL ? "rtl" : "ltr"}
        className={`group relative rounded-xl bg-[#F7F2E7] ${
          isFeatured
            ? "border border-[#9C7A3F]/60 shadow-xs"
            : "border border-[#9C7A3F]/20 hover:border-[#9C7A3F]/50"
        } overflow-hidden transition-all duration-200 flex ${isVertical ? "flex-col" : "flex-row"} items-stretch ${isVertical ? "h-auto" : "min-h-[9rem] sm:min-h-[10rem]"} text-start`}
      >
        {/* Image Section */}
        {item.image && (
          <div 
            className={`${isVertical ? "w-full aspect-[4/3] sm:aspect-square" : "w-32 sm:w-36 h-full shrink-0"} relative overflow-hidden bg-white z-10 cursor-pointer`}
            onClick={() => setIsModalOpen(true)}
          >
            <div className="absolute inset-0 group-hover:scale-105 transition-transform duration-500">
              <Image 
                src={item.image} 
                alt={name} 
                fill 
                style={{ objectFit: "contain" }} 
                sizes={isVertical ? "(max-width: 640px) 92vw, 400px" : "(max-width: 640px) 128px, 144px"}
                priority={false}
              />
            </div>


            {/* Price Tag — Compact flat badge */}
            <div className="absolute top-2 start-2 z-20 flex items-center pointer-events-none">
              <span className="flex items-center px-2.5 py-1 rounded-[4px] bg-[#6E4F1A] text-[#FFFFFF] font-bold text-xs tracking-wide shadow-xs" style={{ fontFamily: "var(--font-inter)" }}>
                {pricesLoading ? (
                  <span className="animate-pulse">...</span>
                ) : displayPrice == null ? (
                  <span className="text-[#A0422E] bg-white/90 px-1 rounded">-</span>
                ) : (
                  <>{displayPrice} {symbol}</>
                )}
              </span>
            </div>

            {/* Text Badges */}
            <div className="absolute bottom-2 start-2 z-20 flex flex-wrap gap-1 pointer-events-none">
              {item.tags?.includes("signature") && (
                <span className="px-1.5 py-0.5 text-[9px] uppercase tracking-wider text-[#FFFFFF] bg-[#6E4F1A] rounded-[3px] font-bold">
                  {t.signature || "Signature"}
                </span>
              )}
              {item.tags?.includes("spicy") && (
                <span className="px-1.5 py-0.5 text-[9px] uppercase tracking-wider text-[#EAF0E6] bg-[#A0422E] rounded-[3px] font-bold">
                  {t.spicy || "Spicy"}
                </span>
              )}
              {item.tags?.includes("vegetarian") && (
                <span className="px-1.5 py-0.5 text-[9px] uppercase tracking-wider text-[#EAF0E6] bg-[#4E5F4C] rounded-[3px] font-bold">
                  {t.vegetarian || "Veg"}
                </span>
              )}
            </div>
          </div>
        )}

        {/* Content Section */}
        <div 
          dir={isRTL ? "rtl" : "ltr"}
          className={`flex flex-col flex-grow ${isVertical ? "p-4 sm:p-5" : "p-3 sm:p-4"} justify-between relative z-10 w-full min-w-0 bg-[#F7F2E7] text-start`}
        >
          {/* Top part — clickable for modal */}
          <div 
            className="cursor-pointer flex-1 text-start flex flex-col"
            onClick={() => setIsModalOpen(true)}
          >
            <div className="flex items-start justify-between gap-2 mb-1">
              <h3 className="font-bold text-base md:text-lg text-[#2B2620] leading-tight min-w-0 break-words [overflow-wrap:anywhere] line-clamp-2 group-hover:text-[#6E4F1A] transition-colors text-start" style={{ fontFamily: "var(--font-cairo)" }}>
                {name}
              </h3>
              {/* Click Affordance Chevron */}
              <div className="shrink-0 w-6 h-6 rounded-full bg-[#9C7A3F]/10 flex items-center justify-center text-[#6E4F1A] group-hover:bg-[#9C7A3F] group-hover:text-white transition-colors">
                <CaretRight size={14} weight="bold" className={`transition-transform ${isRTL ? "-scale-x-100" : ""}`} />
              </div>
            </div>
            {description && (
              <p className="text-xs md:text-sm text-[#514A3C] mt-1 line-clamp-2 leading-relaxed font-medium text-start" style={{ fontFamily: isRTL ? "var(--font-cairo)" : "var(--font-inter)" }}>
                {description}
              </p>
            )}
          </div>

          {/* Bottom part — portion selector + cart controls */}
          <div className={`flex flex-col gap-2 ${isVertical ? "mt-3" : "mt-2"}`}>
            <PortionSelector itemId={item.id} value={portion} onChange={setPortion} />
            {!item.image && (
              <span className="text-[#6E4F1A] font-bold text-sm" style={{ fontFamily: "var(--font-inter)" }}>
                {pricesLoading ? (
                  <span className="animate-pulse">...</span>
                ) : displayPrice == null ? (
                  <span className="text-[#A0422E]">-</span>
                ) : (
                  <>{displayPrice} {symbol}</>
                )}
              </span>
            )}
            <AskAiButton itemId={item.id} dishName={name} lang={lang}>
              <CartCounter item={item} compact={!isVertical} portion={portion} />
            </AskAiButton>
          </div>
        </div>

        {/* Quantity badge overlay */}
        {qty > 0 && item.image && (
          <div className="absolute top-3 end-3 z-20 w-6 h-6 rounded-full bg-[#4E5F4C] text-[#EAF0E6] text-xs font-bold flex items-center justify-center border-2 border-[#F7F2E7] pointer-events-none">
            {qty}
          </div>
        )}
      </div>

      {/* MODAL — Item Details + Cart Action */}
      {isMounted && isModalOpen && createPortal(
        <div
          className="fixed inset-0 z-[99999] flex items-center justify-center bg-[#2B2620]/75 backdrop-blur-sm p-4"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="bg-[#F7F2E7] rounded-2xl w-full max-w-md max-h-[90vh] overflow-hidden flex flex-col shadow-xl relative border border-[#9C7A3F]/30"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Action Buttons: Share & Close */}
            <div className="absolute top-4 end-4 z-50 flex items-center gap-2">
              <button
                onClick={handleCopyLink}
                aria-label={a.copyDishLink}
                className="w-9 h-9 flex items-center justify-center rounded-md bg-[#EDE3CE] text-[#2B2620] hover:text-[#6E4F1A] hover:bg-[#F7F2E7] transition-all border border-[#9C7A3F]/20 shadow-sm"
              >
                {isCopied ? <Check size={16} weight="bold" className="text-green-600" /> : <ShareNetwork size={16} weight="regular" />}
              </button>
              
              <button
                onClick={() => setIsModalOpen(false)}
                aria-label={a.closeModal}
                className="w-9 h-9 flex items-center justify-center rounded-md bg-[#EDE3CE] text-[#2B2620] hover:text-[#6E4F1A] hover:bg-[#F7F2E7] transition-all border border-[#9C7A3F]/20 shadow-sm"
              >
                <X size={18} weight="bold" />
              </button>
            </div>

            {/* Modal Image */}
            {item.image && (
              <div className="w-full h-56 sm:h-72 shrink-0 relative bg-white">
                <Image src={item.image} alt={name} fill style={{ objectFit: "contain" }} sizes="(max-width: 768px) 100vw, 400px" />
                
                <button
                  onClick={() => setIsFullscreenImage(true)}
                  aria-label={a.viewFullscreen}
                  className="absolute bottom-4 end-4 z-20 w-9 h-9 flex items-center justify-center rounded-md bg-[#2B2620] text-white hover:bg-[#9C7A3F] transition-colors shadow-md"
                >
                  <MagnifyingGlassPlus size={16} weight="bold" />
                </button>
              </div>
            )}

            {/* Modal Details */}
            <div className="p-6 overflow-y-auto no-scrollbar flex flex-col gap-4">
              <div className="flex justify-between items-start gap-4">
                <h2 className="text-2xl font-bold text-[#2B2620]">{name}</h2>
                <span className="shrink-0 text-lg font-bold text-[#6E4F1A] bg-[#EDE3CE] px-3 py-1 rounded-md border border-[#9C7A3F]/30" style={{ fontFamily: "var(--font-inter)" }}>
                  {pricesLoading ? (
                    <span className="animate-pulse">...</span>
                  ) : displayPrice == null ? (
                    <span className="text-[#A0422E]">Unavailable</span>
                  ) : (
                    <>{displayPrice} {symbol}</>
                  )}
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {item.tags?.includes("signature") && (
                  <span className="px-3 py-1 bg-gold/10 text-gold border border-gold/30 text-xs font-bold rounded-full uppercase tracking-wider">
                    {t.signature || "Signature"}
                  </span>
                )}
                {item.tags?.includes("spicy") && (
                  <span className="px-3 py-1 bg-brick/10 text-brick border border-brick/30 text-xs font-bold rounded-full uppercase tracking-wider">
                    {t.spicy || "Spicy"}
                  </span>
                )}
                {item.tags?.includes("vegetarian") && (
                  <span className="px-3 py-1 bg-teal/10 text-teal border border-teal/30 text-xs font-bold rounded-full uppercase tracking-wider">
                    {t.vegetarian || "Veg"}
                  </span>
                )}
                {item.tags?.includes("vegan") && (
                  <span className="px-3 py-1 bg-[#4ade80]/10 text-[#4ade80] border border-[#4ade80]/30 text-xs font-bold rounded-full uppercase tracking-wider">
                    {t.vegan || "Vegan"}
                  </span>
                )}
              </div>

              {description && (
                <div className="mt-2">
                  <h4 className="text-sm font-bold text-gold mb-2 uppercase tracking-widest">{t.description || "Details"}</h4>
                  <p className="text-cream-dim leading-relaxed" style={{ fontFamily: "var(--font-inter)" }}>{description}</p>
                </div>
              )}
              
              {/* Modal Portion Selector — stays in the body */}
              <div className="mt-4 flex flex-col items-center gap-3">
                <PortionSelector itemId={item.id} value={portion} onChange={setPortion} />
              </div>

              {/* Footer row (owner layout, 2026-11-26): ONE row — Kapat
                  takes flex-1 (most of the width) and the cart control sits
                  in a fixed slot beside it: a square (+) button when the
                  dish is not in the cart, the − N + stepper when it is.
                  There is no separate add-button row in the modal body. */}
              <div className="mt-2 flex items-stretch gap-2">
                <button
                  onClick={() => setIsModalOpen(false)}
                  aria-label={a.closeModal}
                  className="flex-1 py-3 rounded-xl bg-teal-dim/20 text-cream font-bold hover:bg-teal hover:text-ink transition-colors duration-300 border border-teal-dim/50 text-sm"
                >
                  {t.close || "Close"}
                </button>
                <CartCounter item={item} compact={false} portion={portion} footer />
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}

      {/* Fullscreen Image Overlay */}
      {isMounted && isFullscreenImage && item.image && createPortal(
        <div
          className="fixed inset-0 z-[999999] flex items-center justify-center bg-black/95 backdrop-blur-xl p-4 modal-overlay"
          onClick={() => setIsFullscreenImage(false)}
        >
          {/* Close Fullscreen Button */}
          <button
            onClick={() => setIsFullscreenImage(false)}
            aria-label={a.closeFullscreen}
            className="absolute top-6 end-6 z-[9999999] w-12 h-12 flex items-center justify-center rounded-full bg-cream text-ink hover:bg-gold hover:scale-110 transition-all shadow-[0_0_20px_rgba(250,243,231,0.3)]"
          >
            <X size={28} weight="bold" />
          </button>
          
          <div className="relative w-full h-full max-w-5xl max-h-[90vh] modal-content" onClick={(e) => e.stopPropagation()}>
            <Image 
              src={item.image} 
              alt={name} 
              fill 
              style={{ objectFit: "contain" }} 
              sizes="100vw"
              quality={100}
            />
          </div>
        </div>,
        document.body
      )}
    </>
  );
}
