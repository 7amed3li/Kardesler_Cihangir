import { NextResponse } from 'next/server';
import { getDeliveryZones } from '@/lib/services/zoneService';

export async function GET() {
  try {
    const zones = await getDeliveryZones();
    return NextResponse.json(
      { success: true, data: zones },
      {
        headers: {
          'Cache-Control': 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400',
        },
      }
    );
  } catch (error) {
    console.error("API /api/delivery-zones error:", error);
    return NextResponse.json(
      { success: false, error: 'Failed to load delivery zones' },
      {
        status: 500,
        headers: {
          'Cache-Control': 'no-store',
        },
      }
    );
  }
}
