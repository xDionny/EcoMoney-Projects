import { getCurrentSession } from "@/lib/auth/session";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default async function EmpresaPerfilPage() {
  const current = await getCurrentSession();

  return (
    <Card>
      <CardHeader>
        <CardTitle>Perfil empresarial</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2 text-sm">
        <p><span className="font-medium">Administrador:</span> {current?.user.fullName}</p>
        <p><span className="font-medium">Correo:</span> {current?.user.email}</p>
        <p className="text-muted-foreground">Completa sector, tamaño y necesidad de financiamiento en el siguiente paso del onboarding empresarial.</p>
      </CardContent>
    </Card>
  );
}
