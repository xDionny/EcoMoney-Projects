"use client";

import { Bell, Gift, Search } from "lucide-react";

import { LogoutButton } from "@/components/auth/logout-button";

export function Topbar() {
  return (
    <header className="sticky top-0 z-30 mb-6 border-b border-border/80 bg-background/85 py-4 backdrop-blur-lg">
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex min-w-[220px] flex-1 items-center gap-2 rounded-2xl border bg-white px-4 py-3 shadow-sm">
          <Search className="h-4 w-4 text-muted-foreground" />
          <input
            className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            placeholder="Buscar acciones, bonos, ETF o empresas"
          />
        </div>

        <button className="hapi-hover inline-flex items-center gap-2 rounded-2xl border bg-white px-4 py-3 text-sm font-medium hover:shadow-sm">
          <Gift className="h-4 w-4 text-primary" />
          Recompensas
        </button>

        <button
          aria-label="Notificaciones"
          className="hapi-hover rounded-2xl border bg-white p-3 text-muted-foreground hover:text-foreground"
        >
          <Bell className="h-4 w-4" />
        </button>

        <div className="hapi-hover flex items-center gap-3 rounded-2xl border bg-white p-2 pr-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary/15 text-xs font-semibold text-primary">
            VP
          </div>
          <div className="hidden text-left sm:block">
            <p className="text-xs font-semibold">Víctor P.</p>
            <p className="text-[11px] text-muted-foreground">Inversionista</p>
          </div>
        </div>

        <LogoutButton />
      </div>
    </header>
  );
}
