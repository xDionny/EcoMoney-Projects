import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface AuthShellProps {
  title: string;
  subtitle: string;
  backHref?: string;
  children: React.ReactNode;
}

export function AuthShell({ title, subtitle, backHref = "/", children }: AuthShellProps) {
  return (
    <main className="container grid min-h-screen place-items-center py-10">
      <Card className="w-full max-w-md rounded-3xl border bg-white/95 shadow-[0_16px_48px_rgba(37,53,104,0.12)]">
        <CardHeader className="space-y-3">
          <Link href={backHref} className="inline-flex w-fit items-center gap-2 rounded-xl border px-3 py-1.5 text-xs text-muted-foreground hover:bg-secondary">
            <ArrowLeft className="h-3.5 w-3.5" /> Volver
          </Link>
          <CardTitle className="text-2xl">{title}</CardTitle>
          <p className="text-sm text-muted-foreground">{subtitle}</p>
        </CardHeader>
        <CardContent className="space-y-4">{children}</CardContent>
      </Card>
    </main>
  );
}
