"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { CheckCircle, Send } from "lucide-react";

interface InquiryFormProps {
  programId: string;
  programName: string;
}

export function InquiryForm({ programId, programName }: InquiryFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    desired_start: "",
    duration_weeks: "",
  });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, program_id: programId }),
      });

      if (res.ok) {
        setSubmitted(true);
      }
    } finally {
      setLoading(false);
    }
  }

  const field = (key: keyof typeof form, value: string) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  if (submitted) {
    return (
      <div className="text-center py-8">
        <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-3" />
        <h3 className="font-semibold text-gray-900 mb-1">Cotação enviada!</h3>
        <p className="text-sm text-gray-500">
          Em breve a escola entrará em contato com você.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-xs font-medium text-gray-700 mb-1">Nome completo *</label>
        <input
          required
          type="text"
          value={form.name}
          onChange={(e) => field("name", e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Seu nome"
        />
      </div>

      <div>
        <label className="block text-xs font-medium text-gray-700 mb-1">E-mail *</label>
        <input
          required
          type="email"
          value={form.email}
          onChange={(e) => field("email", e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="seu@email.com"
        />
      </div>

      <div>
        <label className="block text-xs font-medium text-gray-700 mb-1">WhatsApp</label>
        <input
          type="tel"
          value={form.phone}
          onChange={(e) => field("phone", e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="+55 (11) 99999-9999"
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">Início desejado</label>
          <input
            type="month"
            value={form.desired_start}
            onChange={(e) => field("desired_start", e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">Duração (semanas)</label>
          <input
            type="number"
            min={1}
            max={52}
            value={form.duration_weeks}
            onChange={(e) => field("duration_weeks", e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Ex: 8"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-medium text-gray-700 mb-1">Mensagem</label>
        <textarea
          rows={3}
          value={form.message}
          onChange={(e) => field("message", e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
          placeholder="Dúvidas, preferências ou informações adicionais..."
        />
      </div>

      <Button type="submit" className="w-full" disabled={loading}>
        <Send className="h-4 w-4" />
        {loading ? "Enviando..." : "Solicitar cotação gratuita"}
      </Button>

      <p className="text-xs text-center text-gray-400">
        Sem compromisso · Resposta em até 24h · 100% gratuito
      </p>
    </form>
  );
}
