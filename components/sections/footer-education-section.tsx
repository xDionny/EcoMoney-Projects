import { BookOpen, ShieldCheck, TriangleAlert } from "lucide-react";

const items = [
  {
    title: "Aprende antes de invertir",
    description: "Guías cortas sobre acciones, bonos, ETF y riesgos básicos.",
    icon: BookOpen
  },
  {
    title: "Transparencia y disclosures",
    description: "Información clara de costos, riesgos y condiciones por instrumento.",
    icon: TriangleAlert
  },
  {
    title: "Confianza por diseño",
    description: "Módulos de verificación, trazabilidad y controles de seguridad.",
    icon: ShieldCheck
  }
];

export function FooterEducationSection() {
  return (
    <section id="educacion" className="section-padding">
      <div className="container">
        <div className="mb-8 max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight">Invertir con confianza</h2>
          <p className="mt-3 text-muted-foreground">
            Educación simple y una experiencia guiada para tomar decisiones mejor informadas.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {items.map((item) => (
            <article key={item.title} className="rounded-2xl border bg-white p-5">
              <item.icon className="h-5 w-5 text-accent" />
              <h3 className="mt-3 font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
