"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import dynamic from "next/dynamic";
import { useAppContext } from "@/context/AppContext";
import { portionUnitPrice, normalizePortion, getPortionOptions } from "@/lib/portions";
import { trackViewItemList } from "@/lib/analytics";
import { ASK_AI_TEXT, ASK_AI_PROVIDERS, askAiQuestion, askAiLinks } from "@/lib/askAi";
import { ariaLabels } from "@/lib/ariaLabels";
import { formatPrice } from "@/lib/formatPrice";
import { buildWhatsAppDishUrl } from "@/lib/whatsappOrder";

// Dish modal chunk downloads only when a dish is first opened.
const DishModal = dynamic(() => import("@/components/DishModal"), { ssr: false });

const ACTIVE_CAT = ["scale-105"];
const ACTIVE_FILTER = ["bg-[#4E5F4C]", "text-white", "border-[#4E5F4C]"];
const IDLE_FILTER = ["bg-[#F7F2E7]", "border-[#9C7A3F]/30", "text-[#2B2620]"];
const ACTIVE_PORTION = ["bg-[#6E4F1A]", "text-white", "shadow-sm"];
const IDLE_PORTION = ["text-[#514A3C]"];

/**
 * Single interactive island for the whole menu page. All dish cards,
 * category sections, featured dishes and filters are server-rendered
 * HTML (crawlable, zero hydration cost); this component wires them up
 * with one delegated click handler and syncs cart/currency state into
 * the DOM. Category and filter switching toggles visibility of the
 * server-rendered sections instead of re-rendering 130 cards in React.
 */
