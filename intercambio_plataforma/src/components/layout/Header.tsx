"use client";

import Link from "next/link";
import { useState } from "react";
import { Globe, Menu, X, User, Search } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <Globe className="h-7 w-7 text-blue-600" />
            <span className="text-xl font-bold text-gray-900">
              Inter<span className="text-blue-600">câmbio</span>
            </span>
          </Link>

          {/* Nav desktop */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600">
            <Link href="/programas" className="hover:text-blue-600 transition-colors">
              Programas
            </Link>
            <Link href="/destinos" className="hover:text-blue-600 transition-colors">
              Destinos
            </Link>
            <Link href="/como-funciona" className="hover:text-blue-600 transition-colors">
              Como funciona
            </Link>
          </nav>

          {/* Actions desktop */}
          <div className="hidden md:flex items-center gap-3">
            <Link href="/programas">
              <Button variant="ghost" size="sm">
                <Search className="h-4 w-4" />
                Buscar
              </Button>
            </Link>
            <Link href="/login">
              <Button variant="outline" size="sm">
                <User className="h-4 w-4" />
                Entrar
              </Button>
            </Link>
            <Link href="/cadastro">
              <Button size="sm">Criar conta</Button>
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden p-2 rounded-md text-gray-600 hover:bg-gray-100"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-gray-200 bg-white px-4 py-4 space-y-3">
          <Link href="/programas" className="block text-sm font-medium text-gray-700 hover:text-blue-600">
            Programas
          </Link>
          <Link href="/destinos" className="block text-sm font-medium text-gray-700 hover:text-blue-600">
            Destinos
          </Link>
          <Link href="/como-funciona" className="block text-sm font-medium text-gray-700 hover:text-blue-600">
            Como funciona
          </Link>
          <hr className="border-gray-200" />
          <Link href="/login" className="block text-sm font-medium text-gray-700">
            Entrar
          </Link>
          <Link href="/cadastro">
            <Button className="w-full" size="sm">Criar conta</Button>
          </Link>
        </div>
      )}
    </header>
  );
}
