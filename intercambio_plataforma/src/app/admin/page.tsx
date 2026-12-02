import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import { LayoutDashboard, Globe, MessageSquare, Plus } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default async function AdminPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const [{ count: programsCount }, { count: inquiriesCount }] = await Promise.all([
    supabase.from("programs").select("*", { count: "exact", head: true }),
    supabase.from("inquiries").select("*", { count: "exact", head: true }),
  ]);

  const { data: recentInquiries } = await supabase
    .from("inquiries")
    .select("*, programs(name)")
    .order("created_at", { ascending: false })
    .limit(5);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <LayoutDashboard className="h-6 w-6 text-blue-600" />
          <h1 className="text-2xl font-bold text-gray-900">Painel Admin</h1>
        </div>
        <Link href="/admin/programas/novo">
          <Button>
            <Plus className="h-4 w-4" />
            Novo programa
          </Button>
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">
        <div className="bg-white rounded-xl border border-gray-200 p-6 flex items-center gap-4">
          <div className="bg-blue-100 rounded-full p-3">
            <Globe className="h-6 w-6 text-blue-600" />
          </div>
          <div>
            <div className="text-3xl font-bold text-gray-900">{programsCount ?? 0}</div>
            <div className="text-sm text-gray-500">Programas cadastrados</div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6 flex items-center gap-4">
          <div className="bg-orange-100 rounded-full p-3">
            <MessageSquare className="h-6 w-6 text-orange-600" />
          </div>
          <div>
            <div className="text-3xl font-bold text-gray-900">{inquiriesCount ?? 0}</div>
            <div className="text-sm text-gray-500">Cotações recebidas</div>
          </div>
        </div>
      </div>

      {/* Recent inquiries */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
          <h2 className="font-semibold text-gray-900">Cotações recentes</h2>
          <Link href="/admin/cotacoes" className="text-sm text-blue-600 hover:underline">
            Ver todas
          </Link>
        </div>

        {recentInquiries && recentInquiries.length > 0 ? (
          <div className="divide-y divide-gray-100">
            {recentInquiries.map((inquiry: { id: string; name: string; email: string; status: string; created_at: string; programs?: { name: string } | null }) => (
              <div key={inquiry.id} className="px-6 py-4 flex items-center justify-between">
                <div>
                  <div className="font-medium text-sm text-gray-900">{inquiry.name}</div>
                  <div className="text-xs text-gray-500">{inquiry.email}</div>
                  <div className="text-xs text-gray-400 mt-0.5">
                    {(inquiry.programs as { name: string } | null)?.name}
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span
                    className={`text-xs font-medium px-2 py-1 rounded-full ${
                      inquiry.status === "pending"
                        ? "bg-yellow-100 text-yellow-700"
                        : inquiry.status === "contacted"
                        ? "bg-blue-100 text-blue-700"
                        : "bg-green-100 text-green-700"
                    }`}
                  >
                    {inquiry.status === "pending" ? "Pendente" : inquiry.status === "contacted" ? "Contatado" : "Matriculado"}
                  </span>
                  <span className="text-xs text-gray-400">
                    {new Date(inquiry.created_at).toLocaleDateString("pt-BR")}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="px-6 py-10 text-center text-sm text-gray-500">
            Nenhuma cotação recebida ainda.
          </div>
        )}
      </div>

      {/* Programs link */}
      <div className="mt-6">
        <Link href="/admin/programas">
          <Button variant="outline" className="w-full sm:w-auto">
            <Globe className="h-4 w-4" />
            Gerenciar programas
          </Button>
        </Link>
      </div>
    </div>
  );
}
