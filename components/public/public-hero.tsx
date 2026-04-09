import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";

import { Button } from "@/components/ui/button";

export function PublicHero() {
  return (
    <section className="hapi-card overflow-hidden p-6 md:p-8">
      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="mb-3 inline-flex rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
            Plataforma fintech para diáspora dominicana
          </p>
          <h1 className="max-w-2xl text-3xl font-semibold tracking-tight md:text-5xl">
            Convierte parte de tu remesa en inversión productiva en República Dominicana.
          </h1>
          <p className="mt-4 max-w-xl text-sm text-muted-foreground md:text-base">
            Diseñada para dominicanos en EE.UU. y el mundo: distribuye consumo, ahorro e inversión
            con transparencia, divulgación de riesgos y flujo compatible con cumplimiento.
          </p>

          <div className="mt-6 grid max-w-2xl gap-3 sm:grid-cols-3">
            {[
              "Productos en DOP y USD",
              "Onboarding con validación de identidad",
              "Impacto visible por sectores del país"
            ].map((item) => (
              <div key={item} className="rounded-2xl border bg-white p-3 text-xs text-muted-foreground">
                {item}
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/register">
              <Button size="lg" className="rounded-2xl">
                Crear cuenta y simular remesa <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="#como-funciona">
              <Button variant="secondary" size="lg" className="rounded-2xl">
                Ver cómo funciona
              </Button>
            </Link>
          </div>

          <p className="mt-4 inline-flex items-center gap-2 text-xs text-muted-foreground">
            <ShieldCheck className="h-4 w-4 text-primary" />
            Modelo conceptual sujeto a aprobación regulatoria y políticas aplicables.
          </p>
        </div>

        <div className="relative rounded-3xl border bg-[linear-gradient(160deg,rgba(124,104,255,.16),rgba(255,255,255,1))] p-5">
          <p className="text-sm text-muted-foreground">Simulación mensual de remesa</p>
          <p className="mt-3 text-4xl font-semibold tracking-tight">US$ 850.00</p>
          <p className="mt-2 text-sm text-emerald-600">US$ 255.00 programados a inversión</p>

          <div className="mt-4 grid gap-2 text-xs">
            <div className="rounded-xl border bg-white/85 p-3">
              <div className="mb-2 flex items-center justify-between">
                <span>Consumo familiar</span>
                <span className="font-semibold">50%</span>
              </div>
              <div className="mb-2 flex items-center justify-between">
                <span>Ahorro en USD</span>
                <span className="font-semibold">20%</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Inversión RD</span>
                <span className="font-semibold text-primary">30%</span>
              </div>
            </div>

            <div className="rounded-2xl bg-white/90 p-3">
              <svg viewBox="0 0 440 180" className="h-[130px] w-full">
                <path d="M0,145 C45,130 90,80 130,95 C175,110 205,150 250,128 C295,106 330,52 390,68 C410,74 425,80 440,88" fill="none" stroke="#7C68FF" strokeWidth="3.5" strokeLinecap="round" />
              </svg>
              <p className="text-[11px] text-muted-foreground">
                Escenario educativo: invertir 30% mensual durante 5 años puede construir patrimonio disciplinado.
              </p>
            </div>
          </div>

          <div className="absolute -bottom-3 right-4 rounded-full border bg-white px-3 py-1 text-xs font-medium">
            Perfil de inversionista: Moderado
          </div>
        </div>
      </div>
    </section>
  );
}
