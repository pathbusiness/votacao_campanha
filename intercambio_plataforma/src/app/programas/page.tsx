import { Suspense } from "react";
import { createClient } from "@/lib/supabase/server";
import { ProgramCard } from "@/components/programs/ProgramCard";
import { SearchFilters } from "@/components/programs/SearchFilters";
import { Program } from "@/lib/types";

interface PageProps {
  searchParams: Promise<{
    country?: string;
    language?: string;
    duration?: string;
    accommodation?: string;
    price_max?: string;
    query?: string;
    page?: string;
  }>;
}

const PAGE_SIZE = 12;

export default async function ProgramsPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const page = parseInt(params.page ?? "1");
  const offset = (page - 1) * PAGE_SIZE;

  const supabase = await createClient();
  let query = supabase.from("programs").select("*", { count: "exact" });

  if (params.country) query = query.eq("country", params.country);
  if (params.language) query = query.eq("language", params.language);
  if (params.accommodation === "true") query = query.eq("accommodation_included", true);
  if (params.price_max) query = query.lte("price_from", parseInt(params.price_max));
  if (params.query) query = query.ilike("name", `%${params.query}%`);

  if (params.duration) {
    const [min, max] = params.duration.split("-").map(Number);
    query = query.gte("duration_weeks_max", min);
    if (max && max < 999) query = query.lte("duration_weeks_min", max);
  }

  const { data: programs, count } = await query
    .order("is_featured", { ascending: false })
    .order("rating", { ascending: false })
    .range(offset, offset + PAGE_SIZE - 1);

  const totalPages = Math.ceil((count ?? 0) / PAGE_SIZE);

  const activeFilters = [
    params.country && `Destino: ${params.country}`,
    params.language && `Idioma: ${params.language}`,
    params.accommodation === "true" && "Acomodação inclusa",
    params.price_max && `Até USD ${params.price_max}`,
  ].filter(Boolean);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">
          {params.country
            ? `Intercâmbio de idiomas na ${params.country}`
            : params.language
            ? `Programas de ${params.language}`
            : "Programas de intercâmbio de idiomas"}
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          {count ?? 0} programa{count !== 1 ? "s" : ""} encontrado{count !== 1 ? "s" : ""}
        </p>

        {activeFilters.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-3">
            {activeFilters.map((f) => (
              <span
                key={f as string}
                className="bg-blue-50 text-blue-700 border border-blue-200 rounded-full px-3 py-1 text-xs font-medium"
              >
                {f}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        <Suspense fallback={<div className="w-64 h-96 bg-white rounded-xl border animate-pulse" />}>
          <SearchFilters />
        </Suspense>

        <div className="flex-1">
          {programs && programs.length > 0 ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {programs.map((program: Program) => (
                  <ProgramCard key={program.id} program={program} />
                ))}
              </div>

              {totalPages > 1 && (
                <div className="flex justify-center gap-2 mt-10">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                    <a
                      key={p}
                      href={`?${new URLSearchParams({ ...params, page: String(p) }).toString()}`}
                      className={`w-9 h-9 flex items-center justify-center rounded-lg text-sm font-medium transition-colors ${
                        p === page
                          ? "bg-blue-600 text-white"
                          : "bg-white border border-gray-300 text-gray-700 hover:border-blue-400"
                      }`}
                    >
                      {p}
                    </a>
                  ))}
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-20 bg-white rounded-xl border border-gray-200">
              <div className="text-5xl mb-4">🔍</div>
              <h3 className="font-semibold text-gray-900 mb-2">Nenhum programa encontrado</h3>
              <p className="text-sm text-gray-500">Tente remover alguns filtros para ver mais resultados.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
