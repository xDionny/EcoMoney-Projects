import { redirect } from "next/navigation";

import { PrivateLayout } from "@/components/layout/private-layout";
import { getCurrentSession } from "@/lib/auth/session";
import { USER_ROLES } from "@/lib/domain/constants";

const investorNav = [
  { label: "Resumen", href: "/resumen" },
  { label: "Depositar", href: "/depositar" },
  { label: "Invierte tus remesas", href: "/remesa" },
  { label: "Explorar", href: "/explorar" },
  { label: "Watchlist", href: "/watchlist" },
  { label: "Portafolio", href: "/portfolio" },
  { label: "Historial", href: "/movimientos" },
  { label: "Aprender", href: "/aprender" },
  { label: "Impacto país", href: "/impacto" },
  { label: "Perfil", href: "/perfil" },
  { label: "Configuración", href: "/configuracion" }
];

export default async function PrivateRoutesLayout({ children }: { children: React.ReactNode }) {
  const current = await getCurrentSession();

  if (!current) redirect("/login");
  if (current.user.role === USER_ROLES.COMPANY_ADMIN) redirect("/empresa/dashboard");

  return (
    <PrivateLayout
      title="Plataforma de inversión"
      subtitle="Canaliza remesas y ahorro externo hacia instrumentos dominicanos"
      userName={current.user.fullName}
      navItems={investorNav}
    >
      {children}
    </PrivateLayout>
  );
}
