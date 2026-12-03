import type { Metadata } from "next";
import { Suspense } from "react";
import { QueryProvider } from "@/components/providers/QueryProvider";
import { LoginForm } from "@/features/auth/components/LoginForm";

export const metadata: Metadata = { title: "Ingresar" };

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <div className="w-full max-w-sm space-y-6">
        <div className="text-center">
          <p className="text-xl font-semibold tracking-tight">
            Casa de <span className="text-oro-600">Empeños</span>
          </p>
          <p className="mt-1 text-sm text-stone-600">Sistema interno · acceso solo para personal autorizado</p>
        </div>
        <div className="rounded-lg border border-stone-200 bg-white p-6 shadow-xs">
          <QueryProvider>
            <Suspense>
              <LoginForm />
            </Suspense>
          </QueryProvider>
        </div>
      </div>
    </main>
  );
}
