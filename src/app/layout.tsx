import type { Metadata } from "next";
import { fontMerriweather, fontOpenSans } from "@/config/fonts";
import "./globals.css";
import { Footer, Header } from "@/components";

export const metadata: Metadata = {
  title: "Iglesia 22 de abril",
  description: "Bienvenido a iglesia 22 de abril.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${fontMerriweather.className} ${fontOpenSans.className} min-h-screen flex flex-col antialiased`}
      >
        <Header />

        <main className="flex-1">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}
