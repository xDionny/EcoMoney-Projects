"use client";

import { useMemo } from "react";

import { useDemoStore } from "@/lib/demo/store";

const periods = ["1D", "1W", "1M", "3M", "1Y", "MAX"] as const;

export function PortfolioChart() {
  const { state, setChartPeriod, chartSeries } = useDemoStore();

  const points = useMemo(() => {
    const width = 720;
    const height = 220;
    const maxY = Math.max(...chartSeries.map((p) => p.y));
    const minY = Math.min(...chartSeries.map((p) => p.y));
    const range = maxY - minY || 1;

    return chartSeries
      .map((point, index) => {
        const x = (index / Math.max(chartSeries.length - 1, 1)) * width;
        const y = height - ((point.y - minY) / range) * (height - 20) - 10;
        return `${x},${y}`;
      })
      .join(" ");
  }, [chartSeries]);

  return (
    <div className="rounded-2xl border bg-white p-4">
      <div className="mb-3 flex items-center justify-between gap-3">
        <p className="text-sm font-semibold">Evolución del portafolio demo</p>
        <div className="flex gap-1 rounded-2xl bg-secondary p-1">
          {periods.map((period) => (
            <button
              key={period}
              onClick={() => setChartPeriod(period)}
              className={`rounded-xl px-3 py-1.5 text-xs font-medium transition ${
                state.chartPeriod === period
                  ? "bg-white text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {period}
            </button>
          ))}
        </div>
      </div>

      <svg viewBox="0 0 720 240" className="h-[220px] w-full">
        <defs>
          <linearGradient id="chart-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7C68FF" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#7C68FF" stopOpacity="0.02" />
          </linearGradient>
        </defs>
        <polyline points={points} fill="none" stroke="#7C68FF" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <polygon
          points={`${points} 720,240 0,240`}
          fill="url(#chart-fill)"
        />
      </svg>
    </div>
  );
}
