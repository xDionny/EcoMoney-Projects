"use client";

import { useState } from "react";
import Link from "next/link";
import { BarChart3, BookOpen, Building2, Menu, Repeat2, ShieldCheck, X } from "lucide-react";

import { cn } from "@/lib/utils";

const items = [
  { label: "Cómo funciona", href: "#como-funciona", icon: BarChart3 },
  { label: "Instrumentos", href: "#instrumentos", icon: BookOpen },
  { label: "Invierte tu remesa", href: "#remesa", icon: Repeat2 },
  { label: "Impacto país", href: "#impacto", icon: BarChart3 },
  { label: "Empresas", href: "#empresas", icon: Building2 },
  { label: "Confianza", href: "#confianza", icon: ShieldCheck }
];

export function PublicSidebar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="fixed left-4 top-4 z-50 rounded-xl border bg-white p-2 shadow-sm md:hidden"
        aria-label="Abrir navegación"
      >
        <Menu className="h-5 w-5" />
      </button>

      <aside className="hidden h-screen w-[250px] border-r bg-white/90 p-5 backdrop-blur md:fixed md:block">
        <SidebarContent />
      </aside>

      <div className={cn("fixed inset-0 z-50 bg-black/30 md:hidden", open ? "block" : "hidden")}>
        <div className="h-full w-[270px] border-r bg-white p-5">
          <button onClick={() => setOpen(false)} className="mb-4 rounded-lg p-1" aria-label="Cerrar navegación">
            <X className="h-5 w-5" />
          </button>
          <SidebarContent close={() => setOpen(false)} />
        </div>
      </div>
    </>
  );
}

function SidebarContent({ close }: { close?: () => void }) {
  return (
    <div className="flex h-full flex-col">
      <Link href="/" onClick={close} className="mb-8 block px-2">
        <p className="text-lg font-semibold tracking-tight">EcoCapital RD</p>
        <p className="text-xs text-muted-foreground">Invierte en República Dominicana</p>
      </Link>

      <nav className="space-y-1.5">
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={close}
            className="hapi-hover flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-muted-foreground hover:bg-secondary hover:text-foreground"
          >
            <item.icon className="h-4 w-4" />
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="mt-auto rounded-2xl border bg-secondary/60 p-4">
        <p className="text-xs font-semibold text-primary">Aprende antes de invertir</p>
        <p className="mt-1 text-xs text-muted-foreground">
          Educación, perfil de riesgo y divulgación clara para decisiones informadas.
        </p>
      </div>
    </div>
  );
}
