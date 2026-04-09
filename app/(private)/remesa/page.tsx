import { ArrowRightLeft, CalendarClock, PiggyBank } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const rules = [
  "Regla 1: 50% consumo familiar",
  "Regla 2: 20% ahorro en USD",
  "Regla 3: 30% inversión programada"
];

export default function RemesaPage() {
  return (
    <div className="space-y-4">
      <Card className="hapi-card border-0 shadow-none">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ArrowRightLeft className="h-5 w-5 text-primary" />
            Invierte tu remesa
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground">
            Define cuánto de tu remesa mensual se destina a consumo, ahorro e inversión con reglas automáticas,
            redondeo y ejecución recurrente.
          </p>

          <div className="grid gap-3 md:grid-cols-3">
            <div>
              <p className="mb-2 text-xs text-muted-foreground">Monto de remesa (USD)</p>
              <Input defaultValue="850" aria-label="Monto de remesa" />
            </div>
            <div>
              <p className="mb-2 text-xs text-muted-foreground">Frecuencia</p>
              <Input defaultValue="Mensual" aria-label="Frecuencia" />
            </div>
            <div>
              <p className="mb-2 text-xs text-muted-foreground">Fecha de ejecución</p>
              <Input defaultValue="Cada día 10" aria-label="Fecha de ejecución" />
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            {[
              { label: "Consumo", value: "US$ 425", detail: "50%" },
              { label: "Ahorro", value: "US$ 170", detail: "20%" },
              { label: "Inversión", value: "US$ 255", detail: "30%" }
            ].map((item) => (
              <article key={item.label} className="rounded-xl border p-4">
                <p className="text-xs text-muted-foreground">{item.label}</p>
                <p className="mt-1 text-xl font-semibold">{item.value}</p>
                <p className="text-xs text-primary">{item.detail}</p>
              </article>
            ))}
          </div>

          <div className="rounded-2xl border bg-secondary/60 p-4 text-sm">
            <p className="font-medium">Escenario comparativo (educativo)</p>
            <p className="mt-1 text-muted-foreground">
              Gastar 100% remesa vs invertir 30% por 5 años: diferencia potencial de patrimonio estimada en
              US$ 8,900. Proyección referencial no garantizada.
            </p>
          </div>

          <div className="grid gap-2 rounded-2xl border bg-white p-4 text-sm text-muted-foreground">
            {rules.map((rule) => (
              <p key={rule}>{rule}</p>
            ))}
          </div>

          <div className="flex flex-wrap gap-2">
            <Button className="rounded-2xl">Activar plan recurrente</Button>
            <Button variant="secondary" className="rounded-2xl">
              Guardar como borrador
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="flex items-start gap-3 p-4 text-xs text-muted-foreground">
          <CalendarClock className="mt-0.5 h-4 w-4 text-primary" />
          Plan sujeto a validación de cuenta, perfil de inversionista y controles de cumplimiento aplicables.
          La inversión conlleva riesgos.
        </CardContent>
      </Card>

      <Card>
        <CardContent className="flex items-start gap-3 p-4 text-xs text-muted-foreground">
          <PiggyBank className="mt-0.5 h-4 w-4 text-primary" />
          Puedes ajustar porcentajes por meta (educación, vivienda o retiro) y establecer límites por riesgo.
        </CardContent>
      </Card>
    </div>
  );
}
