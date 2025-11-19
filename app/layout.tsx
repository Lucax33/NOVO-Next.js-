import type { Metadata } from "next";
import { Playfair_Display, Poppins } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Studio Thaís Oliveira | Extensão de Cílios e Sobrancelhas",
  description: "Sua autoestima através do olhar. Especialista em extensão de cílios, design de sobrancelhas e cursos VIP em Arinos/MG.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="scroll-smooth">
      <body className={`${playfair.variable} ${poppins.variable} antialiased overflow-x-hidden selection:bg-rose-100 selection:text-rose-900`}>
        {children}
      </body>
    </html>
  );
}