export default function MenuInteractive({ firstCategory, lang = "tr", labels = {} }) {
  const a = ariaLabels(lang);
  const rootRef = useRef(null);
  // Server markup lives outside this client boundary (no flight
  // duplication); the island finds it by data-menu-root on mount.
  useEffect(() => {
    rootRef.current = document.querySelector("[data-menu-root]");
    const root = rootRef.current;
    if (!root) return;
    const handler = (e) => onClickRef.current(e);
    root.addEventListener("click", handler);
    return () => root.removeEventListener("click", handler);
  }, []);
  const [activeCategory, setActiveCategory] = useState(firstCategory);
  const [activeFilter, setActiveFilter] = useState(null);
  const [modalItem, setModalItem] = useState(null);
  const {
    addToCart, removeFromCart, cart, currency, exchangeRates,
    getLivePrice, convertPrice, getCurrencySymbol, pricesLoading,
  } = useAppContext();
  const stateRef = useRef({ activeCategory, activeFilter });
  stateRef.current = { activeCategory, activeFilter };


  const menuDataPromiseRef = useRef(null);
  const loadMenuData = useCallback(() => {
    if (!menuDataPromiseRef.current) {
      menuDataPromiseRef.current = fetch(`/api/menu-data/${lang}`)
        .then((r) => (r.ok ? r.json() : null))
        .then((j) => j?.data || {})
        .catch(() => ({}));
    }
    return menuDataPromiseRef.current;
  }, [lang]);

  const buildSection = useCallback(async (section, categoryId) => {
    if (section.dataset.built === "true" || section.dataset.building === "true") return;
    section.dataset.building = "true";
    const data = await loadMenuData();
    const items = data[categoryId] || [];
    if (!items.length) { section.dataset.building = "false"; return; }
    const isRTL = lang === "ar" || lang === "fa";
    const esc = (v) => String(v ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
    const portionFallback = { half: "Yarım", full: "1 Porsiyon", oneHalf: "1,5 Porsiyon", double: "Duble" };
    const cards = items.map((item) => {
      const price = item.price;
      const isFeatured = item.tags.includes("signature") || item.trending;
      const options = getPortionOptions(item.id);
      const badges = [
        item.tags.includes("signature") ? `<span class="px-1.5 py-0.5 text-[9px] uppercase tracking-wider text-[#FFFFFF] bg-[#6E4F1A] rounded-[3px] font-bold">${esc(labels.signature || "Signature")}</span>` : "",
        item.tags.includes("spicy") ? `<span class="px-1.5 py-0.5 text-[9px] uppercase tracking-wider text-[#EAF0E6] bg-[#A0422E] rounded-[3px] font-bold">${esc(labels.spicy || "Spicy")}</span>` : "",
        item.tags.includes("vegetarian") ? `<span class="px-1.5 py-0.5 text-[9px] uppercase tracking-wider text-[#EAF0E6] bg-[#4E5F4C] rounded-[3px] font-bold">${esc(labels.vegetarian || "Veg")}</span>` : "",
      ].join("");
      const askText = ASK_AI_TEXT[lang] || ASK_AI_TEXT.en;
      const askLinks = askAiLinks(askAiQuestion(lang, item.name, item.id));
      const askPanel = ASK_AI_PROVIDERS.map((p, i) => `<a role="menuitem" href="${esc(askLinks[p.id])}" target="_blank" rel="noopener noreferrer" ${p.id === "gemini" ? "data-ask-gemini" : ""} class="flex items-center gap-2.5 px-3 py-2.5 text-sm font-semibold text-[#2B2620] transition-colors hover:bg-[#F7F2E7] ${i > 0 ? "border-t border-[#F0E6D2]" : ""}"><span aria-hidden="true" class="flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-[11px] font-extrabold text-white" style="background-color:${p.color}">${p.mark}</span>${p.name}<span data-ask-note class="ms-auto ps-3 text-[11px] font-medium text-[#9A8A70]">${esc(p.id === "gemini" ? askText.copiedNote : askText.ready)}</span></a>`).join("");
      const imgSrc = item.image ? `/img/v2/384${item.image}` : "";
      const imgSrcSet = item.image ? `/img/v2/192${item.image} 192w, /img/v2/384${item.image} 384w` : "";
      return `<div id="${esc(item.id)}" dir="${isRTL ? "rtl" : "ltr"}" data-dish-card data-id="${esc(item.id)}" data-tags="${esc(item.tags.join(" "))}" data-image="${esc(item.image)}" data-price="${price ?? ""}" data-name="${esc(item.name)}" data-desc="${esc(item.desc)}" data-portion="full" class="group relative rounded-xl bg-[#F7F2E7] ${isFeatured ? "border border-[#9C7A3F]/60 shadow-xs" : "border border-[#9C7A3F]/20 hover:border-[#9C7A3F]/50"} overflow-hidden transition-all duration-200 flex flex-row items-stretch min-h-[9rem] sm:min-h-[10rem] text-start">
        ${item.image ? `<div class="w-32 sm:w-36 h-full shrink-0 relative overflow-hidden bg-white z-10 cursor-pointer" data-open-modal>
          <div class="absolute inset-0 group-hover:scale-105 transition-transform duration-500"><img src="${esc(imgSrc)}" srcset="${esc(imgSrcSet)}" sizes="(max-width: 640px) 128px, 144px" alt="${esc(item.name)}" loading="lazy" decoding="async" style="position:absolute;height:100%;width:100%;left:0;top:0;right:0;bottom:0;object-fit:contain;color:transparent" /></div>
          <div class="absolute top-2 start-2 z-20 flex items-center pointer-events-none"><span data-price-badge class="flex items-center px-2.5 py-1 rounded-[4px] bg-[#6E4F1A] text-[#FFFFFF] font-bold text-xs tracking-wide shadow-xs" style="font-family:var(--font-inter)">${price === null ? "-" : formatPrice(price, lang)}</span></div>
          <div class="absolute bottom-2 start-2 z-20 flex flex-wrap gap-1 pointer-events-none">${badges}</div>
        </div>` : ""}
        <div dir="${isRTL ? "rtl" : "ltr"}" class="flex flex-col flex-grow p-3 sm:p-4 justify-between relative z-10 w-full min-w-0 bg-[#F7F2E7] text-start">
          <div class="cursor-pointer flex-1 text-start flex flex-col" data-open-modal>
            <div class="flex items-start justify-between gap-2 mb-1">
              <h3 class="font-bold text-base md:text-lg text-[#2B2620] leading-tight min-w-0 break-words [overflow-wrap:anywhere] line-clamp-2 group-hover:text-[#6E4F1A] transition-colors text-start" style="font-family:var(--font-cairo)">${esc(item.name)}</h3>
              <div class="shrink-0 w-6 h-6 rounded-full bg-[#9C7A3F]/10 flex items-center justify-center text-[#6E4F1A] group-hover:bg-[#9C7A3F] group-hover:text-white transition-colors"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" ${isRTL ? 'style="transform:scaleX(-1)"' : ""}><path d="m9 18 6-6-6-6"/></svg></div>
            </div>
            ${item.desc ? `<p class="text-xs md:text-sm text-[#514A3C] mt-1 line-clamp-2 leading-relaxed font-medium text-start" style="font-family:${isRTL ? "var(--font-cairo)" : "var(--font-inter)"}">${esc(item.desc)}</p>` : ""}
          </div>
          <div class="flex flex-col gap-2 mt-2">
            ${options.length ? `<div role="radiogroup" aria-label="${esc(labels.portions?.label || "Porsiyon")}" class="inline-flex max-w-full overflow-x-auto no-scrollbar items-center rounded-lg border border-[#9C7A3F]/30 bg-[#EDE3CE] p-0.5 gap-0.5 self-start">${options.map((opt) => `<button type="button" role="radio" aria-checked="${opt.key === "full"}" data-portion-btn="${opt.key}" class="rounded-md font-bold whitespace-nowrap transition-colors px-2.5 py-1.5 text-[11px] ${opt.key === "full" ? "bg-[#6E4F1A] text-white shadow-sm" : "text-[#514A3C] hover:text-[#2B2620] hover:bg-[#9C7A3F]/10"}" style="font-family:var(--font-inter)">${esc(labels.portions?.[opt.key] || portionFallback[opt.key])}</button>`).join("")}</div>` : ""}
            ${item.image ? "" : `<span data-price-badge class="text-[#6E4F1A] font-bold text-sm" style="font-family:var(--font-inter)">${price === null ? "-" : formatPrice(price, lang)}</span>`}
            <div class="flex min-w-0 items-center justify-between gap-2">
              <button type="button" data-ask-ai aria-haspopup="menu" aria-expanded="false" class="inline-flex min-w-0 max-w-full items-center gap-1 rounded-full border border-[#D8C9AE] bg-white/70 px-2.5 py-2 text-[11px] xl:text-xs font-bold text-[#5C4A2E] transition-colors hover:border-[#9C7A3F] hover:bg-white"><svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" class="shrink-0"><path d="M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8z"/><path d="M19 15l.9 3.1L23 19l-3.1.9L19 23l-.9-3.1L15 19l3.1-.9z"/></svg><span class="min-w-0 break-words text-center leading-tight">${esc(askText.label)}</span><svg data-ask-chevron width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="shrink-0 transition-transform duration-200"><path d="m6 9 6 6 6-6"/></svg></button>
              <div data-counter class="shrink-0"><button data-add aria-label="${a.addToList}" class="flex items-center justify-center rounded-md border border-[#9C7A3F] text-[#6E4F1A] hover:bg-[#9C7A3F] hover:text-white transition-colors w-8 h-8"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg></button></div>
            </div>
            ${categoryId === "kilo_ile_satis" ? `<a href="${esc(buildWhatsAppDishUrl(labels.kiloOrder, item.name, price === null || price === undefined ? null : formatPrice(price, lang)))}" target="_blank" rel="noopener noreferrer" data-kilo-whatsapp class="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] hover:bg-[#1DA851] text-white font-bold text-xs sm:text-sm px-4 py-2.5 transition-colors"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" class="shrink-0"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413"/></svg><span>${esc(labels.whatsappButton || "WhatsApp")}</span></a>` : ""}
            <div role="menu" data-ask-panel class="hidden overflow-hidden rounded-xl border border-[#E6DAC4] bg-[#FFFDF8]">${askPanel}</div>
          </div>
        </div>
        ${item.image ? `<div data-qty-badge class="hidden absolute top-3 end-3 z-20 w-6 h-6 rounded-full bg-[#4E5F4C] text-[#EAF0E6] text-xs font-bold flex items-center justify-center border-2 border-[#F7F2E7] pointer-events-none">0</div>` : ""}
      </div>`;
    }).join("");
    section.innerHTML = `<div class="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-3.5 sm:gap-4 animate-fadeIn">${cards}<div data-no-results class="hidden col-span-full py-20 text-center"><p class="text-[#514A3C] font-medium tracking-wide">${esc(labels.noResults || "No dishes match the selected filter.")}</p></div></div>`;
    section.dataset.built = "true";
    section.dataset.building = "false";
  }, [lang, labels, loadMenuData]);

  const scrollToMenu = useCallback(() => {
    rootRef.current?.querySelector("[data-menu-anchor]")?.scrollIntoView({ behavior: "smooth" });
  }, []);

  // Restore category/filter from URL hash on mount.
  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (!hash) return;
    const [catPart, queryPart] = hash.split("?");
    const root = rootRef.current;
    if (catPart && root?.querySelector(`[data-cat-section="${catPart}"]`)) {
      setActiveCategory(catPart);
    }
    if (queryPart) {
      const filter = new URLSearchParams(queryPart).get("filter");
      if (filter) setActiveFilter(filter);
    }
  }, []);

  // Persist category/filter to URL hash.
  useEffect(() => {
    const hash = activeFilter ? `${activeCategory}?filter=${activeFilter}` : activeCategory;
    window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}#${hash}`);
  }, [activeCategory, activeFilter, buildSection]);

  // Sync prices, counters and quantity badges from cart/currency state.
  const syncCards = useCallback(function syncCards() {
    const root = rootRef.current;
    if (!root) return;
    const symbol = currency === "SAR" ? "ر.س" : (exchangeRates[currency]?.symbol || "₺");
    root.querySelectorAll("[data-cat-section]:not(.hidden) [data-dish-card]").forEach((card) => {
      const id = card.dataset.id;
      const portion = normalizePortion(id, card.dataset.portion || "full");
      const base = getLivePrice({ id, price: Number(card.dataset.price) || null });
      const unit = base === null ? null : portionUnitPrice(base, portion);
      const badge = card.querySelector("[data-price-badge]");
      if (badge) {
        badge.textContent = pricesLoading && unit === null ? "..." : unit === null ? "-" : `${convertPrice(unit)} ${symbol}`;
      }
      const qtyTotal = cart.filter((i) => i.id === id).reduce((s, i) => s + i.qty, 0);
      const qtyBadge = card.querySelector("[data-qty-badge]");
      if (qtyBadge) {
        qtyBadge.textContent = qtyTotal;
        qtyBadge.classList.toggle("hidden", qtyTotal === 0);
      }
      const qty = cart.find((i) => i.id === id && i.portion === portion)?.qty ?? 0;
      const counter = card.querySelector("[data-counter]");
      if (counter) {
        counter.innerHTML = qty === 0
          ? `<button data-add aria-label="${a.addToList}" class="flex items-center justify-center rounded-md border border-[#9C7A3F] text-[#6E4F1A] hover:bg-[#9C7A3F] hover:text-white transition-colors w-8 h-8"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg></button>`
          : `<div class="flex items-center min-h-[44px] rounded-lg border border-[#9C7A3F]/30 bg-[#EDE3CE] px-1.5 py-1 gap-1 shrink-0"><button data-remove aria-label="${a.decreaseQty}" class="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-md text-[#2B2620] hover:text-[#A0422E] transition-colors"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M5 12h14"/></svg></button><span class="text-center font-bold text-[#2B2620] w-5 text-xs">${qty}</span><button data-add aria-label="${a.increaseQty}" class="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-md text-[#2B2620] hover:text-[#4E5F4C] transition-colors"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg></button></div>`;
      }
    });
  }, [cart, currency, exchangeRates, getLivePrice, convertPrice, pricesLoading]);
  useEffect(() => { syncCards(); }, [syncCards]);

  // Apply category/filter visibility + active styles to server markup.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const applyFilter = (section) => {
      let visible = 0;
      section.querySelectorAll("[data-dish-card]").forEach((card) => {
        const tags = (card.dataset.tags || "").split(" ").filter(Boolean);
        const show = !activeFilter || tags.includes(activeFilter);
        card.classList.toggle("hidden", !show);
        if (show) visible++;
      });
      const empty = section.querySelector("[data-no-results]");
      if (empty) empty.classList.toggle("hidden", visible > 0);
    };
    root.querySelectorAll("[data-cat-section]").forEach((section) => {
      const isActive = section.dataset.catSection === activeCategory;
      section.classList.toggle("hidden", !isActive);
      if (isActive) {
        if (section.dataset.built === "true") {
          applyFilter(section);
        } else {
          // Cards arrive async from /api/menu-data; the compact
          // crawlable list stays visible until they replace it.
          buildSection(section, activeCategory).then(() => {
            if (stateRef.current.activeCategory !== activeCategory) return;
            applyFilter(section);
            syncCards();
          });
        }
      }
    });
    root.querySelectorAll("[data-cat-btn]").forEach((btn) => {
      const isActive = btn.dataset.catBtn === activeCategory;
      ACTIVE_CAT.forEach((c) => btn.classList.toggle(c, isActive));
      const thumb = btn.querySelector("[data-cat-thumb]");
      if (thumb) {
        thumb.classList.toggle("border-2", isActive);
        thumb.classList.toggle("border-[#4E5F4C]", isActive);
        thumb.classList.toggle("shadow-xs", isActive);
        thumb.classList.toggle("border", !isActive);
        thumb.classList.toggle("border-[#9C7A3F]/30", !isActive);
      }
      const label = btn.querySelector("[data-cat-label]");
      if (label) {
        label.classList.toggle("text-[#2B2620]", isActive);
        label.classList.toggle("text-[#514A3C]", !isActive);
      }
      if (isActive && stateRef.current.mounted) btn.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    });
    root.querySelectorAll("[data-filter-btn]").forEach((btn) => {
      const isActive = btn.dataset.filterBtn === activeFilter;
      ACTIVE_FILTER.forEach((c) => btn.classList.toggle(c, isActive));
      IDLE_FILTER.forEach((c) => btn.classList.toggle(c, !isActive));
    });
    stateRef.current.mounted = true;
    // Analytics: view_item_list for the visible category.
    const section = root.querySelector(`[data-cat-section="${activeCategory}"]`);
    if (section) {
      const items = [...section.querySelectorAll("[data-dish-card]:not(.hidden)")].map((card) => ({
        id: card.dataset.id,
        price: Number(card.dataset.price) || undefined,
        category: activeCategory,
      }));
      if (items.length) trackViewItemList(items, activeCategory);
    }
  }, [activeCategory, activeFilter, buildSection, syncCards]);

  const openModal = useCallback((card) => {
    setModalItem({
      item: { id: card.dataset.id, image: card.dataset.image || undefined, price: Number(card.dataset.price) || undefined },
      name: card.dataset.name,
      desc: card.dataset.desc,
      image: card.dataset.image,
    });
  }, []);

  const onClick = useCallback((e) => {
    const root = rootRef.current;
    if (!root) return;

    const catBtn = e.target.closest("[data-cat-btn]");
    if (catBtn) {
      setActiveCategory(catBtn.dataset.catBtn);
      setActiveFilter(null);
      scrollToMenu();
      return;
    }
    const filterBtn = e.target.closest("[data-filter-btn]");
    if (filterBtn) {
      const f = filterBtn.dataset.filterBtn;
      setActiveFilter((prev) => (prev === f ? null : f));
      scrollToMenu();
      return;
    }
    const askBtn = e.target.closest("[data-ask-ai]");
    if (askBtn) {
      const card = askBtn.closest("[data-dish-card]");
      const panel = card?.querySelector("[data-ask-panel]");
      if (panel) {
        const willOpen = panel.classList.contains("hidden");
        panel.classList.toggle("hidden", !willOpen);
        askBtn.setAttribute("aria-expanded", willOpen ? "true" : "false");
        const chevron = askBtn.querySelector("[data-ask-chevron]");
        if (chevron) chevron.style.transform = willOpen ? "rotate(180deg)" : "";
      }
      return;
    }
    const geminiLink = e.target.closest("[data-ask-gemini]");
    if (geminiLink) {
      e.preventDefault();
      const card = geminiLink.closest("[data-dish-card]");
      const question = askAiQuestion(lang, card?.dataset.name || "", card?.dataset.id || "");
      const note = geminiLink.querySelector("[data-ask-note]");
      const askText = ASK_AI_TEXT[lang] || ASK_AI_TEXT.en;
      const openGemini = () => window.open("https://gemini.google.com/app", "_blank", "noopener,noreferrer");
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(question).then(() => {
          if (note) {
            note.textContent = askText.copied;
            setTimeout(() => { note.textContent = askText.copiedNote; }, 3000);
          }
        }).catch(() => {}).finally(openGemini);
      } else {
        openGemini();
      }
      return;
    }
    const portionBtn = e.target.closest("[data-portion-btn]");
    if (portionBtn) {
      const card = portionBtn.closest("[data-dish-card]");
      if (card) {
        card.dataset.portion = portionBtn.dataset.portionBtn;
        card.querySelectorAll("[data-portion-btn]").forEach((b) => {
          const active = b === portionBtn;
          b.setAttribute("aria-checked", active ? "true" : "false");
          ACTIVE_PORTION.forEach((c) => b.classList.toggle(c, active));
          IDLE_PORTION.forEach((c) => b.classList.toggle(c, !active));
        });
        // Re-sync price/counter for the new portion.
        setActiveCategory((c) => c);
        card.dispatchEvent(new Event("portionchange", { bubbles: true }));
        // Force the sync effect by touching state through cart identity:
        // simplest reliable path is a direct DOM price update below.
        const id = card.dataset.id;
        const portion = normalizePortion(id, card.dataset.portion);
        const base = getLivePrice({ id, price: Number(card.dataset.price) || null });
        const unit = base === null ? null : portionUnitPrice(base, portion);
        const badge = card.querySelector("[data-price-badge]");
        if (badge && unit !== null) {
          const symbol = currency === "SAR" ? "ر.س" : (exchangeRates[currency]?.symbol || "₺");
          badge.textContent = `${convertPrice(unit)} ${symbol}`;
        }
        const qty = cart.find((i) => i.id === id && i.portion === portion)?.qty ?? 0;
        const counter = card.querySelector("[data-counter]");
        if (counter) {
          counter.innerHTML = qty === 0
            ? `<button data-add aria-label="${a.addToList}" class="flex items-center justify-center rounded-md border border-[#9C7A3F] text-[#6E4F1A] hover:bg-[#9C7A3F] hover:text-white transition-colors w-8 h-8"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg></button>`
            : `<div class="flex items-center min-h-[44px] rounded-lg border border-[#9C7A3F]/30 bg-[#EDE3CE] px-1.5 py-1 gap-1 shrink-0"><button data-remove aria-label="${a.decreaseQty}" class="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-md text-[#2B2620] hover:text-[#A0422E] transition-colors"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M5 12h14"/></svg></button><span class="text-center font-bold text-[#2B2620] w-5 text-xs">${qty}</span><button data-add aria-label="${a.increaseQty}" class="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-md text-[#2B2620] hover:text-[#4E5F4C] transition-colors"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg></button></div>`;
        }
      }
      return;
    }
    const addBtn = e.target.closest("[data-add]");
    if (addBtn) {
      const card = addBtn.closest("[data-dish-card]");
      if (card) {
        addToCart(
          { id: card.dataset.id, image: card.dataset.image || undefined, price: Number(card.dataset.price) || null },
          card.dataset.portion || "full"
        );
      }
      return;
    }
    const removeBtn = e.target.closest("[data-remove]");
    if (removeBtn) {
      const card = removeBtn.closest("[data-dish-card]");
      if (card) removeFromCart(card.dataset.id, card.dataset.portion || "full");
      return;
    }
    const featured = e.target.closest("[data-featured]");
    if (featured) {
      openModal(featured);
      return;
    }
    const opener = e.target.closest("[data-open-modal]");
    if (opener) {
      const card = opener.closest("[data-dish-card]");
      if (card) openModal(card);
    }
  }, [addToCart, removeFromCart, cart, currency, exchangeRates, getLivePrice, convertPrice, openModal, scrollToMenu, lang]);

  const onClickRef = useRef(onClick);
  onClickRef.current = onClick;

  return (
    <>
      {modalItem && (
        <DishModal
          isOpen={true}
          setIsOpen={() => setModalItem(null)}
          item={modalItem.item}
          customName={modalItem.name}
          customDesc={modalItem.desc}
          customImage={modalItem.image}
        />
      )}
    </>
  );
}
