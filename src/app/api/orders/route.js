import { NextResponse } from "next/server";

/**
 * POST /api/orders
 * Lightweight order logger + optional webhook forwarder fired via sendBeacon/keepalive
 * right before handing off the cart order to WhatsApp.
 */
export async function POST(request) {
  try {
    const body = await request.json().catch(() => null);
    if (!body || !Array.isArray(body.items) || body.items.length === 0) {
      return NextResponse.json(
        { success: false, error: "Invalid order payload" },
        { status: 400, headers: { "Cache-Control": "no-store" } }
      );
    }

    const totalTRY = Number(body.totalTRY);
    if (!Number.isFinite(totalTRY) || totalTRY <= 0) {
      return NextResponse.json(
        { success: false, error: "Invalid totalTRY" },
        { status: 400, headers: { "Cache-Control": "no-store" } }
      );
    }

    const orderId = `ORD-${Date.now().toString(36).toUpperCase()}-${Math.random()
      .toString(36)
      .slice(2, 6)
      .toUpperCase()}`;

    const record = {
      orderId,
      createdAt: new Date().toISOString(),
      value: Math.round(totalTRY * 100) / 100,
      currency: "TRY",
      itemsCount: body.items.reduce((sum, i) => sum + (Number(i.qty) || 1), 0),
      items: body.items.slice(0, 50).map((i) => ({
        id: String(i.id || ""),
        portion: String(i.portion || "full"),
        qty: Number(i.qty) || 1,
        unitPriceTRY: Number.isFinite(Number(i.unitPriceTRY)) ? Number(i.unitPriceTRY) : null,
      })),
      district: String(body.district || ""),
      neighborhood: String(body.neighborhood || ""),
      paymentMethod: String(body.paymentMethod || "cash"),
      lang: String(body.lang || "tr"),
      pagePath: String(body.pagePath || "/menu"),
    };

    console.info("[ORDER_SUBMITTED]", JSON.stringify(record));

    const webhookUrl = process.env.ORDER_WEBHOOK_URL;
    if (webhookUrl) {
      try {
        await fetch(webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(record),
          signal: AbortSignal.timeout(1500),
        });
      } catch (webhookErr) {
        console.warn("[ORDER_WEBHOOK_WARN]", webhookErr?.message || webhookErr);
      }
    }

    return NextResponse.json(
      { success: true, orderId, value: record.value, currency: "TRY" },
      { status: 200, headers: { "Cache-Control": "no-store" } }
    );
  } catch (error) {
    console.error("API /api/orders error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to record order" },
      { status: 500, headers: { "Cache-Control": "no-store" } }
    );
  }
}
