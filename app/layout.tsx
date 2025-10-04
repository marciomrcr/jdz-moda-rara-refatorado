import { companyInfo } from "@/data";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${companyInfo.name} - ${companyInfo.tagline}`,
    template: `%s | ${companyInfo.name}`,
  },
  description: companyInfo.description,
  keywords: [
    "moda jeans",
    "Kativeiro Jeans",
    "calças jeans femininas",
    "bermudas jeans",
    "moda feminina",
    "jeans premium",
    "roupas femininas",
    "moda casual",
    "estilo feminino",
    "JDZ Moda Rara",
  ],
  authors: [{ name: companyInfo.name }],
  creator: companyInfo.name,
  publisher: companyInfo.name,
  metadataBase: new URL("https://jdzmodarara.com.br"),
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://jdzmodarara.com.br",
    title: `${companyInfo.name} - ${companyInfo.tagline}`,
    description: companyInfo.description,
    siteName: companyInfo.name,
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: `${companyInfo.name} - Moda Jeans Premium`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${companyInfo.name} - ${companyInfo.tagline}`,
    description: companyInfo.description,
    images: ["/og-image.jpg"],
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
  verification: {
    google: "your-google-verification-code",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="overflow-x-hidden">
      <body
        className={`${inter.className} antialiased overflow-x-hidden`}
        suppressHydrationWarning
      >
        <div className="w-full max-w-full overflow-x-hidden">{children}</div>
      </body>
    </html>
  );
}
