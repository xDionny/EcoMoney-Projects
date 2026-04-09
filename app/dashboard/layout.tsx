import { redirect } from "next/navigation";

import { USER_ROLES } from "@/lib/domain/constants";
import { getCurrentSession } from "@/lib/auth/session";
import { PrivateLayout } from "@/components/layout/private-layout";

const investorNav = [
  { label: "Resumen", href: "/resumen" },
  { label: "Depositar", href: "/depositar" },
  { label: "Invierte tu remesa", href: "/remesa" },
  { label: "Explorar", href: "/explorar" },
  { label: "Watchlist", href: "/watchlist" },
  { label: "Portafolio", href: "/portfolio" },
  { label: "Movimientos", href: "/movimientos" },
  { label: "Aprender", href: "/aprender" },
  { label: "Impacto país", href: "/impacto" },
  { label: "Perfil", href: "/perfil" },
  { label: "Configuración", href: "/configuracion" }
];

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const current = await getCurrentSession();

  if (!current) redirect("/login");
  if (current.user.role !== USER_ROLES.INVESTOR && current.user.role !== USER_ROLES.PLATFORM_ADMIN) {
    redirect("/dashboard");
  }

  return (
    <PrivateLayout
      title="Dashboard de inversión"
      subtitle="Tu espacio para invertir en República Dominicana"
      userName={current.user.fullName}
      navItems={investorNav}
    >
      {children}
    </PrivateLayout>
  );
}
