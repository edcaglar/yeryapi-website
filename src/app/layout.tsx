import type React from "react";
import type { Metadata } from "next";
import { IBM_Plex_Sans } from "next/font/google";
import "@/app/globals.css";

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  variable: "--font-ibm-plex-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.yeryapigroup.com"),
  title: "Yer Yapı Group | Jeolojik, Jeoteknik Etüt ve Sondaj Hizmetleri",
  description:
    "Yer Yapı Group, 2010 yılından bu yana jeolojik-jeoteknik etütler, zemin araştırmaları, sondaj ve jeofizik ölçüm hizmetleri sunar.",
  keywords: [
    "jeolojik etüt",
    "jeoteknik etüt",
    "zemin araştırması",
    "sondaj",
    "jeofizik ölçüm",
    "imar planına esas rapor",
    "su sondajı",
    "maden sondajı",
    "Ordu",
  ],
  authors: [{ name: "Yer Yapı Group" }],
  creator: "Yer Yapı Group",
  publisher: "Yer Yapı Group",
  openGraph: {
    title: "Yer Yapı Group | Jeolojik, Jeoteknik Etüt ve Sondaj Hizmetleri",
    description:
      "Yer Yapı Group, 2010 yılından bu yana jeolojik-jeoteknik etütler, zemin araştırmaları, sondaj ve jeofizik ölçüm hizmetleri sunar.",
    url: "https://www.yeryapigroup.com",
    siteName: "Yer Yapı Group",
    locale: "tr_TR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Yer Yapı Group | Jeolojik, Jeoteknik Etüt ve Sondaj Hizmetleri",
    description:
      "Yer Yapı Group, 2010 yılından bu yana jeolojik-jeoteknik etütler, zemin araştırmaları, sondaj ve jeofizik ölçüm hizmetleri sunar.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://www.yeryapigroup.com/",
    languages: {
      "tr-TR": "https://www.yeryapigroup.com/",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "@id": "https://yeryapigroup.com/#organization",
              name: "Yer Yapı Group",
              legalName:
                "YER YAPI SONDAJ JEOLOJİ JEOFİZİK İNŞAAT MÜHENDİSLİK MADEN ARAŞTIRMA SAN. TİC. LTD. ŞTİ",
              description:
                "Yer Yapı Group, 2010 yılından bu yana jeolojik-jeoteknik etütler, zemin araştırma sondajları, jeofizik ölçümler ve imar planına esas rapor hizmetleri sunar.",
              url: "https://www.yeryapigroup.com",
              telephone: ["+90-538-882-2812", "+90-533-547-7295", "+90-452-666-00-45"],
              email: "yer-yapi@outlook.com",
              foundingDate: "2010",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Şarkiye Mah. Atatürk Bulvarı No: 190/5",
                addressLocality: "Altınordu",
                addressRegion: "Ordu",
                addressCountry: "TR",
              },
            }),
          }}
        />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/favicon.png" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#1f3b5b" />
        <meta name="msapplication-TileColor" content="#1f3b5b" />
      </head>
      <body className={`font-sans ${ibmPlexSans.variable} antialiased`}>
        <div className="">{children}</div>
      </body>
    </html>
  );
}
