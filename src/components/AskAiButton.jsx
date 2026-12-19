"use client";

import React, { useState } from "react";
import { CaretDown, Check } from "@phosphor-icons/react";
import { ASK_AI_TEXT, ASK_AI_PROVIDERS, askAiQuestion, askAiLinks } from "@/lib/askAi";

// "Ask AI" beside a dish: one quiet button in the basket row, a small
// menu opening inside the card with ChatGPT, Gemini, Claude and
// Perplexity, each carrying the question in the page language.

export default function AskAiButton({ itemId, dishName, lang, children }) {
  const [open, setOpen] = useState(false);
  const [geminiCopied, setGeminiCopied] = useState(false);
  const text = ASK_AI_TEXT[lang] || ASK_AI_TEXT.en;
  const question = askAiQuestion(lang, dishName, itemId);
  const links = askAiLinks(question);

  const handleGemini = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(question);
      setGeminiCopied(true);
      setTimeout(() => setGeminiCopied(false), 3000);
    } catch {
      // Clipboard can be blocked; Gemini still opens either way.
    }
    window.open(links.gemini, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="min-w-0">
      <div className="flex min-w-0 items-center justify-between gap-2">
        <button
          type="button"
          aria-haspopup="menu"
          aria-expanded={open}
          onClick={(e) => {
            e.stopPropagation();
            setOpen((v) => !v);
          }}
          className="inline-flex min-w-0 max-w-full items-center gap-1 rounded-full border border-[#D8C9AE] bg-white/70 px-2.5 py-2 text-[11px] xl:text-xs font-bold text-[#5C4A2E] transition-colors hover:border-[#9C7A3F] hover:bg-white"
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="shrink-0">
            <path d="M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8z" />
            <path d="M19 15l.9 3.1L23 19l-3.1.9L19 23l-.9-3.1L15 19l3.1-.9z" />
          </svg>
          <span className="min-w-0 break-words text-center leading-tight">{text.label}</span>
          <CaretDown size={12} weight="bold" className={`shrink-0 transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
        </button>
        {children}
      </div>

      {open && (
        <div
          role="menu"
          className="mt-2 overflow-hidden rounded-xl border border-[#E6DAC4] bg-[#FFFDF8]"
          onClick={(e) => e.stopPropagation()}
        >
          {ASK_AI_PROVIDERS.map((provider, i) => {
            const isGemini = provider.id === "gemini";
            const note = isGemini ? (geminiCopied ? text.copied : text.copiedNote) : text.ready;
            return (
              <a
                key={provider.id}
                role="menuitem"
                href={links[provider.id]}
                target="_blank"
                rel="noopener noreferrer"
                onClick={isGemini ? handleGemini : (e) => e.stopPropagation()}
                className={`flex items-center gap-2.5 px-3 py-2.5 text-sm font-semibold text-[#2B2620] transition-colors hover:bg-[#F7F2E7] ${i > 0 ? "border-t border-[#F0E6D2]" : ""}`}
              >
                <span
                  aria-hidden="true"
                  className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-[11px] font-extrabold text-white"
                  style={{ backgroundColor: provider.color }}
                >
                  {provider.mark}
                </span>
                {provider.name}
                <span className="ms-auto inline-flex items-center gap-1 ps-3 text-[11px] font-medium text-[#9A8A70]">
                  {isGemini && geminiCopied && <Check size={12} weight="bold" />}
                  {note}
                </span>
              </a>
            );
          })}
        </div>
      )}
    </div>
  );
}
