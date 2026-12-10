"use client";

import { useEffect } from "react";

// Google Tag Manager and the Ads gtag load only after the first visitor
// interaction, or after a long idle delay. Events pushed to dataLayer
// before load are queued and processed by GTM when it arrives, so
// conversion measurement on clicks is preserved while first paint and
// the main thread stay free of third-party scripts.
export default function DeferredAnalytics() {
  useEffect(() => {
    let loaded = false;
    const load = () => {
      if (loaded) return;
      loaded = true;
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
      const gtm = document.createElement("script");
      gtm.async = true;
      gtm.src = "https://www.googletagmanager.com/gtm.js?id=GTM-PRHLP84Z";
      document.head.appendChild(gtm);

      window.gtag = window.gtag || function gtag() { window.dataLayer.push(arguments); };
      window.gtag("js", new Date());
      window.gtag("config", "AW-17852480798");
      const ga4 = process.env.NEXT_PUBLIC_GA4_ID;
      if (ga4) window.gtag("config", ga4);
      const gtagScript = document.createElement("script");
      gtagScript.async = true;
      gtagScript.src = `https://www.googletagmanager.com/gtag/js?id=${ga4 || "AW-17852480798"}`;
      document.head.appendChild(gtagScript);
    };

    const events = ["pointerdown", "touchstart", "keydown", "scroll"];
    events.forEach((e) => window.addEventListener(e, load, { once: true, passive: true }));
    const timer = setTimeout(load, 10000);
    return () => {
      events.forEach((e) => window.removeEventListener(e, load));
      clearTimeout(timer);
    };
  }, []);

  return null;
}
