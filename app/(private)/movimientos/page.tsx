"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useDemoStore } from "@/lib/demo/store";

export default function MovimientosPage() {
  const { state } = useDemoStore();

  return (
    <Card className="hapi-card border-0 shadow-none">
      <CardHeader>
        <CardTitle>Movimientos</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        {state.transactions.length === 0 ? (
          <div className="rounded-xl border bg-white p-6 text-center text-sm text-muted-foreground">
            Aún no tienes movimientos. Realiza un depósito o una operación demo.
          </div>
        ) : null}

        {state.transactions.map((row) => {
          const sign = row.type === "BUY" ? "-" : "+";
          return (
            <div key={row.id} className="flex items-center justify-between rounded-xl border p-3 text-sm">
              <div>
                <p className="font-medium">{row.description}</p>
                <p className="text-xs text-muted-foreground">
                  {new Date(row.createdAt).toLocaleString("es-DO")} · {row.type}
                </p>
              </div>
              <p>
                {sign}
                {row.amount.toFixed(2)} {row.currency}
              </p>
            </div>
          );
        })}

        <p className="pt-1 text-xs text-muted-foreground">
          Historial trazable para seguimiento de remesa convertida en inversión, ahorro o consumo.
        </p>
      </CardContent>
    </Card>
  );
}
