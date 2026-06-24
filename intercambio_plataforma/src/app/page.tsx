import Link from "next/link";
import { HeroSearch } from "@/components/home/HeroSearch";
import { ProgramCard } from "@/components/programs/ProgramCard";
import { Button } from "@/components/ui/Button";
import { createClient } from "@/lib/supabase/server";
import { ShieldCheck, Star, HeadphonesIcon, ArrowRight, MapPin } from "lucide-react";

const DESTINATIONS = [
  { name: "Irlanda", flag: "🇮🇪", programs: 42 },
  { name: "Canadá", flag: "🇨🇦", programs: 38 },
  { name: "Malta", flag: "🇲🇹", programs: 29 },
  { name: "Estados Unidos", flag: "🇺🇸", programs: 55 },
  { name: "Austrália", flag: "🇦🇺", programs: 31 },
  { name: "Inglaterra", flag: "🇬🇧", programs: 47 },
];

export default async function HomePage() {
  const supabase = await createClient();

  const { data: featuredPrograms } = await supabase
    .from("programs")
    .select("*")
    .eq("is_featured", true)
    .limit(6);

  return (
    <div>
      <HeroSearch />

      {/* Stats bar */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-wrap items-center justify-center gap-8 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold text-blue-600">500+</span>
              <span>programas cadastrados</span>
            </div>
            <div className="w-px h-6 bg-gray-200 hidden sm:block" />
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold text-blue-600">40</span>
              <span>países disponíveis</span>
            </div>
            <div className="w-px h-6 bg-gray-200 hidden sm:block" />
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold text-blue-600">12k+</span>
              <span>alunos atendidos</span>
            </div>
            <div className="w-px h-6 bg-gray-200 hidden sm:block" />
            <div className="flex items-center gap-2">
              <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
              <span className="text-2xl font-bold text-blue-600">4.8</span>
              <span>avaliação média</span>
            </div>
          </div>
        </div>
      </div>

      {/* Destinos populares */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Destinos populares</h2>
            <p className="text-gray-500 text-sm mt-1">Os países mais buscados pelos brasileiros</p>
          </div>
          <Link href="/programas">
            <Button variant="ghost" size="sm">
              Ver todos <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {DESTINATIONS.map((dest) => (
            <Link
              key={dest.name}
              href={`/programas?country=${dest.name}`}
              className="group bg-white rounded-xl border border-gray-200 p-4 text-center hover:border-blue-300 hover:shadow-md transition-all"
            >
              <div className="text-4xl mb-2">{dest.flag}</div>
              <div className="font-medium text-sm text-gray-900 group-hover:text-blue-600 transition-colors">
                {dest.name}
              </div>
              <div className="text-xs text-gray-500 mt-0.5 flex items-center justify-center gap-1">
                <MapPin className="h-3 w-3" />
                {dest.programs} programas
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Programas em destaque */}
      {featuredPrograms && featuredPrograms.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Programas em destaque</h2>
              <p className="text-gray-500 text-sm mt-1">Selecionados pela nossa equipe</p>
            </div>
            <Link href="/programas?featured=true">
              <Button variant="ghost" size="sm">
                Ver todos <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredPrograms.map((program) => (
              <ProgramCard key={program.id} program={program} />
            ))}
          </div>
        </section>
      )}

      {/* Como funciona */}
      <section className="bg-white border-y border-gray-200 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold text-gray-900">Como funciona</h2>
            <p className="text-gray-500 mt-2">Simples, rápido e sem custo</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Busque e compare",
                description: "Use os filtros para encontrar programas por destino, idioma, duração e preço. Compare lado a lado.",
              },
              {
                step: "02",
                title: "Solicite cotação",
                description: "Escolheu um programa? Envie uma cotação gratuita direto para a escola em menos de 1 minuto.",
              },
              {
                step: "03",
                title: "Confirme e viaje",
                description: "A escola responde em até 24h com todas as informações. Você confirma e começa a planejar sua viagem.",
              },
            ].map(({ step, title, description }) => (
              <div key={step} className="text-center">
                <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center text-lg font-bold mx-auto mb-4">
                  {step}
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Diferenciais */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: <ShieldCheck className="h-6 w-6 text-blue-600" />,
              title: "Escolas verificadas",
              description: "Todas as escolas passam por processo de verificação antes de serem listadas na plataforma.",
            },
            {
              icon: <Star className="h-6 w-6 text-yellow-500" />,
              title: "Avaliações reais",
              description: "Leia avaliações de alunos que já realizaram o intercâmbio. Transparência total.",
            },
            {
              icon: <HeadphonesIcon className="h-6 w-6 text-green-600" />,
              title: "Suporte em português",
              description: "Nossa equipe fala português e está pronta para tirar suas dúvidas antes, durante e após o intercâmbio.",
            },
          ].map(({ icon, title, description }) => (
            <div key={title} className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="mb-3">{icon}</div>
              <h3 className="font-semibold text-gray-900 mb-2">{title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-blue-600 text-white py-16">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Pronto para realizar seu intercâmbio?</h2>
          <p className="text-blue-100 mb-8 text-lg">
            Comece agora e encontre o programa ideal para você. É gratuito.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/programas">
              <Button size="lg" variant="secondary">
                Buscar programas
              </Button>
            </Link>
            <Link href="/cadastro">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                Criar conta grátis
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
