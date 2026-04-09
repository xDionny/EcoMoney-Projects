import { Building2, MapPinned, Users } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const sectors = [
  { name: "Vivienda", allocation: "24%", impact: "1,120 empleos potenciales" },
  { name: "Energía", allocation: "21%", impact: "Capacidad renovable en expansión" },
  { name: "Turismo", allocation: "19%", impact: "Encadenamiento productivo regional" },
  { name: "Infraestructura", allocation: "18%", impact: "Mejora logística y conectividad" },
  { name: "Pymes", allocation: "18%", impact: "Mayor acceso a financiamiento" }
];

export default function ImpactoPage() {
  return (
    <div className="space-y-4">
      <Card className="hapi-card border-0 shadow-none">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPinned className="h-5 w-5 text-primary" />
            Impacto país de tu portafolio
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="mb-4 text-sm text-muted-foreground">
            Visualiza cómo tu remesa invertida contribuye a sectores estratégicos de República Dominicana.
          </p>
          <div className="grid gap-3 md:grid-cols-2">
            {sectors.map((sector) => (
              <article key={sector.name} className="rounded-xl border bg-white p-4">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-semibold">{sector.name}</p>
                  <p className="text-xs text-primary">{sector.allocation}</p>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">{sector.impact}</p>
              </article>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-3 md:grid-cols-2">
        <Card>
          <CardContent className="flex items-start gap-3 p-4 text-sm text-muted-foreground">
            <Users className="mt-0.5 h-4 w-4 text-primary" />
            Narrativa de impacto: tu inversión no solo busca rendimiento, también fortalece empleo y actividad
            económica local.
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-start gap-3 p-4 text-sm text-muted-foreground">
            <Building2 className="mt-0.5 h-4 w-4 text-primary" />
            Datos referenciales para educación financiera e impacto económico. No constituyen garantía de
            resultados.
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
