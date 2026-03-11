import type { Metadata } from "next";
import { Playfair_Display, Lato } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "700"],
});

export const metadata: Metadata = {
  title: "Persefon 🇬🇷 | Authentic Greek Souvlaki in Antwerp",
  description:
    "Experience the taste of Greece at Persefon. Authentic souvlaki, gyros, and Mediterranean cuisine in the heart of Antwerp, Belgium.",
  keywords: [
    "Greek restaurant",
    "souvlaki",
    "Antwerp",
    "Mediterranean food",
    "gyros",
    "Greek cuisine",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html className={`${playfair.variable} ${lato.variable}`}>
      <body className="antialiased bg-warmwhite text-mediterranean font-body">
        {children}
      </body>
    </html>
  );
}
