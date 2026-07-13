import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Vital One | Nutrici\u00f3n Premium para tu Bienestar",
  description:
    "Vital One ofrece nutrici\u00f3n premium con Col\u00e1geno Hidrolizado, Camu Camu y Magnesio para potenciar tu bienestar diario en Per\u00fa.",
  keywords: [
    "Vital One",
    "Col\u00e1geno Hidrolizado",
    "Camu Camu",
    "Magnesio",
    "Suplementos",
    "Nutrici\u00f3n Premium",
    "Per\u00fa",
  ],
  openGraph: {
    title: "Vital One | Nutrici\u00f3n Premium para tu Bienestar",
    description:
      "Suplementos premium con tecnolog\u00eda alemana para elevar tu bienestar diario en Per\u00fa.",
    siteName: "Vital One",
    locale: "es_PE",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${poppins.className} antialiased`}>{children}</body>
    </html>
  );
}
