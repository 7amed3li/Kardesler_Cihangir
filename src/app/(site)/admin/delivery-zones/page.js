import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import DeliveryZonesClient from "./DeliveryZonesClient";

export default async function DeliveryZonesPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const role = user?.user_metadata?.role;
  if (!user || (role !== "owner" && role !== "developer")) {
    redirect("/admin");
  }

  // Fetch zones securely on server
  const { data: zones, error: zonesError } = await supabase
    .from("delivery_zones")
    .select("id, district, neighborhood, active, min_order, note")
    .order("district")
    .order("neighborhood");

  return (
    <div className="min-h-screen bg-ink text-cream font-sans">
      <nav className="bg-ink-2 border-b border-teal-dim/20 px-6 py-4 flex justify-between items-center sticky top-0 z-10">
        <div>
          <h1 className="text-xl font-bold text-gold tracking-widest uppercase">Kardeşler Kebap</h1>
          <p className="text-xs text-cream-dim uppercase tracking-wider">Teslimat Bölgeleri</p>
        </div>
        <div className="flex items-center gap-3">
          <a
            href={role === "developer" ? "/admin/developer" : "/admin/owner"}
            className="text-sm px-4 py-2 border border-teal-dim/50 rounded hover:bg-teal/10 transition-colors text-teal"
          >
            Fiyat Paneli
          </a>
          <form action="/api/auth/signout" method="POST">
            <button type="submit" className="text-sm px-4 py-2 border border-copper/50 rounded hover:bg-copper/10 transition-colors text-copper">
              Çıkış Yap
            </button>
          </form>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto p-6">
        {zonesError ? (
          <div className="p-8 text-red-500">
            Bölgeler yüklenemedi: {zonesError.message}. Tablo henüz oluşturulmadıysa scripts/delivery-zones.sql dosyasını Supabase SQL editöründe çalıştırın.
          </div>
        ) : (
          <DeliveryZonesClient zones={zones || []} role={role} />
        )}
      </main>
    </div>
  );
}
