import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Naviretos 🎄 - ¡Dale vida a tus fiestas!",
  description: "El juego definitivo para romper el hielo esta Navidad. Retos divertidos y personalizados para jugar con amigos, familia o pareja. ¡Asegura las risas en tu reunión!",
  openGraph: {
    title: "Naviretos: El alma de la fiesta 🎁",
    description: "¡Prepárate para la mejor noche! Desafíos navideños que harán que nadie se quede sentado. ¿Te atreves?",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Naviretos - El juego de retos navideños",
      },
    ],
    locale: "es_ES",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Naviretos 🎄",
    description: "Los mejores retos para que tus fiestas de Navidad sean épicas.",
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