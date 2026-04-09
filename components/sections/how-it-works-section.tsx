import { CheckCircle2 } from "lucide-react";

const steps = [
  {
    title: "Crea tu cuenta",
    description: "Registro en minutos con datos básicos y país de residencia."
  },
  {
    title: "Completa tu perfil",
    description: "KYC conceptual, perfil de riesgo y moneda preferida."
  },
  {
    title: "Explora oportunidades",
    description: "Compara acciones, bonos y ETF con lenguaje simple."
  },
  {
    title: "Invierte y monitorea",
    description: "Haz seguimiento de portafolio, rendimiento e historial."
  }
];

export function HowItWorksSection() {
  return (
    <section id="como-funciona" className="section-padding">
      <div className="container">
        <div className="mb-8 max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight">Cómo funciona</h2>
          <p className="mt-3 text-muted-foreground">
            Diseñado para personas sin experiencia previa en inversión.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <article key={step.title} className="rounded-2xl border bg-white p-5">
              <CheckCircle2 className="h-5 w-5 text-accent" />
              <h3 className="mt-4 font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{step.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
