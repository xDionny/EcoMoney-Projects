import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function SolicitudPage() {
  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>Estado de solicitud de emisión</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm">
          <p><span className="font-medium">Estado actual:</span> Evaluación inicial</p>
          <p><span className="font-medium">Última actualización:</span> 2026-04-09</p>
          <p className="text-muted-foreground">
            Flujo conceptual de levantamiento de capital con checklist, revisión documental y seguimiento por
            etapas.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Checklist de cumplimiento empresarial</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-muted-foreground">
          <p>✅ Perfil corporativo y beneficiarios finales</p>
          <p>✅ Uso de fondos y proyección de ejecución</p>
          <p>⏳ Estados financieros auditados</p>
          <p>⏳ Evidencias de gobierno corporativo</p>
          <p>⏳ Declaraciones y consentimientos</p>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-4 text-xs text-muted-foreground">
          La participación en el pipeline emisor no implica autorización automática de oferta pública. Sujeto a
          validaciones, estructuración y marco regulatorio aplicable.
        </CardContent>
      </Card>
    </div>
  );
}
