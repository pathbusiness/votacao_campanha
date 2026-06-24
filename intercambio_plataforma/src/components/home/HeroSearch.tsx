"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, MapPin, Clock, Globe2 } from "lucide-react";
import { Button } from "@/components/ui/Button";

const COUNTRIES = ["Irlanda", "Canadá", "Malta", "Estados Unidos", "Austrália", "Inglaterra", "Argentina", "França", "Alemanha"];
const LANGUAGES = ["Inglês", "Espanhol", "Francês", "Alemão", "Italiano", "Japonês", "Mandarim"];

export function HeroSearch() {
  const router = useRouter();
  const [country, setCountry] = useState("");
  const [language, setLanguage] = useState("");
  const [duration, setDuration] = useState("");

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (country) params.set("country", country);
    if (language) params.set("language", language);
    if (duration) params.set("duration", duration);
    router.push(`/programas?${params.toString()}`);
  }

  return (
    <section className="relative bg-gradient-to-br from-blue-700 via-blue-600 to-blue-800 text-white py-20 px-4">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10" style={{
        backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")"
      }} />

      <div className="relative max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 bg-blue-500/30 rounded-full px-4 py-1.5 text-sm font-medium mb-6">
          <Globe2 className="h-4 w-4" />
          +500 programas em 40 países
        </div>

        <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
          Encontre seu intercâmbio<br />
          <span className="text-orange-400">perfeito de idiomas</span>
        </h1>

        <p className="text-blue-100 text-lg mb-10 max-w-2xl mx-auto">
          Compare programas, preços e avaliações de centenas de escolas ao redor do mundo. Sem taxas, sem complicação.
        </p>

        {/* Search box */}
        <form
          onSubmit={handleSearch}
          className="bg-white rounded-2xl shadow-2xl p-2 flex flex-col md:flex-row gap-2"
        >
          <div className="flex-1 flex items-center gap-2 px-4 py-2 rounded-xl hover:bg-gray-50 transition-colors">
            <MapPin className="h-5 w-5 text-blue-600 shrink-0" />
            <select
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              className="flex-1 bg-transparent text-gray-800 text-sm outline-none cursor-pointer"
            >
              <option value="">Qualquer destino</option>
              {COUNTRIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <div className="w-px bg-gray-200 hidden md:block" />

          <div className="flex-1 flex items-center gap-2 px-4 py-2 rounded-xl hover:bg-gray-50 transition-colors">
            <Globe2 className="h-5 w-5 text-blue-600 shrink-0" />
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="flex-1 bg-transparent text-gray-800 text-sm outline-none cursor-pointer"
            >
              <option value="">Qualquer idioma</option>
              {LANGUAGES.map((l) => (
                <option key={l} value={l}>{l}</option>
              ))}
            </select>
          </div>

          <div className="w-px bg-gray-200 hidden md:block" />

          <div className="flex-1 flex items-center gap-2 px-4 py-2 rounded-xl hover:bg-gray-50 transition-colors">
            <Clock className="h-5 w-5 text-blue-600 shrink-0" />
            <select
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              className="flex-1 bg-transparent text-gray-800 text-sm outline-none cursor-pointer"
            >
              <option value="">Qualquer duração</option>
              <option value="1-4">1 a 4 semanas</option>
              <option value="4-12">4 a 12 semanas</option>
              <option value="12-24">3 a 6 meses</option>
              <option value="24+">6 meses ou mais</option>
            </select>
          </div>

          <Button type="submit" size="lg" variant="secondary" className="shrink-0 rounded-xl">
            <Search className="h-5 w-5" />
            Buscar
          </Button>
        </form>

        {/* Quick filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mt-6 text-sm">
          <span className="text-blue-200">Popular:</span>
          {["Inglês na Irlanda", "Inglês em Malta", "Espanhol na Argentina", "Francês em Paris"].map((tag) => (
            <button
              key={tag}
              onClick={() => {
                const [lang, , dest] = tag.split(" ");
                router.push(`/programas?language=${lang}&country=${dest}`);
              }}
              className="bg-white/20 hover:bg-white/30 rounded-full px-3 py-1 transition-colors"
            >
              {tag}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
