const LOCALES = { tr: "tr-TR", en: "en-US", ar: "ar-u-nu-latn", fa: "fa-IR", ru: "ru-RU", fr: "fr-FR", de: "de-DE", it: "it-IT", es: "es-ES", zh: "zh-CN", ko: "ko-KR" };

export function formatPrice(value, lang = "tr") {
  const n = Number(value);
  if (!Number.isFinite(n)) return "-";
  const formatted = new Intl.NumberFormat(LOCALES[lang] || "tr-TR", {
    minimumFractionDigits: Number.isInteger(n) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(n);
  return `${formatted} \u20BA`;
}
