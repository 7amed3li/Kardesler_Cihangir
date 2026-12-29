export const revalidate = 86400;

import { menuData } from "@/data/menuData";

export default async function sitemap() {
  const baseUrl = 'https://www.kardeslercihangir.com';
  const currentDate = new Date();

  const landingAlternates = {
    en: `${baseUrl}/best-kebab-taksim`,
    ar: `${baseUrl}/ar/best-kebab-taksim`,
    tr: `${baseUrl}/tr/best-kebab-taksim`,
    ru: `${baseUrl}/ru/best-kebab-taksim`,
    fa: `${baseUrl}/fa/best-kebab-taksim`,
    fr: `${baseUrl}/fr/best-kebab-taksim`,
    de: `${baseUrl}/de/best-kebab-taksim`,
    it: `${baseUrl}/it/best-kebab-taksim`,
    es: `${baseUrl}/es/best-kebab-taksim`,
    zh: `${baseUrl}/zh/best-kebab-taksim`,
    ko: `${baseUrl}/ko/best-kebab-taksim`,
  };

  return [
    {
      url: `${baseUrl}/`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 1.0,
      alternates: {
        languages: {
          'x-default': `${baseUrl}/`,
          tr: `${baseUrl}/`,
          en: `${baseUrl}/en`,
          ar: `${baseUrl}/ar`,
          ru: `${baseUrl}/ru`,
          fa: `${baseUrl}/fa`,
          fr: `${baseUrl}/fr`,
          de: `${baseUrl}/de`,
          it: `${baseUrl}/it`,
          es: `${baseUrl}/es`,
          zh: `${baseUrl}/zh`,
          ko: `${baseUrl}/ko`,
        },
      },
    },
    ...['en','ar','ru','fa','fr','de','it','es','zh','ko'].map((loc) => ({
      url: `${baseUrl}/${loc}`,
      lastModified: currentDate,
      changeFrequency: 'daily',
      priority: 0.95,
      alternates: { languages: { 'x-default': `${baseUrl}/`, tr: `${baseUrl}/`, en: `${baseUrl}/en`, ar: `${baseUrl}/ar`, ru: `${baseUrl}/ru`, fa: `${baseUrl}/fa`, fr: `${baseUrl}/fr`, de: `${baseUrl}/de`, it: `${baseUrl}/it`, es: `${baseUrl}/es`, zh: `${baseUrl}/zh`, ko: `${baseUrl}/ko` } },
    })),
    // ── Localized Menu Pages ──
    ...(() => {
      const menuAlternates = {
        'x-default': `${baseUrl}/menu`,
        en: `${baseUrl}/en/menu`,
        ar: `${baseUrl}/ar/menu`,
        tr: `${baseUrl}/menu`,
        ru: `${baseUrl}/ru/menu`,
        fa: `${baseUrl}/fa/menu`,
        fr: `${baseUrl}/fr/menu`,
        de: `${baseUrl}/de/menu`,
        it: `${baseUrl}/it/menu`,
        es: `${baseUrl}/es/menu`,
        zh: `${baseUrl}/zh/menu`,
        ko: `${baseUrl}/ko/menu`,
      };
      const menuPages = [
        { url: `${baseUrl}/menu`, priority: 0.95 },
        { url: `${baseUrl}/en/menu`, priority: 0.95 },
        { url: `${baseUrl}/ar/menu`, priority: 0.95 },
        { url: `${baseUrl}/ru/menu`, priority: 0.95 },
        { url: `${baseUrl}/fa/menu`, priority: 0.95 },
        { url: `${baseUrl}/fr/menu`, priority: 0.95 },
        { url: `${baseUrl}/de/menu`, priority: 0.95 },
        { url: `${baseUrl}/it/menu`, priority: 0.95 },
        { url: `${baseUrl}/es/menu`, priority: 0.95 },
        { url: `${baseUrl}/zh/menu`, priority: 0.95 },
        { url: `${baseUrl}/ko/menu`, priority: 0.95 },
      ];
      return menuPages.map(p => ({
        url: p.url,
        lastModified: currentDate,
        changeFrequency: 'daily',
        priority: p.priority,
        alternates: { languages: menuAlternates },
      }));
    })(),
    // ── Best Kebab Landing Pages ──
    ...(() => {
      const slug = 'best-kebab-taksim';
      const locales = ["en", "ar", "tr", "ru", "fa", "fr", "de", "it", "es", "zh", "ko"];
      const landingAlternates = {};
      
      landingAlternates['x-default'] = `${baseUrl}/${slug}`;
      locales.forEach(loc => {
        landingAlternates[loc] = loc === "tr" ? `${baseUrl}/${slug}` : `${baseUrl}/${loc}/${slug}`;
      });

      return [{ url: `${baseUrl}/${slug}`, lastModified: currentDate, changeFrequency: 'weekly', priority: 0.9, alternates: { languages: landingAlternates } }, ...locales.filter(loc => loc !== "tr").map(loc => ({
        url: `${baseUrl}/${loc}/${slug}`,
        lastModified: currentDate,
        changeFrequency: 'weekly',
        priority: 0.9,
        alternates: { languages: landingAlternates },
      }))];
    })(),
    // ── Turkish Breakfast Landing Pages ──
    ...(() => {
      const bfSlug = 'turkish-breakfast-cihangir';
      const bfAlternates = {
        'x-default': `${baseUrl}/${bfSlug}`,
        tr: `${baseUrl}/${bfSlug}`,
        en: `${baseUrl}/en/${bfSlug}`,
        ar: `${baseUrl}/ar/${bfSlug}`,
        ru: `${baseUrl}/ru/${bfSlug}`,
        fa: `${baseUrl}/fa/${bfSlug}`,
        fr: `${baseUrl}/fr/${bfSlug}`,
        de: `${baseUrl}/de/${bfSlug}`,
        it: `${baseUrl}/it/${bfSlug}`,
        es: `${baseUrl}/es/${bfSlug}`,
        zh: `${baseUrl}/zh/${bfSlug}`,
        ko: `${baseUrl}/ko/${bfSlug}`,
      };
      const bfPages = [
        { url: `${baseUrl}/${bfSlug}`, priority: 0.9 },
        { url: `${baseUrl}/en/${bfSlug}`, priority: 0.9 },
        { url: `${baseUrl}/ar/${bfSlug}`, priority: 0.9 },
        { url: `${baseUrl}/ru/${bfSlug}`, priority: 0.85 },
        { url: `${baseUrl}/fa/${bfSlug}`, priority: 0.85 },
        { url: `${baseUrl}/fr/${bfSlug}`, priority: 0.85 },
        { url: `${baseUrl}/de/${bfSlug}`, priority: 0.85 },
        { url: `${baseUrl}/it/${bfSlug}`, priority: 0.85 },
        { url: `${baseUrl}/es/${bfSlug}`, priority: 0.85 },
        { url: `${baseUrl}/zh/${bfSlug}`, priority: 0.85 },
        { url: `${baseUrl}/ko/${bfSlug}`, priority: 0.85 },
      ];
      return bfPages.map(p => ({
        url: p.url,
        lastModified: currentDate,
        changeFrequency: 'weekly',
        priority: p.priority,
        alternates: { languages: bfAlternates },
      }));
    })(),
    // ── Late-Night Landing Pages (All 11 Languages) ──
    ...(() => {
      const lnSlug = 'late-night-food-taksim';
      const lnAlternates = {
        'x-default': `${baseUrl}/${lnSlug}`,
        tr: `${baseUrl}/${lnSlug}`,
        en: `${baseUrl}/en/${lnSlug}`,
        ar: `${baseUrl}/ar/${lnSlug}`,
        ru: `${baseUrl}/ru/${lnSlug}`,
        fa: `${baseUrl}/fa/${lnSlug}`,
        fr: `${baseUrl}/fr/${lnSlug}`,
        de: `${baseUrl}/de/${lnSlug}`,
        it: `${baseUrl}/it/${lnSlug}`,
        es: `${baseUrl}/es/${lnSlug}`,
        zh: `${baseUrl}/zh/${lnSlug}`,
        ko: `${baseUrl}/ko/${lnSlug}`,
      };
      const lnPages = [
        { url: `${baseUrl}/${lnSlug}`, priority: 0.9 },
        { url: `${baseUrl}/en/${lnSlug}`, priority: 0.9 },
        { url: `${baseUrl}/ar/${lnSlug}`, priority: 0.85 },
        { url: `${baseUrl}/ru/${lnSlug}`, priority: 0.85 },
        { url: `${baseUrl}/fa/${lnSlug}`, priority: 0.85 },
        { url: `${baseUrl}/fr/${lnSlug}`, priority: 0.85 },
        { url: `${baseUrl}/de/${lnSlug}`, priority: 0.85 },
        { url: `${baseUrl}/it/${lnSlug}`, priority: 0.85 },
        { url: `${baseUrl}/es/${lnSlug}`, priority: 0.85 },
        { url: `${baseUrl}/zh/${lnSlug}`, priority: 0.85 },
        { url: `${baseUrl}/ko/${lnSlug}`, priority: 0.85 },
      ];
      return lnPages.map(p => ({
        url: p.url,
        lastModified: currentDate,
        changeFrequency: 'weekly',
        priority: p.priority,
        alternates: { languages: lnAlternates },
      }));
    })(),
    // ── Additional Ad & SEO Landing Pages (All 11 Languages) ──
    ...['pide-lahmacun-cihangir', 'halal-restaurant-taksim', 'group-dinner-taksim', 'galataport-karakoy-delivery'].flatMap((slug) => {
      const alternates = {
        'x-default': `${baseUrl}/${slug}`,
        tr: `${baseUrl}/${slug}`,
        en: `${baseUrl}/en/${slug}`,
        ar: `${baseUrl}/ar/${slug}`,
        ru: `${baseUrl}/ru/${slug}`,
        fa: `${baseUrl}/fa/${slug}`,
        fr: `${baseUrl}/fr/${slug}`,
        de: `${baseUrl}/de/${slug}`,
        it: `${baseUrl}/it/${slug}`,
        es: `${baseUrl}/es/${slug}`,
        zh: `${baseUrl}/zh/${slug}`,
        ko: `${baseUrl}/ko/${slug}`,
      };
      return ['tr', 'en', 'ar', 'ru', 'fa', 'fr', 'de', 'it', 'es', 'zh', 'ko'].map((loc) => ({
        url: loc === 'tr' ? `${baseUrl}/${slug}` : `${baseUrl}/${loc}/${slug}`,
        lastModified: currentDate,
        changeFrequency: 'weekly',
        priority: loc === 'tr' || loc === 'en' || loc === 'ar' ? 0.9 : 0.85,
        alternates: { languages: alternates },
      }));
    }),
    // ── Delivery Areas Pages (All 11 Languages) ──
    // Locale URLs only: this slug has no root-level page, so x-default
    // points at the Turkish locale URL.
    ...(() => {
      const daSlug = 'delivery-areas';
      const daLocales = ['tr', 'en', 'ar', 'ru', 'fa', 'fr', 'de', 'it', 'es', 'zh', 'ko'];
      const daAlternates = { 'x-default': `${baseUrl}/tr/${daSlug}` };
      for (const loc of daLocales) {
        daAlternates[loc] = `${baseUrl}/${loc}/${daSlug}`;
      }
      return daLocales.map((loc) => ({
        url: `${baseUrl}/${loc}/${daSlug}`,
        lastModified: currentDate,
        changeFrequency: 'weekly',
        priority: loc === 'tr' || loc === 'en' ? 0.9 : 0.85,
        alternates: { languages: daAlternates },
      }));
    })(),
    // ── Story & Guide Pages (All 11 Languages) ──
    // Dish stories, first-visit guide, Cihangir guide.
    // Root URL of each slug serves the Turkish default; alternates cover
    // all 11 locales plus x-default.
    ...(() => {
      const storySlugs = [
        'adana-vs-urfa-kebab',
        'lahmacun-story',
        'ezogelin-soup-story',
        'hunkar-begendi-story',
        'kunefe-story',
        'serpme-story',
        'first-visit-kebab-guide',
        'cihangir-food-guide',
        'vali-kebabi-story',
      ];
      const storyLocales = ['en', 'ar', 'ru', 'fa', 'fr', 'de', 'it', 'es', 'zh', 'ko'];
      const entries = [];
      for (const s of storySlugs) {
        const alternates = { 'x-default': `${baseUrl}/${s}`, tr: `${baseUrl}/${s}` };
        for (const loc of storyLocales) {
          alternates[loc] = `${baseUrl}/${loc}/${s}`;
        }
        entries.push({
          url: `${baseUrl}/${s}`,
          lastModified: currentDate,
          changeFrequency: 'weekly',
          priority: 0.9,
          alternates: { languages: alternates },
        });
        for (const loc of storyLocales) {
          entries.push({
            url: `${baseUrl}/${loc}/${s}`,
            lastModified: currentDate,
            changeFrequency: 'weekly',
            priority: 0.85,
            alternates: { languages: alternates },
          });
        }
      }
      return entries;
    })(),
    // ── Static Pages: about / contact / kvkk (root + 11 languages) ──
    ...(() => {
      const staticLocales = ['tr', 'en', 'ar', 'ru', 'fa', 'fr', 'de', 'it', 'es', 'zh', 'ko'];
      const staticPages = [
        { slug: 'about', priority: 0.8 },
        { slug: 'contact', priority: 0.7 },
        { slug: 'rezervasyon', priority: 0.9 },
        { slug: 'kvkk', priority: 0.5 },
      ];
      const entries = [];
      for (const { slug, priority } of staticPages) {
        const alternates = { 'x-default': `${baseUrl}/${slug}` };
        for (const loc of staticLocales) {
          alternates[loc] = loc === 'tr' ? `${baseUrl}/${slug}` : `${baseUrl}/${loc}/${slug}`;
        }
        entries.push({
          url: `${baseUrl}/${slug}`,
          lastModified: currentDate,
          changeFrequency: 'monthly',
          priority,
          alternates: { languages: alternates },
        });
        for (const loc of staticLocales.filter((l) => l !== 'tr')) {
          entries.push({
            url: `${baseUrl}/${loc}/${slug}`,
            lastModified: currentDate,
            changeFrequency: 'monthly',
            priority,
            alternates: { languages: alternates },
          });
        }
      }
      return entries;
    })(),
    // ── Developer Profile Pages (All 11 Languages) ──
    ...(() => {
      const devAlternates = {
        tr: `${baseUrl}/tasarim-gelistirme`,
        en: `${baseUrl}/en/design-development`,
        ar: `${baseUrl}/ar/design-development`,
        ru: `${baseUrl}/ru/design-development`,
        fa: `${baseUrl}/fa/design-development`,
        fr: `${baseUrl}/fr/design-development`,
        de: `${baseUrl}/de/design-development`,
        it: `${baseUrl}/it/design-development`,
        es: `${baseUrl}/es/design-development`,
        zh: `${baseUrl}/zh/design-development`,
        ko: `${baseUrl}/ko/design-development`,
      };
      const devPages = [
        { url: `${baseUrl}/tasarim-gelistirme`, priority: 0.8 },
        { url: `${baseUrl}/en/design-development`, priority: 0.8 },
        { url: `${baseUrl}/ar/design-development`, priority: 0.8 },
        { url: `${baseUrl}/ru/design-development`, priority: 0.7 },
        { url: `${baseUrl}/fa/design-development`, priority: 0.7 },
        { url: `${baseUrl}/fr/design-development`, priority: 0.7 },
        { url: `${baseUrl}/de/design-development`, priority: 0.7 },
        { url: `${baseUrl}/it/design-development`, priority: 0.7 },
        { url: `${baseUrl}/es/design-development`, priority: 0.7 },
        { url: `${baseUrl}/zh/design-development`, priority: 0.7 },
        { url: `${baseUrl}/ko/design-development`, priority: 0.7 },
      ];
      return devPages.map(p => ({
        url: p.url,
        lastModified: currentDate,
        changeFrequency: 'monthly',
        priority: p.priority,
        alternates: { languages: devAlternates },
      }));
    })(),
    // ── Dynamic Dish Pages (Live from Database) ──
    ...(await (async () => {
      const locales = ["en", "ar", "tr", "ru", "fa", "fr", "de", "it", "es", "zh", "ko"];
      const dishPages = [];
      
      try {
        const { getCurrentMenuItems } = await import('@/lib/services/priceService');
        const liveItems = await getCurrentMenuItems();
        
        liveItems.forEach(item => {
          if (!item.id) return;
          
          const dishAlternates = { 'x-default': `${baseUrl}/dish/${item.id}` };
          locales.forEach(loc => {
            dishAlternates[loc] = loc === "tr" ? `${baseUrl}/dish/${item.id}` : `${baseUrl}/${loc}/dish/${item.id}`;
          });

          dishPages.push({
            url: `${baseUrl}/dish/${item.id}`,
            lastModified: currentDate,
            changeFrequency: 'weekly',
            priority: 0.8,
            alternates: { languages: dishAlternates },
          });
          locales.filter(loc => loc !== "tr").forEach(loc => {
            dishPages.push({
              url: `${baseUrl}/${loc}/dish/${item.id}`,
              lastModified: currentDate,
              changeFrequency: 'weekly',
              priority: 0.8,
              alternates: { languages: dishAlternates },
            });
          });
        });
      } catch (e) {
        console.error("Failed to generate dynamic sitemap for dishes:", e);
      }
      return dishPages;
    })()),
  ];
}
