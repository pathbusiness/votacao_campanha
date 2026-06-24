"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useCallback } from "react";
import { SlidersHorizontal } from "lucide-react";

const COUNTRIES = ["Irlanda", "Canadá", "Malta", "Estados Unidos", "Austrália", "Inglaterra", "Argentina", "França", "Alemanha", "Nova Zelândia"];
const LANGUAGES = ["Inglês", "Espanhol", "Francês", "Alemão", "Italiano", "Japonês", "Mandarim", "Árabe"];

export function SearchFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const updateFilter = useCallback(
    (key: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value) {
        params.set(key, value);
      } else {
        params.delete(key);
      }
      params.delete("page");
      router.push(`/programas?${params.toString()}`);
    },
    [router, searchParams]
  );

  return (
    <aside className="w-full lg:w-64 shrink-0">
      <div className="bg-white rounded-xl border border-gray-200 p-5 sticky top-20">
        <div className="flex items-center gap-2 mb-5 font-semibold text-gray-900">
          <SlidersHorizontal className="h-4 w-4 text-blue-600" />
          Filtros
        </div>

        {/* País */}
        <div className="mb-5">
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
            Destino
          </label>
          <select
            value={searchParams.get("country") ?? ""}
            onChange={(e) => updateFilter("country", e.target.value)}
            className="w-full text-sm border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Todos os destinos</option>
            {COUNTRIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        {/* Idioma */}
        <div className="mb-5">
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
            Idioma
          </label>
          <select
            value={searchParams.get("language") ?? ""}
            onChange={(e) => updateFilter("language", e.target.value)}
            className="w-full text-sm border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Todos os idiomas</option>
            {LANGUAGES.map((l) => (
              <option key={l} value={l}>{l}</option>
            ))}
          </select>
        </div>

        {/* Duração */}
        <div className="mb-5">
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
            Duração
          </label>
          <div className="space-y-2">
            {[
              { label: "Até 4 semanas", value: "1-4" },
              { label: "4 a 12 semanas", value: "4-12" },
              { label: "3 a 6 meses", value: "12-24" },
              { label: "6 meses ou mais", value: "24-999" },
            ].map(({ label, value }) => (
              <label key={value} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="duration"
                  value={value}
                  checked={searchParams.get("duration") === value}
                  onChange={(e) => updateFilter("duration", e.target.value)}
                  className="text-blue-600"
                />
                <span className="text-sm text-gray-700">{label}</span>
              </label>
            ))}
            {searchParams.get("duration") && (
              <button
                onClick={() => updateFilter("duration", "")}
                className="text-xs text-blue-600 hover:underline mt-1"
              >
                Limpar
              </button>
            )}
          </div>
        </div>

        {/* Acomodação */}
        <div className="mb-5">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={searchParams.get("accommodation") === "true"}
              onChange={(e) => updateFilter("accommodation", e.target.checked ? "true" : "")}
              className="rounded text-blue-600"
            />
            <span className="text-sm text-gray-700 font-medium">Acomodação inclusa</span>
          </label>
        </div>

        {/* Preço máximo */}
        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
            Orçamento máximo (USD)
          </label>
          <select
            value={searchParams.get("price_max") ?? ""}
            onChange={(e) => updateFilter("price_max", e.target.value)}
            className="w-full text-sm border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Sem limite</option>
            <option value="1000">Até USD 1.000</option>
            <option value="2000">Até USD 2.000</option>
            <option value="3000">Até USD 3.000</option>
            <option value="5000">Até USD 5.000</option>
          </select>
        </div>
      </div>
    </aside>
  );
}
