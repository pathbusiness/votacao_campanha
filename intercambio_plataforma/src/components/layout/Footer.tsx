import Link from "next/link";
import { Globe } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Globe className="h-6 w-6 text-blue-400" />
              <span className="text-white font-bold text-lg">
                Inter<span className="text-blue-400">câmbio</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed">
              O maior marketplace de programas de intercâmbio de idiomas do Brasil.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 text-sm">Destinos</h4>
            <ul className="space-y-2 text-sm">
              {["Irlanda", "Canadá", "Malta", "Estados Unidos", "Austrália"].map((d) => (
                <li key={d}>
                  <Link href={`/programas?country=${d}`} className="hover:text-white transition-colors">
                    {d}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 text-sm">Idiomas</h4>
            <ul className="space-y-2 text-sm">
              {["Inglês", "Espanhol", "Francês", "Alemão", "Italiano"].map((l) => (
                <li key={l}>
                  <Link href={`/programas?language=${l}`} className="hover:text-white transition-colors">
                    {l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 text-sm">Empresa</h4>
            <ul className="space-y-2 text-sm">
              {[
                ["Como funciona", "/como-funciona"],
                ["Para agências", "/agencias"],
                ["Blog", "/blog"],
                ["Contato", "/contato"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="hover:text-white transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-10 pt-6 text-xs text-center">
          © {new Date().getFullYear()} Intercâmbio Plataforma. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
}
