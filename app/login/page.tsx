import { redirect } from "next/navigation";

import { AuthShell } from "@/components/auth/auth-shell";
import { LoginForm } from "@/components/auth/login-form";
import { FadeIn } from "@/components/common/fade-in";
import { getCurrentSession } from "@/lib/auth/session";

export default async function LoginPage() {
  const current = await getCurrentSession();

  if (current) {
    redirect("/dashboard");
  }

  return (
    <FadeIn>
      <AuthShell
        title="Entrar a EcoCapital RD"
        subtitle="Accede a tu panel para gestionar remesas, inversión y seguimiento de portafolio."
      >
        <LoginForm />
      </AuthShell>
    </FadeIn>
  );
}
