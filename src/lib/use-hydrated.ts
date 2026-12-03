import { useSyncExternalStore } from "react";

const noop = () => () => {};

/**
 * false durante el render del servidor y la hidratación; true después.
 * Evita errores de hidratación cuando un dato del cliente (por ejemplo, el usuario de la sesión)
 * ya está en cache antes de que React hidrate una parte de la página que llegó por streaming.
 */
export function useHydrated(): boolean {
  return useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );
}
