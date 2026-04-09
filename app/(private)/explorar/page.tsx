"use client";

import { useMemo, useState } from "react";

import { TradeModal } from "@/components/dashboard/trade-modal";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DEMO_INSTRUMENTS } from "@/lib/demo/data";
import { useDemoStore } from "@/lib/demo/store";

export default function ExplorarPage() {
  const { state, toggleWatchlist } = useDemoStore();
  const [query, setQuery] = useState("");
  const [currencyFilter, setCurrencyFilter] = useState<"ALL" | "USD" | "DOP">("ALL");

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DEMO_INSTRUMENTS.filter((item) => {
      const passCurrency = currencyFilter === "ALL" ? true : item.currency === currencyFilter;
      const passText =
        q.length === 0 ||
        item.name.toLowerCase().includes(q) ||
        item.ticker.toLowerCase().includes(q) ||
        item.issuer.toLowerCase().includes(q);
      return passCurrency && passText;
    });
  }, [query, currencyFilter]);

  return (
    <Card className="hapi-card border-0 shadow-none">
      <CardHeader>
        <CardTitle>Explorar activos e instrumentos</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="grid gap-2 rounded-2xl border bg-secondary/50 p-3 text-xs text-muted-foreground sm:grid-cols-3">
          <input
            className="h-10 rounded-xl border bg-white px-3 text-sm"
            placeholder="Buscar por nombre, ticker o emisor"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          <select
            className="h-10 rounded-xl border bg-white px-3 text-sm"
            value={currencyFilter}
            onChange={(event) => setCurrencyFilter(event.target.value as "ALL" | "USD" | "DOP")}
          >
            <option value="ALL">Todas las monedas</option>
            <option value="USD">USD</option>
            <option value="DOP">DOP</option>
          </select>
          <p className="self-center text-center">Resultados: {rows.length}</p>
        </div>

        {rows.length === 0 ? (
          <div className="rounded-2xl border bg-white p-8 text-center text-sm text-muted-foreground">
            No encontramos instrumentos con esos filtros. Prueba &quot;bono&quot; o &quot;USD&quot;.
          </div>
        ) : null}

        {rows.map((item) => {
          const inWatchlist = state.watchlist.includes(item.id);
          return (
            <div key={item.id} className="rounded-xl border p-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-sm font-medium">{item.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {item.ticker} · {item.issuer}
                  </p>
                </div>
                <div className="text-right text-sm">
                  <p>
                    {item.currency} {item.price}
                  </p>
                  <p className={`text-xs ${item.changePct >= 0 ? "text-emerald-600" : "text-rose-500"}`}>
                    {item.changePct >= 0 ? "+" : ""}
                    {item.changePct.toFixed(2)}%
                  </p>
                </div>
              </div>

              <div className="mt-3 grid gap-2 text-xs text-muted-foreground sm:grid-cols-4">
                <p>Tipo: {item.kind}</p>
                <p>Sector: {item.sector}</p>
                <p>Riesgo: {item.risk}</p>
                <p>Mínimo: {item.currency === "USD" ? "US$" : "RD$"}{item.minInvestment}</p>
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className={`rounded-full px-2 py-1 text-[11px] ${item.sourceType === "real_reference" ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"}`}>
                  {item.sourceType === "real_reference" ? "Dato referencial" : "Dato demo simulado"}
                </span>
                <Button variant="secondary" className="rounded-2xl" onClick={() => toggleWatchlist(item.id)}>
                  {inWatchlist ? "Quitar de watchlist" : "Agregar a watchlist"}
                </Button>
                <TradeModal instrumentId={item.id} instrumentName={item.name} side="buy" />
                <TradeModal instrumentId={item.id} instrumentName={item.name} side="sell" />
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
