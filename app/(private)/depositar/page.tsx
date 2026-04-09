"use client";

import { DepositModal } from "@/components/dashboard/deposit-modal";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useDemoStore } from "@/lib/demo/store";

export default function DepositarPage() {
  const { state } = useDemoStore();

  return (
    <Card className="hapi-card border-0 shadow-none">
      <CardHeader>
        <CardTitle>Depositar fondos (demo)</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3 text-sm text-muted-foreground">
        <p>
          Cash disponible USD: <span className="font-semibold text-foreground">US$ {state.cashUSD.toFixed(2)}</span>
        </p>
        <p>
          Cash disponible DOP: <span className="font-semibold text-foreground">RD$ {state.cashDOP.toFixed(2)}</span>
        </p>
        <p>Selecciona banco, monto y moneda para acreditar balance demo.</p>
        <DepositModal />
      </CardContent>
    </Card>
  );
}
