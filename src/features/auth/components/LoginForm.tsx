"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Field, Input } from "@/components/ui/Field";
import { ErrorAlert } from "@/components/ui/Feedback";
import { useLogin } from "../hooks";

/**
 * Solo para la demo del portafolio (NEXT_PUBLIC_MODO_DEMO=true). En una instalación real
 * el login no muestra ninguna cuenta: los usuarios los crea un administrador.
 */
const modoDemo = process.env.NEXT_PUBLIC_MODO_DEMO === "true";

const usuariosDemo = [
  { email: "tasador@demo.py", rol: "Tasador: clientes y contratos" },
  { email: "cajero@demo.py", rol: "Cajero: renovaciones, rescates y caja" },
  { email: "admin@demo.py", rol: "Admin: todo" },
];

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const login = useLogin();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const destino = searchParams.get("next");
  const siguiente = destino?.startsWith("/panel") ? destino : "/panel";

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    login.mutate({ email, password }, { onSuccess: () => router.replace(siguiente) });
  }

  return (
    <div className="space-y-6">
      <form onSubmit={onSubmit} className="space-y-4">
        <Field label="Email">
          <Input type="email" autoComplete="username" required value={email} onChange={(e) => setEmail(e.target.value)} />
        </Field>
        <Field label="Contraseña">
          <Input
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </Field>
        <ErrorAlert error={login.error} />
        <Button type="submit" className="w-full" disabled={login.isPending}>
          {login.isPending ? "Ingresando…" : "Ingresar"}
        </Button>
      </form>

      {modoDemo ? (
        <div className="rounded-md border border-oro-200 bg-oro-50 p-4 text-sm">
          <p className="font-medium text-oro-900">Usuarios de demostración</p>
          <p className="mb-2 text-oro-800">La contraseña es la que se configuró en la API para la demo.</p>
          <ul className="space-y-1">
            {usuariosDemo.map((u) => (
              <li key={u.email}>
                <button
                  type="button"
                  onClick={() => setEmail(u.email)}
                  className="font-mono text-oro-900 underline decoration-oro-300 underline-offset-2 hover:decoration-oro-600"
                >
                  {u.email}
                </button>{" "}
                <span className="text-oro-800">· {u.rol}</span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
