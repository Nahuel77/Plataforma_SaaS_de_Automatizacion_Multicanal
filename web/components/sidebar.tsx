"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "./theme-toggle";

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

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 border-r border-white/10 bg-secondary items-between">
      <div className="flex h-screen w-64 flex-col border-r border-white/10 bg-secondary">
        {/* Logo */}
        <div className=" flex p-6">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-600 mr-6">
            <span className="material-symbols-outlined text-white">forum</span>
          </div>
          <ThemeToggle />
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
        <div className="border-t border-white/10 p-4">
          <button className="flex w-full items-center gap-3 rounded-xl p-2 hover:bg-white/5">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-600 font-semibold text-white">
              AC
            </div>

            <div className="flex flex-col text-left">
              <span className="text-sm font-medium text-white">Acme Corp</span>

              <span className="text-xs text-gray-400">Plan Pro</span>
            </div>

            <span className="material-symbols-outlined ml-auto text-gray-400">
              expand_more
            </span>
          </button>
        </div>
      </div>
    </aside>
  );
}
