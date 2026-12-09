"use client";

import { useState } from "react";
import { Search, Save, CheckCircle, AlertCircle } from "lucide-react";

const DISTRICT_ORDER = ["Beyoğlu", "Şişli", "Beşiktaş", "Fatih"];

export default function DeliveryZonesClient({ zones }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [localZones, setLocalZones] = useState(zones);
  const [drafts, setDrafts] = useState({}); // zoneId -> { active, minOrder }
  const [savingId, setSavingId] = useState(null);
  const [message, setMessage] = useState({ type: "", text: "" });

  const draftFor = (zone) =>
    drafts[zone.id] || { active: Boolean(zone.active), minOrder: String(zone.min_order ?? 0) };

  const isDirty = (zone) => {
    const draft = drafts[zone.id];
    if (!draft) return false;
    return draft.active !== Boolean(zone.active) || draft.minOrder !== String(zone.min_order ?? 0);
  };

  const setDraft = (zone, patch) => {
    setDrafts((prev) => ({
      ...prev,
      [zone.id]: { ...draftFor(zone), ...patch },
    }));
  };

  const handleSave = async (zone) => {
    const draft = draftFor(zone);
    const parsedMin = parseFloat(draft.minOrder);
    if (isNaN(parsedMin) || parsedMin < 0) {
      setMessage({ type: "error", text: "Lütfen geçerli bir minimum tutar girin." });
      return;
    }

    setSavingId(zone.id);
    setMessage({ type: "", text: "" });
    try {
      const res = await fetch("/api/admin/delivery-zones", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ zoneId: zone.id, active: draft.active, minOrder: parsedMin }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Güncelleme başarısız.");

      setLocalZones((prev) =>
        prev.map((z) =>
          z.id === zone.id ? { ...z, active: data.data.active, min_order: data.data.minOrder } : z
        )
      );
      setDrafts((prev) => {
        const next = { ...prev };
        delete next[zone.id];
        return next;
      });
      setMessage({ type: "success", text: "Bölge güncellendi!" });
      setTimeout(() => setMessage({ type: "", text: "" }), 3000);
    } catch (err) {
      setMessage({ type: "error", text: err.message });
    } finally {
      setSavingId(null);
    }
  };

  const term = searchTerm.trim().toLocaleLowerCase("tr-TR");
  const filtered = localZones.filter((zone) => {
    if (!term) return true;
    return (
      zone.neighborhood.toLocaleLowerCase("tr-TR").includes(term) ||
      zone.district.toLocaleLowerCase("tr-TR").includes(term)
    );
  });

  const districts = [
    ...DISTRICT_ORDER.filter((d) => filtered.some((z) => z.district === d)),
    ...Array.from(new Set(filtered.map((z) => z.district))).filter((d) => !DISTRICT_ORDER.includes(d)),
  ];

  return (
    <div className="space-y-6">
      {message.text && (
        <div className={`p-4 rounded-lg flex items-center gap-3 ${message.type === 'success' ? 'bg-teal-dim/20 text-teal border border-teal' : 'bg-red-500/20 text-red-500 border border-red-500'}`}>
          {message.type === 'success' ? <CheckCircle size={20} /> : <AlertCircle size={20} />}
          <span>{message.text}</span>
        </div>
      )}

      <p className="text-sm text-cream-dim">
        Her mahallenin minimum sipariş tutarı ve açık/kapalı durumu buradan yönetilir. Değişiklikler sitedeki sepete ve teslimat bölgeleri sayfasına anında yansır.
      </p>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-cream-dim" size={18} />
        <input
          type="text"
          placeholder="Mahalle veya ilçe ara..."
          className="w-full pl-10 pr-4 py-2 bg-ink-2 border border-teal-dim/30 rounded-lg text-cream focus:outline-none focus:border-gold"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {districts.map((district) => (
        <section key={district}>
          <h2 className="text-lg font-bold mb-3 text-cream tracking-wide">{district}</h2>
          <div className="bg-ink-2 rounded-xl border border-teal-dim/20 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-ink text-cream-dim border-b border-teal-dim/20 text-sm uppercase tracking-wider">
                    <th className="p-4 font-medium">Mahalle</th>
                    <th className="p-4 font-medium">Durum</th>
                    <th className="p-4 font-medium">Minimum (TL)</th>
                    <th className="p-4 font-medium text-right">İşlem</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-teal-dim/10">
                  {filtered
                    .filter((z) => z.district === district)
                    .map((zone) => {
                      const draft = draftFor(zone);
                      const dirty = isDirty(zone);
                      return (
                        <tr key={zone.id} className="hover:bg-ink-2/80 transition-colors">
                          <td className="p-4">
                            <span className="font-medium text-cream">{zone.neighborhood}</span>
                            {zone.note && (
                              <span className="block text-xs text-gold mt-1">{zone.note}</span>
                            )}
                          </td>
                          <td className="p-4">
                            <button
                              type="button"
                              onClick={() => setDraft(zone, { active: !draft.active })}
                              className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${
                                draft.active
                                  ? "bg-teal/15 text-teal border-teal/50"
                                  : "bg-red-500/15 text-red-400 border-red-500/40"
                              }`}
                            >
                              {draft.active ? "Açık" : "Kapalı"}
                            </button>
                          </td>
                          <td className="p-4">
                            <input
                              type="number"
                              min="0"
                              className="w-28 bg-ink border border-teal-dim/30 rounded px-2 py-1.5 text-cream focus:outline-none focus:border-gold text-right"
                              value={draft.minOrder}
                              onChange={(e) => setDraft(zone, { minOrder: e.target.value })}
                            />
                          </td>
                          <td className="p-4 text-right">
                            <button
                              type="button"
                              onClick={() => handleSave(zone)}
                              disabled={!dirty || savingId === zone.id}
                              className="text-xs px-4 py-2 bg-copper rounded text-cream inline-flex items-center gap-1 hover:bg-copper/80 disabled:opacity-40 disabled:cursor-not-allowed"
                            >
                              <Save size={14} /> {savingId === zone.id ? "Kaydediliyor..." : "Kaydet"}
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      ))}

      {filtered.length === 0 && (
        <div className="p-8 text-center text-cream-dim">Bölge bulunamadı.</div>
      )}
    </div>
  );
}
