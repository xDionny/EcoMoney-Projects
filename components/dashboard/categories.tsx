"use client";

import { motion } from "framer-motion";
import { BarChart3, Landmark, PieChart } from "lucide-react";

const categories = [
  {
    title: "Canasta Energía y Turismo",
    description: "Diversificación sectorial con seguimiento de impacto económico.",
    icon: BarChart3
  },
  {
    title: "Bonos Corporativos DOP",
    description: "Flujos potencialmente estables para horizonte mediano.",
    icon: Landmark
  },
  {
    title: "Fondos Mixtos USD",
    description: "Alternativa para perfiles moderados con preferencia en USD.",
    icon: PieChart
  }
];

export function Categories() {
  return (
    <section className="mt-6">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-base font-semibold">Sugerencias según tu perfil</h3>
        <button className="text-xs text-primary">Ajustar suitability</button>
      </div>

      <div className="grid gap-3 md:grid-cols-3">
        {categories.map((category, i) => (
          <motion.article
            key={category.title}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.04 * i, duration: 0.25 }}
            className="hapi-hover rounded-2xl border bg-white p-4 hover:shadow-sm"
          >
            <div className="mb-3 inline-flex rounded-xl bg-secondary p-2 text-primary">
              <category.icon className="h-4 w-4" />
            </div>
            <h4 className="text-sm font-semibold">{category.title}</h4>
            <p className="mt-1 text-xs text-muted-foreground">{category.description}</p>
            <p className="mt-2 text-[11px] text-primary">Compatible con perfil moderado</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
