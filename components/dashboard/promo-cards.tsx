"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, BadgeCheck, Building2 } from "lucide-react";

export function PromoCards() {
  return (
    <section className="mt-6 grid gap-4 md:grid-cols-2">
      <motion.article
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="hapi-card hapi-hover p-5"
      >
        <div className="mb-3 inline-flex rounded-xl bg-primary/10 p-2 text-primary">
          <Building2 className="h-4 w-4" />
        </div>
        <h3 className="text-base font-semibold">Empresas dominicanas en emisión</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Descubre compañías en pipeline de evaluación para captar capital desde la diáspora.
        </p>
        <Link href="/empresa/dashboard" className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-primary">
          Ver módulo emisor <ArrowRight className="h-4 w-4" />
        </Link>
      </motion.article>

      <motion.article
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.05 }}
        className="hapi-card hapi-hover bg-[linear-gradient(150deg,#7C68FF_0%,#9586FF_100%)] p-5 text-white"
      >
        <div className="mb-3 inline-flex rounded-xl bg-white/20 p-2">
          <BadgeCheck className="h-4 w-4" />
        </div>
        <h3 className="text-base font-semibold">Aprende antes de invertir</h3>
        <p className="mt-2 text-sm text-white/85">
          Microcápsulas de riesgo, liquidez y diversificación integradas al flujo de inversión.
        </p>
        <Link href="/aprender" className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-white">
          Continuar ruta educativa <ArrowRight className="h-4 w-4" />
        </Link>
      </motion.article>
    </section>
  );
}
