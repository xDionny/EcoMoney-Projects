# EcoCapital RD — Blueprint inicial

## 1) Resumen profesional del negocio
EcoCapital RD es un intermediario digital de inversión que conecta a dominicanos en el exterior y locales con oportunidades de mercado de capitales dominicano (acciones, bonos y ETF), permitiendo operar en USD, DOP y EUR con una experiencia simple, confiable y educativa. El objetivo es transformar remesas y ahorro externo en inversión productiva para empresas dominicanas.

## 2) Propuesta de valor
- Para inversionistas: invertir en RD sin fricción operativa, con onboarding guiado y lenguaje claro.
- Para empresas: acceso a una nueva base de inversionistas (diáspora + local), proceso digital para emitir/cotizar y mejor visibilidad financiera.

## 3) Tipos de usuario
- Inversionista (diáspora y local).
- Empresa dominicana (administrador empresarial).

## 4) Mapa de páginas
- `/` Landing principal.
- `/auth/login` Acceso.
- `/auth/registro/inversionista` Registro inversionista.
- `/auth/registro/empresa` Registro empresa.
- `/onboarding/inversionista/*` Flujo guiado KYC/perfil.
- `/onboarding/empresa/*` Perfil y aplicación empresarial.
- `/dashboard` Dashboard inversionista.
- `/dashboard/watchlist` Watchlist.
- `/dashboard/portafolio` Portafolio e historial.
- `/dashboard/oportunidades` Exploración de instrumentos.
- `/empresa/dashboard` Dashboard empresa.
- `/empresa/aplicaciones` Estado de solicitudes y emisiones.
- `/educacion` Biblioteca educativa.
- `/legal/disclosures` Riesgos y disclosures.

## 5) Stack tecnológico
- Frontend: Next.js App Router + TypeScript + Tailwind CSS + componentes estilo shadcn.
- Backend: Route Handlers de Next.js + servicios por dominio.
- Data: Prisma + PostgreSQL.
- Auth: NextAuth/Auth.js (a integrar en siguiente fase).
- Calidad: ESLint + tipado estricto + arquitectura modular.

## 6) Compliance-by-design (conceptual)
- Módulo KYC e identidad.
- Perfilamiento de riesgo.
- Disclosures y aceptación explícita de riesgos.
- Auditoría de acciones y trazabilidad.
- Gestión documental.

> Nota: cualquier implementación regulatoria final requiere validación legal local especializada en República Dominicana.

## 7) Roadmap
- MVP 1: landing, auth base, registro inversionista/empresa, dashboards base.
- MVP 2: instrumentos, exploración, watchlist, portafolio visual.
- MVP 3: simulación de inversión, onboarding educativo, dashboard empresa ampliado.
- MVP 4: multi-moneda completa, emisiones avanzadas, analítica y escalabilidad.
