"use client";

import { TradeModal } from "@/components/dashboard/trade-modal";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DEMO_INSTRUMENTS } from "@/lib/demo/data";
import { useDemoStore } from "@/lib/demo/store";

export default function PortfolioPage() {
  const { state, portfolioValueUSD } = useDemoStore();

  return (
    <div className="space-y-4">
      <Card className="hapi-card border-0 shadow-none">
        <CardHeader>
          <CardTitle>Portafolio</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3 md:grid-cols-4">
          <article className="rounded-xl border bg-white p-4">
            <p className="text-xs text-muted-foreground">Balance total</p>
            <p className="mt-1 text-xl font-semibold">US$ {(portfolioValueUSD + state.cashUSD).toFixed(2)}</p>
          </article>
          <article className="rounded-xl border bg-white p-4">
            <p className="text-xs text-muted-foreground">Rendimiento YTD</p>
            <p className="mt-1 text-xl font-semibold text-emerald-600">+{Math.max(0, state.positions.length * 1.1).toFixed(1)}%</p>
          </article>
          <article className="rounded-xl border bg-white p-4">
            <p className="text-xs text-muted-foreground">Riesgo cartera</p>
            <p className="mt-1 text-xl font-semibold">Moderado</p>
          </article>
          <article className="rounded-xl border bg-white p-4">
            <p className="text-xs text-muted-foreground">Cash disponible</p>
            <p className="mt-1 text-xl font-semibold">US$ {state.cashUSD.toFixed(2)}</p>
          </article>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Asignación por instrumento</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm">
          {state.positions.length === 0 ? (
            <div className="rounded-xl border bg-white p-6 text-center text-muted-foreground">
              Aún no tienes posiciones. Deposita fondos y compra desde Explorar.
            </div>
          ) : null}

          {state.positions.map((position) => {
            const instrument = DEMO_INSTRUMENTS.find((item) => item.id === position.instrumentId);
            if (!instrument) return null;

            return (
              <div key={position.instrumentId} className="rounded-xl border p-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-medium">{instrument.name}</p>
                    <p className="text-muted-foreground">{position.units.toFixed(2)} unidades · Promedio {position.avgPrice}</p>
                  </div>
                  <TradeModal instrumentId={instrument.id} instrumentName={instrument.name} side="sell" />
                </div>
              </div>
            );
          })}
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-4 text-xs text-muted-foreground">
          La asignación sugerida debe evaluarse junto a tu perfil de inversionista, horizonte y necesidad de
          liquidez.
        </CardContent>
      </Card>
    </div>
  );
}
