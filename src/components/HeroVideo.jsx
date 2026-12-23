"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";

// Hero background: the poster image is the LCP element and loads with
// priority. The promo video (682 KB) only starts after the page is idle
// or the visitor interacts, so it never competes with first paint.
// Visitors with Data Saver on never download the video at all.
export default function HeroVideo() {
  const videoRef = useRef(null);
  const [loadVideo, setLoadVideo] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    if (navigator.connection?.saveData) return;
    const start = () => setLoadVideo(true);
    const events = ["pointerdown", "touchstart", "scroll", "keydown"];
    events.forEach((e) => window.addEventListener(e, start, { once: true, passive: true }));
    const timer = setTimeout(start, 2500);
    return () => {
      events.forEach((e) => window.removeEventListener(e, start));
      clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    if (loadVideo && videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  }, [loadVideo]);

  return (
    <>
      <Image
        src="/images/hero-bg.webp"
        alt=""
        aria-hidden="true"
        fill
        priority
        fetchPriority="high"
        sizes="100vw"
        className="absolute inset-0 w-full h-full object-cover z-0"
      />
      {loadVideo && (
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          preload="auto"
          poster="/img/v2/1024/images/hero-bg.webp"
          onCanPlay={() => setVideoReady(true)}
          className={`absolute inset-0 w-full h-full object-cover z-0 transition-opacity duration-700 ${videoReady ? "opacity-100" : "opacity-0"}`}
        >
          <source src="/videos/hero-promo-v3.mp4" type="video/mp4" />
        </video>
      )}
    </>
  );
}
