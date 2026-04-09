"use client";

import { useState } from "react";
import { CheckCircle2, Landmark } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DEMO_BANKS } from "@/lib/demo/data";
import { useDemoStore } from "@/lib/demo/store";
import type { InstrumentCurrency } from "@/lib/demo/types";

export function DepositModal() {
  const { depositFunds } = useDemoStore();
  const [open, setOpen] = useState(false);
  const [bank, setBank] = useState(DEMO_BANKS[0]);
  const [currency, setCurrency] = useState<InstrumentCurrency>("USD");
  const [amount, setAmount] = useState("500");
  const [success, setSuccess] = useState<string | null>(null);

  function onSubmit() {
    const parsed = Number(amount);
    if (!parsed || parsed <= 0) return;
    depositFunds(parsed, currency, bank);
    setSuccess(`Depósito acreditado: ${currency} ${parsed.toFixed(2)}`);
  }

  return (
    <>
      <Button onClick={() => setOpen(true)} className="rounded-2xl">Depositar</Button>

      {open ? (
        <div className="fixed inset-0 z-[70] grid place-items-center bg-black/40 p-4">
          <div className="w-full max-w-lg rounded-3xl border bg-white p-5 shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-lg font-semibold">Depositar fondos demo</p>
              <button className="text-sm text-muted-foreground" onClick={() => setOpen(false)}>
                Cerrar
              </button>
            </div>

            <div className="space-y-3">
              <label className="block space-y-1 text-sm">
                <span>Banco</span>
                <select
                  className="h-11 w-full rounded-xl border bg-white px-3 text-sm"
                  value={bank}
                  onChange={(event) => setBank(event.target.value)}
                >
                  {DEMO_BANKS.map((item) => (
                    <option key={item} value={item}>{item}</option>
                  ))}
                </select>
              </label>

              <div className="grid gap-3 sm:grid-cols-2">
                <label className="block space-y-1 text-sm">
                  <span>Moneda</span>
                  <select
                    className="h-11 w-full rounded-xl border bg-white px-3 text-sm"
                    value={currency}
                    onChange={(event) => setCurrency(event.target.value as InstrumentCurrency)}
                  >
                    <option value="USD">USD</option>
                    <option value="DOP">DOP</option>
                  </select>
                </label>
                <label className="block space-y-1 text-sm">
                  <span>Monto</span>
                  <Input value={amount} onChange={(event) => setAmount(event.target.value)} />
                </label>
              </div>
            </div>

            <p className="mt-3 rounded-xl border bg-secondary/50 p-3 text-xs text-muted-foreground">
              Flujo demo funcional. No implica integración bancaria real.
            </p>

            {success ? (
              <p className="mt-3 inline-flex items-center gap-2 text-sm text-emerald-600">
                <CheckCircle2 className="h-4 w-4" /> {success}
              </p>
            ) : null}

            <div className="mt-4 flex flex-wrap gap-2">
              <Button onClick={onSubmit} className="rounded-2xl">
                <Landmark className="mr-2 h-4 w-4" /> Confirmar depósito
              </Button>
              <Button variant="secondary" onClick={() => setOpen(false)} className="rounded-2xl">
                Cancelar
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
