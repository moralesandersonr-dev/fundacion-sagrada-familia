
import type { Metadata } from "next";

import "./globals.css";

import PopupImage from "@/components/ui/PopupImage";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ),
  title: "Fundación La Sagrada Familia | Integrar, para la vida",
  description:
    "Institución educativa en Medellín centrada en formación integral, valores, liderazgo social, arte, tecnología y comunidad.",
  openGraph: {
    title: "Fundación La Sagrada Familia",
    description:
      "Formación integral con sentido humano, espiritual, artístico, tecnológico y comunitario.",
    images: ["/images/colegio.jpeg"],
    locale: "es_CO",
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
      <body>
        <PopupImage />
        {children}
      </body>
    </html>
  );
}
