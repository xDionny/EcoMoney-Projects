import Link from "next/link";
import { Search, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";

export function PublicTopbar() {
  return (
    <header className="mb-6 flex flex-wrap items-center gap-3 border-b border-border/80 bg-background/85 pb-4 backdrop-blur">
      <div className="flex min-w-[220px] flex-1 items-center gap-2 rounded-2xl border bg-white px-4 py-3 shadow-sm">
        <Search className="h-4 w-4 text-muted-foreground" />
        <span className="text-sm text-muted-foreground">Explorar remesa, inversión, impacto y emisores</span>
      </div>

      <Link href="/login">
        <Button variant="ghost" className="rounded-2xl">Entrar</Button>
      </Link>
      <Link href="/register">
        <Button className="rounded-2xl">Crear cuenta</Button>
      </Link>
      <Link href="#confianza" className="inline-flex items-center gap-2 rounded-2xl border bg-white px-4 py-3 text-sm font-medium">
        <Sparkles className="h-4 w-4 text-primary" />
        Seguridad y cumplimiento
      </Link>
    </header>
  );
}
