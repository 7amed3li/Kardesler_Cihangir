'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

// The home page is static (no timed revalidation), so the breakfast
// hero (08:00-15:00 Istanbul) is decided in the browser instead of
// during ISR rendering. The server renders the default variant, so
// crawlers and first paint are unchanged; after mount the text swaps
// to the breakfast variant in the morning window.
function useBreakfastHero() {
  const [breakfast, setBreakfast] = useState(false);
  useEffect(() => {
    const hour = Number(
      new Intl.DateTimeFormat('en-GB', {
        hour: 'numeric',
        hour12: false,
        timeZone: 'Europe/Istanbul',
      }).format(new Date())
    );
    setBreakfast(hour >= 8 && hour < 15);
  }, []);
  return breakfast;
}

export function HeroSwap({ breakfast, fallback }) {
  return useBreakfastHero() ? breakfast : fallback;
}

export function HeroCtaLink({ breakfastHref, defaultHref, breakfastLabel, defaultLabel, className, children }) {
  const breakfast = useBreakfastHero();
  return (
    <Link prefetch={false} href={breakfast ? breakfastHref : defaultHref} className={className}>
      <span>{breakfast ? breakfastLabel : defaultLabel}</span>
      {children}
    </Link>
  );
}
