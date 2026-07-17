import type { Metadata } from "next";
import { Inter, Fredoka } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const fredoka = Fredoka({
  variable: "--font-fredoka",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Happy Bark Day | UAE's 1st Dog Restaurant, Luxury Bakery & Spa",
  description: "Welcome to Happy Bark Day in Madison Residence, Majan, Dubai - the UAE's premier luxury dog restaurant, customized dog bakery (2D & 3D cakes), gentle grooming spa, and pet birthday party planner. Book a celebratory experience for your furry family member today!",
  keywords: ["dog restaurant Dubai", "dog bakery UAE", "customized dog cakes Dubai", "dog grooming spa Majan", "dog birthday parties Dubai", "Happy Bark Day", "luxury pet bakery"],
  authors: [{ name: "Happy Bark Day" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${fredoka.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-brand-cream-light text-brand-charcoal">
        {children}
      </body>
    </html>
  );
}
