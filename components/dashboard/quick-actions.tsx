"use client";

import Link from "next/link";
import { ArrowRightLeft, Compass, Landmark, PiggyBank, Wallet } from "lucide-react";
import { motion } from "framer-motion";

const actions = [
  { label: "Configurar remesa", icon: ArrowRightLeft, href: "/remesa" },
  { label: "Depositar", icon: Wallet, href: "/depositar" },
  { label: "Invertir ahora", icon: Landmark, href: "/explorar" },
  { label: "Programar meta", icon: PiggyBank, href: "/portfolio" },
  { label: "Explorar mercado", icon: Compass, href: "/explorar" }
];

export function QuickActions() {
  return (
    <section className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
      {actions.map((action, i) => (
        <motion.div
          key={action.label}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.04 * i, duration: 0.25 }}
        >
          <Link
            href={action.href}
            className="hapi-hover flex items-center gap-3 rounded-2xl border bg-white p-3 text-left hover:shadow-sm"
          >
            <div className="rounded-xl bg-primary/10 p-2 text-primary">
              <action.icon className="h-4 w-4" />
            </div>
            <span className="text-sm font-medium">{action.label}</span>
          </Link>
        </motion.div>
      ))}
    </section>
  );
}
