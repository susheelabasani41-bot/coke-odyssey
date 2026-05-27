import type { Metadata } from "next";
import { Inter, Cinzel, Space_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-cinema",
  display: "swap",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Coca-Cola | Taste the Future",
  description: "An immersive 3D brand experience — Open Happiness. Taste the Future. Real Magic in Motion.",
  openGraph: {
    title: "Coca-Cola | Taste the Future",
    description: "An immersive 3D brand experience",
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${cinzel.variable} ${spaceMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
