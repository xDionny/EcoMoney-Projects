import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getCurrentSession } from "@/lib/auth/session";

export default async function PerfilPage() {
  const current = await getCurrentSession();

  return (
    <Card className="hapi-card border-0 shadow-none">
      <CardHeader>
        <CardTitle>Perfil</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2 text-sm">
        <p><span className="font-medium">Nombre:</span> {current?.user.fullName}</p>
        <p><span className="font-medium">Correo:</span> {current?.user.email}</p>
        <p><span className="font-medium">País:</span> {current?.user.residencyCountryCode ?? "Pendiente"}</p>
        <p><span className="font-medium">Moneda preferida:</span> {current?.user.preferredCurrency ?? "USD"}</p>
      </CardContent>
    </Card>
  );
}
