import type { Metadata } from "next";
import { Big_Shoulders, Geist_Mono, Instrument_Sans } from "next/font/google";
import "./globals.css";

const bigShoulders = Big_Shoulders({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-display",
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.beaconex-solutions.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Beaconex — Menos fricción. Más resultados.",
    template: "%s · Beaconex",
  },
  description:
    "Encontramos el trabajo manual que se come tu semana, lo ordenamos por horas recuperadas y lo arreglamos a precio fijo. Diagnóstico, sitios, automatización e IA para pymes desde Medellín.",
  alternates: {
    canonical: "https://www.beaconex-solutions.com",
  },
  openGraph: {
    type: "website",
    locale: "es_CO",
    url: "https://www.beaconex-solutions.com",
    siteName: "Beaconex",
    title: "Beaconex — Menos fricción. Más resultados.",
    description:
      "Diagnóstico priorizado, arreglos a precio fijo, sitios y automatización e IA para pymes.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Beaconex — Menos fricción. Más resultados.",
    description:
      "Diagnóstico priorizado, arreglos a precio fijo, sitios y automatización e IA para pymes.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${bigShoulders.variable} ${instrumentSans.variable} ${geistMono.variable}`}
    >
      <body>
        <a className="skip-link" href="#contenido">
          Saltar al contenido
        </a>
        {children}
      </body>
    </html>
  );
}
