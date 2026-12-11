import type { Metadata } from "next";
import "./globals.css";
import { DemoBanner } from "@/components/layout/demo-banner";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { SessionProvider } from "@/components/layout/session-provider";

export const metadata: Metadata = {
  title: {
    default: "MASTER — демо-каркас",
    template: "%s — MASTER (демо)",
  },
  description:
    "Демонстрационный frontend-каркас платформы MASTER. Данные вымышлены; это не production-система.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body className="flex min-h-screen flex-col bg-white font-sans text-slate-900 antialiased">
        {/* Баннер демо-режима присутствует на каждой странице (ТЗ P0.1). */}
        <DemoBanner />
        <Header />
        <SessionProvider>
          <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6">{children}</main>
        </SessionProvider>
        <Footer />
      </body>
    </html>
  );
}
