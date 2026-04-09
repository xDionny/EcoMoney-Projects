export type DataSourceType = "real_reference" | "demo_simulated";
export type InstrumentCurrency = "USD" | "DOP";
export type InstrumentKind = "Bono" | "Fondo" | "Canasta" | "Acción";

export interface Instrument {
  id: string;
  ticker: string;
  name: string;
  issuer: string;
  kind: InstrumentKind;
  currency: InstrumentCurrency;
  sector: string;
  price: number;
  changePct: number;
  risk: "Bajo" | "Medio" | "Medio-Alto" | "Alto";
  minInvestment: number;
  sourceType: DataSourceType;
}

export interface Position {
  instrumentId: string;
  units: number;
  avgPrice: number;
}

export interface Transaction {
  id: string;
  type: "DEPOSIT" | "BUY" | "SELL";
  createdAt: string;
  description: string;
  amount: number;
  currency: InstrumentCurrency;
}

export type ChartPeriod = "1D" | "1W" | "1M" | "3M" | "1Y" | "MAX";

export interface DemoState {
  cashUSD: number;
  cashDOP: number;
  positions: Position[];
  watchlist: string[];
  transactions: Transaction[];
  chartPeriod: ChartPeriod;
}
