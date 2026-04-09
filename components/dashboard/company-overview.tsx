import { CircleCheck, FileClock, FileWarning } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const statusCards = [
  {
    title: "Checklist completo",
    value: "8/12",
    icon: FileClock,
    helper: "Avance de precalificación"
  },
  {
    title: "Documentos en revisión",
    value: "3",
    icon: FileWarning,
    helper: "Pendientes de validación"
  },
  {
    title: "Requisitos aprobados",
    value: "5",
    icon: CircleCheck,
    helper: "Listos para siguiente etapa"
  }
];

export function CompanyOverview() {
  return (
    <div className="space-y-4">
      <div className="grid gap-4 lg:grid-cols-3">
        {statusCards.map((item) => (
          <Card key={item.title} className="transition hover:shadow-md">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-sm text-muted-foreground">
                <item.icon className="h-4 w-4 text-accent" />
                {item.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-semibold tracking-tight">{item.value}</p>
              <p className="mt-1 text-xs text-muted-foreground">{item.helper}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Etapas del proceso emisor</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-2 text-sm text-muted-foreground md:grid-cols-2">
          <p>1. Registro empresarial y elegibilidad sectorial</p>
          <p>2. Presentación de proyecto y uso de fondos</p>
          <p>3. Carga documental y debida diligencia</p>
          <p>4. Evaluación inicial y observaciones</p>
          <p>5. Preparación de estructuración conceptual</p>
          <p>6. Seguimiento de hitos y próximos pasos</p>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-4 text-xs text-muted-foreground">
          Este panel es conceptual y compatible con cumplimiento. La admisión de emisores y etapas finales está
          sujeta a evaluación legal/regulatoria aplicable.
        </CardContent>
      </Card>
    </div>
  );
}
