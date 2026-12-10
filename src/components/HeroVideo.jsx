"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { mediaUrl } from "@/lib/media";

// Hero background: the poster image is the LCP element and loads with
// priority. The 2 MB promo video only starts after the page is idle or
// the visitor interacts, so it never competes with first paint.
export default function HeroVideo() {
  const videoRef = useRef(null);
  const [loadVideo, setLoadVideo] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    let idleId;
    const start = () => setLoadVideo(true);
    const events = ["pointerdown", "touchstart", "scroll", "keydown"];
    events.forEach((e) => window.addEventListener(e, start, { once: true, passive: true }));
    if ("requestIdleCallback" in window) {
      idleId = window.requestIdleCallback(start, { timeout: 3500 });
    } else {
      idleId = setTimeout(start, 3500);
    }
    return () => {
      events.forEach((e) => window.removeEventListener(e, start));
      if ("cancelIdleCallback" in window) window.cancelIdleCallback(idleId);
      else clearTimeout(idleId);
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
          poster={mediaUrl("/images/hero-bg.webp")}
          onCanPlay={() => setVideoReady(true)}
          className={`absolute inset-0 w-full h-full object-cover z-0 transition-opacity duration-700 ${videoReady ? "opacity-100" : "opacity-0"}`}
        >
          <source src={mediaUrl("/videos/hero-promo-v2.mp4")} type="video/mp4" />
        </video>
      )}
    </>
  );
}
