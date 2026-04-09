import Link from "next/link";
import { redirect } from "next/navigation";

import { AuthShell } from "@/components/auth/auth-shell";
import { LoginForm } from "@/components/auth/login-form";
import { FadeIn } from "@/components/common/fade-in";
import { getCurrentSession } from "@/lib/auth/session";
import { getDashboardPath } from "@/lib/auth/redirects";

export default async function EntrarPage() {
  const current = await getCurrentSession();

  if (current) {
    redirect(getDashboardPath(current.user.role));
  }

  return (
    <FadeIn>
      <AuthShell
        title="Entrar a EcoCapital RD"
        subtitle="Acceso seguro a tu dashboard de inversión y remesas."
      >
        <LoginForm />
        <p className="mt-2 text-center text-xs text-muted-foreground">
          Al continuar, aceptas términos, política de privacidad y divulgación de riesgos.
        </p>
        <p className="text-center text-xs text-muted-foreground">
          <Link href="/" className="hover:underline">Volver al inicio</Link>
        </p>
      </AuthShell>
    </FadeIn>
  );
}
