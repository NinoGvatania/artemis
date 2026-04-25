import type { Metadata } from "next";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: "Афина ИИ — платформа AI-ассистентов",
  description:
    "Архитектурно‑точная платформа для управления AI‑ассистентами в мессенджерах, сайт‑виджетах и CRM.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru" data-theme="light">
      <body>{children}</body>
    </html>
  );
}
