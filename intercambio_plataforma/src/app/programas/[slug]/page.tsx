import { notFound } from "next/navigation";
import Image from "next/image";
import { createClient } from "@/lib/supabase/server";
import { InquiryForm } from "@/components/programs/InquiryForm";
import { Badge } from "@/components/ui/Badge";
import { formatCurrency, formatDuration } from "@/lib/utils";
import {
  MapPin, Clock, Users, Globe2, Star, Home,
  CheckCircle, ChevronRight,
} from "lucide-react";
import type { Metadata } from "next";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const supabase = await createClient();
  const { data } = await supabase.from("programs").select("name, description").eq("slug", slug).single();
  if (!data) return {};
  return {
    title: data.name,
    description: data.description.slice(0, 160),
  };
}

export default async function ProgramDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const supabase = await createClient();

  const { data: program } = await supabase
    .from("programs")
    .select("*")
    .eq("slug", slug)
    .single();

  if (!program) notFound();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-sm text-gray-500 mb-6">
        <a href="/" className="hover:text-blue-600">Início</a>
        <ChevronRight className="h-4 w-4" />
        <a href="/programas" className="hover:text-blue-600">Programas</a>
        <ChevronRight className="h-4 w-4" />
        <a href={`/programas?country=${program.country}`} className="hover:text-blue-600">{program.country}</a>
        <ChevronRight className="h-4 w-4" />
        <span className="text-gray-900 font-medium">{program.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Hero image */}
          <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden bg-gray-100">
            {program.image_url ? (
              <Image
                src={program.image_url}
                alt={program.name}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 66vw"
              />
            ) : (
              <div className="h-full bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center text-6xl">
                🌍
              </div>
            )}

            {program.is_featured && (
              <div className="absolute top-4 left-4">
                <Badge variant="warning">Destaque</Badge>
              </div>
            )}
          </div>

          {/* Header */}
          <div>
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">{program.name}</h1>
                <p className="text-gray-500 mt-1">{program.school_name}</p>
              </div>
              {program.reviews_count > 0 && (
                <div className="flex items-center gap-1.5 bg-yellow-50 border border-yellow-200 rounded-lg px-3 py-1.5">
                  <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                  <span className="font-bold text-gray-900">{program.rating.toFixed(1)}</span>
                  <span className="text-sm text-gray-500">({program.reviews_count} avaliações)</span>
                </div>
              )}
            </div>

            <div className="flex flex-wrap gap-4 mt-4 text-sm text-gray-600">
              <div className="flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-blue-600" />
                {program.city}, {program.country}
              </div>
              <div className="flex items-center gap-1.5">
                <Globe2 className="h-4 w-4 text-blue-600" />
                {program.language}
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-blue-600" />
                {formatDuration(program.duration_weeks_min, program.duration_weeks_max)}
              </div>
              <div className="flex items-center gap-1.5">
                <Users className="h-4 w-4 text-blue-600" />
                {program.age_min}–{program.age_max} anos
              </div>
              {program.accommodation_included && (
                <div className="flex items-center gap-1.5">
                  <Home className="h-4 w-4 text-green-600" />
                  <span className="text-green-700 font-medium">Acomodação inclusa</span>
                </div>
              )}
            </div>
          </div>

          {/* Description */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="font-semibold text-gray-900 mb-3">Sobre o programa</h2>
            <p className="text-gray-600 leading-relaxed">{program.description}</p>
          </div>

          {/* Highlights */}
          {program.highlights?.length > 0 && (
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h2 className="font-semibold text-gray-900 mb-4">Destaques do programa</h2>
              <ul className="space-y-2.5">
                {program.highlights.map((item: string) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-gray-700">
                    <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Details grid */}
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="font-semibold text-gray-900 mb-4">Informações do programa</h2>
            <div className="grid grid-cols-2 gap-4 text-sm">
              {[
                ["Destino", `${program.city}, ${program.country}`],
                ["Idioma", program.language],
                ["Escola", program.school_name],
                ["Duração", formatDuration(program.duration_weeks_min, program.duration_weeks_max)],
                ["Faixa etária", `${program.age_min} a ${program.age_max} anos`],
                ["Acomodação", program.accommodation_included ? "Inclusa" : "Não inclusa"],
              ].map(([label, value]) => (
                <div key={label} className="bg-gray-50 rounded-lg p-3">
                  <div className="text-xs text-gray-500 mb-0.5">{label}</div>
                  <div className="font-medium text-gray-900">{value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar: Cotação */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl border border-gray-200 p-6 sticky top-20">
            <div className="text-center mb-5 pb-5 border-b border-gray-100">
              <div className="text-xs text-gray-500 mb-1">A partir de</div>
              <div className="text-3xl font-bold text-blue-600">
                {formatCurrency(program.price_from, program.currency)}
              </div>
              <div className="text-xs text-gray-500 mt-1">por semana · sem taxas ocultas</div>
            </div>

            <h3 className="font-semibold text-gray-900 mb-4">Solicitar cotação gratuita</h3>
            <InquiryForm programId={program.id} programName={program.name} />
          </div>
        </div>
      </div>
    </div>
  );
}
