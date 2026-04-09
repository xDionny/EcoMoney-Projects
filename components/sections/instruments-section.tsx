import { BarChart3, Landmark, LineChart } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const instruments = [
  {
    title: "Acciones",
    description: "Participa en el crecimiento de empresas dominicanas con potencial de largo plazo.",
    icon: LineChart
  },
  {
    title: "Bonos",
    description: "Instrumentos con flujo más predecible para perfiles conservadores o balanceados.",
    icon: Landmark
  },
  {
    title: "ETF",
    description: "Diversificación simple para quienes quieren empezar sin complejidad técnica.",
    icon: BarChart3
  }
];

export function InstrumentsSection() {
  return (
    <section id="instrumentos" className="section-padding">
      <div className="container">
        <div className="mb-8 max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight">Instrumentos disponibles</h2>
          <p className="mt-3 text-muted-foreground">
            Invierte en opciones alineadas a tu objetivo y perfil de riesgo.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {instruments.map((item) => (
            <Card key={item.title}>
              <CardHeader>
                <item.icon className="h-5 w-5 text-accent" />
                <CardTitle className="pt-2">{item.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
