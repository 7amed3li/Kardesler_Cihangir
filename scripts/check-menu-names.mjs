// Dish names must stay Turkish in every language. Descriptions may be translated.
// Fails the build if any menu item name differs from the Turkish name.
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const load = (lang) =>
  JSON.parse(readFileSync(join(root, "src/i18n/menu", `${lang}.json`), "utf8"));

const trItems = load("tr").items;
const langs = ["ar", "de", "en", "es", "fa", "fr", "it", "ko", "ru", "zh"];
const problems = [];

for (const lang of langs) {
  const items = load(lang).items;
  for (const [id, item] of Object.entries(items)) {
    const trName = trItems[id]?.name;
    if (trName && item.name !== trName) {
      problems.push(`${lang}/${id}: "${item.name}" should be "${trName}"`);
    }
  }
}


// Home section titles name dishes too, so they must match the Turkish titles.
const loadLocale = (lang) =>
  JSON.parse(readFileSync(join(root, "src/i18n/locales", `${lang}.json`), "utf8"));
const trLocale = loadLocale("tr");
for (const lang of langs) {
  const locale = loadLocale(lang);
  for (const key of ["adanaTitle", "pideTitle", "breakfastTitle"]) {
    if (locale[key] !== trLocale[key]) {
      problems.push(`${lang}/${key}: "${locale[key]}" should be "${trLocale[key]}"`);
    }
  }
}

// The home gallery must not carry per-language dish names.
const gallery = readFileSync(join(root, "src/components/GalleryMarquee.jsx"), "utf8");
if (/"names"\s*:/.test(gallery)) {
  problems.push("GalleryMarquee: per-language dish names found, keep the Turkish name only");
}

if (problems.length > 0) {
  console.error("Translated dish names found. Names must stay Turkish:");
  for (const p of problems) console.error("  " + p);
  process.exit(1);
}

console.log("Dish name check passed: menu, home titles and gallery names are Turkish in every language.");
