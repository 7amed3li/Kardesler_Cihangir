// WhatsApp ordering helpers for Kardeşler Kebap.
//
// The restaurant's WhatsApp number is the same number the site already
// uses everywhere else (tel: links, reservation flow):
// +90 543 923 36 96.
export const RESTAURANT_WHATSAPP_NUMBER = "905439233696";

const tryFormatter = new Intl.NumberFormat("tr-TR", {
  style: "currency",
  currency: "TRY",
});

// Prices in the WhatsApp message are always in ₺ (TRY) — the live price
// source (/api/prices via getLivePrice) is TRY-denominated and the
// restaurant settles in lira, regardless of the visitor's display currency.
export function formatTRY(amount) {
  return tryFormatter.format(amount);
}

// Direct api.whatsapp.com endpoint: wa.me answers with an HTTP 302
// redirect to this same endpoint, so linking here saves one full
// network round trip on every tap (measured, 2026-12-02).
function waUrl(text) {
  return `https://api.whatsapp.com/send?phone=${RESTAURANT_WHATSAPP_NUMBER}&text=${encodeURIComponent(text)}`;
}

// Plain chat link with a short prefilled greeting (sticky bar entry point,
// no cart context).
export function buildWhatsAppChatUrl(greeting) {
  return greeting ? waUrl(greeting) : `https://api.whatsapp.com/send?phone=${RESTAURANT_WHATSAPP_NUMBER}`;
}

// Single-dish order link for dish detail pages: the localized dishOrder
// template carries {dish} and {price} placeholders. The price text must
// come from the live price source (database), formatted by the caller;
// when no live price exists the parenthetical price segment is dropped
// instead of sending a zero or invented figure.
export function buildWhatsAppDishUrl(template, dishName, priceText) {
  const base = template || "Hello, I would like to order {dish}. ({price})";
  const message = priceText
    ? base.replace("{dish}", dishName).replace("{price}", priceText)
    : base.replace("{dish}", dishName).replace(/\s*\([^)]*\{price\}[^)]*\)/, "");
  return waUrl(message);
}

// Cart checkout link: composes a structured order message from the cart.
// - cart: [{ id, qty, portion? }] from AppContext (lines are keyed by
//   dish + portion, so the same dish can appear at several portions)
// - getItemName(id): localized dish name (menuT)
// - getLivePrice(item): live TRY unit price (base portion) or null
// - getUnitPrice(item) (optional): portion-aware TRY unit price or null;
//   when provided it replaces getLivePrice so Duble/Yarım lines are
//   priced — and totalled — correctly in the message.
// - getPortionLabel(item) (optional): localized portion label for
//   non-default portions (e.g. "Duble"), appended to the dish name so
//   the restaurant sees which portion each line is.
// - labels: { title, total, name, address, note, payment } localized
//   strings
// - payment (optional): localized payment-method value chosen in the cart
//   (e.g. "Kapıda Nakit Ödeme"); when provided it is added as its own line
//   under the total so the restaurant knows whether to send the card
//   terminal with the courier.
// - delivery (optional): { name, address, note } from the cart's
//   delivery-address form. When provided, the contact lines at the end of
//   the message are filled from it (the note line only when a note was
//   given); when absent, the legacy blank Name/Address/Note lines are
//   emitted for the customer to fill in by hand. No phone line is ever
//   emitted: the message arrives from the customer's own WhatsApp, so
//   the restaurant already sees the number.
// - location (optional): { lat, lng } captured from the device when the
//   customer opts in ("add my location to the order" — mainly for
//   foreign customers who can't write a Turkish address). Appended as
//   a Google Maps link line with a fixed Turkish label
//   ("Konum" — the message is kitchen language, like the portions).
// - langLabel (optional): the Turkish name of the language the customer
//   browsed the site in (e.g. "Arapça"). Appended as the very last line
//   ("Dil: …") — the single marker the kitchen gets of the customer's
//   language (owner ruling 2026-12-02); the message itself stays fully
//   Turkish.
// Returns null when the cart is empty or any price is unavailable, so the
// caller can hide the button instead of sending a broken order.
export function buildWhatsAppOrderUrl({ cart, getItemName, getLivePrice, getUnitPrice, getPortionLabel, labels, payment, delivery, location, langLabel, discount }) {
  if (!Array.isArray(cart) || cart.length === 0) return null;

  const lines = [];
  let grandTotal = 0;
  for (const item of cart) {
    const unitPrice = getUnitPrice ? getUnitPrice(item) : getLivePrice(item);
    if (unitPrice == null) return null;
    const lineTotal = unitPrice * item.qty;
    grandTotal += lineTotal;
    const portionLabel = getPortionLabel ? getPortionLabel(item) : null;
    const name = portionLabel ? `${getItemName(item.id)} (${portionLabel})` : getItemName(item.id);
    lines.push(`${item.qty} × ${name} — ${formatTRY(lineTotal)}`);
  }

  const contactLines = delivery
    ? [
        `${labels.name}: ${delivery.name}`,
        `${labels.address}: ${delivery.address}`,
        ...(delivery.note ? [`${labels.note}: ${delivery.note}`] : []),
      ]
    : [`${labels.name}:`, `${labels.address}:`, `${labels.note}:`];

  // Compact layout (2026-12-02): the shop phone auto-prints the
  // order from the WhatsApp notification (MacroDroid + RawBT to the
  // kitchen's LAN printer), and notification text can be truncated
  // at the end — so the essentials come first and short: items,
  // total, payment, then name/address/note, and only then the long
  // Maps link and the Dil marker, which are the lines a truncated
  // print can afford to lose. Short dividers and no blank padding
  // keep a typical order well inside the notification limit.
  const divider = "—————————";
  const message = [
    `*${labels.title} — Kardeşler Kebap*`,
    divider,
    ...lines,
    divider,
    ...(discount
      ? [
          `Ara Toplam: ${formatTRY(discount.subtotalTRY)}`,
          `WhatsApp İndirimi (%${discount.percent}): -${formatTRY(discount.discountTRY)}`,
          `*${labels.total}: ${formatTRY(discount.payableTRY)}*`,
        ]
      : [`*${labels.total}: ${formatTRY(grandTotal)}*`]),
    ...(payment ? [`${labels.payment}: ${payment}`] : []),
    ...contactLines,
    ...(location
      ? [`Konum: https://www.google.com/maps?q=${location.lat.toFixed(6)},${location.lng.toFixed(6)}`]
      : []),
    ...(langLabel ? [`Dil: ${langLabel}`] : []),
  ].join("\n");

  return waUrl(message);
}
