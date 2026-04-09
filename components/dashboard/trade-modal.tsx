"use client";

import { useState } from "react";
import { CheckCircle2, ShoppingCart } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useDemoStore } from "@/lib/demo/store";

interface TradeModalProps {
  instrumentId: string;
  instrumentName: string;
  side: "buy" | "sell";
}

export function TradeModal({ instrumentId, instrumentName, side }: TradeModalProps) {
  const { buyInstrument, sellInstrument } = useDemoStore();
  const [open, setOpen] = useState(false);
  const [units, setUnits] = useState("1");
  const [feedback, setFeedback] = useState<{ ok: boolean; message: string } | null>(null);

  function onSubmit() {
    const parsedUnits = Number(units);
    const result = side === "buy" ? buyInstrument(instrumentId, parsedUnits) : sellInstrument(instrumentId, parsedUnits);
    setFeedback(result);
  }

  return (
    <>
      <Button onClick={() => setOpen(true)} variant={side === "buy" ? "default" : "secondary"} className="rounded-2xl">
        {side === "buy" ? "Comprar" : "Vender"}
      </Button>

      {open ? (
        <div className="fixed inset-0 z-[70] grid place-items-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-3xl border bg-white p-5 shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-lg font-semibold">{side === "buy" ? "Comprar" : "Vender"} instrumento</p>
              <button className="text-sm text-muted-foreground" onClick={() => setOpen(false)}>Cerrar</button>
            </div>

            <p className="mb-3 text-sm text-muted-foreground">{instrumentName}</p>

            <label className="block space-y-1 text-sm">
              <span>Unidades</span>
              <Input value={units} onChange={(event) => setUnits(event.target.value)} />
            </label>

            {feedback ? (
              <p className={`mt-3 inline-flex items-center gap-2 text-sm ${feedback.ok ? "text-emerald-600" : "text-rose-600"}`}>
                <CheckCircle2 className="h-4 w-4" /> {feedback.message}
              </p>
            ) : null}

            <div className="mt-4 flex flex-wrap gap-2">
              <Button onClick={onSubmit} className="rounded-2xl">
                <ShoppingCart className="mr-2 h-4 w-4" /> Confirmar
              </Button>
              <Button variant="secondary" onClick={() => setOpen(false)} className="rounded-2xl">Cancelar</Button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
