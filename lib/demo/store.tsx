"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

import { CHART_SERIES, DEMO_INSTRUMENTS } from "@/lib/demo/data";
import type { ChartPeriod, DemoState, InstrumentCurrency, Position, Transaction } from "@/lib/demo/types";

const STORAGE_KEY = "eco-capital-demo-v1";

const initialState: DemoState = {
  cashUSD: 0,
  cashDOP: 0,
  positions: [],
  watchlist: [],
  transactions: [],
  chartPeriod: "1M"
};

interface DemoContextValue {
  state: DemoState;
  depositFunds: (amount: number, currency: InstrumentCurrency, bank: string) => void;
  buyInstrument: (instrumentId: string, units: number) => { ok: boolean; message: string };
  sellInstrument: (instrumentId: string, units: number) => { ok: boolean; message: string };
  toggleWatchlist: (instrumentId: string) => void;
  setChartPeriod: (period: ChartPeriod) => void;
  resetDemo: () => void;
  portfolioValueUSD: number;
  chartSeries: Array<{ x: number; y: number }>;
}

const DemoContext = createContext<DemoContextValue | null>(null);

function nowIso() {
  return new Date().toISOString();
}

function makeTx(tx: Omit<Transaction, "id" | "createdAt">): Transaction {
  return {
    ...tx,
    id: `${Date.now()}-${Math.random().toString(16).slice(2, 6)}`,
    createdAt: nowIso()
  };
}

export function DemoProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<DemoState>(initialState);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as DemoState;
      setState(parsed);
    } catch {
      setState(initialState);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const depositFunds = useCallback((amount: number, currency: InstrumentCurrency, bank: string) => {
    if (!amount || amount <= 0) return;
    setState((prev) => ({
      ...prev,
      cashUSD: currency === "USD" ? prev.cashUSD + amount : prev.cashUSD,
      cashDOP: currency === "DOP" ? prev.cashDOP + amount : prev.cashDOP,
      transactions: [
        makeTx({
          type: "DEPOSIT",
          description: `Depósito demo desde ${bank}`,
          amount,
          currency
        }),
        ...prev.transactions
      ]
    }));
  }, []);

  const buyInstrument = useCallback(
    (instrumentId: string, units: number) => {
      const instrument = DEMO_INSTRUMENTS.find((item) => item.id === instrumentId);
      if (!instrument || units <= 0) return { ok: false, message: "Instrumento inválido" };

      const total = Number((instrument.price * units).toFixed(2));

      if (instrument.currency === "USD" && total > state.cashUSD) {
        return { ok: false, message: "Fondos insuficientes en USD" };
      }
      if (instrument.currency === "DOP" && total > state.cashDOP) {
        return { ok: false, message: "Fondos insuficientes en DOP" };
      }

      setState((prev) => {
        const existing = prev.positions.find((p) => p.instrumentId === instrumentId);
        let positions: Position[];

        if (existing) {
          const newUnits = existing.units + units;
          const newAvg = Number(
            ((existing.avgPrice * existing.units + instrument.price * units) / newUnits).toFixed(4)
          );
          positions = prev.positions.map((p) =>
            p.instrumentId === instrumentId ? { ...p, units: newUnits, avgPrice: newAvg } : p
          );
        } else {
          positions = [...prev.positions, { instrumentId, units, avgPrice: instrument.price }];
        }

        return {
          ...prev,
          cashUSD: instrument.currency === "USD" ? Number((prev.cashUSD - total).toFixed(2)) : prev.cashUSD,
          cashDOP: instrument.currency === "DOP" ? Number((prev.cashDOP - total).toFixed(2)) : prev.cashDOP,
          positions,
          transactions: [
            makeTx({
              type: "BUY",
              description: `Compra ${instrument.ticker}`,
              amount: total,
              currency: instrument.currency
            }),
            ...prev.transactions
          ]
        };
      });

      return { ok: true, message: "Compra ejecutada en demo" };
    },
    [state.cashDOP, state.cashUSD]
  );

  const sellInstrument = useCallback(
    (instrumentId: string, units: number) => {
      const instrument = DEMO_INSTRUMENTS.find((item) => item.id === instrumentId);
      if (!instrument || units <= 0) return { ok: false, message: "Instrumento inválido" };

      const position = state.positions.find((p) => p.instrumentId === instrumentId);
      if (!position || units > position.units) return { ok: false, message: "No tienes suficientes unidades" };

      const total = Number((instrument.price * units).toFixed(2));

      setState((prev) => {
        const positions = prev.positions
          .map((p) =>
            p.instrumentId === instrumentId ? { ...p, units: Number((p.units - units).toFixed(6)) } : p
          )
          .filter((p) => p.units > 0);

        return {
          ...prev,
          cashUSD: instrument.currency === "USD" ? Number((prev.cashUSD + total).toFixed(2)) : prev.cashUSD,
          cashDOP: instrument.currency === "DOP" ? Number((prev.cashDOP + total).toFixed(2)) : prev.cashDOP,
          positions,
          transactions: [
            makeTx({
              type: "SELL",
              description: `Venta ${instrument.ticker}`,
              amount: total,
              currency: instrument.currency
            }),
            ...prev.transactions
          ]
        };
      });

      return { ok: true, message: "Venta ejecutada en demo" };
    },
    [state.positions]
  );

  const toggleWatchlist = useCallback((instrumentId: string) => {
    setState((prev) => ({
      ...prev,
      watchlist: prev.watchlist.includes(instrumentId)
        ? prev.watchlist.filter((id) => id !== instrumentId)
        : [...prev.watchlist, instrumentId]
    }));
  }, []);

  const setChartPeriod = useCallback((period: ChartPeriod) => {
    setState((prev) => ({ ...prev, chartPeriod: period }));
  }, []);

  const resetDemo = useCallback(() => {
    setState(initialState);
  }, []);

  const portfolioValueUSD = useMemo(() => {
    return state.positions.reduce((acc, position) => {
      const instrument = DEMO_INSTRUMENTS.find((item) => item.id === position.instrumentId);
      if (!instrument) return acc;
      if (instrument.currency !== "USD") return acc;
      return acc + instrument.price * position.units;
    }, 0);
  }, [state.positions]);

  const value: DemoContextValue = {
    state,
    depositFunds,
    buyInstrument,
    sellInstrument,
    toggleWatchlist,
    setChartPeriod,
    resetDemo,
    portfolioValueUSD,
    chartSeries: CHART_SERIES[state.chartPeriod]
  };

  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>;
}

export function useDemoStore() {
  const ctx = useContext(DemoContext);
  if (!ctx) {
    throw new Error("useDemoStore debe usarse dentro de DemoProvider");
  }

  return ctx;
}
