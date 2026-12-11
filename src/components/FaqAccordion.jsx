"use client";

import React, { useId, useState } from "react";

/**
 * Shared FAQ accordion, one card per question.
 *
 * Lightweight by design: no library, one inline SVG chevron, CSS grid-row
 * animation only. Every answer is rendered on the server and stays in the
 * HTML whether its card is open or closed, so crawlers read the full text.
 * The first card starts open and only one card is open at a time.
 * Direction is inherited from the page, so Arabic and Persian flip
 * automatically (flex row plus text-start, chevron pinned to the end).
 */
export default function FaqAccordion({ title, items }) {
  const [openIndex, setOpenIndex] = useState(0);
  const baseId = useId().replace(/[^a-zA-Z0-9]/g, "");

  if (!items?.length) return null;

  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        {title && (
          <h2
            className="text-3xl sm:text-4xl font-black text-[#2B2620] text-center mb-10 sm:mb-12"
            style={{ fontFamily: "var(--font-cairo)" }}
          >
            {title}
          </h2>
        )}
        <div className="space-y-3 sm:space-y-4">
          {items.map((item, index) => {
            const isOpen = openIndex === index;
            const buttonId = `faq-${baseId}-button-${index}`;
            const panelId = `faq-${baseId}-panel-${index}`;
            const hasMarkup = typeof item.a === "string" && item.a.includes("<");
            return (
              <div
                key={item.q}
                className={`bg-[#F7F2E7] border rounded-xl overflow-hidden motion-safe:transition-colors motion-safe:duration-300 ${
                  isOpen
                    ? "border-[#9C7A3F]/60 shadow-[0_10px_30px_rgba(43,38,32,0.08)]"
                    : "border-[#9C7A3F]/25 hover:border-[#9C7A3F]/50"
                }`}
              >
                <h3 className="m-0">
                  <button
                    type="button"
                    id={buttonId}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                    className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 text-start cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#4E5F4C]"
                  >
                    <span
                      className="font-bold text-[#2B2620] text-base sm:text-lg leading-snug"
                      style={{ fontFamily: "var(--font-inter)" }}
                    >
                      {item.q}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`shrink-0 w-8 h-8 rounded-full border flex items-center justify-center motion-safe:transition-all motion-safe:duration-300 ${
                        isOpen
                          ? "bg-[#4E5F4C] border-[#4E5F4C] text-[#EDE3CE] rotate-180"
                          : "bg-transparent border-[#9C7A3F]/50 text-[#6E4F1A]"
                      }`}
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`grid motion-safe:transition-[grid-template-rows] motion-safe:duration-300 motion-safe:ease-out ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    {hasMarkup ? (
                      <div
                        className="px-5 sm:px-6 pb-5 sm:pb-6 text-[#2B2620]/75 text-sm sm:text-base leading-relaxed [&_strong]:text-[#2B2620]"
                        style={{ fontFamily: "var(--font-inter)" }}
                        dangerouslySetInnerHTML={{ __html: item.a }}
                      />
                    ) : (
                      <p
                        className="px-5 sm:px-6 pb-5 sm:pb-6 text-[#2B2620]/75 text-sm sm:text-base leading-relaxed"
                        style={{ fontFamily: "var(--font-inter)" }}
                      >
                        {item.a}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
