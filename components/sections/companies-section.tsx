import { BriefcaseBusiness, Building2, HandCoins } from "lucide-react";

const benefits = [
  {
    title: "Acceso a capital de la diáspora",
    description: "Conecta con inversionistas dominicanos en el exterior que desean invertir en su país.",
    icon: HandCoins
  },
  {
    title: "Menor fricción operativa",
    description: "Proceso digital guiado para aplicar, cargar documentos y estructurar oferta.",
    icon: BriefcaseBusiness
  },
  {
    title: "Visibilidad y reputación",
    description: "Perfil empresarial público con narrativa financiera clara y métricas relevantes.",
    icon: Building2
  }
];

export function CompaniesSection() {
  return (
    <section id="empresas" className="section-padding">
      <div className="container rounded-3xl border bg-primary px-6 py-12 text-primary-foreground md:px-10">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight">
            Empresas dominicanas: una vía moderna para levantar capital
          </h2>
          <p className="mt-3 text-primary-foreground/80">
            Simplificamos la conexión entre empresas con necesidad de financiamiento y capital de inversionistas locales y de la diáspora.
          </p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {benefits.map((item) => (
            <article key={item.title} className="rounded-2xl border border-white/20 bg-white/10 p-5">
              <item.icon className="h-5 w-5" />
              <h3 className="mt-3 font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm text-primary-foreground/80">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
