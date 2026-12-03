import type { EstadoContrato } from "@/lib/api/types";
import { estadoEstilo, estadoLabel } from "../labels";

export function EstadoBadge({ estado }: { estado: EstadoContrato }) {
  return (
    <span className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset ${estadoEstilo[estado]}`}>
      {estadoLabel[estado]}
    </span>
  );
}
