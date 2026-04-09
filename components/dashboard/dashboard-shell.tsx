"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search } from "lucide-react";

import { LogoutButton } from "@/components/auth/logout-button";
import { cn } from "@/lib/utils";

interface DashboardNavItem {
  label: string;
  href: string;
}

interface DashboardShellProps {
  title: string;
  subtitle: string;
  userName: string;
  brandLabel: string;
  navItems: DashboardNavItem[];
  children: React.ReactNode;
}

export function DashboardShell({
  title,
  subtitle,
  userName,
  brandLabel,
  navItems,
  children
}: DashboardShellProps) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-[#f6f8fb]">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 md:grid-cols-[250px_1fr]">
        <aside className="border-r bg-white/90 p-4 md:p-6">
          <p className="text-lg font-semibold tracking-tight">{brandLabel}</p>
          <p className="mt-1 text-xs text-muted-foreground">Panel interno</p>

          <nav className="mt-6 space-y-1">
            {navItems.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex rounded-xl px-3 py-2 text-sm transition",
                    active
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </aside>

        <section className="p-4 md:p-8">
          <header className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
              <p className="text-sm text-muted-foreground">{subtitle}</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="hidden items-center gap-2 rounded-full border bg-white px-3 py-2 md:flex">
                <Search className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">Buscar</span>
              </div>
              <p className="rounded-full bg-white px-3 py-2 text-sm">{userName}</p>
              <LogoutButton />
            </div>
          </header>
          {children}
        </section>
      </div>
    </div>
  );
}
