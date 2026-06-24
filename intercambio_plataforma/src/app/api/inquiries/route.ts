import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { program_id, name, email, phone, message, desired_start, duration_weeks } = body;

    if (!program_id || !name || !email) {
      return NextResponse.json({ error: "Campos obrigatórios faltando" }, { status: 400 });
    }

    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    const { error } = await supabase.from("inquiries").insert({
      program_id,
      user_id: user?.id ?? null,
      name,
      email,
      phone: phone || null,
      message: message || null,
      desired_start: desired_start || null,
      duration_weeks: duration_weeks ? parseInt(duration_weeks) : null,
      status: "pending",
    });

    if (error) {
      console.error("Inquiry insert error:", error);
      return NextResponse.json({ error: "Erro ao salvar cotação" }, { status: 500 });
    }

    return NextResponse.json({ success: true }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Erro interno" }, { status: 500 });
  }
}
