const LOCALES = { tr: "tr-TR", en: "en-US", ar: "ar-u-nu-latn", fa: "fa-IR", ru: "ru-RU", fr: "fr-FR", de: "de-DE", it: "it-IT", es: "es-ES", zh: "zh-CN", ko: "ko-KR" };

export function formatPriceNumber(value, lang = "tr") {
  const n = Number(value);
  if (!Number.isFinite(n)) return "-";
  return new Intl.NumberFormat(LOCALES[lang] || "tr-TR", {
    minimumFractionDigits: Number.isInteger(n) ? 0 : 2,
    maximumFractionDigits: 2,
    useGrouping: "always",
  }).format(n);
}

export function formatPrice(value, lang = "tr") {
  const formatted = formatPriceNumber(value, lang);
  return formatted === "-" ? formatted : `${formatted} \u20BA`;
}
