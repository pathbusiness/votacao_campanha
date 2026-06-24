"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/Button";
import { slugify } from "@/lib/utils";
import { Save, ArrowLeft } from "lucide-react";
import Link from "next/link";

const LANGUAGES = ["Inglês", "Espanhol", "Francês", "Alemão", "Italiano", "Japonês", "Mandarim", "Árabe", "Português"];

export default function NovoProgramaPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    name: "",
    description: "",
    country: "",
    city: "",
    language: "Inglês",
    school_name: "",
    duration_weeks_min: 1,
    duration_weeks_max: 52,
    price_from: 0,
    currency: "USD",
    age_min: 16,
    age_max: 65,
    accommodation_included: false,
    image_url: "",
    highlights: "",
    is_featured: false,
    category: "idiomas",
  });

  const field = (key: keyof typeof form) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const checkField = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((prev) => ({ ...prev, [key]: e.target.checked }));

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const supabase = createClient();
    const slug = slugify(form.name);
    const highlights = form.highlights
      .split("\n")
      .map((h) => h.trim())
      .filter(Boolean);

    const { error } = await supabase.from("programs").insert({
      ...form,
      slug,
      highlights,
      duration_weeks_min: Number(form.duration_weeks_min),
      duration_weeks_max: Number(form.duration_weeks_max),
      price_from: Number(form.price_from),
      age_min: Number(form.age_min),
      age_max: Number(form.age_max),
    });

    if (error) {
      setError("Erro ao salvar programa: " + error.message);
    } else {
      router.push("/admin/programas");
    }
    setLoading(false);
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center gap-3 mb-8">
        <Link href="/admin/programas">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="h-4 w-4" />
            Voltar
          </Button>
        </Link>
        <h1 className="text-2xl font-bold text-gray-900">Novo programa</h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
          <h2 className="font-semibold text-gray-900">Informações gerais</h2>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nome do programa *</label>
            <input
              required
              type="text"
              value={form.name}
              onChange={field("name")}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Ex: Inglês Intensivo em Dublin"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Escola *</label>
            <input
              required
              type="text"
              value={form.school_name}
              onChange={field("school_name")}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Nome da escola"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Descrição *</label>
            <textarea
              required
              rows={4}
              value={form.description}
              onChange={field("description")}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              placeholder="Descreva o programa com detalhes..."
            />
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
          <h2 className="font-semibold text-gray-900">Localização e idioma</h2>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">País *</label>
              <input
                required
                type="text"
                value={form.country}
                onChange={field("country")}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Ex: Irlanda"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Cidade *</label>
              <input
                required
                type="text"
                value={form.city}
                onChange={field("city")}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Ex: Dublin"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Idioma *</label>
            <select
              value={form.language}
              onChange={field("language")}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {LANGUAGES.map((l) => (
                <option key={l} value={l}>{l}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
          <h2 className="font-semibold text-gray-900">Duração e preço</h2>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Mín. semanas</label>
              <input
                type="number"
                min={1}
                value={form.duration_weeks_min}
                onChange={field("duration_weeks_min")}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Máx. semanas</label>
              <input
                type="number"
                min={1}
                value={form.duration_weeks_max}
                onChange={field("duration_weeks_max")}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Preço a partir de</label>
              <input
                type="number"
                min={0}
                value={form.price_from}
                onChange={field("price_from")}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Moeda</label>
              <select
                value={form.currency}
                onChange={field("currency")}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="USD">USD</option>
                <option value="EUR">EUR</option>
                <option value="GBP">GBP</option>
                <option value="CAD">CAD</option>
                <option value="AUD">AUD</option>
                <option value="BRL">BRL</option>
              </select>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
          <h2 className="font-semibold text-gray-900">Detalhes adicionais</h2>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Idade mínima</label>
              <input
                type="number"
                min={10}
                value={form.age_min}
                onChange={field("age_min")}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Idade máxima</label>
              <input
                type="number"
                min={10}
                value={form.age_max}
                onChange={field("age_max")}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">URL da imagem</label>
            <input
              type="url"
              value={form.image_url}
              onChange={field("image_url")}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="https://..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Destaques (um por linha)
            </label>
            <textarea
              rows={4}
              value={form.highlights}
              onChange={field("highlights")}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              placeholder="Certificação Cambridge disponível&#10;Turmas multiculturais&#10;Atividades sociais semanais"
            />
          </div>

          <div className="flex items-center gap-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={form.accommodation_included}
                onChange={checkField("accommodation_included")}
                className="rounded text-blue-600"
              />
              <span className="text-sm text-gray-700">Acomodação inclusa</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={form.is_featured}
                onChange={checkField("is_featured")}
                className="rounded text-blue-600"
              />
              <span className="text-sm text-gray-700">Destaque na home</span>
            </label>
          </div>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg px-4 py-3">
            {error}
          </div>
        )}

        <div className="flex gap-3 justify-end">
          <Link href="/admin/programas">
            <Button variant="outline" type="button">Cancelar</Button>
          </Link>
          <Button type="submit" disabled={loading}>
            <Save className="h-4 w-4" />
            {loading ? "Salvando..." : "Salvar programa"}
          </Button>
        </div>
      </form>
    </div>
  );
}
