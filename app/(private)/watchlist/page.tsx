"use client";

import { TradeModal } from "@/components/dashboard/trade-modal";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DEMO_INSTRUMENTS } from "@/lib/demo/data";
import { useDemoStore } from "@/lib/demo/store";

export default function WatchlistPage() {
  const { state, toggleWatchlist } = useDemoStore();
  const rows = DEMO_INSTRUMENTS.filter((item) => state.watchlist.includes(item.id));

  return (
    <Card className="hapi-card border-0 shadow-none">
      <CardHeader>
        <CardTitle>Watchlist</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {rows.length === 0 ? (
          <div className="rounded-2xl border bg-white p-8 text-center text-sm text-muted-foreground">
            Tu watchlist está vacía. Agrega instrumentos desde Explorar.
          </div>
        ) : null}

        {rows.map((item) => (
          <div key={item.id} className="rounded-xl border p-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-sm font-semibold">{item.name}</p>
                <p className="text-xs text-muted-foreground">{item.ticker} · {item.issuer}</p>
              </div>
              <div className="text-right text-sm">
                <p>{item.currency} {item.price}</p>
                <p className={`text-xs ${item.changePct >= 0 ? "text-emerald-600" : "text-rose-500"}`}>
                  {item.changePct >= 0 ? "+" : ""}{item.changePct.toFixed(2)}%
                </p>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              <TradeModal instrumentId={item.id} instrumentName={item.name} side="buy" />
              <Button variant="secondary" className="rounded-2xl" onClick={() => toggleWatchlist(item.id)}>
                Quitar
              </Button>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
