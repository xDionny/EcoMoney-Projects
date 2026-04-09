import { Instrument, type ChartPeriod } from "@/lib/demo/types";

export const DEMO_INSTRUMENTS: Instrument[] = [
  {
    id: "rd-bono-infra-2029",
    ticker: "BINF29",
    name: "Bono Infraestructura RD 2029",
    issuer: "Emisor Dominicano Referencial",
    kind: "Bono",
    currency: "DOP",
    sector: "Infraestructura",
    price: 102.4,
    changePct: 0.48,
    risk: "Bajo",
    minInvestment: 25000,
    sourceType: "real_reference"
  },
  {
    id: "rd-fondo-renta-mixta",
    ticker: "FRMC",
    name: "Fondo Renta Mixta Caribe",
    issuer: "Fondo Dominicano Referencial",
    kind: "Fondo",
    currency: "USD",
    sector: "Multisector",
    price: 41.9,
    changePct: 0.82,
    risk: "Medio",
    minInvestment: 100,
    sourceType: "real_reference"
  },
  {
    id: "rd-canasta-tur-ene",
    ticker: "CTE-RD",
    name: "Canasta Turismo y Energía RD",
    issuer: "Vehículo Demo EcoCapital",
    kind: "Canasta",
    currency: "USD",
    sector: "Turismo/Energía",
    price: 27.1,
    changePct: -0.35,
    risk: "Medio-Alto",
    minInvestment: 250,
    sourceType: "demo_simulated"
  },
  {
    id: "rd-accion-visa-dom",
    ticker: "VISA-D",
    name: "Acción Demo Servicios de Pago DOM",
    issuer: "Emisor Demo",
    kind: "Acción",
    currency: "USD",
    sector: "Fintech",
    price: 18.35,
    changePct: 1.32,
    risk: "Alto",
    minInvestment: 50,
    sourceType: "demo_simulated"
  }
];

function makeSeries(length: number, start: number, step: number) {
  return Array.from({ length }, (_, index) => ({ x: index + 1, y: Number((start + Math.sin(index / 2.4) * step + index * (step / 9)).toFixed(2)) }));
}

export const CHART_SERIES: Record<ChartPeriod, Array<{ x: number; y: number }>> = {
  "1D": makeSeries(14, 980, 4),
  "1W": makeSeries(20, 965, 6),
  "1M": makeSeries(24, 930, 11),
  "3M": makeSeries(28, 860, 16),
  "1Y": makeSeries(32, 710, 21),
  MAX: makeSeries(36, 620, 26)
};

export const DEMO_BANKS = [
  "Banreservas",
  "Banco Popular Dominicano",
  "Banco BHD",
  "Scotiabank República Dominicana",
  "Asociación Cibao"
];
