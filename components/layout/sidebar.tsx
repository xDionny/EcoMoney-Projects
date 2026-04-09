"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  Building2,
  CircleDollarSign,
  Compass,
  Menu,
  Settings,
  Sparkles,
  X
} from "lucide-react";

import { cn } from "@/lib/utils";

const navItems = [
  { label: "Inicio", href: "/", icon: BarChart3 },
  { label: "Explorar", href: "/explorar", icon: Compass },
  { label: "Portafolio", href: "/portfolio", icon: CircleDollarSign },
  { label: "Empresas RD", href: "/empresa/dashboard", icon: Building2 },
  { label: "Configuración", href: "/configuracion", icon: Settings }
];

export function Sidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        aria-label="Abrir menú"
        onClick={() => setOpen(true)}
        className="fixed left-4 top-4 z-50 rounded-xl border bg-white p-2 shadow-sm md:hidden"
      >
        <Menu className="h-5 w-5" />
      </button>

      <aside className="hidden h-screen w-[260px] border-r bg-white/90 p-5 backdrop-blur md:fixed md:block">
        <SidebarContent pathname={pathname} />
      </aside>

      <div
        className={cn(
          "fixed inset-0 z-50 bg-slate-950/30 backdrop-blur-sm transition-opacity md:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0"
        )}
      >
        <div
          className={cn(
            "h-full w-[280px] border-r bg-white p-5 transition-transform duration-300",
            open ? "translate-x-0" : "-translate-x-full"
          )}
        >
          <div className="mb-4 flex items-center justify-end">
            <button
              aria-label="Cerrar menú"
              onClick={() => setOpen(false)}
              className="rounded-lg p-1 text-muted-foreground"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <SidebarContent pathname={pathname} onNavigate={() => setOpen(false)} />
        </div>
      </div>
    </>
  );
}

function SidebarContent({
  pathname,
  onNavigate
}: {
  pathname: string;
  onNavigate?: () => void;
}) {
  return (
    <div className="flex h-full flex-col">
      <div className="mb-8 flex items-center gap-3 px-2">
        <div className="rounded-2xl bg-primary/10 p-2">
          <Sparkles className="h-5 w-5 text-primary" />
        </div>
        <div>
          <p className="text-sm font-semibold">EcoCapital RD</p>
          <p className="text-xs text-muted-foreground">Finanzas simples</p>
        </div>
      </div>

      <nav className="space-y-1.5">
        {navItems.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={cn(
                "hapi-hover flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm",
                active
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground"
              )}
            >
              <item.icon className="h-4 w-4" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto rounded-2xl border bg-secondary/60 p-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-primary">Modo Novato</p>
        <p className="mt-2 text-xs text-muted-foreground">
          Activo: te mostramos explicaciones simples en cada módulo.
        </p>
      </div>
    </div>
  );
}
