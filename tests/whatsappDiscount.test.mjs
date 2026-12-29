import test from "node:test";
import assert from "node:assert/strict";
import { calculateWhatsAppDiscount } from "../src/lib/whatsappDiscount.js";

// Neighborhood minimum 400 (Beyoğlu/Cihangir): first qualifying
// subtotal is 444.44, discount 44.44, payable exactly 400.00.
test("payable exactly at minimum 400 qualifies", () => {
  const d = calculateWhatsAppDiscount(444.44, 400);
  assert.equal(d.qualifies, true);
  assert.equal(d.discountTRY, 44.44);
  assert.equal(d.payableTRY, 400);
});

test("one kurus below qualifying subtotal does not qualify", () => {
  const d = calculateWhatsAppDiscount(444.43, 400);
  assert.equal(d.qualifies, false);
  assert.equal(d.discountTRY, 0);
  assert.equal(d.payableTRY, 444.43);
  assert.equal(d.remainingSubtotalTRY, 0.01);
});

// Neighborhood minimum 1000: first qualifying subtotal 1111.11,
// discount 111.11, payable exactly 1000.00.
test("payable exactly at minimum 1000 qualifies", () => {
  const d = calculateWhatsAppDiscount(1111.11, 1000);
  assert.equal(d.qualifies, true);
  assert.equal(d.discountTRY, 111.11);
  assert.equal(d.payableTRY, 1000);
});

test("subtotal at minimum but payable below it gets no discount", () => {
  const d = calculateWhatsAppDiscount(1000, 1000);
  assert.equal(d.qualifies, false);
  assert.equal(d.payableTRY, 1000);
  assert.equal(d.remainingSubtotalTRY, 111.11);
});

test("no neighborhood chosen yet: no discount applied", () => {
  const d = calculateWhatsAppDiscount(5000, null);
  assert.equal(d.hasMinimum, false);
  assert.equal(d.qualifies, false);
  assert.equal(d.payableTRY, 5000);
});

test("rounding to nearest kurus", () => {
  const d = calculateWhatsAppDiscount(555.55, 400);
  assert.equal(d.qualifies, true);
  assert.equal(d.discountTRY, 55.56);
  assert.equal(d.payableTRY, 499.99);
});
