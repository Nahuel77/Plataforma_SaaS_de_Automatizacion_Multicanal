"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "./theme-toggle";
import { useAuth } from "@/contexts/auth-context";
import { useRouter } from "next/navigation";

const items = [
  {
    name: "Inicio",
    href: "/dashboard",
    icon: "home",
  },
  {
    name: "Instancias",
    href: "/instances",
    icon: "apartment",
  },
  {
    name: "Canales",
    href: "/channels",
    icon: "chat",
  },
  {
    name: "Actividad",
    href: "/activity",
    icon: "history",
  },
  {
    name: "Configuración",
    href: "/settings",
    icon: "settings",
  },
];

export function Sidebar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const { logout } = useAuth();
  const router = useRouter();

  const logoutHandler = async () => {
    try {
      await logout();
      router.push("/");
    } catch (error) {
      console.error(error);
      alert("Error al intentar deslogear");
    }
  };

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 border-r border-white/10 bg-secondary items-between">
      <div className="flex h-screen w-64 flex-col border-r border-white/10 bg-secondary">
        {/* Logo */}
        <div className=" flex p-6">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-600 mr-6">
            <span className="material-symbols-outlined text-white">forum</span>
          </div>
        </div>

        {/* Navegación */}
        <nav className="flex flex-1 flex-col gap-2 px-4">
          {items.map((item) => {
            const active = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`
                flex items-center gap-3 rounded-xl px-4 py-3
                transition-all duration-200
                ${
                  active
                    ? "bg-violet-600/20 text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-primary"
                }
                `}
              >
                <span className="material-symbols-outlined text-[20px]">
                  {item.icon}
                </span>

                <span className="text-sm font-medium">{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* Usuario */}
        <div ref={menuRef} className="relative border-t border-white/10 p-4">
          {menuOpen && (
            <div className="absolute bottom-20 left-4 right-4 rounded-xl border border-white/10 bg-secondary p-2 shadow-xl">
              <Link
                href="/settings"
                className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm hover:bg-white/5"
              >
                <span className="material-symbols-outlined text-[20px]">
                  settings
                </span>
                Configuración
              </Link>

              <ThemeToggle />

              <button
                className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-red-400 hover:bg-white/5 cursor-pointer"
                onClick={logoutHandler}
              >
                <span className="material-symbols-outlined text-[20px]">
                  logout
                </span>
                Cerrar sesión
              </button>
            </div>
          )}

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex w-full cursor-pointer items-center gap-3 rounded-xl p-2 hover:bg-white/5"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-600 font-semibold text-white">
              AC
            </div>

            <div className="flex flex-col text-left">
              <span className="text-sm font-medium text-white">Acme Corp</span>
              <span className="text-xs text-gray-400">Plan Pro</span>
            </div>

            <span className="material-symbols-outlined ml-auto text-gray-400">
              {menuOpen ? "expand_more" : "expand_less"}
            </span>
          </button>
        </div>
      </div>
    </aside>
  );
}
