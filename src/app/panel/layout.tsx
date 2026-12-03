import Link from "next/link";
import { Suspense } from "react";
import { PanelNav } from "@/components/layout/PanelNav";
import { UserMenu } from "@/features/auth/components/UserMenu";
import { QueryProvider } from "@/components/providers/QueryProvider";

/**
 * Panel interno: el shell (menú) se prerenderiza; los datos los trae el navegador con TanStack Query
 * a través del rewrite /api → API de .NET, con la cookie de sesión.
 */
export default function PanelLayout({ children }: LayoutProps<"/panel">) {
  return (
    <QueryProvider>
      <div className="flex min-h-screen flex-col lg:flex-row">
        <aside className="flex shrink-0 flex-col gap-6 bg-stone-900 p-4 text-white lg:w-60 print:hidden">
          <Link href="/panel" className="text-lg font-semibold tracking-tight">
            Casa de <span className="text-oro-300">Empeños</span>
          </Link>
          <Suspense>
            <PanelNav />
          </Suspense>
          <div className="mt-auto hidden lg:block">
            <UserMenu />
          </div>
        </aside>
        <main className="flex-1 p-6 lg:p-10 print:p-0">{children}</main>
      </div>
    </QueryProvider>
  );
}
