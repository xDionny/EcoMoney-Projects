import type { ReactNode } from "react";

import { PublicSidebar } from "@/components/public/public-sidebar";
import { PublicTopbar } from "@/components/public/public-topbar";

export function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <PublicSidebar />
      <main className="md:ml-[250px]">
        <div className="mx-auto max-w-[1500px] px-4 pb-8 pt-16 md:px-8 md:pt-6">
          <PublicTopbar />
          {children}
        </div>
      </main>
    </div>
  );
}
