import Link from "next/link";
import Image from "next/image";
import { Star, MapPin, Clock, Home } from "lucide-react";
import { Program } from "@/lib/types";
import { formatCurrency, formatDuration } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";

interface ProgramCardProps {
  program: Program;
}

export function ProgramCard({ program }: ProgramCardProps) {
  return (
    <Link href={`/programas/${program.slug}`} className="group block">
      <article className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg hover:border-blue-200 transition-all duration-200">
        {/* Image */}
        <div className="relative h-48 bg-gray-100 overflow-hidden">
          {program.image_url ? (
            <Image
              src={program.image_url}
              alt={program.name}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          ) : (
            <div className="h-full bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center">
              <span className="text-4xl">🌍</span>
            </div>
          )}

          {program.is_featured && (
            <div className="absolute top-3 left-3">
              <Badge variant="warning">Destaque</Badge>
            </div>
          )}

          {program.accommodation_included && (
            <div className="absolute top-3 right-3">
              <Badge variant="success">
                <Home className="h-3 w-3 mr-1" />
                Acomodação inclusa
              </Badge>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4">
          <div className="flex items-start justify-between gap-2 mb-1">
            <h3 className="font-semibold text-gray-900 text-sm leading-snug group-hover:text-blue-600 transition-colors">
              {program.name}
            </h3>
            {program.reviews_count > 0 && (
              <div className="flex items-center gap-1 shrink-0">
                <Star className="h-3.5 w-3.5 text-yellow-500 fill-yellow-500" />
                <span className="text-sm font-medium text-gray-900">{program.rating.toFixed(1)}</span>
                <span className="text-xs text-gray-500">({program.reviews_count})</span>
              </div>
            )}
          </div>

          <p className="text-xs text-gray-500 mb-1">{program.school_name}</p>

          <div className="flex items-center gap-1 text-xs text-gray-500 mb-3">
            <MapPin className="h-3.5 w-3.5" />
            {program.city}, {program.country}
          </div>

          <div className="flex items-center gap-1 text-xs text-gray-500 mb-4">
            <Clock className="h-3.5 w-3.5" />
            {formatDuration(program.duration_weeks_min, program.duration_weeks_max)}
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-gray-100">
            <div>
              <span className="text-xs text-gray-500">A partir de</span>
              <div className="text-lg font-bold text-blue-600">
                {formatCurrency(program.price_from, program.currency)}
              </div>
            </div>
            <span className="text-xs font-medium text-blue-600 group-hover:underline">
              Ver programa →
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}
