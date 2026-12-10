"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";

// The sticky bar only appears after scrolling 300px, so its chunk is not
// downloaded until the first scroll.
const MobileStickyCTA = dynamic(() => import("./MobileStickyCTA"), { ssr: false });

export default function MobileStickyCTAWrapper() {
  const [load, setLoad] = useState(false);
  useEffect(() => {
    const start = () => setLoad(true);
    window.addEventListener("scroll", start, { once: true, passive: true });
    return () => window.removeEventListener("scroll", start);
  }, []);
  if (!load) return null;
  return <MobileStickyCTA />;
}
