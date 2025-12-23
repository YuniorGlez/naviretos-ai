import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NaviRetos AI",
  description: "Juego de Retos Navideños",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <head />
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}