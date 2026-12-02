"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Field, Input } from "@/components/ui/Field";
import { ErrorAlert } from "@/components/ui/Feedback";
import type { RegistrarClienteRequest } from "@/lib/api/types";
import { useRegistrarCliente } from "../hooks";

const vacio: RegistrarClienteRequest = {
  cedula: "",
  cedulaFechaExpedicion: "",
  nombres: "",
  apellidos: "",
  domicilio: "",
  telefono: null,
  email: null,
  aceptaPoliticaPrivacidad: false,
};

export function ClienteForm() {
  const router = useRouter();
  const registrar = useRegistrarCliente();
  const [form, setForm] = useState(vacio);

  function set<K extends keyof RegistrarClienteRequest>(campo: K, valor: RegistrarClienteRequest[K]) {
    setForm((actual) => ({ ...actual, [campo]: valor }));
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    registrar.mutate(form, { onSuccess: () => router.push("/panel/clientes") });
  }

  return (
    <form onSubmit={onSubmit} className="grid max-w-2xl gap-4 sm:grid-cols-2">
      <Field label="Cédula de identidad">
        <Input required value={form.cedula} onChange={(e) => set("cedula", e.target.value)} placeholder="1.234.567" />
      </Field>
      <Field label="Fecha de expedición" hint="Requerida por la Ley 2283/03 (art. 5).">
        <Input
          type="date"
          required
          value={form.cedulaFechaExpedicion}
          onChange={(e) => set("cedulaFechaExpedicion", e.target.value)}
        />
      </Field>
      <Field label="Nombres">
        <Input required value={form.nombres} onChange={(e) => set("nombres", e.target.value)} />
      </Field>
      <Field label="Apellidos">
        <Input required value={form.apellidos} onChange={(e) => set("apellidos", e.target.value)} />
      </Field>
      <Field label="Domicilio" className="sm:col-span-2">
        <Input required value={form.domicilio} onChange={(e) => set("domicilio", e.target.value)} />
      </Field>
      <Field label="Teléfono">
        <Input value={form.telefono ?? ""} onChange={(e) => set("telefono", e.target.value || null)} />
      </Field>
      <Field label="Email">
        <Input type="email" value={form.email ?? ""} onChange={(e) => set("email", e.target.value || null)} />
      </Field>

      <label className="flex items-start gap-2 text-sm text-stone-700 sm:col-span-2">
        <input
          type="checkbox"
          className="mt-0.5"
          checked={form.aceptaPoliticaPrivacidad}
          onChange={(e) => set("aceptaPoliticaPrivacidad", e.target.checked)}
        />
        <span>
          El cliente fue informado y acepta la política de privacidad para el tratamiento de sus datos personales.
        </span>
      </label>

      <div className="space-y-3 sm:col-span-2">
        <ErrorAlert error={registrar.error} />
        <Button type="submit" disabled={registrar.isPending}>
          {registrar.isPending ? "Guardando…" : "Registrar cliente"}
        </Button>
      </div>
    </form>
  );
}
