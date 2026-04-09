import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function HeroSection() {
  return (
    <section className="section-padding">
      <div className="container grid items-center gap-10 lg:grid-cols-2">
        <div className="space-y-6">
          <Badge variant="soft" className="w-fit">
            Inversión productiva para la diáspora dominicana
          </Badge>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            Invierte en el crecimiento de República Dominicana con claridad y confianza.
          </h1>
          <p className="max-w-xl text-lg text-muted-foreground">
            Convierte ahorro y remesas en inversión real en acciones, bonos y ETF conectados con empresas dominicanas.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/register">
              <Button size="lg">Quiero invertir</Button>
            </Link>
            <Link
              href="#empresas"
              className={cn(buttonVariants({ variant: "secondary", size: "lg" }))}
            >
              Soy empresa y quiero financiarme
            </Link>
          </div>
          <p className="text-sm text-muted-foreground">
            Disponible para inversionistas en exterior y residentes locales. Monedas: USD, DOP y EUR.
          </p>
        </div>

        <div className="rounded-3xl border bg-white p-6 shadow-sm">
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">Resumen rápido</p>
            <div className="grid gap-3 sm:grid-cols-3">
              <Metric title="Instrumentos" value="Acciones · Bonos · ETF" />
              <Metric title="Monedas" value="USD · DOP · EUR" />
              <Metric title="Onboarding" value="Simple y guiado" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Metric({ title, value }: { title: string; value: string }) {
  return (
    <div className="rounded-2xl border bg-muted/40 p-4">
      <p className="text-xs uppercase tracking-wide text-muted-foreground">{title}</p>
      <p className="mt-2 text-sm font-medium">{value}</p>
    </div>
  );
}
