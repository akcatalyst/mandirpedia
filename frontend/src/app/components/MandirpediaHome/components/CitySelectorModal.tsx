"use client";
import { useState, useEffect } from "react";
import { fetchCities, CityOption } from "@/utils/panchangApi";

interface Props {
  onClose: () => void;
  onSelect: (city: string) => void;
  currentCity: string;
}

export default function CitySelectorModal({ onClose, onSelect, currentCity }: Props) {
  const [search, setSearch] = useState("");
  const [cities, setCities] = useState<CityOption[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch live city list from Rails → upstream API (cached 24h)
  useEffect(() => {
    fetchCities()
      .then(setCities)
      .finally(() => setLoading(false));
  }, []);

  const filtered = cities.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.region?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="animate-modal-in bg-[#120e09] border border-yellow-700/50 rounded-2xl max-w-md w-full max-h-[80vh] overflow-hidden shadow-2xl shadow-black/60 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-yellow-900/40">
          <div>
            <h3 className="font-heading text-yellow-400 text-lg font-bold">Select City</h3>
            <p className="font-hindi text-yellow-600/70 text-xs mt-0.5">
              शहर चुनें
              {!loading && <span className="ml-2 text-yellow-800/60">({cities.length} cities)</span>}
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-yellow-900/30 hover:bg-yellow-900/60 text-yellow-400 flex items-center justify-center transition-all text-sm font-bold"
          >
            ✕
          </button>
        </div>

        {/* Search */}
        <div className="p-4 border-b border-yellow-900/30">
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-yellow-600/50 text-sm">🔍</span>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search city name..."
              autoFocus
              className="w-full bg-[#1a1208] border border-yellow-900/40 focus:border-yellow-600/60 rounded-xl pl-9 pr-4 py-2.5 text-yellow-100 placeholder-yellow-700/50 text-sm outline-none transition-all"
            />
          </div>
        </div>

        {/* City List */}
        <div className="overflow-y-auto p-2 flex-1">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-10 gap-3">
              <div className="w-8 h-8 border-3 border-yellow-700/30 border-t-yellow-500 rounded-full animate-spin" />
              <p className="text-yellow-600/60 text-xs">Loading cities...</p>
            </div>
          ) : filtered.length === 0 ? (
            <div className="p-6 text-center text-yellow-600/50 text-sm">
              No cities found for "{search}"
            </div>
          ) : (
            filtered.map((c) => {
              const isActive = currentCity.toLowerCase().includes(c.name.toLowerCase());
              return (
                <button
                  key={c.name}
                  onClick={() => { onSelect(c.name); onClose(); }}
                  className={`w-full text-left px-4 py-3 rounded-xl transition-all flex items-center justify-between gap-2 group ${
                    isActive
                      ? "bg-yellow-900/40 border border-yellow-700/50"
                      : "border border-transparent hover:bg-[#1a1208] hover:border-yellow-900/30"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-yellow-700 group-hover:text-yellow-500 transition-colors text-sm">📍</span>
                    <div>
                      <div className={`text-sm font-medium ${isActive ? "text-yellow-300" : "text-yellow-100/80 group-hover:text-yellow-200"}`}>
                        {c.name}
                      </div>
                      {c.region && (
                        <div className="text-yellow-700/50 text-[10px]">{c.region}</div>
                      )}
                    </div>
                  </div>
                  {isActive && (
                    <span className="text-yellow-500 text-xs font-heading">✓ Selected</span>
                  )}
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
