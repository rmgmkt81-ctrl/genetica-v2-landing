import type { Metadata } from "next";
import { Playfair_Display, Hanken_Grotesk } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

const hanken = Hanken_Grotesk({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL('https://geneticaprovidencia.com'),
  title: "Genética Providencia | Respaldo, Claridad y Humanidad",
  description: "Servicios de genética médica para familias y especialistas. Una muestra, certeza para toda la vida.",
  openGraph: {
    title: "Genética Providencia | Clínica Médica",
    description: "Servicios de genética médica para familias y especialistas.",
    url: "https://geneticaprovidencia.com",
    siteName: "Genética Providencia",
    images: [
      {
        url: "/images/logos_svg/logo_genetica_providencia-08.svg",
        width: 1200,
        height: 630,
      },
    ],
    locale: "es_MX",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Genética Providencia | Respaldo, Claridad y Humanidad",
    description: "Servicios de genética médica para familias y especialistas.",
  },
  alternates: {
    canonical: "https://geneticaprovidencia.com",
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
      className={`${playfair.variable} ${hanken.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
             __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "MedicalClinic",
                  "@id": "https://geneticaprovidencia.com/#clinic",
                  "name": "Genética Providencia",
                  "url": "https://geneticaprovidencia.com",
                  "logo": "https://geneticaprovidencia.com/images/logos_svg/logo_genetica_providencia-08.svg",
                  "image": "https://geneticaprovidencia.com/images/logos_svg/logo_genetica_providencia-08.svg",
                  "description": "Clínica especializada en servicios de genética médica y pruebas de ADN preventivas.",
                  "address": {
                    "@type": "PostalAddress",
                    "streetAddress": "Providencia",
                    "addressLocality": "Guadalajara",
                    "addressRegion": "Jalisco",
                    "addressCountry": "MX"
                  },
                  "telephone": "+52-33-1234-5678",
                  "priceRange": "$$"
                },
                {
                  "@type": "WebSite",
                  "@id": "https://geneticaprovidencia.com/#website",
                  "url": "https://geneticaprovidencia.com",
                  "name": "Genética Providencia",
                  "publisher": {
                    "@id": "https://nostradatus.xyz/#organization"
                  },
                  "author": {
                    "@id": "https://www.linkedin.com/in/rafa-mora-cdo/#person"
                  }
                },
                {
                  "@type": "Organization",
                  "@id": "https://nostradatus.xyz/#organization",
                  "name": "Nostradatus",
                  "url": "https://nostradatus.xyz",
                  "description": "Firma de Arquitectura Tecnológica y Transformación Digital"
                },
                {
                  "@type": "Person",
                  "@id": "https://www.linkedin.com/in/rafa-mora-cdo/#person",
                  "name": "Rafa Mora",
                  "jobTitle": "Chief Data Officer & Lead Architect",
                  "url": "https://www.linkedin.com/in/rafa-mora-cdo/"
                }
              ]
            })
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
