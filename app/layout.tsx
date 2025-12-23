import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Naviretos AI 🎄 - El juego definitivo para tus fiestas",
  description: "Rompe el hielo en tus reuniones navideñas con retos generados por IA. Diversión personalizada para amigos, familia o parejas.",
  openGraph: {
    title: "Naviretos AI 🎁",
    description: "¡Desafíos navideños épicos creados por Inteligencia Artificial!",
    images: [
      {
        url: "/og-image.png", // Asumiendo que existirá o se usará una por defecto
        width: 1200,
        height: 630,
        alt: "Naviretos AI - Retos de Navidad",
      },
    ],
    locale: "es_ES",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Naviretos AI 🎄",
    description: "Retos navideños con IA para fiestas inolvidables.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <head />
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}