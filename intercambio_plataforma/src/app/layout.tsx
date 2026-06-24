import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const geist = Geist({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "Intercâmbio de Idiomas — Compare e Encontre o Programa Ideal",
    template: "%s | Intercâmbio",
  },
  description:
    "O maior marketplace de programas de intercâmbio de idiomas do Brasil. Compare preços, destinos e avaliações de centenas de escolas ao redor do mundo.",
  keywords: ["intercâmbio", "idiomas", "inglês no exterior", "curso de inglês", "trabalho no exterior"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className={`${geist.className} bg-gray-50 text-gray-900 antialiased`}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
