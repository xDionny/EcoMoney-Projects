import { BalanceCard } from "@/components/dashboard/balance-card";
import { Categories } from "@/components/dashboard/categories";
import { PromoCards } from "@/components/dashboard/promo-cards";
import { QuickActions } from "@/components/dashboard/quick-actions";

export default function ResumenPage() {
  return (
    <div>
      <BalanceCard />
      <QuickActions />
      <Categories />
      <PromoCards />

      <section className="mt-6 rounded-2xl border bg-white p-4 text-xs text-muted-foreground">
        Divulgación de riesgos: el rendimiento pasado no garantiza resultados futuros. La disponibilidad de
        productos, onboarding y activación de cuenta están sujetos a validación documental, perfil de
        inversionista y políticas de cumplimiento aplicables.
      </section>
    </div>
  );
}
