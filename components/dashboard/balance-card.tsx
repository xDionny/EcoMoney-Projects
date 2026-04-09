"use client";

import { motion } from "framer-motion";
import { CircleDollarSign, TrendingUp } from "lucide-react";

import { PortfolioChart } from "@/components/dashboard/portfolio-chart";
import { useDemoStore } from "@/lib/demo/store";

export function BalanceCard() {
  const { state, portfolioValueUSD } = useDemoStore();
  const total = portfolioValueUSD + state.cashUSD;

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="hapi-card p-6"
    >
      <div className="mb-6 flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-sm text-muted-foreground">Balance total</p>
          <h2 className="mt-2 text-4xl font-semibold tracking-tight text-gradient">US$ {total.toFixed(2)}</h2>
          <p className="mt-2 inline-flex items-center gap-1 text-sm text-emerald-600">
            <TrendingUp className="h-4 w-4" /> {state.chartPeriod} activo
          </p>
          <p className="mt-2 inline-flex items-center gap-1 text-xs text-muted-foreground">
            <CircleDollarSign className="h-4 w-4 text-primary" />
            Cash USD: US$ {state.cashUSD.toFixed(2)} · Cash DOP: RD$ {state.cashDOP.toFixed(2)}
          </p>
        </div>
      </div>

      <PortfolioChart />

      <div className="mt-4 grid gap-3 text-xs sm:grid-cols-3">
        <div className="rounded-2xl border bg-white p-3">
          <p className="text-muted-foreground">Exposición moneda</p>
          <p className="mt-1 text-sm font-semibold">USD / DOP dinámica</p>
        </div>
        <div className="rounded-2xl border bg-white p-3">
          <p className="text-muted-foreground">Perfil de riesgo</p>
          <p className="mt-1 text-sm font-semibold">Moderado</p>
        </div>
        <div className="rounded-2xl border bg-white p-3">
          <p className="text-muted-foreground">Posiciones abiertas</p>
          <p className="mt-1 text-sm font-semibold">{state.positions.length}</p>
        </div>
      </div>
    </motion.section>
  );
}
