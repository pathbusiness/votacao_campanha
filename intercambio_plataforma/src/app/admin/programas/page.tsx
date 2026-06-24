import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Plus, Pencil, Globe2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { formatCurrency } from "@/lib/utils";

export default async function AdminProgramasPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const { data: programs } = await supabase
    .from("programs")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <Globe2 className="h-6 w-6 text-blue-600" />
          <h1 className="text-2xl font-bold text-gray-900">Programas</h1>
        </div>
        <Link href="/admin/programas/novo">
          <Button>
            <Plus className="h-4 w-4" />
            Novo programa
          </Button>
        </Link>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="text-left px-6 py-3 font-medium text-gray-500">Programa</th>
              <th className="text-left px-6 py-3 font-medium text-gray-500 hidden md:table-cell">Destino</th>
              <th className="text-left px-6 py-3 font-medium text-gray-500 hidden lg:table-cell">Preço</th>
              <th className="text-left px-6 py-3 font-medium text-gray-500">Status</th>
              <th className="px-6 py-3"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {programs?.map((program) => (
              <tr key={program.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="font-medium text-gray-900">{program.name}</div>
                  <div className="text-xs text-gray-500">{program.school_name}</div>
                </td>
                <td className="px-6 py-4 hidden md:table-cell text-gray-600">
                  {program.city}, {program.country}
                </td>
                <td className="px-6 py-4 hidden lg:table-cell text-gray-600">
                  {formatCurrency(program.price_from, program.currency)}
                </td>
                <td className="px-6 py-4">
                  {program.is_featured ? (
                    <span className="bg-orange-100 text-orange-700 text-xs font-medium px-2 py-1 rounded-full">
                      Destaque
                    </span>
                  ) : (
                    <span className="bg-gray-100 text-gray-600 text-xs font-medium px-2 py-1 rounded-full">
                      Ativo
                    </span>
                  )}
                </td>
                <td className="px-6 py-4 text-right">
                  <Link href={`/admin/programas/${program.id}`}>
                    <Button variant="ghost" size="sm">
                      <Pencil className="h-3.5 w-3.5" />
                      Editar
                    </Button>
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {(!programs || programs.length === 0) && (
          <div className="px-6 py-12 text-center text-gray-500">
            Nenhum programa cadastrado ainda.
          </div>
        )}
      </div>
    </div>
  );
}
