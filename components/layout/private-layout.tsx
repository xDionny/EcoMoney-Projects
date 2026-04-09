"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { LogoutButton } from "@/components/auth/logout-button";
import { AppSearch } from "@/components/dashboard/app-search";
import { DepositModal } from "@/components/dashboard/deposit-modal";
import { DemoProvider } from "@/lib/demo/store";
import { cn } from "@/lib/utils";

interface PrivateLayoutProps {
  title: string;
  subtitle: string;
  userName: string;
  navItems: { label: string; href: string }[];
  children: ReactNode;
}

export function PrivateLayout({ title, subtitle, userName, navItems, children }: PrivateLayoutProps) {
  const pathname = usePathname();

  return (
    <DemoProvider>
      <div className="min-h-screen bg-background">
        <div className="mx-auto grid max-w-[1450px] grid-cols-1 md:grid-cols-[250px_1fr]">
          <aside className="border-r bg-white/85 p-5 backdrop-blur-lg md:sticky md:top-0 md:h-screen">
            <p className="text-lg font-semibold tracking-tight">EcoCapital RD</p>
            <p className="mt-1 text-xs text-muted-foreground">Panel interno</p>

            <nav className="mt-6 space-y-1.5">
              {navItems.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "hapi-hover flex rounded-xl px-3 py-2.5 text-sm",
                      active
                        ? "bg-primary/12 font-medium text-primary"
                        : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </aside>

          <section className="p-4 md:p-8">
            <header className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
                <p className="text-sm text-muted-foreground">{subtitle}</p>
              </div>
              <div className="flex w-full items-center gap-2 md:w-auto">
                <AppSearch />
                <DepositModal />
                <p className="hidden rounded-full border bg-white px-3 py-2 text-sm md:block">{userName}</p>
                <LogoutButton />
              </div>
            </header>
            {children}
          </section>
        </div>
      </div>
    </DemoProvider>
  );
}
