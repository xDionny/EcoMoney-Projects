import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";

import "./globals.css";

const inter = Inter({ subsets: ["latin"] });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope" });

export const metadata: Metadata = {
  title: "EcoCapital RD",
  description:
    "Plataforma digital de inversión en República Dominicana para diáspora e inversionistas locales."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${inter.className} ${manrope.variable} bg-background text-foreground antialiased`}>
        {children}
      </body>
    </html>
  );
}
