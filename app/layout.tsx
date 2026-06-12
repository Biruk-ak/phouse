import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Crown Pub House | Crafted Drinks. Unforgettable Nights.",
  description: "Experience world-class cocktails, gourmet dining, and electric atmosphere at The Crown Pub House. Premium pub and cocktail lounge in the heart of the city.",
  keywords: ["pub", "cocktail bar", "luxury lounge", "mixology", "craft drinks", "nightlife", "events"],
  authors: [{ name: "The Crown Pub House" }],
  openGraph: {
    title: "The Crown Pub House | Crafted Drinks. Unforgettable Nights.",
    description: "Experience world-class cocktails and electric atmosphere at The Crown.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Crown Pub House",
    description: "Crafted Drinks. Unforgettable Nights.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} scroll-smooth`}>
      <body className="bg-background text-foreground antialiased overflow-x-hidden" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
