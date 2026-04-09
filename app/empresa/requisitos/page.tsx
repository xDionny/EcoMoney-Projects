import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const requirements = [
  { label: "Estatutos sociales", status: "Pendiente" },
  { label: "Estados financieros recientes", status: "En revisión" },
  { label: "Prospecto preliminar", status: "Pendiente" },
  { label: "Declaración de veracidad", status: "Completado" },
  { label: "Consentimiento de tratamiento de datos", status: "Completado" }
];

export default function RequisitosPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Módulo de preparación regulatoria</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="mb-4 text-sm text-muted-foreground">
          Este flujo es de precalificación y checklist documental. La aprobación final depende del marco regulatorio aplicable y revisión correspondiente.
        </p>
        <div className="space-y-2">
          {requirements.map((item) => (
            <div key={item.label} className="flex items-center justify-between rounded-xl border p-3 text-sm">
              <span>{item.label}</span>
              <span className="text-muted-foreground">{item.status}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
