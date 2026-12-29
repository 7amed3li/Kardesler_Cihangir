// Website WhatsApp discount, owner rule 2026-12-30: 10% off, and the
// limit is the selected neighborhood's own minimum. The discount
// applies only when the payable total AFTER the discount still
// reaches that minimum; below it, no discount and the order stays
// blocked by the existing minimum check.
export const WHATSAPP_DISCOUNT = { percent: 10 };

// Money in integer kuruş so cart UI and WhatsApp message reconcile
// to the exact same kuruş. Discount rounds to nearest kuruş.
export function calculateWhatsAppDiscount(subtotalTRY, minimumPayableTRY) {
  const percent = WHATSAPP_DISCOUNT.percent;
  const subtotalKurus = Math.max(0, Math.round(Number(subtotalTRY || 0) * 100));
  const hasMinimum =
    typeof minimumPayableTRY === "number" &&
    Number.isFinite(minimumPayableTRY) &&
    minimumPayableTRY > 0;
  const minimumPayableKurus = hasMinimum ? Math.round(minimumPayableTRY * 100) : null;

  const payableFor = (v) => v - Math.round((v * percent) / 100);

  let minimumSubtotalKurus = null;
  if (hasMinimum) {
    let low = 0;
    let high = minimumPayableKurus * 2;
    while (low < high) {
      const mid = Math.floor((low + high) / 2);
      if (payableFor(mid) >= minimumPayableKurus) high = mid;
      else low = mid + 1;
    }
    minimumSubtotalKurus = low;
  }

  const qualifies = hasMinimum && subtotalKurus >= minimumSubtotalKurus;
  const discountKurus = qualifies ? Math.round((subtotalKurus * percent) / 100) : 0;
  const payableKurus = subtotalKurus - discountKurus;
  const remainingSubtotalKurus =
    hasMinimum && !qualifies ? minimumSubtotalKurus - subtotalKurus : 0;

  return {
    percent,
    hasMinimum,
    qualifies,
    minimumPayableTRY: hasMinimum ? minimumPayableKurus / 100 : null,
    minimumSubtotalTRY: hasMinimum ? minimumSubtotalKurus / 100 : null,
    subtotalTRY: subtotalKurus / 100,
    discountTRY: discountKurus / 100,
    payableTRY: payableKurus / 100,
    remainingSubtotalTRY: remainingSubtotalKurus / 100,
  };
}

// Offer copy templates carry {percent} so the number always comes
// from WHATSAPP_DISCOUNT, never hard-coded in copy.
export function formatWhatsAppDiscountOffer(template) {
  if (!template) return "";
  return template.split("{percent}").join(String(WHATSAPP_DISCOUNT.percent));
}
