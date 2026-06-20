"use client";

import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";
import { useAuth } from "@/contexts/auth-context";

export function Navbar() {
  const { user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-50 my-2 bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        {/* Logo */}
        <Link href="/" className="text-xl font-bold tracking-tight">
          SaaS<span className="text-primary">Flow</span>
        </Link>

        {/* Links */}
        <nav className="hidden items-center gap-8 md:flex">
          <Link
            href="#features"
            className="text-md text-muted-foreground transition-colors hover:text-primary"
          >
            Características
          </Link>

          <Link
            href="#pricing"
            className="text-md text-muted-foreground transition-colors hover:text-primary"
          >
            Precios
          </Link>

          <Link
            href="#faq"
            className="text-md text-muted-foreground transition-colors hover:text-primary"
          >
            Documentación
          </Link>

          <Link
            href="#blog"
            className="text-md text-muted-foreground transition-colors hover:text-primary"
          >
            Blog
          </Link>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-8">
          {user ? (
            <button
              onClick={logout}
              className="rounded-xl px-4 py-2 text-md font-medium text-muted-foreground transition-colors hover:text-primary cursor-pointer"
            >
              Cerrar sesión
            </button>
          ) : (
            <>
              <Link
                href="/login"
                className="rounded-xl px-4 py-2 text-md font-medium text-muted-foreground transition-colors hover:text-primary"
              >
                Iniciar sesión
              </Link>

              <Link
                href="/register"
                className="rounded-md px-4 py-2 text-md font-medium text-white transition-opacity hover:opacity-90"
                style={{
                  background: "var(--gradient-primary)",
                }}
              >
                Comenzar
              </Link>
            </>
          )}

          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
