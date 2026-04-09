import { BookOpenCheck, CircleHelp, ShieldAlert } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const modules = [
  {
    title: "Riesgo y rendimiento",
    description: "Entiende cómo se relacionan volatilidad, horizonte y retorno esperado.",
    progress: "Completado 60%"
  },
  {
    title: "Mercado primario y secundario",
    description: "Aprende dónde se emiten y dónde se negocian los instrumentos.",
    progress: "Completado 20%"
  },
  {
    title: "Liquidez y moneda",
    description: "Evalúa impacto de DOP vs USD y tiempos de salida.",
    progress: "No iniciado"
  }
];

export default function AprenderPage() {
  return (
    <div className="space-y-4">
      <Card className="hapi-card border-0 shadow-none">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpenCheck className="h-5 w-5 text-primary" />
            Aprende antes de invertir
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3 md:grid-cols-3">
          {modules.map((module) => (
            <article key={module.title} className="rounded-xl border bg-white p-4">
              <p className="text-sm font-semibold">{module.title}</p>
              <p className="mt-1 text-xs text-muted-foreground">{module.description}</p>
              <p className="mt-3 text-xs text-primary">{module.progress}</p>
            </article>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <CircleHelp className="h-4 w-4 text-primary" />
            Test de perfil de riesgo (integrado)
          </CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          Tu resultado actual: <span className="font-medium text-foreground">Moderado</span>. Recomendación:
          priorizar instrumentos diversificados y revisar liquidez antes de invertir.
        </CardContent>
      </Card>

      <Card>
        <CardContent className="flex items-start gap-3 p-4 text-xs text-muted-foreground">
          <ShieldAlert className="mt-0.5 h-4 w-4 text-primary" />
          Este contenido es educativo y no constituye asesoría financiera personalizada.
        </CardContent>
      </Card>
    </div>
  );
}
