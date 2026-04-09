"use client";

import { motion } from "framer-motion";

const assets = [
  { symbol: "ECOB", name: "Bono EcoCapital 2029", price: "102.40", change: "+1.22%", positive: true },
  { symbol: "RDGI", name: "ETF RD Growth Index", price: "41.98", change: "+0.84%", positive: true },
  { symbol: "CARI", name: "Acción Caribe Logistics", price: "18.73", change: "-0.41%", positive: false },
  { symbol: "VALL", name: "Bono Valle Norte 2028", price: "99.20", change: "+0.35%", positive: true },
  { symbol: "ISLA", name: "Acción Isla Energía", price: "27.11", change: "-1.04%", positive: false }
];

export function AssetsPanel() {
  return (
    <aside className="hapi-card scroll-soft h-fit max-h-[760px] overflow-y-auto p-4">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-sm font-semibold">Activos destacados</h3>
        <button className="text-xs text-primary">Ver todos</button>
      </div>

      <div className="space-y-2">
        {assets.map((asset, index) => (
          <motion.article
            key={asset.symbol}
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.03 * index, duration: 0.25 }}
            className="hapi-hover flex items-center justify-between rounded-2xl border bg-white px-3 py-2.5 hover:shadow-sm"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-secondary text-xs font-semibold">
                {asset.symbol.slice(0, 2)}
              </div>
              <div>
                <p className="text-xs font-semibold">{asset.symbol}</p>
                <p className="text-[11px] text-muted-foreground">{asset.name}</p>
              </div>
            </div>

            <div className="text-right">
              <p className="text-xs font-semibold">${asset.price}</p>
              <p className={`text-[11px] ${asset.positive ? "text-emerald-600" : "text-rose-500"}`}>
                {asset.change}
              </p>
            </div>
          </motion.article>
        ))}
      </div>

      <div className="mt-5 rounded-2xl border bg-secondary/50 p-4">
        <p className="text-xs font-semibold">Portafolio sugerido</p>
        <p className="mt-2 text-xs text-muted-foreground">
          Mix balanceado USD/DOP con exposición a renta fija y ETF locales.
        </p>
      </div>
    </aside>
  );
}
