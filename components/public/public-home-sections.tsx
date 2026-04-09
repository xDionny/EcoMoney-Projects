import Link from "next/link";
import { ArrowRight, Building2, Landmark, ShieldCheck, Wallet2 } from "lucide-react";

import { Button } from "@/components/ui/button";

const instruments = [
  { name: "Bono Corporativo Infraestructura 2029", type: "Bono", currency: "DOP", risk: "Bajo a medio" },
  { name: "Fondo Renta Mixta Caribe", type: "Fondo", currency: "USD", risk: "Medio" },
  { name: "Canasta Turismo y Energía RD", type: "Canasta temática", currency: "USD", risk: "Medio a alto" }
];

const impactMetrics = [
  { label: "Sectores financiados", value: "5" },
  { label: "Empresas en pipeline", value: "24" },
  { label: "Empleo potencial", value: "+4,300" }
];

export function PublicHomeSections() {
  return (
    <div className="mt-6 space-y-5">
      <section id="como-funciona" className="hapi-card p-5 md:p-6">
        <div className="mb-4 flex items-center justify-between gap-2">
          <h2 className="text-lg font-semibold">Cómo funciona</h2>
          <p className="text-xs text-muted-foreground">Flujo integrado: remesa + inversión + educación</p>
        </div>
        <div className="grid gap-3 md:grid-cols-4">
          {[
            "1. Crea tu cuenta y valida identidad",
            "2. Define tu perfil de inversionista",
            "3. Distribuye remesa entre consumo, ahorro e inversión",
            "4. Monitorea rendimiento, riesgo e impacto en RD"
          ].map((step) => (
            <article key={step} className="rounded-2xl border bg-white p-4 text-sm text-muted-foreground">
              <p className="font-medium text-foreground">{step}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="instrumentos" className="hapi-card p-5 md:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold">Marketplace de instrumentos dominicanos</h2>
            <p className="text-sm text-muted-foreground">
              Productos conceptuales en DOP y USD con ficha completa, riesgos y destino de fondos.
            </p>
          </div>
          <Link href="/explorar">
            <Button variant="secondary" className="rounded-2xl">
              Explorar instrumentos <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>

        <div className="grid gap-3 md:grid-cols-3">
          {instruments.map((item) => (
            <article key={item.name} className="hapi-hover rounded-2xl border bg-white p-4">
              <p className="text-sm font-semibold">{item.name}</p>
              <div className="mt-3 flex flex-wrap gap-2 text-xs">
                <span className="rounded-full bg-secondary px-2 py-1">{item.type}</span>
                <span className="rounded-full bg-secondary px-2 py-1">{item.currency}</span>
                <span className="rounded-full bg-secondary px-2 py-1">Riesgo: {item.risk}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="remesa" className="hapi-card p-5 md:p-6">
        <div className="grid gap-4 lg:grid-cols-[1fr_0.8fr]">
          <div>
            <h2 className="text-lg font-semibold">Invierte tu remesa</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Configura reglas automáticas para convertir una parte de tu envío mensual en ahorro e inversión,
              con simulación comparativa de largo plazo.
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {[
                { label: "Consumo", value: "50%" },
                { label: "Ahorro", value: "20%" },
                { label: "Inversión", value: "30%" }
              ].map((split) => (
                <div key={split.label} className="rounded-2xl border bg-white p-3 text-center">
                  <p className="text-xs text-muted-foreground">{split.label}</p>
                  <p className="text-xl font-semibold">{split.value}</p>
                </div>
              ))}
            </div>
            <Link href="/register" className="mt-4 inline-flex">
              <Button className="rounded-2xl">
                Activar plan recurrente <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
          <div className="rounded-2xl border bg-[linear-gradient(170deg,rgba(124,104,255,.08),rgba(255,255,255,1))] p-4">
            <p className="text-xs text-muted-foreground">Escenario educativo</p>
            <p className="mt-1 text-2xl font-semibold">US$ 120 invertidos al mes</p>
            <p className="mt-1 text-sm text-emerald-600">Potencial de patrimonio en 5 años: US$ 8,900*</p>
            <p className="mt-2 text-[11px] text-muted-foreground">
              *Proyección referencial no garantizada. Considera volatilidad, riesgo de mercado y tipo de cambio.
            </p>
          </div>
        </div>
      </section>

      <section id="impacto" className="hapi-card p-5 md:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold">Impacto país: tu remesa también construye RD</h2>
            <p className="text-sm text-muted-foreground">
              Seguimiento de sectores financiados y narrativa económica real: vivienda, energía, turismo,
              infraestructura y pymes.
            </p>
          </div>
          <Landmark className="h-5 w-5 text-primary" />
        </div>
        <div className="grid gap-3 md:grid-cols-3">
          {impactMetrics.map((metric) => (
            <article key={metric.label} className="rounded-2xl border bg-white p-4">
              <p className="text-xs text-muted-foreground">{metric.label}</p>
              <p className="mt-1 text-2xl font-semibold">{metric.value}</p>
            </article>
          ))}
        </div>
      </section>

      <div className="grid gap-5 xl:grid-cols-[1fr_330px]">
        <section id="empresas" className="hapi-card p-5 md:p-6">
          <div className="mb-3 inline-flex rounded-xl bg-primary/10 p-2 text-primary">
            <Building2 className="h-4 w-4" />
          </div>
          <h2 className="text-lg font-semibold">Canal para empresas y emisores dominicanos</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Solicita evaluación inicial, carga documentación, define uso de fondos y da seguimiento a tu
            proceso de estructuración para captar capital.
          </p>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li>• Evaluación conceptual por etapas</li>
            <li>• Checklist documental y trazabilidad</li>
            <li>• Señales de elegibilidad por sector</li>
          </ul>
          <Link href="/empresa/solicitud" className="mt-4 inline-flex">
            <Button variant="secondary" className="rounded-2xl">
              Iniciar solicitud empresarial <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </section>

        <aside id="confianza" className="hapi-card p-4">
          <h3 className="text-sm font-semibold">Confianza, seguridad y cumplimiento</h3>
          <div className="mt-3 space-y-2 text-sm text-muted-foreground">
            <article className="rounded-xl border bg-white p-3">
              <p className="mb-1 inline-flex items-center gap-2 text-foreground">
                <ShieldCheck className="h-4 w-4 text-primary" /> Validación de identidad
              </p>
              Onboarding con verificación y control documental.
            </article>
            <article className="rounded-xl border bg-white p-3">
              <p className="mb-1 inline-flex items-center gap-2 text-foreground">
                <Wallet2 className="h-4 w-4 text-primary" /> Suitability y riesgos
              </p>
              Perfil de inversionista, divulgación de riesgos y decisiones informadas.
            </article>
          </div>

          <div className="mt-4 rounded-2xl border bg-secondary/50 p-4 text-xs text-muted-foreground">
            Información de referencia. Modelo conceptual sujeto a aprobación regulatoria y marco legal aplicable.
          </div>
        </aside>
      </div>
    </div>
  );
}
