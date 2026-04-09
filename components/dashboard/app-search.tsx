"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Loader2, Search } from "lucide-react";

import { DEMO_INSTRUMENTS } from "@/lib/demo/data";
import { useDemoStore } from "@/lib/demo/store";

export function AppSearch() {
  const { state } = useDemoStore();
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];

    return DEMO_INSTRUMENTS.filter((item) => {
      return (
        item.name.toLowerCase().includes(q) ||
        item.ticker.toLowerCase().includes(q) ||
        item.issuer.toLowerCase().includes(q)
      );
    }).slice(0, 6);
  }, [query]);

  const open = focused && query.length > 0;

  return (
    <div className="relative min-w-[240px] flex-1" onFocus={() => setFocused(true)} onBlur={() => setTimeout(() => setFocused(false), 100)}>
      <div className="flex items-center gap-2 rounded-2xl border bg-white px-3 py-2">
        <Search className="h-4 w-4 text-muted-foreground" />
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Buscar instrumentos, emisores o ticker"
          className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
        />
      </div>

      {open ? (
        <div className="absolute left-0 right-0 top-[46px] z-50 rounded-2xl border bg-white p-2 shadow-lg">
          {query.length < 2 ? (
            <p className="rounded-xl p-3 text-xs text-muted-foreground">Escribe al menos 2 caracteres</p>
          ) : null}

          {query.length >= 2 && results.length === 0 ? (
            <div className="rounded-xl p-3 text-xs text-muted-foreground">
              <p>No encontramos resultados para “{query}”.</p>
              <p className="mt-1">Sugerencias: bono, fondo, turismo, energía.</p>
            </div>
          ) : null}

          {query.length >= 2 && results.length > 0 ? (
            <div className="space-y-1">
              <p className="px-2 pt-1 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                Instrumentos
              </p>
              {results.map((item) => (
                <Link
                  key={item.id}
                  href="/explorar"
                  className="flex items-center justify-between rounded-xl px-2 py-2 text-sm hover:bg-secondary"
                >
                  <div>
                    <p className="font-medium">{item.name}</p>
                    <p className="text-xs text-muted-foreground">{item.ticker} · {item.issuer}</p>
                  </div>
                  <p className="text-xs text-muted-foreground">{state.watchlist.includes(item.id) ? "En watchlist" : "Ver"}</p>
                </Link>
              ))}
            </div>
          ) : null}

          {query.length >= 2 ? (
            <p className="mt-1 inline-flex items-center gap-1 px-2 text-[11px] text-muted-foreground">
              <Loader2 className="h-3 w-3" /> Actualizando resultados demo
            </p>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
