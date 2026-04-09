import { ArrowUpRight, Wallet2 } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const quickStats = [
  { title: "Balance total", value: "$12,480.50", helper: "USD equivalente" },
  { title: "Rendimiento 30d", value: "+3.8%", helper: "Portafolio demo" },
  { title: "Órdenes activas", value: "2", helper: "1 compra · 1 venta" }
];

export function InvestorOverview() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-3">
        {quickStats.map((item) => (
          <Card key={item.title} className="transition hover:shadow-md">
            <CardHeader>
              <CardTitle className="text-sm text-muted-foreground">{item.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-semibold tracking-tight">{item.value}</p>
              <p className="mt-1 text-xs text-muted-foreground">{item.helper}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Wallet2 className="h-4 w-4 text-accent" />
              Oportunidades destacadas
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="rounded-xl border p-3">
              <p className="text-sm font-medium">Bono Corporativo Caribe 2029</p>
              <p className="text-xs text-muted-foreground">Cupón 7.25% · DOP</p>
            </div>
            <div className="rounded-xl border p-3">
              <p className="text-sm font-medium">ETF RD Crecimiento</p>
              <p className="text-xs text-muted-foreground">Diversificado · USD</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <ArrowUpRight className="h-4 w-4 text-accent" />
              Últimos movimientos
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div className="flex items-center justify-between rounded-xl border p-3">
              <span>Compra ETF RD</span>
              <span className="font-medium">-$250.00</span>
            </div>
            <div className="flex items-center justify-between rounded-xl border p-3">
              <span>Depósito en USD</span>
              <span className="font-medium">+$1,000.00</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
