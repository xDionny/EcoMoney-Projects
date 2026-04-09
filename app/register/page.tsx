import { redirect } from "next/navigation";

import { AuthShell } from "@/components/auth/auth-shell";
import { RegisterForm } from "@/components/auth/register-form";
import { FadeIn } from "@/components/common/fade-in";
import { USER_ROLES } from "@/lib/domain/constants";
import { getCurrentSession } from "@/lib/auth/session";

export default async function RegisterPage({ searchParams }: { searchParams?: { tipo?: string } }) {
  const current = await getCurrentSession();

  if (current) {
    redirect("/dashboard");
  }

  const isCompany = searchParams?.tipo === "empresa";
  const defaultRole = isCompany ? USER_ROLES.COMPANY_ADMIN : USER_ROLES.INVESTOR;

  return (
    <FadeIn>
      <AuthShell
        title="Crear cuenta"
        subtitle="Onboarding con validación de identidad, perfil de inversión y controles de cumplimiento."
      >
        <RegisterForm defaultRole={defaultRole} />
      </AuthShell>
    </FadeIn>
  );
}
