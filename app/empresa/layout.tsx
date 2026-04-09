import { redirect } from "next/navigation";

import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { USER_ROLES } from "@/lib/domain/constants";
import { getCurrentSession } from "@/lib/auth/session";

const companyNav = [
  { label: "Resumen", href: "/empresa/dashboard" },
  { label: "Solicitud", href: "/empresa/solicitud" },
  { label: "Requisitos", href: "/empresa/requisitos" },
  { label: "Documentos", href: "/empresa/documentos" },
  { label: "Perfil", href: "/empresa/perfil" },
  { label: "Configuración", href: "/empresa/configuracion" }
];

export default async function EmpresaLayout({ children }: { children: React.ReactNode }) {
  const current = await getCurrentSession();

  if (!current) redirect("/login");
  if (current.user.role !== USER_ROLES.COMPANY_ADMIN && current.user.role !== USER_ROLES.PLATFORM_ADMIN) {
    redirect("/dashboard");
  }

  return (
    <DashboardShell
      title="Panel empresarial"
      subtitle="Precalificación, requisitos y seguimiento de solicitud"
      userName={current.user.fullName}
      brandLabel="EcoCapital Empresas"
      navItems={companyNav}
    >
      {children}
    </DashboardShell>
  );
}
