import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { siteDescription, siteName, siteUrl } from "./lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  // Base para transformar caminhos relativos (imagens OG, canonical) em URLs absolutas.
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteName} | Portfólio`,
    template: `%s | ${siteName}`,
  },
  description: siteDescription,
  applicationName: siteName,
  authors: [{ name: siteName, url: "https://github.com/eduardoporangaba" }],
  creator: siteName,
  keywords: [
    "Eduardo Porangaba",
    "portfólio",
    "desenvolvedor",
    "React",
    "TypeScript",
    "Next.js",
    "T.I.",
    "Joinville",
  ],
  openGraph: {
    title: `${siteName} | Portfólio`,
    description:
      "Desenvolvimento web com React, TypeScript e Next.js, além de suporte e infraestrutura de T.I.",
    siteName,
    locale: "pt_BR",
    type: "website",
    url: "/",
  },
  // Sem título próprio: o X usa o og:title/og:description de cada página.
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#0b0614",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
