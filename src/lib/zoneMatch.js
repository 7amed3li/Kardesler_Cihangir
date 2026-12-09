// Matching between the delivery_zones table (names as they appear in
// the shop's Yemeksepeti panel) and the mahalle names the site uses
// (src/lib/mahalleler.js). The two lists write the same neighborhoods
// differently: the panel has "Kalyoncu Kulluğu Mh." where the picker
// has "Kalyoncukulluk", and panel sub-areas ("Alemdar Mh. - Cağaloğlu
// Blg.", "Hobyar Mh. - Büyük Postane Cad. Blg.", "Esentepe Plazalar
// Blg.") have no picker entry of their own. Both sides therefore go
// through the same fold before comparing:
//
//   - Turkish-aware lowercase (İ and I handled like the picker search)
//   - the part after " - " is dropped (sub-area detail)
//   - descriptor words (mh, blg, cad, sok) are dropped
//   - Turkish diacritics fold to their ASCII base letters
//   - every remaining non-alphanumeric character is dropped
//
// Two folded names match when they are equal, when one is a prefix of
// the other (sub-area rows: "esentepe" against "esentepeplazalar"),
// or when they agree on everything except the last two letters of the
// shorter one (the "Kulluğu" / "Kulluk" spelling split). The district
// is always compared first, so near-identical names in different
// districts can never bleed into each other.

const ZONE_FOLD_MAP = { "ı": "i", "ğ": "g", "ş": "s", "ç": "c", "ö": "o", "ü": "u", "â": "a", "î": "i", "û": "u" };

export function foldZoneName(value) {
  let v = (value || "")
    .toLocaleLowerCase("tr-TR")
    .replace(/̇/g, "");
  v = v.split(" - ")[0];
  v = v.replace(/\b(mh|blg|cad|sok)\b/g, " ");
  v = v.replace(/[ığşçöüâîû]/g, (ch) => ZONE_FOLD_MAP[ch]);
  return v.replace(/[^a-z0-9]/g, "");
}

export function zoneNamesMatch(a, b) {
  if (!a || !b) return false;
  if (a === b) return true;
  const [short, long] = a.length <= b.length ? [a, b] : [b, a];
  if (short.length >= 4 && long.startsWith(short)) return true;
  if (short.length >= 6) {
    let i = 0;
    while (i < short.length && short[i] === long[i]) i++;
    if (i >= short.length - 2) return true;
  }
  return false;
}

// All zone rows (already mapped to { district, neighborhood, active,
// minOrder }) that belong to one site mahalle in one district.
export function zoneRowsFor(zones, district, neighborhood) {
  if (!district || !neighborhood) return [];
  const foldedDistrict = foldZoneName(district);
  const foldedName = foldZoneName(neighborhood);
  if (!foldedName) return [];
  return (zones || []).filter(
    (z) => foldZoneName(z.district) === foldedDistrict && zoneNamesMatch(foldZoneName(z.neighborhood), foldedName)
  );
}

// Collapses raw zone rows into one entry per site mahalle: a mahalle
// is open when any of its rows is active, and its minimum is the
// lowest minimum among its active rows. displayNameFor lets the
// caller substitute the site's own picker name for the folded group
// when one exists; otherwise the shortest panel name is cleaned of
// its "Mh." suffix for display.
export function aggregateZones(zones, displayNameFor) {
  const groups = new Map();
  for (const zone of zones || []) {
    const key = `${foldZoneName(zone.district)}|${foldZoneName(zone.neighborhood)}`;
    let group = groups.get(key);
    if (!group) {
      group = {
        district: zone.district,
        foldedName: foldZoneName(zone.neighborhood),
        panelName: zone.neighborhood,
        open: false,
        minOrder: null,
      };
      groups.set(key, group);
    }
    if (zone.neighborhood.length < group.panelName.length) {
      group.panelName = zone.neighborhood;
    }
    if (zone.active) {
      group.open = true;
      group.minOrder = group.minOrder === null ? zone.minOrder : Math.min(group.minOrder, zone.minOrder);
    }
  }
  return [...groups.values()].map((group) => ({
    district: group.district,
    name:
      (displayNameFor && displayNameFor(group.district, group.foldedName)) ||
      group.panelName.replace(/\s+mh\.?$/i, ""),
    open: group.open,
    minOrder: group.minOrder,
  }));
}
