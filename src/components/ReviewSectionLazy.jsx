"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";

// Reviews are below the fold: chunk and /api/reviews fetch only start
// when the section approaches the viewport.
const ReviewSection = dynamic(() => import("@/components/ReviewSection"), { ssr: false });

export default function ReviewSectionLazy() {
  const ref = useRef(null);
  const [load, setLoad] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "600px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} className="min-h-[200px]">{load && <ReviewSection />}</div>;
}
