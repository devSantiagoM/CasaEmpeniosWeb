import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Casa de Empeños",
    template: "%s · Casa de Empeños",
  },
  description: "Sistema interno de gestión de la casa de empeños.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-PY" className="h-full">
      <body className="min-h-full font-sans">{children}</body>
    </html>
  );
}
