import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Triveloni Representações | Kanaflex · Altri · Bellosa",
  description:
    "Escritório de representação comercial especializado em Kanaflex, Altri e Bellosa. Foco em agronegócio, indústria e revendas técnicas no Estado de São Paulo.",
  keywords: [
    "Representação Comercial",
    "Kanaflex",
    "Altri",
    "Bellosa",
    "Estado de São Paulo",
    "Agronegócio",
    "Indústria",
    "Revenda",
    "Mangueiras",
    "Bombas",
    "Abraçadeiras",
  ],
  authors: [{ name: "Gabriel Triveloni" }],
  openGraph: {
    title: "Triveloni Representações | Eficiência em Vendas",
    description:
      "Representação comercial com foco em resultado. Kanaflex, Altri e Bellosa no Estado de São Paulo.",
    url: "https://triveloni.com.br",
    siteName: "Triveloni Representações",
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Triveloni Representações",
    description: "Representação comercial técnica no Estado de São Paulo.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  );
}

