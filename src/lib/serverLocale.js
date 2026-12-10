import { translations, menuTranslations } from "@/i18n/translations";

// Deep-merge the English fallback under the locale once on the server, so
// the client provider receives a single merged dictionary instead of two
// serialized copies (locale + fallback) in every page payload.
function deepMerge(base, override) {
  if (Array.isArray(override) || typeof override !== "object" || override === null) {
    return override === undefined ? base : override;
  }
  const out = { ...(typeof base === "object" && base !== null && !Array.isArray(base) ? base : {}) };
  for (const [k, v] of Object.entries(override)) {
    out[k] = deepMerge(out[k], v);
  }
  return out;
}

const cache = {};
export function getLocaleData(lang) {
  if (!cache[lang]) {
    cache[lang] = {
      t: deepMerge(translations.en, translations[lang] || translations.en),
      menuT: deepMerge(menuTranslations.en, menuTranslations[lang] || menuTranslations.en),
    };
  }
  return cache[lang];
}
