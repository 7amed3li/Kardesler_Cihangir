"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { X, ZoomIn } from "lucide-react";

export default function ArticleImage({ image, priority = false, className = "" }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  if (!image?.src) return null;

  return (
    <>
      <figure className={className}>
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={image.alt || ""}
          className="group relative block w-full cursor-zoom-in overflow-hidden border border-[#9C7A3F]/30 bg-[#F7F2E7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4E5F4C]"
        >
          <Image
            src={image.src}
            alt={image.alt || ""}
            width={1200}
            height={800}
            sizes="(max-width: 768px) 100vw, 900px"
            priority={priority}
            className="h-auto w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
          />
          <span className="absolute bottom-3 end-3 flex h-9 w-9 items-center justify-center rounded-full bg-black/55 text-[#F7F2E7] opacity-0 transition-opacity group-hover:opacity-100">
            <ZoomIn size={17} aria-hidden="true" />
          </span>
        </button>
        {image.caption && (
          <figcaption className="pt-3 text-center text-xs sm:text-sm font-medium text-[#2B2620]/70" style={{ fontFamily: "var(--font-inter)" }}>
            {image.caption}
          </figcaption>
        )}
      </figure>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={image.alt || ""}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/92 p-4"
          onClick={() => setOpen(false)}
        >
          <button
            type="button"
            aria-label="Close"
            className="absolute top-4 end-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
            onClick={() => setOpen(false)}
          >
            <X size={22} aria-hidden="true" />
          </button>
          <Image
            src={image.src}
            alt={image.alt || ""}
            width={1600}
            height={1200}
            sizes="100vw"
            className="max-h-[92vh] w-auto max-w-full object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  );
}
