import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: {
    default: "Eduardo Porangaba | Portfólio",
    template: "%s | Eduardo Porangaba",
  },
  description:
    "Portfólio de Eduardo Porangaba: desenvolvimento web com React, TypeScript e Next.js, além de suporte e infraestrutura de T.I.",
  authors: [{ name: "Eduardo Porangaba" }],
  openGraph: {
    title: "Eduardo Porangaba | Portfólio",
    description:
      "Desenvolvimento web com React, TypeScript e Next.js, além de suporte e infraestrutura de T.I.",
    locale: "pt_BR",
    type: "website",
  },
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
