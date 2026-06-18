import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { RoleProvider } from "@/components/RoleContext";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });

export const metadata: Metadata = {
  title: "Rumbo · Bolsa de Fletes Inteligente",
  description: "La plataforma que conecta empresas agroindustriales con transportistas validados. Publica, asigna y rastrea fletes en tiempo real.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={inter.variable}>
      <body className="font-sans antialiased">
        <RoleProvider>{children}</RoleProvider>
      </body>
    </html>
  );
}
